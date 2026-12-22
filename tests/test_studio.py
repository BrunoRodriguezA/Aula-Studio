"""Pruebas locales. Requiere Playwright y Edge."""
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
with sync_playwright() as pw:
    browser = pw.chromium.launch(channel="msedge")
    p = browser.new_page(viewport={"width": 1366, "height": 850}, offline=True)
    p.set_default_timeout(4000)
    errors = []
    p.on("pageerror", lambda error: errors.append(str(error)))
    p.on("requestfailed", lambda request: errors.append(request.url))
    ev, click = p.evaluate, p.click

    def route(path):
        ev("path => go(path)", path)
        p.wait_for_function("path => location.hash==='#'+path && page === path.split('/')[0] && (sub||'')===(path.split('/')[1]||'')", arg=path)

    def layout():
        assert ev("document.documentElement.scrollWidth <= innerWidth"), p.url

    p.goto((ROOT/"index.html").as_uri())
    click(".cc")
    p.wait_for_selector("#view .hero")
    ev("go(3)")
    click(".mockGrid button:has-text('10 preguntas')")
    assert ev("s.run.mock && s.run.minutes===12 && s.run.ids.length===10")
    assert ev("domains.map(d=>s.run.ids.filter(id=>byId[id].d===d).length)")==[2,2,2,2,2]
    assert ev("new Set(s.run.ids.map(id=>byId[id].card)).size===10")
    for _ in range(10):
        ev("choose('A');confirmPick();advance()")
    assert ev("!s.run && s.runs[0].answers.length===10")
    ev("mock(10)")
    assert ev("s.run.ids.every(id=>!s.runs[0].ids.includes(id))")
    click("a[title='Volver a mis cursos']")
    click(".az")
    p.wait_for_selector(".hero")
    assert ev("lessons.length===28 && words.length===112 && bank.length===128")
    assert ev("new Set(bank.map(q=>q.id)).size===128 && new Set(bank.map(q=>q.prompt)).size===128")
    assert ev("bank.every(q=>q.prompt&&q.options.length===4&&new Set(q.options).size===4&&q.why.length===4&&q.why.every(Boolean)&&q.answers.every(j=>q.options[j]))")
    assert ev("lessons.every(l=>l.terms.every(t=>t.length===3&&t.every(Boolean)))")
    assert ev("lessons.every(l=>l.url.startsWith('https://learn.microsoft.com/')&&!l.url.includes('undefined'))")
    for topic in ["scope","scale","resp","redund"]:
        route("lesson/"+topic)
        click(".diagram button:last-child")
        assert p.locator(".diagram button:last-child").get_attribute("aria-pressed")=="true"
        layout()
    click("#search")
    p.fill("#query","gobernanza")
    click("#hits a:first-child")
    click("button:has-text('Marcar como completada')")
    assert ev("s.done.length===1")
    click("button:has-text('Test de la lección')")
    p.wait_for_selector("#choices")
    count = ev("s.run.ids.length")
    for i in range(count):
        options = ev("byId[s.run.ids[s.run.index]].answers")
        if i==0:
            click("#flag")
        for j in (options if i!=1 else [3-k for k in options]):
            click("#pick"+str(j))
        click("#check")
        p.wait_for_selector("#feedback")
        click(".controls .primary")
    p.wait_for_selector(".answer")
    assert ev("score(s.history[0])")==count-1
    assert ev("bank.filter(weak).length===2")
    click("input[type=checkbox]")
    assert p.locator(".answer:visible").count()==2
    click("button:has-text('Repetir fallos')")
    p.wait_for_selector("#choices")
    assert ev("s.run.ids.length===2")
    p.reload()
    assert ev("page==='quiz' && s.run.index===0")
    route("timer")
    click("button:has-text('Iniciar simulacro completo')")
    click("button:has-text('Descartar y empezar')")
    p.wait_for_selector("#time")
    assert ev("domains.map((d,i)=>inDomain(i,items(s.run)).length)")==[11,16,13]
    assert ev("new Set(s.run.ids).size===40 && s.run.end-s.run.start===2700000")
    click("#flag")
    ev("byId[s.run.ids[0]].answers.forEach(j=>choose(j))")
    click("button:has-text('Siguiente')")
    p.reload()
    assert ev("s.run.index===1 && score(s.run)===1")
    click("button:has-text('Revisar')")
    click(".map button:nth-child(40)")
    click("button:has-text('Entregar')")
    click("button:has-text('Entregar ahora')")
    p.wait_for_selector(".answer")
    assert ev("score(s.history[0])===1")
    assert p.locator(".answer").count()==40
    route("timer")
    click("button:has-text('Iniciar simulacro completo')")
    p.wait_for_selector(".quiz")
    ev("s.run.end=Date.now()-1;save()")
    p.reload()
    p.wait_for_selector(".answer")
    assert ev("s.history[0].expired&&!s.run")
    print("Cursos, sesiones, repaso, simulacro y tiempo OK")
    p.set_viewport_size({"width":360,"height":760})
    click("#theme")
    route("timer")
    click("button:has-text('Iniciar simulacro corto')")
    p.wait_for_selector(".quiz")
    assert ev("s.run.mock && s.run.end-s.run.start===720000")
    assert ev("domains.map((d,i)=>inDomain(i,items(s.run)).length)")==[3,4,3]
    assert ev("new Set(items(s.run).map(q=>q.lesson)).size===10")
    ev("byId[s.run.ids[0]].answers.forEach(j=>choose(j))")
    click("button:has-text('Siguiente')")
    end=ev("s.run.end")
    p.reload()
    assert ev("s.run.index===1 && score(s.run)===1 && s.run.end")==end
    click("button:has-text('Revisar')")
    assert p.locator(".map button").count()==10
    click("button:has-text('Entregar ahora')")
    p.wait_for_selector(".answer")
    assert p.locator(".answer").count()==10
    assert ev("s.history[0].mock && score(s.history[0])===1")
    layout()
    print("Simulacros cortos CC y Azure OK")
    route("cards")
    click("button:has-text('Estudiar 10')")
    click("button:has-text('Revelar')")
    click("button:has-text('Otra vez')")
    assert ev("s.deck.length===10 && words.filter(due).length===1")
    for _ in range(10):
        click("button:has-text('Revelar')")
        click("button:has-text('Lo recuerdo')")
    p.wait_for_selector("#area")
    assert ev("!s.deck && words.filter(due).length===0")
    for i,solution in enumerate([[1,2,1,1],[2,1,1,1],[2,1,2,2]]):
        route("lab/"+str(i))
        layout()
        click("button:has-text('Comprobar diseño')")
        assert ev("s.labs.length")==i
        for j,value in enumerate(solution):
            p.select_option("#lab"+str(j),index=value)
        click("button:has-text('Comprobar diseño')")
        assert ev("s.labs.length")==i+1
        layout()
    for width in [320,390,768,1024,1440]:
        p.set_viewport_size({"width":width,"height":810})
        for name in ev("Object.keys(sections)")+["lesson/resp","lesson/secure","result/"+str(ev("s.history[0].id"))]:
            route(name)
            layout()
    print("Tarjetas, laboratorios y navegación OK")
    route("practice")
    p.select_option("#mode","pair")
    click("button:has-text('Empezar test')")
    p.wait_for_selector(".quiz")
    click("#pick0")
    assert p.is_disabled("#check")
    click("#pick1")
    click("#check")
    assert p.is_visible("#feedback")
    p.set_viewport_size({"width":390,"height":844})
    click("#dock button")
    click("#modal .courses")
    p.wait_for_selector(".az")
    layout()
    p.goto((ROOT/"AZ-900-Offline.html").as_uri())
    assert ev("portable && bank.length===128 && !document.querySelector('.courses')")
    click(".hero .btn")
    p.wait_for_selector(".prose")
    layout()
    route("lesson/redund")
    click(".diagram button:last-child")
    assert "Habilitada" in p.inner_text("#layers")
    # Edge puede compartir el almacenamiento entre archivos locales del mismo perfil.
    prior = ev("!!s.run")
    click("button:has-text('Test de la lección')")
    if prior:
        click("button:has-text('Descartar y empezar')")
    p.wait_for_selector("#choices")
    layout()
    assert not errors,errors
    browser.close()
    print("Todo correcto")
