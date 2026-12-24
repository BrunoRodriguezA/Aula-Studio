"""Pruebas del curso CCNA, en un perfil temporal de Chromium o Edge."""
import ipaddress
import re
import sys
from playwright.sync_api import sync_playwright
from local_browser import BASE, launch, local_files

base = sys.argv[1] if len(sys.argv)>1 else BASE
with sync_playwright() as pw:
    browser = launch(pw)
    p = browser.new_page(viewport={"width":390,"height":844}, offline=base==BASE or base.startswith('file:'))
    if base == BASE:
        local_files(p)
    p.set_default_timeout(8000)
    errors = []
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.on('requestfailed',lambda request: errors.append(request.url))
    ev, click = p.evaluate, p.click

    def route(path):
        ev('path=>go(path)',path)
        p.wait_for_function("path=>page===path.split('/')[0] && (sub||'')===(path.split('/')[1]||'')",arg=path)
        assert ev('document.documentElement.scrollWidth<=innerWidth'),path

    p.goto(base+'index.html')
    click('.course.net')
    p.wait_for_selector('.hero')
    assert ev('[lessons.length,words.length,bank.length,exercises.length]')==[36,144,430,6]
    assert ev('bank.every(q=>q.prompt&&q.options.length===4&&new Set(q.options).size===4&&q.why.length===4&&q.why.every(Boolean)&&q.answers.every(j=>q.options[j]))')
    assert ev('new Set(bank.map(q=>q.prompt)).size===430 && new Set(bank.map(q=>q.id)).size===430')
    assert ev('bank.filter(q=>q.answers.length===2).length===12')
    assert ev('lessons.every(l=>l.terms.length===4&&l.terms.every(t=>t.length===3&&t.every(Boolean)))')
    click('.hero .btn')
    click('button:has-text("Marcar como completada")')
    route('lesson/subnet')
    ev("document.querySelector('[type=range]').value=30;document.querySelector('[type=range]').dispatchEvent(new Event('input'))")
    assert '192.168.8.140' in p.inner_text('#layers')
    route('lesson/election')
    p.select_option('.diagram select','20')
    assert 'R1 es DR' in p.inner_text('#vote')
    for i,solution in enumerate([[],[1,1,2,1],[3,2,1,0],[1,2,1,0],[0,1,2,3],[1,2,1,0]]):
        route('lab/'+str(i))
        click('button:has-text("Comprobar")')
        assert ev("s.labs.length")==i
        if i==0:
            ip = re.search(r'192\.168\.42\.\d+/\d+',p.inner_text('pre'))[0]
            net = ipaddress.ip_network(ip,strict=False)
            for j,host in enumerate([net[0],net[1],net[-2],net[-1]]):
                p.fill('#f'+str(j),str(host).split('.')[-1])
        else:
            for j,v in enumerate(solution):
                p.select_option('#f'+str(j),str(v))
        click('button:has-text("Comprobar")')
        assert ev("s.labs.length")==i+1
    print('CCNA · Curso, esquemas y laboratorios OK')
    route('cards')
    click('button:has-text("Estudiar 10")')
    click('button:has-text("Revelar")')
    click('button:has-text("Lo recuerdo")')
    route('practice')
    p.select_option('#mode','pair')
    click('button:has-text("Empezar test")')
    click('#flag')
    click('#pick0')
    assert p.is_disabled('#check')
    click('#pick1')
    click('#check')
    p.wait_for_selector('#feedback')
    for n,minutes,counts in [(10,12,[2,2,2,1,2,1]),(100,120,[20,20,25,10,15,10])]:
        route('timer')
        click('button:has-text("Iniciar simulacro '+('corto' if n==10 else 'completo')+'")')
        if n==10:
            click('button:has-text("Descartar y empezar")')
        p.wait_for_selector('.quiz')
        assert ev('s.run.mock && new Set(s.run.ids).size')==n
        assert ev('s.run.end-s.run.start')==minutes*60000
        assert ev('domains.map((d,i)=>inDomain(i,items(s.run)).length)')==counts
        if n==10:
            assert ev('new Set(items(s.run).map(q=>q.lesson)).size')==10
        ev('byId[s.run.ids[0]].answers.forEach(j=>choose(j))')
        click('button:has-text("Siguiente")')
        p.reload()
        assert ev("s.run.index===1 && score(s.run)===1 && s.labs.length===6 && s.done.length===1")
        click('button:has-text("Revisar")')
        assert p.locator('.map button').count()==n
        click('button:has-text("Entregar ahora")')
        p.wait_for_selector('.answer')
        assert p.locator('.answer').count()==n
        assert ev('score(s.history[0])')==1
        p.set_viewport_size(dict(width=1366,height=850))
    route('review')
    assert ev("bank.filter(weak).length>=99")
    for width in [320,390,800,1024,1440]:
        p.set_viewport_size(dict(width=width,height=820))
        for path in ev("Object.keys(sections)")+['lab/4','lesson/subnet']:
            route(path)
    p.goto(base+'AZ-900-Study/index.html')
    p.wait_for_selector('.hero')
    assert ev("s.done.length===0 && s.history.length===0 && bank.length===128")
    p.goto(base+'CCNA-Offline.html')
    p.wait_for_selector('.hero')
    assert ev('portable && bank.length===430')
    assert not errors,errors
    print('CCNA · Simulacros, repaso, progreso independiente y HTML portátil OK')
    browser.close()
