"""Plays the game in a phone-sized Chromium. pip install playwright && playwright install chromium; python3 tests/play.py
Covers: the shutters, an old save, tapping, dragging, selling, opening a crate, every page, 500 fast random taps, and the cellar to the end.
`play.py shop`, `shelf`, `cellar`, `yard` and `calm` run one part each, so they can run side by side.
Set CHROMIUM to a browser binary if Playwright has none of its own."""
import functools, http.server, os, sys, threading
from playwright.sync_api import sync_playwright
PART = (sys.argv + [''])[1] # shop, shelf, cellar, yard, calm, all five, or one of the other places: city, sea, night
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=ROOT)); threading.Thread(target=srv.serve_forever, daemon=True).start()
MONKEY = """async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms)),p=a=>a[Math.random()*a.length|0],$=s=>document.querySelector(s);
 for(let n=0;n<500;n++){const S=__game.S,q=Math.random();if($('#reveal').className)$('#reveal').click();
  if(q<.6){const o=openMixes(S);if(o.length&&Math.random()<.45){for(const x of p(o).split('+')){const t=$(`.t[data-id="${x}"]`);if(t)t.click();await W(p([0,20,200]))}}else p([...document.querySelectorAll('.t')]).click()}
  else if(q<.85)p([...document.querySelectorAll('.v')]).click();
  else if(q<.9){const t=$('.tip');t&&t.click()}
  else if(q<.94){$('#nBoat').click();const c=$('[data-buy]:not([disabled])')||$('[data-rumour]:not([disabled])');(c||$('#x')).click()}
  else{const o=$('#out');if(!o.hidden)o.click();$('#fams button').click()}
  await W(p([0,15,60,100]))}
 await W(4500);if($('#reveal').className)$('#reveal').click();$('#fams button').click();const S=__game.S;
 return{things:count(S),tiles:document.querySelectorAll('.t').length,coins:S.coins,shown:+$('#purse span').textContent,left:document.querySelectorAll('.fly,.spark').length,scrolled:$('#app').scrollTop+document.scrollingElement.scrollTop,people:[...document.querySelectorAll('.v')].every((v,i)=>v.dataset.p===S.vis[i].p+S.vis[i].tag),sales:S.sales}}"""
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get('CHROMIUM')); c = b.new_context(viewport={'width': 390, 'height': 760}, has_touch=True, is_mobile=True); g = c.new_page(); g.set_default_timeout(6000)
    errs = []; g.on('pageerror', lambda e: errs.append(str(e))); url = f'http://127.0.0.1:{srv.server_port}/'
    if PART in ('city', 'sea', 'night'): # the other places are not in index.html yet, so they are put in on the way
        page = open(os.path.join(ROOT, 'index.html')).read(); page = page if 'src="city.js"' in page else page.replace('<script src="finds.js">', '<script src="city.js"></script><script src="sea.js"></script><script src="night.js"></script><script src="finds.js">')
        c.close(); c = b.new_context(viewport={'width': 390, 'height': 760}, has_touch=True, is_mobile=True, service_workers='block'); g = c.new_page(); g.set_default_timeout(6000); g.on('pageerror', lambda e: errs.append(str(e))); g.route(lambda u: u.split('?')[0] == url, lambda r: r.fulfill(body=page, content_type='text/html'))
    g.goto(url); g.wait_for_timeout(400)
    def ok(name, v): print('ok  ' if v else 'FAIL', name, '' if v else errs); assert v, name
    ok('shutters are down', g.evaluate("!document.querySelector('#shut').hidden")); g.tap('#shut'); g.wait_for_timeout(1300); ok('shop opens', g.evaluate("document.querySelector('#shut').hidden&&!!__game.S.seen.open"))
    def upstairs():
        # a save from the first version: fewer people, no newer fields, and a failed mix that is a recipe today
        g.evaluate("""()=>{const s=JSON.parse(JSON.stringify(newGame()));['hint','warm','asked','deeds','riddles','good','rep','evNext','low','back','seen','nob','end','goose','cards'].forEach(k=>delete s[k]);['holm','solveig','ragnar','lund','jonas','kaja','stranger','nisse'].forEach(k=>delete s.folk[k]);Object.values(s.folk).forEach(f=>{delete f.met;delete f.step;delete f.rest});
          ITEMS.slice(0,40).forEach(i=>s.got[i.id]=1);s.tried['Earth+Cloud']=1;s.coins=77;s.t=1;localStorage.setItem('mud-and-sundry',JSON.stringify(s))}""")
        g.reload(); g.wait_for_timeout(500); g.tap('#shut'); g.wait_for_timeout(1300); ok('old save opens', g.evaluate("count(__game.S)===40&&__game.S.coins===77&&!__game.S.tried['Earth+Cloud']"))
        g.evaluate("(()=>{const s=newGame();s.seen.open=1;__game.load(s)})()"); g.wait_for_timeout(200)
        g.tap('.t[data-id="Earth"]'); g.wait_for_timeout(150); g.tap('.t[data-id="Water"]'); g.wait_for_timeout(600); ok('tap mix', g.evaluate("!!__game.S.got.Mud"))
        cd = c.new_cdp_session(g); T = lambda k, *q: cd.send('Input.dispatchTouchEvent', {'type': k, 'touchPoints': [{'x': q[0], 'y': q[1]}] if q else []})
        def mid(s): r = g.locator(s).first.bounding_box(); return r['x'] + r['width'] / 2, r['y'] + r['height'] / 2
        def drag(a, t):
            (x, y), (X, Y) = mid(a), mid(t); T('touchStart', x, y); g.wait_for_timeout(300)
            for i in range(1, 9): T('touchMove', x + (X - x) * i / 8, y + (Y - y) * i / 8); g.wait_for_timeout(16)
            T('touchEnd'); g.wait_for_timeout(700)
        drag('.t[data-id="Fire"]', '.t[data-id="Air"]'); ok('drag mix', g.evaluate("!!__game.S.got.Smoke"))
        g.evaluate("Object.assign(__game.S.vis[1],{tag:'warm',any:null,want:null})"); drag('.t[data-id="Fire"]', '.v >> nth=1'); ok('drag sale', g.evaluate("__game.S.sales===1")); g.wait_for_timeout(1700)
        g.evaluate("__game.S.coins=500"); g.tap('#nBoat'); g.wait_for_timeout(400); g.tap('[data-buy]'); g.wait_for_timeout(1300); g.tap('#reveal'); g.wait_for_timeout(500); ok('crate', g.evaluate("!!__game.S.got.Seed"))
        g.evaluate("(()=>{const s=newGame();s.seen.open=1;s.got.Brick=1;s.clue.Brick='craft';s.hint.Brick='Brick';__game.load(s)})()"); g.wait_for_timeout(200)
        g.tap('.t[data-id="Brick"]'); g.wait_for_timeout(300); ok('clue for itself', 'just like it' in g.evaluate("document.querySelector('.tip').textContent")); g.screenshot(path=os.environ['SHOT']) if os.environ.get('SHOT') else None; g.tap('.t[data-id="Brick"]'); g.wait_for_timeout(1500); ok('mixed with itself', g.evaluate("!!__game.S.got.Wall")); g.evaluate("(()=>{const r=document.querySelector('#reveal');if(r.className)r.click()})()"); g.wait_for_timeout(400)
        g.evaluate("(()=>{const s=newGame();s.seen.open=1;['Rain','Wind','Steam','Cloud','Smoke'].forEach(x=>s.got[x]=1);s.clue.Rain='air';__game.load(s)})()"); g.wait_for_timeout(200)
        g.tap('.t[data-id="Rain"]'); g.wait_for_timeout(300); lit = g.evaluate("[...document.querySelectorAll('.t.may')].map(t=>t.dataset.id).sort().join()"); ok('clue rules out its picture', 'Air will not do' in g.evaluate("document.querySelector('.tip').textContent") and lit == 'Cloud,Smoke,Steam,Wind')
        g.tap('.t[data-id="Smoke"]'); g.wait_for_timeout(700); ok('a followed clue is answered', 'Air and Smoke will not do' in g.evaluate("document.querySelector('.tip').textContent")); g.wait_for_timeout(300)
        g.evaluate("(()=>{const s=JSON.parse(JSON.stringify(newGame()));s.seen.open=1;['Paper','Boat','Wolf'].forEach(x=>s.got[x]=1);s.mixes={'Water+Paper':1};s.clue={Paper:'water'};s.hint={Paper:'Water'};__game.load(s)})()"); ok('recipe taken out', g.evaluate("__game.S.got.Boat&&!__game.S.mixes['Water+Paper']&&!__game.S.clue.Paper"))
        g.evaluate("(()=>{const s=newGame();s.seen.open=1;s.got.Ice=1;__game.load(s)})()"); g.wait_for_timeout(200); g.tap('.t[data-id="Fire"]'); g.tap('.t[data-id="Ice"]'); g.wait_for_timeout(700); ok('back to where it came from', 'shouting' in g.evaluate("document.getElementById('msg').textContent") and g.evaluate("__game.S.coins") == 1)
        for n in ('boat', 'book', 'village', 'more', 'win'): g.evaluate(f"__game.show('{n}')"); g.wait_for_timeout(80)
        g.tap('#x'); g.wait_for_timeout(400); r = g.evaluate(MONKEY); print('    ', r)
        ok('random taps', r['things'] == r['tiles'] and r['coins'] == r['shown'] and not r['left'] and not r['scrolled'] and r['people'])
    def cellar():
        # the cellar: the key, the rope, somebody getting something back, and all the way to the end
        skip = """async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms)),s=document.querySelector('#scene');for(let i=0;i<90&&s.className;i++){if(document.querySelector('#app').classList.contains('naming'))document.querySelector('#nMud').click();else s.click();await W(150)}await W(500)}"""
        g.evaluate("(()=>{const s=JSON.parse(JSON.stringify(__game.S));ITEMS.forEach(i=>{if(i.at==='home'&&i.fam!=='lost')s.got[i.id]=1});s.coins=9000;s.ev=null;__game.load(s)})()"); g.wait_for_timeout(300)
        g.evaluate("document.querySelector('.t[data-id=\"Key\"]').click();document.querySelector('#hatch').click()"); g.wait_for_timeout(300); g.evaluate(skip); ok('the key fits', g.evaluate("__game.S.low.open&&!document.querySelector('#cellar').hidden"))
        g.evaluate("document.querySelector('.lt[data-id=\"Viking\"]').click()"); g.wait_for_timeout(200); g.tap('[data-go]'); g.wait_for_timeout(3300); ok('something comes up', g.evaluate("!!__game.S.got['A pillow']")); g.tap('#reveal'); g.wait_for_timeout(300)
        g.evaluate("document.querySelector('.lt[data-id=\"Mountain\"]').click()"); g.wait_for_timeout(200); g.tap('[data-go]'); g.wait_for_timeout(2400); ok('a miss leaves a clue', g.evaluate("Object.keys(__game.S.low.clue).length===1")); g.tap('#up'); g.wait_for_timeout(600)
        g.evaluate("Object.assign(__game.S.vis[0],{p:'ragnar',tag:'warm',any:null,want:null,also:null});__game.draw();document.querySelector('.t[data-id=\"A pillow\"]').click();document.querySelector('.v').click()"); g.wait_for_timeout(2300); ok('given back', g.evaluate("__game.S.back['A pillow']==='ragnar'&&!shelf(__game.S).some(i=>i.id==='A pillow')")); g.tap('#reveal'); g.wait_for_timeout(300)
        g.evaluate("(()=>{const S=__game.S;S.nob=5;S.body='Golem';__game.draw();__game.down()})()"); g.wait_for_timeout(500); g.evaluate("document.querySelector('.lt[data-id=\"Mud\"]').click()"); g.tap('[data-go]'); g.wait_for_timeout(400)
        for _ in range(4): g.evaluate(skip)
        ok('the end', g.evaluate("!!__game.S.end&&document.querySelector('#cellar').hidden")); g.evaluate("__game.show('village')"); g.wait_for_timeout(300); g.tap('#x'); g.wait_for_timeout(300)
    def works():
        # the city: what does not work, the page with holes, the wire and its letters, the exchange, the minutes and the meeting
        wait = lambda ms: g.wait_for_timeout(ms); ev = g.evaluate; click = lambda s: (ev("s=>document.querySelector(s).click()", s), wait(260)); text = lambda s: ev("s=>document.querySelector(s).textContent", s)
        def scenes():
            for _ in range(40):
                if not ev("document.querySelector('#scene').classList.contains('on')"): return
                ev("(performance.now=()=>window.__n=(window.__n||1e12)+1e5,document.querySelector('#scene').click())"); wait(60)
        def shut(): ev("(()=>{const r=document.querySelector('#reveal');if(r.className)r.click()})()"); wait(400)
        ev("(()=>{const S=__game.S;for(const x of ['Electricity','Telephone','Engine','Wire','Switchboard','Socket'])delete S.got[x];S.bench={};S.works={q:{},done:{},next:0,min:0};['Socket','Magnet','Copper','Light bulb','Phone','Loudspeaker','Coffee','Bicycle','Television','Photo','Old record','Paperwork','Blues','Beer','Park','Modern art'].forEach(x=>S.got[x]=1);S.ev=null;S.coins=30000;PEOPLE.forEach(p=>{if(p.at==='city'&&S.folk[p.id])S.folk[p.id].met=1});document.querySelector('#grid').textContent='';__game.draw()})()"); wait(300)
        ok('the city is dark', ev("__game.app.classList.contains('unlit')&&document.querySelectorAll('.t.off').length>1")); n = ev("[__game.S.streak,__game.S.vis.map(v=>v.left).join()].join('|')")
        ev("(()=>{const S=__game.S;Object.assign(S.vis[0],{tag:'light',any:null,want:null,also:null,errand:undefined});__game.draw();document.querySelector('.t[data-id=\"Light bulb\"]').click();document.querySelector('.v').click()})()"); wait(300); ok('nobody buys what does not work', ev("!__game.S.sold['Light bulb']") and ev("[__game.S.streak,__game.S.vis.map(v=>v.left).join()].join('|')") == n); ev("document.querySelector('#w0').click()"); wait(1500)
        click('#alone'); click('[data-wpage]'); [click(f'[data-wput="{x}"]') for x in ('Bicycle', 'Magnet', 'Copper')]; click('[data-wtry]'); ok('a wrong idea gives a little light', 'pedalled' in text('#wsay') and ev("document.querySelectorAll('.leafy .slots button').length===2"))
        click('[data-wput="Steam engine"]'); click('[data-wtry]'); ok('the first evening', ev("document.querySelector('#scene').classList.contains('on')")); scenes(); wait(300); shut(); wait(500); ok('everything starts', ev("!!__game.S.got.Electricity&&!__game.app.classList.contains('unlit')&&!asleep(__game.S,'Light bulb')&&!!__game.S.ev"))
        ev("__game.S.got.Wire=1"); give = {'street': ('Light bulb', None), 'block': ('Bicycle', None), 'square': ('Old record', None), 'offices': ('Coffee', None), 'park': ('Park', None), 'hall': ('Paperwork', None)}
        click('#alone')
        for q, (x, _) in give.items():
            if ev("pull(__game.S)"): ok('it blinks', q == 'park' and ev("!document.querySelector('[data-wlay]')")); click('[data-wdark="square"]'); ok('somebody has the dark hour', ev("__game.S.works.dark==='square'") and 'square' in text('#wsay'))
            click('[data-wlay]'); wait(500); click(f'[data-wgive={q}]'); click('[data-wthis="Asphalt"]'); assert ev("q=>state(__game.S,q)==='open'", q); click(f'[data-wthis="{x}"]')
            if q != 'hall':
                ev("()=>{__game.S.turn+=9;__game.show('works')}"); wait(150); click(f'[data-wgive={q}]'); m = ev("q=>{const t=bad(__game.S,q)[0],i=ITEMS.find(i=>i.at==='city'&&i.fam!=='lost'&&i.tags.includes(t)&&!asleep(__game.S,i.id));__game.S.got[i.id]=1;__game.show('give',q);return i.id}", q); click(f'[data-wthis="{m}"]')
            assert ev("q=>state(__game.S,q)==='well'", q), q
        ok('six parts of the city have light, and are well', ev("lit(__game.S)===6")); click('[data-wdoor]'); scenes(); wait(300); ok('the meeting', ev("__game.S.works.met===1"))
        click('#alone'); click('[data-whome]'); scenes(); wait(300); ok('a wire home', ev("__game.S.works.home===1&&__game.S.coins<30000"))
        click('#alone'); [click(f'[data-wput="{x}"]') if x else click('[data-wpage="Phone"]') for x in ('', 'Wire', 'Loudspeaker', 'Gossip')]; click('[data-wtry]'); shut(); scenes(); wait(500); ok('the telephone, and what lay under the stones', ev("!!__game.S.got.Telephone&&!!__game.S.seen.poster"))
        ev("__game.S.got.Switchboard=1"); click('#alone'); click('[data-wboard]'); scenes(); wait(300); ok('somebody rings from home', ev("__game.S.works.first===1&&!__game.S.works.call")); ev("__game.S.turn+=4"); click('#alone'); click('[data-wboard]')
        f, t = ev("(()=>{const c=PLACE.city.CALLS.find(c=>c.id===__game.S.works.call);return [c.from,Object.keys(c.ok)[0]]})()"); click('[data-wto=nobody]'); ok('nobody is there', ev("__game.S.works.none===1") and 'nobody there' in text('#wsay')); click(f'[data-wto={t}]'); ok('two people are put through', ev("Object.keys(__game.S.works.done).length===1")); click('[data-wcord]'); shut(); ok('and something came of it', ev("!!__game.S.got.Timetable"))
        for n in range(4): ev("(()=>{const S=__game.S;__game.hide();S.got.Form=1;Object.assign(S.vis[0],{p:'inspector',tag:'',any:PLACE.city.RARE.any,odd:1,want:null,also:null,errand:undefined,left:7});__game.draw();document.querySelector('.t[data-id=Form]').click();document.querySelector('.v').click()})()"); wait(2300)
        ok('the inspector leaves his papers', ev("__game.S.works.min===4&&__game.S.works.unread===1")); click('#alone'); click('[data-wleaf]'); ok('the minutes', 'on the lid' in text('#body') and ev("!__game.S.works.unread")); ev("__game.hide()"); wait(300)
    def away(to):
        # another harbour: the rope, the trunk, the way to make something out of one thing, and the closed shop to the end
        wait = lambda ms: g.wait_for_timeout(ms)
        def scenes():
            for i in range(60):
                if not g.evaluate("document.querySelector('#scene').classList.contains('on')"): return
                g.evaluate("(performance.now=()=>window.__n=(window.__n||1e12)+1e5,document.querySelector('#scene').click())"); wait(60)
        g.goto(url + '?everywhere'); wait(500)
        frm = g.evaluate(f"PLACE['{to}'].TOW.from")
        g.evaluate(f"""()=>{{const s=newGame();s.seen.open=1;__game.load(s);const S=__game.S;S.tow=['home','city','sea','night'].slice(0,['home','city','sea','night'].indexOf('{to}'));if('{frm}'!=='home')travel(S,'{frm}');
          PLACE['{frm}'].START.concat(ITEMS.filter(i=>i.at==='{frm}'&&i.fam!=='lost').slice(0,100).map(i=>i.id)).forEach(x=>S.got[x]=1);S.end=1;S.got['Steam engine']=1;fix(S);S.coins=9000;S.sales=20;document.querySelector('#grid').textContent='';document.querySelector('#shut').hidden=true;__game.app.classList.remove('shutting');__game.draw()}}"""); wait(300)
        g.evaluate("__game.show('boat')"); wait(350); g.tap('[data-tow]'); wait(300); g.locator('.bk [data-take]').nth(4).tap(); g.locator('.bk [data-take]').nth(9).tap(); ok('two things in the trunk', g.evaluate("__game.S.trunk.length===2")); g.tap('[data-go]'); wait(500); scenes(); wait(900)
        ok('towed to ' + to, g.evaluate(f"__game.S.place==='{to}'&&__game.S.coins<30&&document.querySelectorAll('#grid .t').length===6+INVENT.filter(x=>along(__game.S,x)).length")); ok('the old place is kept', g.evaluate(f"__game.S.at['{frm}'].coins>5000"))
        g.evaluate("(()=>{const t=[...document.querySelectorAll('#grid .t')],h=t.find(x=>BY[x.dataset.id].at!==__game.S.place),n=t.find(x=>BY[x.dataset.id].at===__game.S.place);h.click();n.click()})()"); wait(300); ok('strangers do not mix', g.evaluate("Object.keys(__game.S.mixes).length===0"))
        g.evaluate(f"""()=>{{const S=__game.S;PLACE['{to}'].THINGS.filter(i=>i.fam!=='lost').slice(0,70).forEach(i=>{{if(!Object.values(ONE).flat().includes(i.id))S.got[i.id]=1}});Object.keys(PLACE['{to}'].ONE).slice(0,3).forEach(x=>S.got[x]=1);fix(S);S.coins=3000;S.vis.forEach(v=>{{v.any=v.want=null}});document.querySelector('#grid').textContent='';__game.draw()}}"""); wait(300)
        x = g.evaluate(f"Object.keys(PLACE['{to}'].ONE).find(x=>__game.S.got[x]&&itches(__game.S,x))"); y = g.evaluate(f"ONE[{x!r}][0]"); tile = lambda t: f'.t[data-id="{t}"]'
        if to == 'night': g.evaluate("document.querySelector('#alone').click()"); wait(500); ok('the lamp is down', g.evaluate("__game.app.classList.contains('dim')")); g.evaluate(f"document.querySelector('{tile(x)}').click()".replace(tile(x), tile(x).replace("'", "\\'"))); wait(1700)
        else:
            g.evaluate(f"document.querySelector('{tile(x)}').click()".replace(tile(x), tile(x).replace("'", "\\'"))); wait(150); g.evaluate("document.querySelector('#alone').click()"); wait(1500)
            if to == 'sea': ok('the net is out', g.evaluate("__game.S.net.left>0")); g.evaluate("__game.S.net.left=0;__game.draw();document.querySelector('#alone').click()"); wait(1200)
        ok('one thing alone', g.evaluate("y=>!!__game.S.got[y]", y)); wait(1000); g.evaluate("(()=>{const r=document.querySelector('#reveal');if(r.className)r.click()})()"); wait(400); g.evaluate("__game.app.classList.contains('dim')&&document.querySelector('#alone').click()")
        if to == 'city': works()
        # the closed shop, all of its steps
        g.evaluate("document.querySelector('#across').click()"); wait(400); ok('the closed shop', g.evaluate("!document.querySelector('#door').hidden")); g.evaluate("document.querySelector('[data-more]').click()"); wait(100); g.evaluate("document.querySelector('#door [data-home]').click()"); wait(500)
        n = g.evaluate(f"PLACE['{to}'].ACROSS.steps.forEach(s=>{{s.when=()=>true;if(s.ms)s.ms=1800}}),PLACE['{to}'].ACROSS.steps.length")
        for k in range(n):
            st = g.evaluate(f"(()=>{{const s=PLACE['{to}'].ACROSS.steps[{k}];return [s.touch||'',(s.any||[])[0]||'',s.rounds||[]]}})()")
            if st[1]: g.evaluate("x=>{const S=__game.S;if(BY[x].at!==S.place)S.trunk=[x];else S.got[x]=1;__game.draw();document.querySelector('.t[data-id=\"'+x+'\"]').click()}", st[1])
            g.evaluate("document.querySelector('#across').click()"); wait(350)
            if st[1]: g.evaluate("document.querySelector('[data-leave]').click()"); wait(300)
            else:
                g.evaluate("document.querySelector('[data-touch]').click()"); wait(300); m = g.mouse
                if st[0] == 'wipe':
                    bx = g.locator('#pane').bounding_box()
                    for r in range(9): m.move(bx['x'] + 4, bx['y'] + bx['height'] * (r + .5) / 9); m.down(); m.move(bx['x'] + bx['width'] - 4, bx['y'] + bx['height'] * (r + .5) / 9, steps=8); m.up()
                    wait(700); b = g.locator('.palm').bounding_box(); m.move(b['x'] + b['width'] / 2, b['y'] + b['height'] / 2); m.down(); wait(3500); m.up()
                elif st[0] == 'signal':
                    for rd in st[2]:
                        while g.evaluate("document.querySelector('.lampkey').disabled"): wait(80)
                        b = g.locator('.lampkey').bounding_box(); m.move(b['x'] + b['width'] / 2, b['y'] + b['height'] / 2)
                        for q in rd: m.down(); wait(430 if q else 80); m.up(); wait(90)
                        wait(200)
                    wait(1100)
                else: wait(2600)
            ok(f'step {k + 1} across the street', g.evaluate(f"(__game.S.sib['{to}']||0)==={k + 1}"))
            if k < n - 1: g.evaluate("document.querySelector('#door [data-home]').click()"); wait(500)
        wait(900); scenes(); wait(500); ok('somebody has come out', g.evaluate("kin(__game.S).length===1&&document.querySelector('#across').classList.contains('open')"))
        for q in ('boat', 'book', 'village', 'more', 'win'): g.evaluate(f"__game.show('{q}')"); wait(80)
        g.evaluate("__game.hide()"); g.evaluate("__game.show('boat')"); wait(200); g.evaluate("document.querySelector('[data-pack=\"home\"]').click()"); wait(200); g.evaluate("document.querySelector('[data-go]').click()"); wait(400); scenes(); wait(900); ok('back home', g.evaluate("__game.S.place==='home'&&!!__game.S.got.Earth"))
    def yard():
        # the pit, the bench and the road, and that nobody meets them before they are painted
        wait = lambda ms: g.wait_for_timeout(ms); ev = g.evaluate; own = "Object.keys(R).filter(k=>BY[R[k]].own||k.split('+').some(x=>BY[x].own)).length"
        ok('closed until it is painted', ev("!!SHEETOF.finds") or ev(f"{own}===0&&!yard(__game.S)&&document.querySelector('#alone').hidden"))
        g.goto(url); wait(500)
        if g.locator('#shut').is_visible(): g.tap('#shut'); wait(1300)
        ev("""(()=>{const s=newGame();s.seen.open=1;s.sales=30;s.coins=900;['Iron','Museum','Map','Paper','House','Book','Glass','Glasses','Window','Lightning','Bread','Oven','Dough','Wool','Blanket'].forEach(x=>s.got[x]=1);['ragnar','viggo'].forEach(x=>s.folk[x]={bag:['Fire'],love:0,hate:0,next:null,met:1,step:0,rest:0});__game.load(s)})()"""); wait(300)
        ev("(()=>{for(const x of ['Earth','Iron'])document.querySelector('.t[data-id=\"'+x+'\"]').click()})()"); wait(2200); ev("document.querySelector('#reveal').click()"); wait(300); ok('a spade can be made', ev("__game.S.got.Spade===1&&__game.S.how.Spade[0]==='m'"))
        g.tap('#alone', force=True); wait(500); g.tap('[data-pit]'); wait(700); ok('the hole opens', ev("!document.querySelector('#pit').hidden&&__game.S.pit.hole.length>0"))
        cd = g.context.new_cdp_session(g); r = g.locator('#phold').bounding_box(); X, Y = r['x'] + 40, r['y'] + 30
        def hold(ms): cd.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': [{'x': X, 'y': Y}]}); wait(ms); cd.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []}); wait(60)
        ev("(()=>{const S=__game.S;S.pit.hole[0].d=4;S.pit.hole[0].x='Glass pear'})()"); n = ev('__game.S.coins')
        for _ in range(60):
            if ev("!!__game.S.got['Glass pear']"): break
            hold(110)
        ok('stopping in time brings it up', ev("__game.S.how['Glass pear'][0]") == 'd'); ok('digging costs', ev('S=>__game.S.pit.at>2') and ev('__game.S.coins') != n); wait(800); g.tap('#reveal'); wait(300)
        hold(7000); ok('holding on goes through things', ev("Object.keys(__game.S.pit.known).length>0||!__game.S.pit.hole.some(h=>!h.gone)")); g.tap('#pup'); wait(450); ok('up again', ev("document.querySelector('#pit').hidden"))
        ev("(()=>{const s=JSON.parse(JSON.stringify(__game.S));s.got['Flat black stone']=1;s.coins=900;__game.load(s)})()"); wait(200); g.tap('#alone'); wait(450); g.tap('[data-lay="Flat black stone"]'); wait(350)
        def try3(*l): ev("l=>{l.forEach(x=>document.querySelector('.bk [data-put=\"'+x+'\"]').click());document.querySelector('[data-study]').click()}", list(l)); wait(300)
        try3('Bread', 'Oven', 'Dough'); ok('a wrong idea is an idea', ev("!__game.S.got.Lens&&document.querySelector('#bsay').textContent.length>10")); try3('Glass', 'Window', 'Glasses'); wait(700); ok('the bench works it out', ev("__game.S.how.Lens[0]") == 'r'); g.tap('#reveal'); wait(300)
        g.tap('#alone', force=True); wait(450); ev("document.querySelector('[data-send=ragnar]').click()"); wait(250); ev("document.querySelector('[data-bag=\"Blanket\"]').click()"); wait(400); ok('somebody has gone', ev("__game.S.trip.who") == 'ragnar')
        ev("(()=>{__game.S.trip.left=0;__game.on.floor()})()"); wait(100); g.tap('#alone', force=True); wait(450); ev("document.querySelector('[data-back]').click()"); wait(700); ok('and come home', ev("!__game.S.trip&&(__game.S.how['Broken door']||'')[0]") == 'x')
        for _ in range(4): ok('he tells it, with a picture', ev("document.querySelector('#scene').classList.contains('wide')")) if _ == 0 else None; wait(1700); g.tap('#scene')
        wait(700); g.tap('#reveal'); wait(300)
        n = ev("JSON.stringify(__game.S.vis.map(v=>v.left))"); ev("(()=>{for(const x of ['Glass pear','Lightning'])document.querySelector('.t[data-id=\"'+x+'\"]').click()})()"); wait(500); ok('some pairs only make you wonder', ev("document.querySelector('#msg').textContent.includes('earring')") and ev("JSON.stringify(__game.S.vis.map(v=>v.left))") == n)
    def shelf():
        # folding the shop away, keeping a thing in the tray, and picking up again what did nothing
        wait = g.wait_for_timeout; ev = g.evaluate; click = lambda x: ev("x=>document.querySelector('.t[data-id=\"'+x+'\"]').click()", x); shut = lambda: (ev("(()=>{const r=document.querySelector('#reveal');if(r.className)r.click()})()"), wait(300))
        view = "(()=>{const s=document.querySelector('#shelf').getBoundingClientRect();return [...document.querySelectorAll('.t')].filter(t=>{const b=t.getBoundingClientRect();return b.top>=s.top-2&&b.bottom<=s.bottom+2}).length})()"
        ev("""()=>{const s=newGame();s.seen.open=1;__game.load(s);const S=__game.S;ITEMS.filter(i=>i.at==='home'&&i.fam!=='lost').slice(0,70).forEach(i=>S.got[i.id]=1);fix(S);S.sales=20;S.coins=300;document.querySelector('#grid').textContent='';document.querySelector('#shut').hidden=true;__game.app.classList.remove('shutting');__game.draw()}"""); wait(300)
        n = ev(view); g.tap('#fold'); wait(500); ok('folding shows more', ev(view) >= n * 1.5)
        g.locator('.t').nth(0).tap(); wait(300); a = ev('__game.sel'); dud = "a=>shelf(__game.S).find(i=>i.id!==a&&!R[key(a,i.id)]&&left(__game.S,i.id)[1]&&!__game.S.tried[key(a,i.id)]).id"
        x = ev(dud, a); click(x); wait(1100); ok('both stay in sight', ev("document.querySelector('#wells').classList.contains('ghost')&&!__game.sel")); g.tap('#w0'); wait(300); ok('picked up from the tray', ev('__game.sel') == a)
        g.tap('#keep'); wait(250); ok('what was tried waits below', ev("""x=>!!(document.querySelector('.rule').compareDocumentPosition(document.querySelector('.t[data-id="'+x+'"]'))&4)""", x))
        for _ in range(2): click(ev(dud, a)); wait(950)
        ok('kept after a miss', ev('__game.sel') == a); y = ev("a=>shelf(__game.S).find(i=>R[key(a,i.id)]&&!__game.S.got[R[key(a,i.id)]]).id", a); n = ev('count(__game.S)'); click(y); wait(2100); shut()
        ok('a hit while kept', ev('count(__game.S)') == n + 1 and ev("a=>__game.sel===a||!left(__game.S,a)[1]", a))
        ev("()=>{const S=__game.S,o=openMixes(S).slice(0,2);window.__o=o.map(k=>R[k]);for(const k of o){const [p,q]=k.split('+');if(__game.sel)document.querySelector('#w0').click();for(const x of [p,q])document.querySelector('.t[data-id=\"'+x+'\"]').click()}}"); wait(900); ok('quick taps lose nothing', ev("__o.every(x=>__game.S.got[x]&&document.querySelector('.t[data-id=\"'+x+'\"]'))")); shut()
        ev("()=>{const S=__game.S;Object.assign(S.vis[1],{left:5,text:'Somebody new said this.',tag:'warm',want:null,any:null,also:null,back:null});__game.reset();__game.showOut(null);__game.wells();__game.draw()}"); wait(150); ok('a new request shows', ev("document.querySelectorAll('.v')[1].classList.contains('unread')"))
        g.locator('.v').nth(1).tap(); wait(200); ok('the first tap reads it out', ev("document.querySelector('#msg').textContent.includes('Somebody new said this.')")); click(ev("shelf(__game.S).find(i=>i.tags.includes('warm')).id")); wait(250); n = ev('__game.S.sales'); g.locator('.v').nth(1).tap(); wait(2300); ok('sold while folded', ev('__game.S.sales') == n + 1)
        ev("""()=>{const s=document.querySelector('#stall'),T=y=>new Touch({identifier:1,target:s,clientX:200,clientY:y});s.dispatchEvent(new TouchEvent('touchstart',{touches:[T(20)],changedTouches:[T(20)],bubbles:true}));s.dispatchEvent(new TouchEvent('touchend',{touches:[],changedTouches:[T(80)],bubbles:true}))}"""); wait(450); ok('pulled down again', not ev("__game.app.classList.contains('fold')"))
    def calm():
        # nothing shows up by itself. A grown shop with everything in it is left alone for half an hour, and then used
        q = b.new_context(viewport={'width': 390, 'height': 760}, has_touch=True, is_mobile=True).new_page(); q.on('pageerror', lambda e: errs.append(str(e))); q.clock.install(); q.goto(url); q.clock.run_for(600)
        q.evaluate("""()=>{const s=newGame();s.seen={open:1};s.sales=400;s.coins=900;s.misses=300;s.low.open=1;ITEMS.filter(i=>i.at==='home'&&i.fam!=='lost').forEach(i=>s.got[i.id]=1);s.bench={'Flat black stone':1,'Glass pear':1};s.sold['Glass pear']=1;['holm','old','magnus','birte','viggo'].forEach(x=>s.folk[x]={bag:['Fire'],love:0,hate:0,next:null,met:1,step:3,rest:0});__game.load(fix(s));document.querySelector('#shut').hidden=true;__game.app.classList.remove('shutting');__game.save()}"""); q.clock.run_for(3000)
        q.evaluate("""()=>{window.moved=[];new MutationObserver(l=>l.forEach(m=>moved.push((m.target.id||m.target.className||m.target.nodeName)+' '+m.type+' '+(m.attributeName||'')))).observe(document.body,{subtree:true,childList:true,attributes:true,characterData:true})}""")
        for _ in range(30): q.clock.run_for(60000)
        n = q.evaluate('moved'); print('    ', n[:6]) if n else None; ok('nothing shows up by itself', not n)
        ok('the book has a dot', q.evaluate("document.querySelector('#nBook').classList.contains('dot')")); q.evaluate("document.querySelector('#nBook').click()"); q.clock.run_for(600)
        ok('and says why', q.evaluate("document.querySelector('#body').textContent.startsWith('Just written down')&&!document.querySelector('#nBook').classList.contains('dot')")); q.evaluate("__game.hide()"); q.clock.run_for(600)
        q.evaluate("()=>{const S=__game.S;Object.assign(S.vis[0],{p:'holm',tag:'warm',left:7,any:null,want:null,also:null,back:null,errand:undefined});__game.draw();document.querySelector('.t[data-id=\"Blanket\"]').click();document.querySelectorAll('.v')[0].click()}"); q.clock.run_for(900)
        ok('the doctor says it when he has bought something', q.evaluate("document.querySelector('#msg').textContent").find('RSI') > 0 and not q.evaluate("document.querySelector('#reveal').className"))
        q.evaluate("document.querySelector('#nPlace').click()"); q.clock.run_for(600); T = "document.querySelector('[data-v=\"#mill\"] span').click(),document.querySelector('#viewsay').textContent"; a, b2 = q.evaluate(T), q.evaluate(T); ok('a new building is news once', 'yesterday' in a and a != b2)
        n = q.evaluate('__game.S.coins'); q.evaluate("document.querySelector('[data-v=Goose] span').click()"); ok('the goose takes a coin when you go near it', q.evaluate('__game.S.coins') == n - 1); q.context.close()
    if PART in ('city', 'sea', 'night'): away(PART)
    if PART in ('', 'calm'): calm()
    if PART in ('', 'shop'): upstairs()
    if PART in ('', 'shelf'): shelf()
    if PART in ('', 'cellar'): cellar()
    if PART in ('', 'yard'): yard()
    n = g.evaluate("count(__game.S)"); g.reload(); g.wait_for_timeout(500); ok('save survives reload', g.evaluate("count(__game.S)") == n); ok('no script errors', not errs)
