"""Verificaciones independientes del banco, generador y copias. Sin red."""
import ipaddress as ip
import json
import re
from playwright.sync_api import sync_playwright
from local_browser import BASE, launch, local_files


def check_subnet(task):
    text = task['trace']
    host, _, gateway = text.partition('\nGateway propuesto ')
    interface = ip.ip_interface(host.removeprefix('Host ').replace(' · máscara ', '/'))
    net = interface.network
    valid = ip.ip_address(gateway) in net and ip.ip_address(gateway) not in (
        net[0], net[-1], interface.ip)
    assert task['solution'] == [str(x) for x in (
        net[0], net[1], net[-2], net[-1],
        net.prefixlen if 'máscara' in host else net.netmask, int(valid))]


def check_vlsm(task):
    trace = task['trace'].splitlines()
    parent = ip.ip_network(trace[0])
    cursor = parent[0]
    for j, line in enumerate(trace[1:]):
        need = int(line.split()[2])
        net = ip.ip_network('/'.join(task['solution'][2*j:2*j+2]))
        assert net.subnet_of(parent) and net[0] == cursor
        assert net.num_addresses//2-2 < need <= net.num_addresses-2
        cursor = net[-1]+1


def check_drill(q):
    kind, number = q['id'].split('-')
    text = q['prompt']
    opts = q['options']
    answer = opts[q['answers'][0]]
    lines = text.splitlines()
    if kind == 'boundary':
        net = ip.ip_interface(text.split()[0]).network
        assert str(net[[0, 1, -2, -1][int(number) % 4]]) == answer
    elif kind == 'capacity':
        hosts = int(text.split()[3])
        size = ip.ip_network('0.0.0.0/'+answer).num_addresses
        assert size//2-2 < hosts <= size-2
    elif kind == 'vlsm':
        parent = ip.ip_network(text.split()[0])
        need = int(text.split()[4])
        assert str(parent[0]+2**(need+1).bit_length()) == answer
    elif kind == 'lpm':
        dest = ip.ip_address(lines[-1].split()[-1][:-1])
        choices = [(ip.ip_network(route), hop) for route, hop in
                   (line.split(' via ') for line in lines[:-1])]
        assert max((net.prefixlen, hop) for net, hop in choices if dest in net)[1] == answer
    elif kind == 'vote':
        candidates = sorted([(int(l.split()[-1]), l.split()[1]) for l in lines[:4]
                             if not l.endswith(' 0')], reverse=True)
        assert answer == candidates[int('BDR' in text)][1]
    elif kind == 'filter':
        src, proto, port = re.search(r'([\d.]+) → (\w+) (\d+)', text).groups()
        expect = 'Implicit deny'
        for line in lines[:3]:
            fields = line.split()
            if fields[2] not in ('ip', proto.lower()):
                continue
            if fields[3] != 'any' and ip.ip_address(src) not in ip.ip_network('/'.join(fields[3:5])):
                continue
            if 'eq' in fields and fields[-1] != port:
                continue
            expect = fields[0]
            break
        assert answer == expect
    elif kind == 'switch':
        vlan, ingress = lines[0].split()[1], lines[0].split()[-1]
        entry, port = lines[1].split()[4], lines[1].split()[-1]
        if entry != vlan or port == '—':
            assert answer == f'Flood (VLAN {vlan})'
        else:
            assert answer == ('Filter' if port == ingress else port)
    elif kind == 'parse':
        idx = int(re.search(r'ports\[(\d+)\]', text)[1])
        assert answer == str(json.loads(lines[0])['ports'][idx]['vlan'])
    elif kind == 'severity':
        levels = 'emergencies alerts critical errors warnings notifications informational debugging'.split()
        threshold = levels.index(lines[0].split()[-1])
        assert int(answer[0]) == threshold + int('fuera' in text)
    elif kind == 'translation':
        columns = lines[1].split(' | ')
        assert answer == columns[[1, 0, 2, 3][int(number) % 4]]
    else:
        raise AssertionError(kind)


with sync_playwright() as pw:
    browser = launch(pw)
    p = browser.new_page(viewport={'width': 320, 'height': 820}, offline=True)
    local_files(p)
    errors = []
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.set_default_timeout(5000)
    ev = p.evaluate
    p.goto(BASE+'CCNA-Study/index.html')
    p.wait_for_selector('.hero')
    bank = ev('bank')
    assert len(set(q['en'] for q in bank)) == len(bank) == 430
    assert ev('lessons.every(l=>guide[l.id]&&bank.some(q=>q.lesson===l.id&&(q.level>=2||q.answers.length===2)))')
    for q in bank:
        assert len(set(q.get('enOptions', q['options']))) == 4
        if q.get('level') and '-case-' not in q['id']:
            check_drill(q)
    for task in ev('Array.from({length:500},()=>newSubnet(1))'):
        check_subnet(task)
    for task in ev('Array.from({length:500},()=>newSubnet(2))'):
        check_vlsm(task)
    print('430 preguntas ES/EN, 100 escenarios y 1000 subredes OK')

    def visit(path):
        ev("path=>go(path)", path)
        p.wait_for_function("path=>page+'/'+(sub||'')===path", arg=path if '/' in path else path+'/')
        assert ev('document.documentElement.scrollWidth<=innerWidth'), path

    for topic in ev('lessons.map(l=>l.id)'):
        visit('lesson/'+topic)
        if p.locator('#step').count():
            ev("""let slider=document.querySelector('.diagram input')
                  slider.value=slider.max
                  slider.dispatchEvent(new Event('input'))""")
            assert ev("$('step').innerText.includes(document.querySelector('.diagram input').max+'/')")
    visit('lab/0')
    for level in ['1', '2']:
        p.select_option('#difficulty', level)
        ev("challenge.solution.forEach((v,j)=>$('f'+j).value=v)")
        p.click('button:has-text("Comprobar")')
        assert 'completado' in p.inner_text('#report')
        assert ev('s.labs.length===1 && document.documentElement.scrollWidth<=innerWidth')
    visit('practice')
    p.select_option('#language', 'en')
    p.select_option('#level', '3')
    p.click('button:has-text("Empezar test")')
    p.wait_for_selector('.quiz')
    p.reload()
    assert ev("s.run.language==='en'&&items(s.run).every(q=>q.level===3)")
    assert ev("document.querySelector('.quiz h2').textContent===items(s.run)[0].en")
    ev("choose(items(s.run)[0].answers[0]); check()")
    assert 'Respuesta correcta' in p.inner_text('#feedback')
    ev("finish(false)")
    p.wait_for_selector('.answer')
    visit('timer')
    p.select_option('#language', 'en')
    p.click('button:has-text("Iniciar simulacro corto")')
    p.wait_for_selector('.quiz')
    assert ev("s.run.language==='en'")
    visit('stats')
    with p.expect_download() as download:
        p.click('button:has-text("Exportar JSON")')
    copy = download.value.path()
    state = json.loads(copy.read_text())['state']
    ev("s.labs=[]; save()")
    p.set_input_files('input[type=file]', dict(name='bad.json', mimeType='application/json',
        buffer=b'{"version":1,"course":"aula-ccna-301-v11","state":{"done":["bad"]}}'))
    p.wait_for_function("$('importStatus').textContent.length>0")
    assert ev('s.labs.length===0')
    p.once('dialog', lambda d: d.accept())
    with p.expect_navigation():
        p.set_input_files('input[type=file]', copy)
    assert ev('s') == state
    assert ev("""()=>{
        const l=lesson('nodes')
        s.done=[l.id]
        if(mastery(l).mastered)return false
        for(const q of bank.filter(q=>q.lesson===l.id))s.last[q.id]={ok:true,flag:false}
        return mastery(l).mastered
    }""")
    p.goto(BASE+'CCNA-Offline.html#lesson/nodes')
    assert ev("portable && !!$('step') && bank.every(q=>q.en)")
    assert not errors, errors
    print('Diagramas, niveles, simulacro EN, dominio, exportación e importación OK')
    browser.close()
