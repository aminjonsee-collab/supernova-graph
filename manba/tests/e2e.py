"""Brauzerda to'liq tekshiruv: barcha sahifalar, barcha algoritmlar, qidiruv, savollar."""
import json
from playwright.sync_api import sync_playwright
BASE = 'http://localhost:8765/'
errs = []
with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(viewport={'width': 1400, 'height': 900})
    pg = ctx.new_page()
    pg.on('console', lambda m: errs.append(f'{m.type}: {m.text}') if m.type == 'error' else None)
    pg.on('pageerror', lambda e: errs.append('PAGEERROR ' + str(e)))
    pg.goto(BASE + '#/')
    pg.wait_for_timeout(500)
    lessons = pg.evaluate('GA.CONTENT.lessons.map(l => l.id)')
    algos = pg.evaluate('Object.keys(GA.ALGOS)')
    # har dars
    for lid in lessons:
        pg.goto(BASE + '#/dars/' + lid)
        pg.wait_for_timeout(120)
        h1 = pg.inner_text('h1')
        codes = pg.locator('.code').count()
        qs = pg.locator('.q').count()
        probs = pg.locator('.prob').count()
        stations = pg.locator('.side-line li').count()
        assert h1, lid
        print(f'{lid:12s} code={codes} quiz={qs} probs={probs} side={stations}')
    # savolga javob berish
    pg.goto(BASE + '#/dars/bfs')
    pg.wait_for_timeout(150)
    pg.locator('.q').first.locator('.q-opt').first.click()
    assert pg.locator('.q').first.locator('.q-exp').is_visible()
    # kod tablari: Python ga o'tish
    pg.locator('.code .tab[data-lang=py]').first.click()
    assert pg.locator('.code-body[data-lang=py]').first.is_visible()
    # yakunlash tugmasi
    pg.click('#doneBtn')
    assert pg.evaluate("JSON.parse(localStorage.getItem('gm.done')).bfs") 
    # har algoritm: namunaviy graf bilan ishga tushirib, oxiriga o'tish
    for a in algos:
        pg.goto(BASE + '#/viz/' + a)
        pg.wait_for_timeout(250)
        n = pg.evaluate("document.querySelector('#tRange').max")
        pg.click('#tLast')
        pg.wait_for_timeout(80)
        msg = pg.inner_text('#msg')
        err = pg.locator('#err').is_visible()
        print(f'viz {a:11s} frames={int(n)+1:4d} err={err} | {msg[:80]}')
        assert not err and int(n) > 1, a
    # bashorat rejimi
    pg.goto(BASE + '#/viz/bfs')
    pg.wait_for_timeout(200)
    pg.click('#tFirst')
    pg.check('#tPred')
    pg.click('#tNext'); pg.wait_for_timeout(50)
    pg.click('#tNext'); pg.wait_for_timeout(50)
    ask_visible = pg.locator('#ask').is_visible()
    print('predict ask visible:', ask_visible, pg.inner_text('#ask') if ask_visible else '')
    # matn importi
    pg.click('#txtBtn')
    pg.fill('#txtArea', '4 4\n1 2 3\n2 3 4\n3 4 5\n4 1 6')
    pg.click('#txtApply'); pg.wait_for_timeout(200)
    print('import n,m =', pg.evaluate("[document.querySelectorAll('.gv .node').length, document.querySelectorAll('.gv .eg').length]"))
    # generator
    pg.click('#genBtn'); pg.click('[data-gen=tree]'); pg.wait_for_timeout(200)
    print('gen tree nodes =', pg.evaluate("document.querySelectorAll('.gv .node').length"))
    # uch qo'shish rejimi
    pg.click('[data-mode=node]')
    box = pg.locator('#stage').bounding_box()
    pg.mouse.click(box['x'] + 60, box['y'] + 60); pg.wait_for_timeout(100)
    print('after add node =', pg.evaluate("document.querySelectorAll('.gv .node').length"))
    # boshqa sahifalar
    for r in ['', 'darslar', 'masalalar', 'tanlash', 'shablonlar', 'lugat', 'yoq-sahifa']:
        pg.goto(BASE + '#/' + r); pg.wait_for_timeout(150)
        print('page', r or 'home', '|', pg.inner_text('h1')[:40])
    # masalalar filtri
    pg.goto(BASE + '#/masalalar'); pg.wait_for_timeout(150)
    pg.click('#fSrc [data-v=CSES]'); pg.wait_for_timeout(100)
    print('cses filter:', pg.inner_text('#pCount'))
    # tanlash
    pg.goto(BASE + '#/tanlash'); pg.wait_for_timeout(150)
    pg.click('#qs [data-v=neg]'); pg.wait_for_timeout(100)
    print('chooser rec:', pg.inner_text('#recs h3'))
    # qidiruv
    pg.keyboard.press('Control+k'); pg.wait_for_timeout(100)
    pg.keyboard.type('dijkstra'); pg.wait_for_timeout(100)
    print('search results:', pg.locator('.search-res a').count())
    pg.keyboard.press('Enter'); pg.wait_for_timeout(200)
    print('after enter hash:', pg.evaluate('location.hash'))
    b.close()
print('ERRORS:', json.dumps(errs, ensure_ascii=False, indent=1) if errs else 'none')
