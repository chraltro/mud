"""Plays the game in a phone-sized Chromium. pip install playwright && playwright install chromium; python3 tests/play.py
Covers: the shutters, an old save, tapping, dragging, selling, opening a crate, every page, 500 fast random taps, and the cellar to the end.
`play.py thumb` and `small` keep an eye on what has been wrong once, at sea and in the night.
`play.py shop`, `shelf`, `cellar`, `yard` and `calm` run one part each, so they can run side by side.
`play.py last`, `stones`, `chairs`, `push`, `taps`, `five`, `room` and `eyes` are the last hours, with a shop from tools/last.js for each step of the way.
Set CHROMIUM to a browser binary if Playwright has none of its own."""
import time, functools, http.server, json, math, os, subprocess, sys, tempfile, threading
from playwright.sync_api import sync_playwright
AWAY = {'city': 'city', 'sea': 'sea', 'paper': 'sea', 'cable': 'sea', 'debt': 'sea', 'night': 'night', 'street': 'night', 'sky': 'night', 'ring': 'night', 'thumb': 'sea', 'small': 'night'}
PART = (sys.argv + [''])[1] # shop, shelf, cellar, yard, calm, all five, or one of the other places: city, sea, night
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=ROOT)); threading.Thread(target=srv.serve_forever, daemon=True).start()
# text that cannot be told from what it stands on. Where a picture lies in between it is left out: that has to be looked at
READ = """()=>{const N=c=>{const m=c.match(/[\\d.]+/g).map(Number);return[m[0],m[1],m[2],m[3]===undefined?1:m[3]]},L=c=>{const f=c.slice(0,3).map(v=>(v/=255)<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*f[0]+.7152*f[1]+.0722*f[2]},bad=new Set();
 const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);while(w.nextNode()){const n=w.currentNode,s=n.textContent.trim(),e=n.parentElement;if(!s||!e||/SCRIPT|STYLE/.test(e.tagName))continue;const r=e.getBoundingClientRect();if(!r.width||!r.height||r.bottom<0||r.top>innerHeight)continue;
  let o=1,seen=1;for(let x=e;x;x=x.parentElement){const c=getComputedStyle(x);if(c.visibility==='hidden'||c.display==='none')seen=0;o*=+c.opacity}if(!seen||o<.5)continue;
  const at=document.elementFromPoint(Math.min(innerWidth-1,Math.max(0,r.left+r.width/2)),Math.min(innerHeight-1,Math.max(0,r.top+r.height/2)));if(at&&!(e.contains(at)||at.contains(e)))continue;
  let bg=null;for(let x=e;x;x=x.parentElement){const c=getComputedStyle(x),q=N(c.backgroundColor);if(q[3]>.85){bg=q;break}if(c.backgroundImage!=='none'||q[3]>.15)break}if(!bg)continue;
  const f=N(getComputedStyle(e).color),a=L(f),z=L(bg),k=(Math.max(a,z)+.05)/(Math.min(a,z)+.05);if(k<(e.closest('#sheet')?4.5:3))bad.add(k.toFixed(1)+' '+(e.className||e.tagName)+': '+s.slice(0,40))}
 return[...bad]}"""
MONKEY = """async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms)),p=a=>a[Math.random()*a.length|0],$=s=>document.querySelector(s);
 for(let n=0;n<500;n++){const S=__game.S,q=Math.random();if($('#reveal').className)$('#reveal').click();
  if(q<.6){const o=openMixes(S);if(o.length&&Math.random()<.45){for(const x of p(o).split('+')){const t=$(`.t[data-id="${x}"]`);if(t)t.click();await W(p([0,20,200]))}}else p([...document.querySelectorAll('.t')]).click()}
  else if(q<.85)p([...document.querySelectorAll('.v')]).click();
  else if(q<.9){const t=$('.tip');t&&t.click()}
  else if(q<.94){$('#nBoat').click();const c=$('[data-buy]:not([disabled])')||$('[data-rumour]:not([disabled])');(c||$('#x')).click()}
  else{const o=$('#out');if(!o.hidden)o.click();$('#fams button').click()}
  await W(p([0,15,60,100]))}
 await W(5400);for(let i=0;i<9&&$('#reveal').className;i++){$('#reveal').click();await W(900)}$('#fams button').click();const S=__game.S;
 return{things:count(S),tiles:document.querySelectorAll('.t').length,coins:S.coins,shown:+$('#purse').lastChild.textContent,left:document.querySelectorAll('.fly,.spark').length,scrolled:$('#app').scrollTop+document.scrollingElement.scrollTop,people:[...document.querySelectorAll('.v')].every((v,i)=>v.dataset.p===S.vis[i].p+S.vis[i].tag),sales:S.sales}}"""
# ---------- the last hours. Eight parts: `last` goes as far as the call, `stones` as far as the two of them, `chairs` is No, `push` is the fourteen seconds, `taps` is the same without a press, `five` is the five minutes and what is under them, `room` is about small screens, `eyes` about reading. They need helper.js and cord.js as well, so they have pages of their own
HOUR = ('last', 'tow', 'stones', 'chairs', 'push', 'taps', 'five', 'room', 'eyes'); url = f'http://127.0.0.1:{srv.server_port}/'
def places(page): # the places that are not in index.html yet are put in on the way
    for tail, before in (('', 'finds.js'), ('-asks', 'engine.js')):
        for p in ('city', 'sea', 'night'):
            if f'src="{p}{tail}.js' not in page: page = page.replace(f'<script src="{before}', f'<script src="{p}{tail}.js"></script><script src="{before}')
    return page
def with_all():
    page = open(os.path.join(ROOT, 'index.html')).read(); has = lambda f: f'"{f}' in page
    page = places(page)
    if not has('helper.js'): page = page.replace('<script src="engine.js', '<script src="helper.js"></script><script src="engine.js')
    if not has('cord.js'): i = page.index('</script>', page.index('<script src="paper.js')) + 9; page = page[:i] + '<script src="cord.js"></script>' + page[i:]
    return page if has('cord.css') else page.replace('<link rel="stylesheet" href="wide.css', '<link rel="stylesheet" href="cord.css"><link rel="stylesheet" href="wide.css')
def hour(b, part):
    bad = []; page = with_all(); saves = {}
    def save(n): saves[n] = saves.get(n) or subprocess.run(['node', os.path.join(ROOT, 'tools', 'last.js'), '--save', n], capture_output=True, text=True, check=True).stdout.strip(); return saves[n]
    def fresh(stage, w=390, h=760, back=0, **how):
        c = b.new_context(viewport={'width': w, 'height': h}, has_touch=True, is_mobile=True, service_workers='block', **how); g = c.new_page(); g.set_default_timeout(6000); g.on('pageerror', lambda e: bad.append(str(e)))
        g.route(lambda u: u.split('?')[0] == url, lambda r: r.fulfill(body=page, content_type='text/html')); s = json.loads(save(stage))
        if back: s['wait'] = int(time.time() * 1000) - back
        g.goto(url); g.evaluate("s=>localStorage.setItem('mud-and-sundry',s)", json.dumps(s)); g.goto(url); g.wait_for_timeout(600); return g
    def ok(name, v, g=None): print('ok  ' if v else 'FAIL', name, '' if v else bad); g and not v and g.screenshot(path=os.path.join(tempfile.gettempdir(), 'fail.png')); assert v, name
    step = lambda g: g.evaluate("HELPER.stage(__game.S)"); tray = lambda g: g.evaluate("document.querySelector('#msg').innerText"); mode = lambda g: g.evaluate("__game.cord.mode"); staged = lambda g: g.evaluate("__game.staged")
    tile = lambda g, x, n=0: g.evaluate("([x,n])=>[...document.querySelectorAll('.t')].filter(t=>t.dataset.id===x)[n].click()", [x, n])
    def finger(g, sel, at=(.5, .5)):
        cd = getattr(g, 'cd', None) or g.context.new_cdp_session(g); g.cd = cd; r = g.locator(sel).first.bounding_box(); p = [{'x': r['x'] + r['width'] * at[0], 'y': r['y'] + r['height'] * at[1]}]
        cd.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': p}); return lambda: cd.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []})
    def hold(g, sel, ms, at=(.5, .5)): up = finger(g, sel, at); g.wait_for_timeout(ms); up()
    def tell(g, most=200): # taps a story through, and gives back all it said
        said = []
        for _ in range(most):
            if not staged(g): break
            t = g.evaluate("document.querySelector('#scene').innerText"); t in said or said.append(t); g.evaluate("document.querySelector('.salt')?0:document.querySelector('#scene').click()"); g.wait_for_timeout(230)
            if g.evaluate("!!document.querySelector('.salt')"): break
        g.wait_for_timeout(560) # it fades, and until it has gone it is in the way of the thumb
        return ' | '.join(said)
    looks_away = "h=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>h});Object.defineProperty(document,'visibilityState',{configurable:true,get:()=>h?'hidden':'visible'});document.dispatchEvent(new Event('visibilitychange'));if(h)dispatchEvent(new Event('blur'))}"
    later = lambda g, ms: g.evaluate("ms=>{const S=__game.S;S.wait-=ms;__game.save()}", ms) # as if that much more time had gone by on the phone
    clean = lambda: ok('no script errors', not bad)

    def story():
        # one chair left. A right thing stays, and it costs once
        g = fresh('chair'); g.evaluate("()=>{__game.S.trunk=[HELP.MAKE.holes[0].any[0],HELP.MAKE.holes[1].any[0]];__game.S.coins=3000;__game.save()}"); g.tap('#alone'); g.wait_for_timeout(500); g.locator('#sgo button', has_text='chair').tap(); g.wait_for_timeout(400); ok('four holes', g.locator('[data-hole]').count() == 4)
        put = "l=>{for(const i of l){const x=HELP.MAKE.holes[i].any[0],h=document.querySelector(`[data-hole=\"${i}\"]`);h.disabled||h.click();document.querySelector(`[data-hold=\"${x}\"]`).click()}document.querySelector('[data-chair]').click()}"
        g.evaluate(put, [0, 1]); g.wait_for_timeout(300); ok('two are right and stay, and nothing is paid', g.locator('.holes .got').count() == 2 and g.evaluate("__game.S.coins") >= 3000); g.evaluate("()=>{__game.S.trunk=[HELP.MAKE.holes[2].any[0]];__game.S.got[HELP.MAKE.holes[3].any[0]]=1;__game.show('make')}"); g.wait_for_timeout(200); g.evaluate(put, [2, 3]); g.wait_for_timeout(500)
        said = tell(g); ok('it wakes and says hello', '"Hello," it says' in said and 'Relief here' in said and 1800 <= g.evaluate("__game.S.coins") < 2100); ok('the bulb and its cord hang in the shop', g.evaluate("!document.querySelector('#bulb').hidden&&!document.querySelector('#cord').hidden")); g.context.close()
        # what it does: points, hands over, does. Held it does the rest
        g = fresh('on'); streak = g.evaluate("__game.S.run||0"); g.tap('#bulb'); g.wait_for_timeout(400); ok('first it points', g.locator('.t.lit').count() > 0); g.evaluate("()=>{__game.S.help.did=5;__game.drop()}"); g.tap('#bulb'); g.wait_for_timeout(300); ok('then it hands them over', g.locator('[data-try]').count() == 1)
        g.evaluate("()=>{__game.S.help.did=8;__game.drop()}"); n = g.evaluate("count(__game.S)"); g.tap('#bulb'); g.wait_for_timeout(500); ok('then it does it', g.evaluate("count(__game.S)") == n + 1); hold(g, '#bulb', 700); g.wait_for_timeout(200); ok('held for the first time it asks', g.locator('[data-c=go]').count() == 1); g.tap('[data-c=go]'); g.wait_for_timeout(150); n = g.evaluate("count(__game.S)"); hold(g, '#bulb', 2800); g.wait_for_timeout(100); m = g.evaluate("count(__game.S)"); ok('then it goes on for as long as it is held', 3 <= m - n <= 8); g.wait_for_timeout(1200); ok('and stops when it is let go', g.evaluate("count(__game.S)") == m)
        i = g.evaluate("__game.S.vis.findIndex(v=>v&&!v.want&&v.tag)"); c = g.evaluate("__game.S.coins"); g.locator('.v').nth(i).tap(); g.wait_for_timeout(500); ok('a customer is seen to', g.evaluate("__game.S.coins") > c); g.wait_for_timeout(2600)
        g.evaluate("()=>{__game.S.help.did=9;__game.S.help.n=30;__game.save();__game.draw()}"); ok('it has something to say', 'dot' in g.evaluate("document.querySelector('#cord').className")); g.tap('#cord'); g.wait_for_timeout(400); g.tap('[data-c=pull]'); g.wait_for_timeout(2600); ok('and goes dark', g.evaluate("!HELPER.on(__game.S)") and g.locator('#bulb.off').count() == 1); clean(); g.context.close()
        # the table. Salt's clock with a finger
        g = fresh('cup', color_scheme='dark'); g.evaluate("()=>{travel(__game.S,'home',[]);const S=__game.S;for(let i=0;i<300&&!S.vis.some(v=>v&&v.want==='@table');i++){S.vis[i%3]=null;S.vis[i%3]=visitor(S)}__game.load(S)}"); g.wait_for_timeout(500); at = lambda: g.evaluate("__game.S.vis.findIndex(v=>v&&v.want==='@table')")
        for _ in range(2): g.locator('.v').nth(at()).tap(); g.wait_for_timeout(450)
        ok('he asks, and then they sit down', staged(g)); tell(g); ok('there is a clock on the cloth', g.locator('.salt').count() == 1); r = g.locator('.salt').bounding_box(); mark = lambda n: (r['x'] + r['width'] * (.06 + .7 * math.sin(math.radians(n * 6))), r['y'] + r['height'] * (.94 - .7 * math.cos(math.radians(n * 6))))
        g.touchscreen.tap(*mark(7)); g.wait_for_timeout(300); p = "document.querySelector('#scene p').textContent"; ok('seven is wrong', g.evaluate(p) == g.evaluate("HELP.CLOCK.marks[7]")); r = g.locator('.salt').bounding_box(); g.touchscreen.tap(*mark(4)); g.wait_for_timeout(300); ok('four is right', g.evaluate(p) == g.evaluate("HELP.CLOCK.marks[4]")); g.wait_for_timeout(5600); g.touchscreen.tap(200, 700); g.wait_for_timeout(500); said = tell(g); ok('and it goes on to the end', 'It sounds like more.' in said and step(g) == 'ring'); ok('all their names are on the sign', 'Soot, Salt, Dust' in g.evaluate("document.querySelector('#shopsign').textContent")); g.context.close()
        # somebody rings
        g = fresh('ring')
        for _ in range(8):
            if g.evaluate("HELPER.rings(__game.S)"): break
            tile(g, 'Fire'); tile(g, 'Fire'); g.wait_for_timeout(1100)
        g.wait_for_timeout(500); ok('it rings, and says so', g.evaluate("HELP.CALL.rings") in tray(g) and g.evaluate("document.querySelector('#grid .t').dataset.id") == 'Flat black stone'); tile(g, 'Flat black stone'); g.wait_for_timeout(500); tell(g); ok('and is answered', step(g) == 'talk'); g.tap('#cord'); g.wait_for_timeout(400); g.tap('[data-c=put]'); g.wait_for_timeout(500); ok('did anybody ring', 'Did anybody ring' in tell(g)); g.context.close(); clean()

    def thumb():
        # the drill: it falls through the old hole, digs on, and stops by itself. The stone is there when the thumb is lifted
        g = fresh('stones'); g.evaluate("()=>{__game.S.coins=5000;__game.S.pit.at=176;__game.save()}"); g.tap('#alone'); g.wait_for_timeout(400); g.tap('[data-pit]'); g.wait_for_timeout(900); up = finger(g, '#phold'); g.wait_for_timeout(1900); ok('it stops by itself', g.evaluate("!document.querySelector('#pit').classList.contains('digging')&&__game.S.pit.at===178") and not staged(g)); up(); g.wait_for_timeout(700); ok('and there is a stone', 'AGI' in tell(g)); hold(g, '#phold', 1300); g.wait_for_timeout(700); ok('and another one', 'touching' in tell(g) and step(g) == 'crate'); g.tap('#pup'); g.wait_for_timeout(400)
        g.tap('#nBoat'); g.wait_for_timeout(400); g.tap('[data-blank]'); g.wait_for_timeout(500); ok('the crate that costs nothing', 'just like it' in tell(g) and step(g) == 'two'); ok('two of them on the shelf', g.locator('.t[data-id=AGI]').count() == 2)
        # No is stiff
        tile(g, 'AGI'); g.wait_for_timeout(200); hold(g, '#nolast', 120); g.wait_for_timeout(100); ok('it is stiff', tray(g).strip() == g.evaluate("HELP.CORD.stiff[0]") and step(g) == 'two'); tile(g, 'AGI'); g.wait_for_timeout(200); ok('the same one twice is put down', g.evaluate("__game.sel") is None and not mode(g))
        # they stop by themselves the first time
        tile(g, 'AGI'); tile(g, 'AGI', 1); g.wait_for_timeout(2100); ok('they stop half way', staged(g) and 'You should probably not do that' in tell(g) and mode(g) == 'stop'); gap = lambda: g.evaluate("__game.cord.gap"); say = lambda: g.evaluate("document.querySelector('#stsay').textContent")
        for ms in (1000, 2700): hold(g, '#last .yours', ms); k = gap(); g.wait_for_timeout(900); ok(f'let go after {ms / 1000:g} seconds it slides back', .2 < k < 1 and gap() == 0 and mode(g) == 'stop' and say())
        # two fingers, and a page that goes away in the middle
        up = finger(g, '#last .yours'); g.wait_for_timeout(500); r = g.locator('#last .yours').bounding_box(); g.cd.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': [{'x': r['x'] + 50, 'y': r['y'] + 50, 'id': 0}, {'x': 60, 'y': 300, 'id': 1}]}); g.wait_for_timeout(200); g.cd.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []}); g.wait_for_timeout(900); ok('two fingers do no harm', gap() == 0 and mode(g) == 'stop')
        up = finger(g, '#last .yours'); g.wait_for_timeout(1200); g.evaluate(looks_away, True); g.wait_for_timeout(2600); ok('nobody pushes while the page is away', gap() == 0 and mode(g) == 'stop' and step(g) == 'two'); g.evaluate(looks_away, False); up(); g.wait_for_timeout(300)
        t0 = time.time(); r = g.locator('#last .yours').bounding_box()
        for _ in range(200):
            g.touchscreen.tap(r['x'] + 56, r['y'] + 56)
            if time.time() - t0 > 30: break
        g.wait_for_timeout(900); ok('two hundred taps are not a push', gap() == 0 and mode(g) == 'stop' and not bad); g.touchscreen.tap(20, 200); g.wait_for_timeout(500); ok('a tap beside them puts them back', not mode(g) and g.evaluate("__game.sel") is None)
        g.context.close(); clean()

    def chairs():
        # the other way: No, three questions, and the lid
        g = fresh('two')
        tile(g, 'AGI'); g.wait_for_timeout(150); hold(g, '#nolast', 3300); g.wait_for_timeout(600); ok('No stays in after three seconds', step(g) == 'seat' and 'They are told about a Saturday' in tell(g)); tile(g, 'Fire'); tile(g, 'AGI'); g.wait_for_timeout(200); ok('a wrong thing: why', 'Why' in tray(g))
        for i in range(3): x = g.evaluate("i=>HELP.ASK.list[i].any.find(x=>__game.S.got[x])", i); tile(g, x); g.wait_for_timeout(120); tile(g, 'AGI', i % 2); g.wait_for_timeout(300); ok(f'question {i + 1}', g.evaluate("__game.S.help.q") == i + 1)
        tile(g, 'AGI'); g.wait_for_timeout(500); ok('Nobody was minding the shop', '"Yes," says Nobody' in tell(g)); g.wait_for_timeout(500); ok('there is a lid', mode(g) == 'lid'); r = g.locator('.board p b').nth(1).bounding_box(); n = lambda: g.locator('.board i.on').count(); q = g.locator('.board').bounding_box(); up = finger(g, '.board', ((r['x'] - q['x']) / q['width'], (r['y'] + r['height'] / 2 - q['y']) / q['height']))
        for i in range(12): g.cd.send('Input.dispatchTouchEvent', {'type': 'touchMove', 'touchPoints': [{'x': r['x'] + i * r['width'] / 12, 'y': r['y'] + r['height'] / 2}]}); g.wait_for_timeout(16)
        up(); k = n(); ok('a finger writes', 5 < k < g.locator('.board i').count()); g.wait_for_timeout(100)
        for _ in range(12): g.touchscreen.tap(q['x'] + q['width'] / 2, q['y'] + q['height'] / 2); g.wait_for_timeout(260)
        ok('and a tap writes a word', n() == g.locator('.board i').count()); g.wait_for_timeout(1000); hold(g, '.board', 2300); g.wait_for_timeout(2700); said = tell(g); today = g.evaluate("(()=>{const d=new Date();return HELP.LID.day(d)})()"); ok('it is to whoever is minding the shop, today', today in ' '.join(said.split()) and 'It has not happened yet' in said and step(g) == 'after')
        g.reload(); g.wait_for_timeout(600); tile(g, 'Water'); tile(g, 'AGI'); g.wait_for_timeout(200); a = tray(g); tile(g, 'Earth'); tile(g, 'AGI'); g.wait_for_timeout(200); ok('one thing a day', a.strip() and g.evaluate("HELP.SHOWN.again") in tray(g)); g.context.close(); clean()

    def small():
        # No can be seen and pressed beside the longest clue on the smallest phone, on its side, and in the dark
        for w, h, how in ((320, 568, {}), (667, 375, {'color_scheme': 'dark'}), (780, 360, {}), (390, 760, {'color_scheme': 'dark'}), (820, 1180, {})):
            g = fresh('two', w, h, **how); tile(g, 'AGI'); g.wait_for_timeout(300)
            r = g.evaluate("""()=>{const N=document.querySelector('#nolast'),b=N.getBoundingClientRect(),m=document.querySelector('#msg'),q=m.getBoundingClientRect(),t=document.querySelector('#tray').getBoundingClientRect(),hit=document.elementFromPoint(b.left+b.width/2,b.top+b.height/2),all=[...m.children].every(e=>{const r=e.getBoundingClientRect();return !r.height||r.top>=t.top-1&&r.bottom<=t.bottom+1&&r.left>=b.right-2||r.top>=b.bottom-2});return [N.contains(hit),b.width>=44&&b.height>=40,all]}"""); ok(f'No beside the longest clue at {w} by {h}', all(r)); t = g.evaluate(READ); ok('and it can be read', not t) if not t else (print('      ', t), ok('and it can be read', False))
            tile(g, 'AGI', 1); g.wait_for_timeout(1900); tell(g); g.wait_for_timeout(400); r = g.evaluate("""()=>{const a=document.querySelector('#last .still').getBoundingClientRect(),b=document.querySelector('#last .yours').getBoundingClientRect(),n=document.querySelector('#stno').getBoundingClientRect(),o=(p,q)=>p.left<q.right&&q.left<p.right&&p.top<q.bottom&&q.top<p.bottom;return !o(a,b)&&!o(b,n)&&!o(a,n)&&n.bottom<=innerHeight&&a.top>=0&&n.right<=innerWidth}"""); ok('and there is room for both of them', r); g.context.close()
        clean()

    def eyes():
        # every new page, in light and dark, on the smallest phone. A story covers what lies under it, so only what is on top is read
        for col in ('light', 'dark'):
            for stage, way in (('chair', ['#alone', '.chair']), ('on', ['#cord']), ('drill', ['#cord']), ('drill', ['#alone']), ('crate', ['#nBoat']), ('two', ['nav [data-open=more]']), ('wait', []), ('new', ['#alone', '[data-under]']), ('lid', []), ('old', ['#nBook']), ('after', [])):
                g = fresh(stage, 320, 568, color_scheme=col); tell(g)
                for w in way: (g.locator('#sgo button', has_text='chair') if w == '.chair' else g.locator(w)).first.tap(); g.wait_for_timeout(450)
                t = g.evaluate(READ); r = g.evaluate("[...document.querySelectorAll('#body')].filter(e=>e.offsetWidth&&e.scrollWidth>e.clientWidth+1).map(e=>e.id)"); (t or r) and print('      ', t, r); ok(f'{stage}: {way[-1] if way else "as it opens"}, {col}', not t and not r); g.context.close()
        clean()

    def push():
        # the push itself, reduced motion and nothing but keys; reload in the middle of the fourteen seconds
        g = fresh('two', reduced_motion='reduce'); g.evaluate("()=>{HELPER.tried(__game.S);__game.save();document.querySelectorAll('.t[data-id=AGI]')[0].focus()}"); g.keyboard.press('Enter'); g.wait_for_timeout(200); g.evaluate("document.querySelectorAll('.t[data-id=AGI]')[1].focus()"); g.keyboard.press('Enter'); g.wait_for_timeout(700)
        ok('Push can be seen', mode(g) == 'stop' and g.locator('#stpush').is_visible()); g.keyboard.press('Escape'); g.wait_for_timeout(400); ok('Escape puts them back', not mode(g)); g.evaluate("document.querySelectorAll('.t[data-id=AGI]')[0].focus()"); g.keyboard.press('Enter'); g.wait_for_timeout(150); g.evaluate("document.querySelectorAll('.t[data-id=AGI]')[1].focus()"); g.keyboard.press('Enter'); g.wait_for_timeout(700)
        g.locator('#stpush').focus(); g.keyboard.down(' '); g.wait_for_timeout(1500); g.keyboard.up(' '); g.wait_for_timeout(800); ok('a key that is let go slides back too', mode(g) == 'stop'); g.keyboard.down(' '); g.wait_for_timeout(3300); g.keyboard.up(' '); ok('and three seconds are enough', mode(g) == 'run' and g.evaluate("__game.S.fate") == 'rsi'); g.wait_for_timeout(7200); ok('the shop is minded', g.locator('.copy .t.small, .copy .t.sign').count() > 0)
        got = g.evaluate("JSON.stringify([count(__game.S),__game.S.coins])"); g.touchscreen.tap(60, 480); g.wait_for_timeout(60); ok('you come too late', g.evaluate("HELP.RUN.taps.includes(document.querySelector('.cm').innerText.trim())")); g.reload(); g.wait_for_timeout(700); ok('a page that goes away in the middle comes back to the note', mode(g) == 'wait' and 'M.' in g.evaluate("document.querySelector('#last').innerText")); ok('and nothing has been touched', g.evaluate("JSON.stringify([count(__game.S),__game.S.coins])") == got); g.context.close()
        # and the whole of it, with a thumb
        g = fresh('two'); g.evaluate("()=>{HELPER.tried(__game.S);__game.save()}"); tile(g, 'AGI'); tile(g, 'AGI', 1); g.wait_for_timeout(1000); up = finger(g, '#last .yours'); g.wait_for_timeout(3250); up(); lights = g.evaluate("""async()=>{const t0=performance.now(),l=[];let was='';while(performance.now()-t0<14500){const w=document.querySelector('.word'),k=[document.querySelector('#app').className.replace(/ ?(open|corded|fold)/g,''),w?w.className:'',document.querySelector('#last').className].join();if(k!==was){was=k;l.push(performance.now()-t0)}await new Promise(r=>setTimeout(r,16))}return l}"""); ok('no more than three changes of light in a second', all(sum(1 for y in lights if x <= y < x + 1000) <= 3 for x in lights))
        g.wait_for_timeout(1000); ok('and then the shutters are down', mode(g) == 'wait'); g.wait_for_timeout(6500); ok('with a clock on them', g.evaluate("document.title") == '14:00' and g.evaluate("HELP.SHUT.first") in g.evaluate("document.querySelector('#wtsay').textContent")); g.context.close(); clean()

    def tow():
        # he comes while the shop is somewhere else. One tap and he says it again, one more and the captain has a rope
        g = fresh('cup'); g.evaluate("()=>{const S=__game.S;for(let i=0;i<300&&!S.vis.some(v=>v&&v.want==='@table');i++){S.vis[i%3]=null;S.vis[i%3]=visitor(S)}__game.load(S)}"); g.wait_for_timeout(600); at = g.evaluate("__game.S.vis.findIndex(v=>v&&v.want==='@table')"); ok('the shop is not at home', at >= 0 and g.evaluate("__game.S.place") != 'home')
        g.locator('.v').nth(at).tap(); g.wait_for_timeout(500); ok('the first tap is enough, and he stays', g.evaluate("HELP.CUP.second") in tray(g) and tray(g).startswith('Nobody') and g.evaluate("i=>__game.S.vis[i].want", at) == '@table'); g.locator('.v').nth(at).tap(); g.wait_for_timeout(500); said = tell(g); ok('the captain tows it home, and they sit down', g.evaluate("__game.S.place") == 'home' and 'other three in' in ' '.join(said.split()) and g.locator('.salt').count() == 1); g.context.close()
        # a till with too little in it: the button can be pressed and says so
        g = fresh('chair'); g.evaluate("()=>{const S=__game.S;S.coins=10;S.trunk=['Robot','Idea','A reply'];__game.load(S)}"); g.wait_for_timeout(300); g.tap('#alone'); g.wait_for_timeout(500); g.locator('#sgo button', has_text='chair').first.tap(); g.wait_for_timeout(450); n = g.evaluate("HELPER.holes(__game.S).filter(h=>!h.got).length")
        for x in ('Robot', 'Idea', 'A reply', 'Imaginary friend'): g.evaluate("x=>document.querySelector(`#body [data-hold=\"${x}\"]`)?.click()", x); g.wait_for_timeout(120)
        g.locator('[data-chair]').tap(); g.wait_for_timeout(300); ok('it says what is missing', n and g.evaluate("HELP.MAKE.poor") in g.evaluate("document.querySelector('#mksay').textContent") and g.evaluate("__game.S.coins") == 10 and not staged(g)); g.context.close()
        # whoever has nothing from the other harbours with them is told where the first one is
        g = fresh('chair'); g.evaluate("()=>{const S=__game.S;S.trunk=[];__game.load(S)}"); g.wait_for_timeout(300); g.tap('#alone'); g.wait_for_timeout(500); g.locator('#sgo button', has_text='chair').first.tap(); g.wait_for_timeout(450)
        g.evaluate("()=>{[...document.querySelectorAll('#body [data-hold]')].slice(0,1).forEach(b=>b.click());document.querySelector('[data-chair]').click()}"); g.wait_for_timeout(300); ok('the captain says where to look for the rest', g.evaluate("document.querySelector('#mksay').textContent.includes(HELP.MAKE.away[HELP.MAKE.holes[HELPER.holes(__game.S).findIndex(h=>!h.got)].at])")); g.evaluate("__game.hide()"); g.wait_for_timeout(400)
        # and in the village he reads it out, and when it stands on the shelf he says that it only has to be packed
        g.evaluate("()=>{const t=travel(__game.S,'home',[]);t.seen.chair=1;delete t.got.Robot;__game.load(t);__game.show('boat')}"); g.wait_for_timeout(400); body = lambda: g.evaluate("document.querySelector('#body').textContent"); a = g.evaluate("HELP.MAKE.holes[0].ask") in body(); g.evaluate("()=>{__game.S.got.Robot=1;__game.show('boat')}"); g.wait_for_timeout(300)
        ok('and he reads out what they want from here', a and g.evaluate("HELP.CAPTAIN.pack") in body() and g.locator('[data-pack=night].dot').count() == 1); g.context.close()
        # a shop that is opened with a question waiting says good morning and asks again
        s = json.loads(save('seat')); s['t'] -= 20 * 36e5; saves['seat'] = json.dumps(s); g = fresh('seat'); q = g.evaluate("HELPER.ask(__game.S).text"); t = tray(g); ok('the greeting and the question', q in t and len(t) > len(q) + 20 and not staged(g)); tile(g, 'Mountain'); g.wait_for_timeout(200); ok('and the question does not go away', q in tray(g) and g.evaluate("HELP.ASK.hold") in tray(g)); del saves['seat']; g.context.close()
        # what the bulb has made is not held out to anybody
        g = fresh('on'); g.evaluate("__game.S.help.did=8"); g.tap('#bulb'); g.wait_for_timeout(1000); g.evaluate("document.querySelector('#reveal').className&&document.querySelector('#reveal').click()"); g.wait_for_timeout(700); ok('it has made something', g.evaluate("HELP.CORD.does[0]") in tray(g)); left = g.evaluate("__game.S.vis[0].left"); g.locator('.v').first.tap(); g.wait_for_timeout(500); ok('and nobody has to say no to it', g.evaluate("__game.S.vis[0]?.left??9") >= left); g.context.close()
        # the four names, the red sign and the five minutes on the smallest phone on its side
        g = fresh('after', 568, 320); r = g.evaluate("()=>{const R=s=>document.querySelector(s).getBoundingClientRect(),s=document.querySelector('#sign');document.querySelector('#stall').classList.add('ev');s.style.transition='none';return EVENTS.every(e=>{s.innerHTML=`<b>${e[0]}</b> Double for ${TAGNAME[e[1]]}`;const a=R('#sign');return a.left>R('#shopsign').right&&a.right<R('#purse').left})}"); ok('no sign hangs over another', r); g.context.close()
        for w, h in ((568, 320), (320, 568), (375, 667), (844, 390)):
            g = fresh('wait', w, h, back=70000); g.touchscreen.tap(w * .5, h * .35); g.wait_for_timeout(400); r = g.evaluate("()=>{const R=s=>document.querySelector(s).getBoundingClientRect(),a=R('.wsay p');return [R('.front .note').bottom<a.top,R('.dial').bottom<a.top,a.right<R('#wset').left||a.bottom<=R('#wset').top+2]}"); ok(f'the clock and the M. can be seen, {w} by {h}', all(r)); g.context.close()
        clean()

    def taps():
        # A tap holds, for whoever cannot keep a thumb down. Nothing here is pressed for longer than a tap, and what ends by itself has let go
        def on(g): g.evaluate("__game.holds(true)"); return g
        spot = lambda g, sel: (lambda r: (r['x'] + min(56, r['width'] / 2), r['y'] + min(56, r['height'] / 2)))(g.locator(sel).first.bounding_box()); press = lambda g, sel: g.touchscreen.tap(*spot(g, sel))
        g = on(fresh('stones')); g.evaluate("()=>{__game.S.coins=5000;__game.S.pit.at=176;__game.save()}"); g.tap('#alone'); g.wait_for_timeout(400); g.tap('[data-pit]'); g.wait_for_timeout(900); press(g, '#phold'); g.wait_for_timeout(1900); ok('one tap digs until it stops', g.evaluate("__game.S.pit.at") == 178 and not staged(g)); press(g, '#phold'); g.wait_for_timeout(700); ok('and the next one lets go', 'AGI' in tell(g)); press(g, '#phold'); g.wait_for_timeout(1300); press(g, '#phold'); g.wait_for_timeout(700); ok('twice', 'touching' in tell(g) and step(g) == 'crate'); g.context.close()
        g = on(fresh('two')); tile(g, 'AGI'); g.wait_for_timeout(200); press(g, '#nolast'); g.wait_for_timeout(700); press(g, '#nolast'); g.wait_for_timeout(700); ok('a second tap lets go of No', step(g) == 'two' and tray(g).strip() == g.evaluate("HELP.CORD.stiff[0]") or step(g) == 'two' and not staged(g)); g.evaluate("()=>{HELPER.tried(__game.S);__game.drop();__game.save()}"); tile(g, 'AGI'); tile(g, 'AGI', 1); g.wait_for_timeout(1000); ok('they stand there', mode(g) == 'stop')
        press(g, '#last .yours'); g.wait_for_timeout(1000); k = g.evaluate("__game.cord.gap"); press(g, '#last .yours'); g.wait_for_timeout(900); ok('a second tap lets go of the push', .15 < k < .8 and g.evaluate("__game.cord.gap") == 0 and mode(g) == 'stop'); press(g, '#last .yours'); g.wait_for_timeout(3400); ok('and one tap is enough for all of it', mode(g) == 'run'); g.context.close()
        g = on(fresh('two')); g.evaluate("()=>{HELPER.tried(__game.S);__game.save()}"); tile(g, 'AGI'); tile(g, 'AGI', 1); g.wait_for_timeout(1000)
        for name, sel in (('a tap beside it', None), ('No', '#stno')):
            press(g, '#last .yours'); g.wait_for_timeout(1000); k = g.evaluate("__game.cord.gap"); r = g.locator('#stno').bounding_box(); g.touchscreen.tap(r['x'] + r['width'] / 2, r['y'] + r['height'] / 2) if sel else g.touchscreen.tap(20, 120); g.wait_for_timeout(1000); ok(f'{name} lets go of it too', .15 < k < .8 and mode(g) == 'stop' and g.evaluate("__game.cord.gap") == 0 and not g.evaluate("__game.S.fate")); sel and press(g, '#stno'); g.wait_for_timeout(300)
        g.context.close()
        g = on(fresh('two')); tile(g, 'AGI'); g.wait_for_timeout(200); press(g, '#nolast'); g.wait_for_timeout(3700); ok('No goes in after one tap', step(g) == 'seat'); g.context.close()
        g = on(fresh('new')); g.tap('#alone'); g.wait_for_timeout(400); g.tap('[data-under]'); g.wait_for_timeout(500); press(g, '#uhold'); g.wait_for_timeout(3900); ok('and the hole is dug', g.evaluate("HELPER.under(__game.S).open")); press(g, '#uhold'); g.wait_for_timeout(600); ok('the next tap goes in', 'The ink is wet.' in tell(g)); g.context.close(); clean()

    def five():
        words = lambda g: g.evaluate("document.querySelector('#wtsay').textContent"); title = lambda g: g.evaluate("document.title")
        # the page goes away at 0:20, 2:10 and 4:59, for a minute and for three days
        for at in (20, 130, 299):
            g = fresh('wait', back=at * 1000); ok(f'{at // 60}:{at % 60:02} is on the clock', title(g) in (f'14:0{at // 60}', f'14:0{(at + 2) // 60}') and mode(g) == 'wait'); g.evaluate(looks_away, True); later(g, 60000); g.wait_for_timeout(500); g.evaluate(looks_away, False); g.wait_for_timeout(300); ok('a minute later', title(g) == f'14:0{min(5, (at + 60) // 60)}'); g.reload(); g.wait_for_timeout(600); ok('and after opening it again', title(g) == f'14:0{min(5, (at + 60) // 60)}' and mode(g) == 'wait')
            later(g, 3 * 864e5); g.reload(); g.wait_for_timeout(600); ok('and after three days', title(g) == '14:05' and mode(g) == 'wait' and not staged(g)); g.context.close()
        # nothing but waiting. The answers come at once, and the clock goes back when the phone's does
        g = fresh('wait', back=61000); r = g.evaluate("""async()=>{const f=document.querySelector('#last .front'),out=[];let slow=0;for(let i=0;i<200;i++){const a=performance.now();f.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,clientX:100,clientY:300}));slow=Math.max(slow,performance.now()-a);out.push(document.querySelector('#wtsay').textContent);await new Promise(r=>setTimeout(r,20))}return [slow,out.filter(x=>!x).length,new Set(out).size]}"""); ok('two hundred taps, and there is always an answer', r[0] < 100 and r[1] == 0 and r[2] >= 3); g.evaluate("()=>{__game.S.wait+=864e5}"); g.wait_for_timeout(400); ok('a clock that is turned back costs nothing', title(g) == '14:01')
        g.tap('#wset'); g.wait_for_timeout(400); ok('Settings can be reached, and there is no emptying it now', g.locator('[data-mute]').count() == 1 and g.locator('[data-reset]').count() == 0); g.tap('#x'); g.wait_for_timeout(400); g.keyboard.press('Tab'); g.evaluate("document.activeElement.blur()"); ok('nothing under the shutters can be reached', g.evaluate("document.querySelector('#shelf').inert&&document.querySelector('nav').inert"))
        g.evaluate("()=>{__game.S.wait=Date.now()-301000;__game.save()}"); g.wait_for_timeout(500); g.touchscreen.tap(200, 300); g.wait_for_timeout(200); ok('ten seconds of nothing', not words(g) and mode(g) == 'wait'); later(g, 11000); g.wait_for_timeout(300); g.touchscreen.tap(200, 300); g.wait_for_timeout(300); ok('this is the next one', words(g) == g.evaluate("HELP.SHUT.next")); g.touchscreen.tap(200, 300); g.wait_for_timeout(500); said = tell(g); ok('Nobody comes', 'Nobody comes.' in said and 'Sundry will want to know' in said); g.wait_for_timeout(700)
        ok('four things, no coins, and a spade with a dot', step(g) == 'new' and g.locator('.t').count() == 4 and g.evaluate("__game.S.coins") == 0 and g.evaluate("(()=>{const a=document.querySelector('#alone');return !a.hidden&&a.classList.contains('dot')})()")); g.reload(); g.wait_for_timeout(600); ok('the next morning it says so', 'spade' in tray(g).lower())
        # it can be played, it can be emptied, and the old one is still down there
        tile(g, 'Earth'); g.wait_for_timeout(100); tile(g, 'Water'); g.wait_for_timeout(900); g.evaluate("document.querySelector('#reveal').className&&document.querySelector('#reveal').click()"); g.wait_for_timeout(500); g.tap('nav [data-open=more]'); g.wait_for_timeout(400); ok('Settings says which one it empties', g.evaluate("HELP.EMPTY") in g.evaluate("document.querySelector('#body').textContent")); g.locator('[data-reset]').tap(); g.wait_for_timeout(1100); g.locator('[data-reset]').tap(); g.wait_for_timeout(900); ok('and never the other', g.evaluate("count(__game.S)===4&&!!__game.S.other&&count(__game.S.other)>200"))
        g.evaluate("document.querySelector('#shut').hidden||document.querySelector('#shut').click()"); g.wait_for_timeout(1200); g.tap('#alone'); g.wait_for_timeout(400); g.tap('[data-under]'); g.wait_for_timeout(500); ok('it does not say what is down there', g.evaluate("getComputedStyle(document.querySelector('.awn')).opacity") == '0'); hold(g, '#uhold', 1200); g.wait_for_timeout(200); k = g.evaluate("__game.S.dug"); ok('three seconds with the thumb down', 2 <= k <= 5); hold(g, '#uhold', 2400); g.wait_for_timeout(500); ok('and there it is', g.evaluate("HELPER.under(__game.S).open")); g.tap('#uhold'); g.wait_for_timeout(600); said = tell(g); g.wait_for_timeout(400)
        ok('the old shop, as it was left', 'The ink is wet.' in said and step(g) == 'old' and g.evaluate("count(__game.S)") > 200); g.tap('#nBook'); g.wait_for_timeout(400); ok('the note is in the book', 'Back in 5 minutes. M.' in g.evaluate("document.querySelector('#body').innerText")); g.tap('#x'); g.wait_for_timeout(300); g.tap('#alone'); g.wait_for_timeout(300); g.tap('[data-under]'); g.wait_for_timeout(700); ok('and there is a way up again', step(g) == 'new' and g.evaluate("count(__game.S)") == 4); g.context.close(); clean()

    {'last': story, 'tow': tow, 'stones': thumb, 'chairs': chairs, 'push': push, 'taps': taps, 'five': five, 'room': small, 'eyes': eyes}[part]()
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get('CHROMIUM'))
    if PART in HOUR: hour(b, PART); b.close(); sys.exit()
    c = b.new_context(viewport={'width': 390, 'height': 760}, has_touch=True, is_mobile=True); g = c.new_page(); g.set_default_timeout(6000)
    errs = []; g.on('pageerror', lambda e: errs.append(str(e))); url = f'http://127.0.0.1:{srv.server_port}/'
    if PART in AWAY:
        page = places(open(os.path.join(ROOT, 'index.html')).read())
        c.close(); c = b.new_context(viewport={'width': 390, 'height': 760}, has_touch=True, is_mobile=True, service_workers='block'); g = c.new_page(); g.set_default_timeout(6000); g.on('pageerror', lambda e: errs.append(str(e))); g.route(lambda u: u.split('?')[0] == url, lambda r: r.fulfill(body=page, content_type='text/html'))
    g.goto(url); g.wait_for_timeout(400)
    def ok(name, v): print('ok  ' if v else 'FAIL', name, '' if v else (errs, g.evaluate("[document.querySelector('#psay2')&&document.querySelector('#psay2').textContent,document.querySelector('#wsay')&&document.querySelector('#wsay').textContent,window.__game&&__game.S.paper&&JSON.stringify([__game.S.paper.b,__game.S.paper.h]).slice(0,600)]"))); assert v, name
    def gone(): g.evaluate("async()=>{const r=document.querySelector('#reveal');for(let i=0;i<12&&r.className;i++){r.click();if(r.className)await new Promise(k=>setTimeout(k,320))}}") # a big page does not close on a tap that was meant for the shop
    ok('shutters are down', g.evaluate("!document.querySelector('#shut').hidden")); g.tap('#shut'); g.wait_for_timeout(1300); ok('shop opens', g.evaluate("document.querySelector('#shut').hidden&&!!__game.S.seen.open"))
    def requests():
        # a small job: what they say with empty hands, after a wrong thing, and when they get it. And a story that goes on after it has ended
        g.evaluate("""()=>{const s=newGame();s.seen.open=1;__game.load(s);const S=__game.S,J=PLACE.home.JOBS.anton[0];ITEMS.filter(i=>i.at==='home'&&i.fam!=='lost').slice(0,120).forEach(i=>S.got[i.id]=1);J[1].concat(STORIES.anton.steps[5][1]).forEach(x=>S.got[x]=1);S.sales=60;S.turn=60;fix(S);
          S.vis[0]={p:'anton',tag:'',any:J[1],job:'anton0',n:0,text:J[0],back:'',left:9};S.vis[1]={p:'ida',tag:'warm',text:PLACE.home.PLEAS.ida.warm[0],back:'',left:9};S.vis[2]={p:'birte',tag:'drink',text:PLACE.home.PLEAS.birte.drink[0],back:'',left:9};S.folk.anton.met=1;__game.draw()}"""); g.wait_for_timeout(300)
        J = g.evaluate("PLACE.home.JOBS.anton[0]"); wrong = g.evaluate("Object.keys(__game.S.got).find(x=>!PLACE.home.JOBS.anton[0][1].includes(x)&&!STORIES.anton.steps[5][1].includes(x)&&!(QUIP.anton||{})[x])"); tile = lambda x: g.evaluate("x=>[...document.querySelectorAll('.t')].find(t=>t.dataset.id===x).click()", x)
        ok('the job is in the bubble', J[0] in g.evaluate("document.querySelector('.v .say').textContent")); g.locator('.v').first.tap(); g.wait_for_timeout(250); ok('one of a few things will do', 'a few things that would do' in g.evaluate("document.querySelector('#msg').textContent"))
        tile(wrong); g.locator('.v').first.tap(); g.wait_for_timeout(500); ok('a wrong thing gets an answer that helps', J[2] in g.evaluate("document.querySelector('.v .say').textContent")); hands = "[document.querySelector('#app').classList.contains('held'),!!document.querySelector('#w0').textContent||!!document.querySelector('#w0 *'),!document.querySelector('#out').hidden,Object.keys(__game.S.tried).length]"
        h = g.evaluate(hands); ok('what they did not want is put back', h[:3] == [False] * 3); ok('and the answer stays in the tray', J[2] in g.evaluate("document.querySelector('#msg').textContent"))
        tile('Fire'); g.wait_for_timeout(200); h2 = g.evaluate(hands); ok('the next thing is picked up and not mixed', h2[0] and h2[3] == h[3]); g.tap('#w0'); g.wait_for_timeout(1500)
        g.evaluate("()=>{const S=__game.S;delete S.got.Mud;__game.draw()}"); tile('Earth'); g.wait_for_timeout(150); tile('Water'); g.wait_for_timeout(900); gone(); g.wait_for_timeout(300)
        ok('something new lies in the tray', not g.evaluate("document.querySelector('#out').hidden")); g.locator('.v').nth(2).tap(); g.wait_for_timeout(400); ok('and that is put back too', g.evaluate(hands)[:3] == [False] * 3); g.wait_for_timeout(1500)
        g.locator('.v').first.tap(); g.wait_for_timeout(250); ok('and it can be heard again', J[2] in g.evaluate("document.querySelector('#msg').textContent"))
        c0 = g.evaluate("__game.S.coins"); tile(J[1][0]); g.locator('.v').first.tap(); g.wait_for_timeout(600); ok('the job is done', g.evaluate("c=>__game.S.jobs.anton0===1&&__game.S.coins>c+20&&__game.S.folk.anton.news===PLACE.home.JOBS.anton[0][4]", c0) and J[3] in g.evaluate("document.querySelector('.v .say').textContent")); g.wait_for_timeout(1700)
        g.evaluate("__game.show('village')"); g.wait_for_timeout(350); ok('it is written about in the village', J[4] in g.evaluate("document.querySelector('#home-anton').textContent")); g.tap('#x'); g.wait_for_timeout(350)
        g.evaluate("""()=>{const S=__game.S,T=STORIES.anton;S.folk.anton.step=5;S.vis[0]={p:'anton',tag:'',any:T.steps[5][1],text:T.steps[5][0],back:'',left:9};__game.draw()}"""); g.wait_for_timeout(250); tile(g.evaluate("STORIES.anton.steps[5][1][0]")); g.locator('.v').first.tap(); g.wait_for_timeout(2100); e2 = g.evaluate("STORIES.anton.end2")
        ok('the second ending is shown', e2 in g.evaluate("document.querySelector('#reveal.on').textContent")); gone(); g.wait_for_timeout(400); g.evaluate("__game.show('village')"); g.wait_for_timeout(300); ok('and stays in the village', e2 in g.evaluate("document.querySelector('#home-anton').textContent")); g.tap('#x'); g.wait_for_timeout(300)
        # the longest thing anybody says has to fit the smallest phone, and nothing under it may be pushed away
        g.set_viewport_size({'width': 320, 'height': 568}); g.wait_for_timeout(200); r = g.evaluate("""()=>{const P=PLACE.home,all=[...Object.values(P.PLEAS).flatMap(l=>Object.values(l).flat()),...Object.values(P.JOBS).flat().flatMap(j=>[j[0],j[2]]),...Object.values(P.SEASON).flat(),...Object.values(STORIES).filter(s=>s.end2).flatMap(s=>s.steps.map(x=>x[0]))].sort((a,b)=>b.length-a.length).slice(0,40),bad=[];
          for(const t of all){__game.S.vis[1]={p:'ida',tag:'warm',text:t,back:'',left:9};__game.draw();const v=document.querySelectorAll('.v')[1],s=v.querySelector('.say'),a=s.getBoundingClientRect(),f=v.querySelector('.face').getBoundingClientRect();if(a.height>172||a.top<0||a.bottom>f.top+4)bad.push([t.length,Math.round(a.top),Math.round(a.height),t])}return bad}"""); g.set_viewport_size({'width': 390, 'height': 760}); [print('      ', x) for x in r[:4]]; ok('everything fits in the bubble', not r)
        r = g.evaluate("""()=>{const P=PLACE.home;__game.S.ev={i:0,left:5};__game.S.vis[1]={p:'ida',tag:'warm',text:'Hm.',back:'Fire',left:9};__game.draw();return new Promise(done=>setTimeout(()=>{const bad=[],all=[...Object.values(P.JOBS).flat().map(j=>j[0]),...Object.values(P.SEASON).flat(),...Object.values(STORIES).flatMap(s=>s.steps.map(x=>x[0]))],b=document.querySelector('#sign').getBoundingClientRect().bottom;for(const t of all){__game.S.vis[1].text=t;__game.draw();const a=document.querySelectorAll('.v')[1].querySelector('.say').getBoundingClientRect();if(a.top<b)bad.push([Math.round(a.top),Math.round(b),t])}delete __game.S.ev;__game.draw();done(bad)},700))}""")
        [print('      ', x) for x in r[:4]]; ok('and nobody talks over the red sign', not r)
    def readable():
        for dark in (0, 1):
            g.emulate_media(color_scheme='dark' if dark else 'light'); nm = 'dark' if dark else 'light'
            g.evaluate("""()=>{const s=newGame();s.seen.open=1;__game.load(s);const S=__game.S;ITEMS.filter(i=>i.at==='home').slice(0,200).forEach(i=>S.got[i.id]=1);Object.keys(LOST).slice(0,6).forEach(x=>{S.got[x]=1;if(LOST[x][2]&&LOST[x][2]!=='stranger')S.back[x]=LOST[x][2]});S.coins=4000;S.sales=60;S.low.open=1;S.ev={i:0,left:4};Object.values(S.folk).forEach((f,i)=>{f.met=1;f.love=i%2;f.hate=1;f.step=i%4;f.bag=['Fire','Water']});fix(S);__game.draw()}"""); g.wait_for_timeout(300)
            see = lambda w: (lambda r: ([print('      ', x) for x in r], ok(f'{w} can be read, {nm}', not r)))((g.wait_for_function("!document.getAnimations().some(a=>a instanceof CSSTransition)", timeout=8000), g.evaluate(READ))[1])
            see('the shop'); g.tap('.t[data-id="Fire"]'); g.wait_for_timeout(250); see('a thing that is held'); g.tap('.t[data-id="Fire"]')
            for n in ('boat', 'book', 'village', 'more', 'win', 'yard'):
                g.evaluate(f"__game.show('{n}')"); g.wait_for_timeout(350); see(n)
                for q in range(6): g.evaluate("document.querySelector('#body').scrollBy(0,600)"); g.wait_for_timeout(40); r = g.evaluate(READ); r and (ok(f'{n} further down can be read, {nm}', False), [print('      ', x) for x in r])
            g.tap('#x'); g.wait_for_timeout(350)
            for o in ("face:'viggo',title:'The right word',name:'Viggo',line:'Stay.',mem:'There is an old rhyme.'", "title:'New',name:'Fire',line:'It burns.',id:'Fire',face:'anton'"):
                g.evaluate("__game.reveal({%s})" % o); g.wait_for_timeout(1200); see('the big page'); gone(); g.wait_for_timeout(300)
            # the city before anything works, with its own colours, and the cellar
            g.evaluate("()=>{const s=newGame();s.seen.open=1;const S=travel(fix(s),'city');ITEMS.filter(i=>i.at==='city'&&i.fam!=='lost').slice(0,60).forEach(i=>{if(!INVENT.includes(i.id))S.got[i.id]=1});S.sales=20;S.seen.works=1;fix(S);__game.load(S)}"); g.wait_for_timeout(700); ok(f'the city is dark, {nm}', g.evaluate("document.querySelector('#app').classList.contains('unlit')")); see('the dark city')
            for n in ('works', 'village'): g.evaluate(f"__game.show('{n}')"); g.wait_for_timeout(400); see('dark city, ' + n)
            g.tap('#x'); g.wait_for_timeout(350); g.evaluate("()=>{__game.load(newGame());__game.save()}")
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
        g.evaluate("__game.S.coins=500"); g.tap('#nBoat'); g.wait_for_timeout(400); g.tap('[data-buy]'); g.wait_for_timeout(1300); gone(); g.wait_for_timeout(500); ok('crate', g.evaluate("!!__game.S.got.Seed"))
        g.evaluate("(()=>{const s=newGame();s.seen.open=1;s.got.Brick=1;s.clue.Brick='craft';s.hint.Brick='Brick';__game.load(s)})()"); g.wait_for_timeout(200)
        g.tap('.t[data-id="Brick"]'); g.wait_for_timeout(300); ok('clue for itself', 'just like it' in g.evaluate("document.querySelector('.tip').textContent")); g.screenshot(path=os.environ['SHOT']) if os.environ.get('SHOT') else None; g.tap('.t[data-id="Brick"]'); g.wait_for_timeout(1500); ok('mixed with itself', g.evaluate("!!__game.S.got.Wall")); gone(); g.wait_for_timeout(400)
        g.evaluate("(()=>{const s=newGame();s.seen.open=1;['Rain','Wind','Steam','Cloud','Smoke'].forEach(x=>s.got[x]=1);s.clue.Rain='air';__game.load(s)})()"); g.wait_for_timeout(200)
        g.tap('.t[data-id="Rain"]'); g.wait_for_timeout(300); lit = g.evaluate("[...document.querySelectorAll('.t.may')].map(t=>t.dataset.id).sort().join()"); ok('clue rules out its picture', "Air won't do" in g.evaluate("document.querySelector('.tip').textContent") and lit == 'Cloud,Smoke,Steam,Wind')
        g.tap('.t[data-id="Smoke"]'); g.wait_for_timeout(700); ok('a followed clue is answered', "Air and Smoke won't do" in g.evaluate("document.querySelector('.tip').textContent")); g.wait_for_timeout(300)
        g.evaluate("(()=>{const s=JSON.parse(JSON.stringify(newGame()));s.seen.open=1;['Paper','Boat','Wolf'].forEach(x=>s.got[x]=1);s.mixes={'Water+Paper':1};s.clue={Paper:'water'};s.hint={Paper:'Water'};__game.load(s)})()"); ok('recipe taken out', g.evaluate("__game.S.got.Boat&&!__game.S.mixes['Water+Paper']&&!__game.S.clue.Paper"))
        g.evaluate("(()=>{const s=newGame();s.seen.open=1;s.got.Ice=1;__game.load(s)})()"); g.wait_for_timeout(200); g.tap('.t[data-id="Fire"]'); g.tap('.t[data-id="Ice"]'); g.wait_for_timeout(700); ok('back to where it came from', g.evaluate("document.getElementById('msg').textContent.includes(PAIR[key('Fire','Ice')])") and g.evaluate("__game.S.coins") == 1)
        for n in ('boat', 'book', 'village', 'more', 'win'): g.evaluate(f"__game.show('{n}')"); g.wait_for_timeout(80)
        g.tap('#x'); g.wait_for_timeout(400); r = g.evaluate(MONKEY); print('    ', r)
        ok('random taps', r['things'] == r['tiles'] and r['coins'] == r['shown'] and not r['left'] and not r['scrolled'] and r['people'])
    def cellar():
        # the cellar: the key, the rope, somebody getting something back, and all the way to the end
        skip = """async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms)),s=document.querySelector('#scene');for(let i=0;i<90&&s.className;i++){if(document.querySelector('#app').classList.contains('naming'))document.querySelector('#nMud').click();else s.click();await W(150)}await W(500)}"""
        g.evaluate("(()=>{const s=JSON.parse(JSON.stringify(__game.S));ITEMS.forEach(i=>{if(i.at==='home'&&i.fam!=='lost')s.got[i.id]=1});s.coins=9000;s.ev=null;__game.load(s)})()"); g.wait_for_timeout(300)
        g.evaluate("document.querySelector('.t[data-id=\"Key\"]').click();document.querySelector('#hatch').click()"); g.wait_for_timeout(300); g.evaluate(skip); ok('the key fits', g.evaluate("__game.S.low.open&&!document.querySelector('#cellar').hidden"))
        # on the first trip the light never goes out
        low = lambda x: (g.evaluate("x=>document.querySelector('.lt[data-id=\"'+x+'\"]').click()", x), g.wait_for_timeout(200), g.tap('[data-go]')); said = lambda s: g.evaluate("s=>document.querySelector(s).textContent", s)
        g.tap('#up'); g.wait_for_timeout(500); g.evaluate("(()=>{const S=__game.S;S.sales=60;S.low.ask=['A pillow','The receipt','Eight lives'];S.low.on='A pillow';S.low.no={};S.low.trips=0;__game.down()})()"); g.wait_for_timeout(700)
        ok('one of them is talking', g.evaluate("document.querySelectorAll('.says').length===1&&document.querySelectorAll('.who .gaze').length===3") and 'What was I with' in said('.says .w')); ok('the carving keeps off the coins', g.evaluate("(()=>{const r=document.createRange();r.selectNodeContents(document.querySelector('#beam'));return r.getBoundingClientRect().right<=document.querySelector('#lcoin').getBoundingClientRect().left})()"))
        low('Mountain'); g.wait_for_timeout(2400); f = g.evaluate("S=>FAM[__game.S.low.clue['A pillow']][1]", None); ok('a miss says so, and where to look', "It wasn't the mountain." in said('#lsay') and ('yellow line' in said('#lsay') or 'right kind' in said('#lsay'))); ok('a miss is answered by the one you listen to', f in said('.says .w') and g.evaluate("Object.keys(__game.S.low.clue).length===1")); y = g.evaluate("[...document.querySelectorAll('.lt.may')].map(b=>b.dataset.id)"); ok('what it could be comes first', len(y) > 1 and g.evaluate("[...document.querySelectorAll('.lt')].slice(0,1)[0].classList.contains('may')") and 'Mountain' not in y)
        w = next(q for q in y if q not in ('Viking', 'Blanket', 'Ship', 'Goat', 'Cat')); low(w); g.wait_for_timeout(2400); ok('the second one gives a letter', 'starts with' in said('.says .w')); z = g.evaluate("[...document.querySelectorAll('.lt.may')].map(b=>b.dataset.id)"); ok('and fewer it could be', len(z) < len(y) and any(q in z for q in ('Viking', 'Blanket', 'Ship')))
        g.evaluate("document.querySelector('.who [data-v=\"Eight lives\"]').click()"); g.wait_for_timeout(200); ok('another one gets a turn', 'nine of us' in said('.says .q') and 'What was I with' in said('.says .w') and not g.evaluate("document.querySelector('.lt.may')")); g.evaluate("document.querySelector('#eyes [data-v=\"A pillow\"]').click()"); g.wait_for_timeout(200); ok('it remembers what the first one said', 'starts with' in said('.says .w'))
        low('Goat'); g.wait_for_timeout(1700); ok('what fits another one is not wasted', 'somebody else' in said('#lsay')); g.wait_for_timeout(2300); ok('and comes up', g.evaluate("!!__game.S.got['The receipt']&&!__game.S.got['A pillow']")); gone(); g.wait_for_timeout(300)
        low('Viking'); g.wait_for_timeout(3300); ok('something comes up', g.evaluate("!!__game.S.got['A pillow']")); ok('and it says what will happen', 'ask for it' in said('#reveal')); gone(); g.wait_for_timeout(300); g.tap('#up'); g.wait_for_timeout(600); g.evaluate("__game.down()"); g.wait_for_timeout(500); ok('so does the cellar', g.evaluate("document.querySelector('#lsay').textContent.includes(ONWARD.owner.split('{x}').pop().trim())")); g.tap('#up'); g.wait_for_timeout(600)
        ok('the owner asks', g.evaluate("(()=>{const S=__game.S;S.last='';S.sales=60;for(let i=0;i<60;i++){S.vis[0]=null;S.vis[0]=visitor(S);if(S.vis[0].miss)break}__game.draw();return S.vis[0].miss===1&&S.vis[0].p==='ragnar'&&document.querySelector('.v').textContent.includes('friend')})()")); g.evaluate("document.querySelector('.v').click()"); g.wait_for_timeout(200); ok('and says where to look', "You've got a pillow" in said('#msg').replace('A p', 'a p') and g.evaluate("[...document.querySelectorAll('#grid .t')].every(t=>BY[t.dataset.id].fam==='lost')"))
        g.evaluate("document.querySelector('.t[data-id=\"A pillow\"]').click();document.querySelector('.v').click()"); g.wait_for_timeout(2300); ok('given back', g.evaluate("__game.S.back['A pillow']==='ragnar'&&!shelf(__game.S).some(i=>i.id==='A pillow')")); gone(); g.wait_for_timeout(300)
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
        def shut(): gone(); wait(400)
        ev("(()=>{const S=__game.S;for(const x of ['Electricity','Telephone','Engine','Wire','Switchboard','Socket'])delete S.got[x];S.bench={};S.works={q:{},done:{},next:0,min:0};['Socket','Magnet','Copper','Light bulb','Phone','Loudspeaker','Coffee','Bicycle','Television','Photo','Old record','Paperwork','Blues','Beer','Park','Modern art'].forEach(x=>S.got[x]=1);S.ev=null;S.coins=30000;PEOPLE.forEach(p=>{if(p.at==='city'&&S.folk[p.id])S.folk[p.id].met=1});document.querySelector('#grid').textContent='';__game.draw()})()"); wait(300)
        # a thing from the village turns up under its real name, and that sentence has to be seen on every screen, whatever else the tray has to say
        size = g.viewport_size; ev("window.__was=JSON.stringify(__game.S)")
        for w, h in ((320, 568), (360, 640), (375, 667), (390, 664), (390, 760)):
            g.set_viewport_size({'width': w, 'height': h}); wait(150); hid = []
            for x in ev("Object.keys(here(__game.S).TWINS)"):
                ev("x=>{const S=__game.S,k=Object.keys(R).find(k=>R[k]===x&&k.split('+').every(a=>a!==x)&&runs(S,k)),r=k||Object.keys(R).find(k=>R[k]===x);window.__k=(k||r).split('+');S.at.home.got[here(S).TWINS[x][0]]=1;delete S.seen['twin '+x];delete S.got[x];delete S.mixes[k||r];delete S.tried[k||r];__k.forEach(a=>S.got[a]=1);document.querySelector('#grid').textContent='';__game.reset();__game.draw();__k.forEach(a=>document.querySelector('.t[data-id=\"'+a+'\"]').click())}", x); wait(260); gone(); [wait(100) for _ in range(20) if not ev("!!document.querySelector('#msg .aha')")]
                seen = ev("(()=>{const m=document.querySelector('#msg'),e=m.querySelector('.aha');if(!e)return 'missing';const a=e.getBoundingClientRect(),t=document.querySelector('#tray').getBoundingClientRect();return a.height>0&&a.bottom<=t.bottom+1&&a.top>=t.top-1?'':m.className+' '+Math.round(a.top-t.top)+' '+Math.round(a.bottom-t.bottom)})()")
                if seen: hid.append(x + ' ' + seen)
            if hid: print('    ', w, h, hid)
            ok(f'what it is really called can be read, {w} by {h}', not hid)
        g.set_viewport_size(size); ev("(()=>{const w=JSON.parse(__was),S=__game.S;for(const k in w)S[k]=w[k];document.querySelector('#grid').textContent='';__game.reset();__game.draw()})()"); wait(300)
        ok('the city is dark', ev("__game.app.classList.contains('unlit')&&document.querySelectorAll('.t.off').length>1")); n = ev("[__game.S.streak,__game.S.vis.map(v=>v.left).join()].join('|')")
        ev("(()=>{const S=__game.S;Object.assign(S.vis[0],{tag:'light',any:null,want:null,also:null,errand:undefined});__game.draw();document.querySelector('.t[data-id=\"Light bulb\"]').click();document.querySelector('.v').click()})()"); wait(300); ok('nobody buys what does not work', ev("!__game.S.sold['Light bulb']") and ev("[__game.S.streak,__game.S.vis.map(v=>v.left).join()].join('|')") == n); ev("document.querySelector('#w0').click()"); wait(1500)
        ok('the painted city stands behind the customers', ev("getComputedStyle(document.querySelector('#hills')).backgroundImage.includes('land_city')&&(__game.show('village'),getComputedStyle(document.querySelector('.plot')).backgroundImage.includes('land_city'))")); ev("__game.hide()"); wait(300)
        r = ev("(()=>{const S=__game.S,x=Object.keys(ONE).find(x=>BY[x].at==='city'&&BY[x].fam!=='lost'),was=[...ONE[x],x].filter(a=>S.got[a]);[...ONE[x],x].forEach(a=>S.got[a]=1);delete S.was[x];const c=S.coins,a=alone(S,x);[...ONE[x],x].forEach(a=>{if(!was.includes(a))delete S.got[a]});return [a.type,S.coins-c]})()"); ok('the machine takes no money for what is on the shelf already', r == ['no', 0])
        r = ev("(()=>{const S=__game.S;S.seen.works=1;return [waiting(S),(S.seen['page Socket']=1,waiting(S)),(S.got.Wire=1,onBench(S).forEach(x=>S.seen['page '+x]=1),waiting(S)),(S.coins=0,waiting(S)),(S.coins=30000,delete S.got.Wire,Object.keys(S.seen).forEach(k=>k.startsWith('page ')&&delete S.seen[k]),1)].join()})()"); print('    ', r); ok('there is a dot when a page can be read', r == 'true,false,true,false,1')
        click('#alone'); click('[data-wpage]'); [click(f'[data-wput="{x}"]') for x in ('Bicycle', 'Magnet', 'Copper')]; click('[data-wtry]'); ok('a wrong idea gives a little light', 'pedalled' in text('#wsay') and ev("document.querySelectorAll('.leafy .slots button').length===2") and 'undefined' not in text('#wsay'))
        click('[data-wput="Steam engine"]'); click('[data-wtry]'); ok('the first evening', ev("document.querySelector('#scene').classList.contains('on')")); scenes(); wait(300); shut(); wait(500); ok('everything starts', ev("!!__game.S.got.Electricity&&!__game.app.classList.contains('unlit')&&!asleep(__game.S,'Light bulb')&&!!__game.S.ev"))
        ev("__game.S.got.Wire=1"); give = {'street': ('Light bulb', None), 'block': ('Bicycle', None), 'square': ('Old record', None), 'offices': ('Coffee', None), 'park': ('Modern art', None), 'hall': ('Paperwork', None)}
        click('#alone')
        for q, (x, _) in give.items():
            if ev("pull(__game.S)"): ok('it blinks', q == 'park' and ev("!document.querySelector('[data-wlay]')")); click('[data-wdark="square"]'); ok('somebody has the dark hour', ev("__game.S.works.dark==='square'") and 'square' in text('#wsay'))
            click('[data-wlay]'); wait(500); click(f'[data-wgive={q}]'); click('[data-wthis="Asphalt"]'); assert ev("q=>state(__game.S,q)==='open'", q); click(f'[data-wthis="{x}"]')
            if q != 'hall':
                ev("()=>{__game.S.turn+=9;__game.show('works')}"); wait(150); click(f'[data-wgive={q}]'); m = ev("q=>{const t=theyWant(__game.S,q),i=ITEMS.find(i=>i.at==='city'&&i.fam!=='lost'&&willDo(t,i.id)&&!asleep(__game.S,i.id));__game.S.got[i.id]=1;__game.show('give',q);return i.id}", q); click(f'[data-wthis="{m}"]')
            assert ev("q=>state(__game.S,q)==='well'", q), q
        ok('six parts of the city have light, and are well', ev("lit(__game.S)===6")); click('[data-wdoor]'); scenes(); wait(300); ok('the meeting', ev("__game.S.works.met===1"))
        click('#alone'); click('[data-whome]'); scenes(); wait(300); ok('a wire home', ev("__game.S.works.home===1&&__game.S.coins<30000"))
        click('#alone'); [click(f'[data-wput="{x}"]') if x else click('[data-wpage="Phone"]') for x in ('', 'Wire', 'Loudspeaker', 'Gossip')]; click('[data-wtry]'); shut(); scenes(); wait(500); ok('the telephone, and what lay under the stones', ev("!!__game.S.got.Telephone&&!!__game.S.seen.poster"))
        ev("__game.S.got.Switchboard=1"); click('#alone'); click('[data-wboard]'); scenes(); wait(300); ok('somebody rings from home', ev("__game.S.works.first===1&&!__game.S.works.call")); ev("__game.S.turn+=4"); click('#alone'); click('[data-wboard]')
        f, t = ev("(()=>{const c=PLACE.city.CALLS.find(c=>c.id===__game.S.works.call);return [c.from,Object.keys(c.ok)[0]]})()"); click('[data-wto=nobody]'); ok('nobody is there', ev("__game.S.works.none===1") and 'nobody there' in text('#wsay')); click(f'[data-wto={t}]'); ok('two people are put through', ev("Object.keys(__game.S.works.done).length===1")); click('[data-wcord]'); shut(); ok('and something came of it', ev("!!__game.S.got.Timetable"))
        for n in range(4): ev("(()=>{const S=__game.S;__game.hide();S.got.Form=1;Object.assign(S.vis[0],{p:'inspector',tag:'',any:PLACE.city.RARE.any,odd:1,want:null,also:null,errand:undefined,left:7});__game.draw();document.querySelector('.t[data-id=Form]').click();document.querySelector('.v').click()})()"); wait(2300)
        ok('the inspector leaves his papers', ev("__game.S.works.min===4&&__game.S.works.unread===1")); click('#alone'); click('[data-wleaf]'); ok('the minutes', 'on the lid' in text('#body') and ev("!__game.S.works.unread")); ev("__game.hide()"); wait(300)
        # what is left over goes home with the captain, three for one, until the till there is full
        ev("(()=>{const S=__game.S;S.at.home.coins=1000;S.coins=9000;__game.show('boat')})()"); wait(200); a = ev("!!document.querySelector('[data-sack]')"); ev("here(__game.S).CRATES.forEach(c=>__game.S.got[c[0]]=1)"); ev("__game.show('boat')"); wait(200); g.tap('[data-sack]'); wait(300); ok('a sack for the village, when there is nothing left to buy', not a and ev("__game.S.coins===4500&&__game.S.at.home.coins===2500") and '1500' in text('#body') and ev("!document.querySelector('[data-sack]')"))
        ev("__game.show('boat')"); wait(200); g.tap('[data-sack]'); wait(300); ev("__game.S.coins=9000;__game.show('boat')"); wait(200); ok('until the till at home is full', ev("__game.S.at.home.coins===3000&&!document.querySelector('[data-sack]')&&document.querySelector('#body').textContent.includes(SACK.full)")); ev("__game.hide()"); wait(300)
    def way():
        # nobody gets stuck between two places: the captain says what is missing, one step at a time, and what waits has a dot that stays
        wait = g.wait_for_timeout; ev = g.evaluate; dot = lambda x: ev("x=>document.querySelector(x).classList.contains('dot')&&!document.querySelector(x).hidden", x); tray = lambda: ev("document.querySelector('#msg').textContent")
        ev("""()=>{window.CITY=['Socket','Phone','Car','Magnet','Copper','Wire','Loudspeaker','Petrol','Electricity','Telephone','Engine'];const s=newGame();s.seen.open=1;ITEMS.filter(i=>i.at==='home'&&i.fam!=='lost').slice(0,90).forEach(i=>s.got[i.id]=1);s.got['Steam engine']=1;fix(s);s.tow.push('city');const t=travel(s,'city',[]);ITEMS.filter(i=>i.at==='city'&&i.fam!=='lost'&&!CITY.includes(i.id)).slice(0,84).forEach(i=>t.got[i.id]=1);t.sales=40;t.coins=950;fix(t);__game.load(t);document.querySelector('#shut').hidden=true;__game.app.classList.remove('shutting');__game.draw()}"""); wait(400)
        def step(js, w): # w: which step it is now. He has a dot, says that line, will not go, and then the dot is out
            ev(f"(()=>{{const S=__game.S;{js};__game.draw();__game.save()}})()"); wait(150); a = ev("ropeway(__game.S)") == w and dot('#nBoat'); g.tap('#nBoat'); wait(350)
            r = ev("w=>{const b=document.querySelector('#body [data-tow]');return b.disabled&&b.parentElement.textContent.includes(PLACE.sea.TOW.way[w.slice(0,-1)][+w.slice(-1)])}", w); g.tap('#x'); wait(400); return a and r and not dot('#nBoat')
        give = lambda *l: f"for(const x of {list(l)})S.got[x]=1"
        ok('no light yet', step('', 'Socket0')); ok('something is missing for it', step(give('Socket'), 'Socket1')); ok('it can be done', step(give('Magnet', 'Copper'), 'Socket2'))
        ok('then the telephone', step(give('Electricity') + ';S.bench.Socket=1', 'Phone0')); ok('and what it needs', step(give('Phone'), 'Phone1')); ok('what can be done comes first', step(give('Car', 'Petrol'), 'Car2')); ok('and then the rest', step(give('Wire', 'Loudspeaker', 'Gossip'), 'Phone2'))
        ev("(()=>{const S=__game.S;S.got.Telephone=S.got.Engine=1;S.coins=950;__game.draw()})()"); wait(150); ok('he is willing', ev("count(__game.S)>=90&&!nextTow(__game.S)[3]") and dot('#nBoat'))
        # everything mixed, and a page left
        ev("""()=>{const S=__game.S;delete S.got.Telephone;delete S.got.Engine;S.bench={Socket:1};ITEMS.filter(i=>i.at==='city'&&i.fam!=='lost'&&!INVENT.includes(i.id)).forEach(i=>S.got[i.id]=1);for(const c of here(S).CRATES)if(['Telephone','Engine'].includes(c[3]))delete S.got[c[0]];S.coins=10;S.low.open=0;S.seen['step city']=S.sib.city||0;__game.draw();document.querySelector('#w0').click();(__game.idle||__game.drop||(()=>{}))()}"""); wait(300)
        ok('the tray says that a page is left', ev("!openMixes(__game.S).length") and 'a page in the manual' in tray()); g.tap('#nBoat'); wait(350); ok('and so does the captain', 'that page in the manual' in ev("document.querySelector('#body').textContent") and 'until you buy a crate' not in ev("document.querySelector('#body').textContent")); g.tap('#x'); wait(400)
        # whoever has gone home hears that there is more
        ev("(()=>{const t=travel(__game.S,'home',[]);__game.load(t);document.querySelector('#shut').hidden=true;__game.app.classList.remove('shutting')})()"); wait(400); a = dot('#nBoat') and ev("hasWord(__game.S)"); g.tap('#nBoat'); wait(350); ok('at home he says where the rope starts', a and ev("document.querySelector('#body').textContent.includes(PLACE.sea.TOW.afar)&&!document.querySelector('#body [data-tow]')")); g.tap('#x'); wait(300); ok('and only once', ev("!hasWord(__game.S)"))
        # at sea: a dot on the paper stays as long as something waits there, and there is one on the shop across
        ev("""()=>{const S=__game.S;S.tow.push('sea');const t=travel(S,'sea',[]);ITEMS.filter(i=>i.at==='sea'&&i.fam!=='lost').slice(0,60).forEach(i=>t.got[i.id]=1);t.sales=30;t.seen.paper=1;fix(t);t.paper.back='Street';__game.load(t);document.querySelector('#shut').hidden=true;__game.app.classList.remove('shutting');__game.draw()}"""); wait(400); ok('something waits on the paper', dot('#alone') and ev("BOATS.waiting(__game.S)"))
        for _ in range(3): ev("(()=>{const [a,b]=openMixes(__game.S)[0].split('+');for(const x of [a,b])document.querySelector('.t[data-id=\"'+x+'\"]').click()})()"); wait(1100); gone(); wait(300)
        ok('the dot is there after three mixes as well', dot('#alone')); ok('a dot on the shop across', dot('#across')); ev("__game.S.seen.doorsea=1"); ev("__game.on.across()"); wait(400); t = ev("document.querySelector('#dsay').textContent"); ev("document.querySelector('#dbtn [data-home]').click()"); wait(600); ok('until it has been read', len(t) > 20 and not dot('#across'))
        # and from there to the last place: the pages first, then everything else he waits for, each with a line and a dot of its own
        ev("""()=>{const s=newGame();s.seen.open=1;ITEMS.filter(i=>i.at==='home'&&i.fam!=='lost').slice(0,120).forEach(i=>s.got[i.id]=1);fix(s);s.tow.push('city','sea');let t=travel(s,'city',[]);['Electricity','Telephone','Engine'].forEach(x=>t.got[x]=1);t=travel(t,'sea',[]);const no=['Foghorn','Wireless','Mast','Tall ship',"St Elmo's fire",'Lead line','Sonar','Whale song','Humpback','Dolphin','Diving helmet','Seashell','Tide table','Calculating machine','Log line','Knot','Logbook','Sea chart','Homecoming','Cliff'];ITEMS.filter(i=>i.at==='sea'&&i.fam!=='lost'&&!no.includes(i.id)).slice(0,110).forEach(i=>t.got[i.id]=1);t.sales=40;t.coins=10;t.seen.paper=1;fix(t);__game.load(t);document.querySelector('#shut').hidden=true;__game.app.classList.remove('shutting');__game.draw()}"""); wait(400)
        def on(js, w): # the same as step, for a line that is not about a page as well
            ev(f"(()=>{{const S=__game.S;{js};__game.draw();__game.save()}})()"); wait(150); a = ev("ropeway(__game.S)") == w and dot('#nBoat'); g.tap('#nBoat'); wait(350)
            r = ev("w=>{const T=PLACE.night.TOW,b=document.querySelector('#body [data-tow]'),l=(T.way[w.slice(0,-1)]||[])[+w.slice(-1)]||T.then.find(q=>q[0]===w)[2];return !!b&&b.disabled&&document.querySelector('#body').textContent.includes(l)}", w); g.tap('#x'); wait(400); return a and r and not ev('hasWord(__game.S)') # a crate or a coat may keep the dot lit
        for js, w in (('', 'Foghorn0'), (give('Foghorn'), 'Foghorn1'), (give('Mast'), 'Foghorn2'), (give('Wireless', 'Lead line') + ';S.bench.Foghorn=1', 'Lead line1'), (give('Dolphin', 'Seashell'), 'Lead line2'), (give('Sonar', 'Tide table', 'Log line', 'Logbook') + ";S.bench['Lead line']=1", 'Tide table2')): ok('to the night: ' + w, on(js, w))
        for js, w in ((give('Calculating machine') + ";S.bench['Tide table']=1", 'cable'), ('S.seen.cable=1', 'forecast'), ('S.paper.heard.forecast=1', 'shore'), ('S.paper.shore=1', 'asked'), ('S.paper.asked=1', 'coat'), ('S.seen.tables=1', 'harbours'), ("PLACE.sea.CHART.harbours.forEach(h=>S.paper.h[h.id]='Mast')", 'Homecoming'), (give('Homecoming'), 'salt'), ('S.sib.sea=5', 'queue'), ('S.seen.queue=4', 'word')): ok('to the night: ' + w, on(js, w))
        ev("(()=>{const S=__game.S;S.seen.word=1;S.coins=9000;__game.draw();__game.save()})()"); wait(200); g.tap('#nBoat'); wait(400); ok('and then he goes', ev("!nextTow(__game.S)[3]&&!document.querySelector('#body [data-tow]').disabled")); g.tap('#body [data-tow]'); wait(900)
        for _ in range(30):
            if ev("__game.S.place==='night'&&!document.querySelector('#scene').className"): break
            ev("(performance.now=()=>window.__n=(window.__n||1e12)+1e5,document.querySelector('#scene').click())"); wait(250)
            if ev("!!document.querySelector('#body [data-go],#body [data-off]')&&__game.app.classList.contains('open')"): ev("document.querySelector('#body [data-go],#body [data-off]').click()"); wait(400)
        ok('the shop lies in the last place', ev("__game.S.place==='night'&&__game.S.tow.includes('night')&&along(__game.S,'Engine')"))
        ok('no script errors', not errs)
    def paper():
        # the paper at sea: boats that are led by a finger and wait where it lets go
        import math
        wait = lambda ms: g.wait_for_timeout(ms); ev = g.evaluate; m = g.mouse; said = lambda: ev("document.querySelector('#psay2').textContent")
        def at(q): r = ev("(()=>{const r=document.querySelector('.sheet2').getBoundingClientRect();return [r.x,r.y,__game.paper.px]})()"); return r[0] + q[0] * r[2], r[1] + q[1] * r[2]
        boat = lambda n=0: ev("n=>{const b=__game.S.paper.b[n];return [b.x,b.y]}", n)
        def tapped(q): m.move(*at(q)); m.down(); wait(50); m.up(); wait(420)  # the box does not listen to the finger that made it rise
        def lead(path, n=0):
            m.move(*at(boat(n))); m.down()
            for q in path:
                for k in range(260):
                    X, Y = at(q); m.move(X + (k % 2) * .4, Y + 34); wait(25)
                    if not ev("!!__game.paper.held&&!__game.paper.held.stop") or math.dist(boat(n), q) < 1.2: break
                if not ev("!!__game.paper.held&&!__game.paper.held.stop"): break
            m.up(); wait(150)
        def scenes(soon=0):
            if soon: g.wait_for_function("document.querySelector('#scene').classList.contains('on')", timeout=9000)
            for i in range(60):
                if not ev("document.querySelector('#scene').classList.contains('on')"): ev("delete performance.now"); return
                ev("(performance.now=()=>window.__n=(window.__n||1e12)+1e5,document.querySelector('#scene').click())"); wait(60)
        shut = lambda: gone(); keep = lambda: ev("JSON.stringify(__game.S.paper.b.map(b=>[b.x,b.y]))")
        if PART == 'debt':
            # nobody may owe anything for water they have not been let out on, and what somebody has just said is not talked over
            go = lambda js: (ev("(()=>{const S=__game.S,Q=S.paper,C=BOATS.PAPER;" + js + ";__game.save()})()"), wait(60)); coins = lambda: ev("__game.S.coins"); held_ = lambda q, ms, n=0: (m.move(*at(boat(n))), m.down(), wait(300), [(m.move(at(q)[0] + (k % 2) * .4, at(q)[1] + 34), wait(50)) for k in range(ms // 50)])
            go("S.sales=30;S.coins=20000;S.paper=BOATS.fresh();S.sib.sea=2;delete S.seen.word;delete S.seen.cable;delete S.seen.net;S.paper.oar=1;['Wireless','Sonar','Trawler'].forEach(x=>S.got[x]=1);delete S.got['Calculating machine'];PLACE.sea.CRATES.forEach(c=>S.got[c[0]]=1);S.seen.hepays=1;BOATS.fit(S,'trawler')")
            go("const b=Q.b[1];b.x=73;b.y=64;b.away=1;b.lay=[73,64];Q.c.seen=C.old.map((_,i)=>i);Q.c.end=1;S.coins=30"); ev("__game.paper.come()"); wait(500)
            ok('a ring where the cable was torn off', ev("[...document.querySelectorAll('#paper .marks .ring')].some(r=>r.getAttribute('cx')==BOATS.PAPER.old.at(-1)[0])")); held_([72, 62], 100, 1); m.up(); wait(200)
            ok('they get it up from close by', ev("__game.S.paper.b[1].hold===1&&__game.S.paper.b[1].x===BOATS.PAPER.old.at(-1)[0]") and 'four thousand' in said())
            c = coins(); ev("__game.S.coins=30"); held_([57, 57], 1500, 1); ok('with too little in the purse nothing happens and nothing is owed', coins() <= 30 and ev("__game.S.paper.b[1].cab<1&&__game.S.paper.b[1].due<1")); m.up(); wait(150); ok('and it stays there to be read', 'until you' in said())
            c = coins(); ev("__game.S.coins=2000"); p = boat(1); held_([57, 57], 700, 1); m.up(); wait(150); d = ev("__game.S.paper.c.path.reduce((s,q,i,l)=>i?s+Math.hypot(q[0]-l[i-1][0],q[1]-l[i-1][1]):0,0)"); ok('what has been sold for since buys cable', math.dist(p, boat(1)) > 1 and abs(2000 - coins() - d * 115) < 260)
            go("Q.b[1].hold=0;Object.assign(Q.b[0],{x:50,y:140,away:1,lay:[50,140]});S.coins=0"); held_([50, 120], 1200); ok('no wages for standing still', coins() == 0 and ev("__game.S.paper.b[0].due<1")); m.up(); wait(100)
            ok('an old debt is struck out', ev("(()=>{const S=JSON.parse(JSON.stringify(__game.S));S.paper.b[0].due=89.5;S.paper.b[1].cab=3302.25;fix(S);return S.paper.b[0].due<1&&S.paper.b[1].cab<1})()"))
            # a rock says what it costs, and what went with it
            go("S.coins=335;const r=C.rocks.map((r,i)=>[...r,i]).filter(r=>r[1]>40&&r[1]<140).sort((a,b)=>b[1]-a[1])[0];window.__r=r;Object.assign(Q.b[0],{x:r[0],y:r[1]+r[2]+5,away:1});Q.b[0].net={id:'Driftwood',left:5}"); ev("__game.paper.draw()"); ok('a net that is down can be seen', ev("!!document.querySelector('#paper .boat .net')")); r = ev("[__r[0],__r[1]]"); held_(r, 1500); m.up(); wait(900)
            ok('a rock says what it costs', said().endswith('-40') and coins() <= 295 and coins() > 270); ok('and that the net is gone, and nothing about a crate', 'net loose' in said() and 'floating' not in said())
            # the lead, before the first boat has come home
            go("Q.oar=0;Q.crunch=2;Q.s=[];Object.assign(Q.b[0],{x:50,y:120,away:1});S.coins=500"); ev("__game.paper.draw()"); tapped([61, 109]); ok('the lead can be thrown when they have said that there is one', ev("__game.S.paper.s.length===1")); go("Q.oar=1")
            # sent further: they are gone until they are back
            go("S.at.home=S.at.home||newGame();Q.b[0].id='Driftwood';Object.assign(Q.b[0],{x:C.berths[0][0],y:C.berths[0][1],away:0});S.got.Driftwood=1;BOATS.sail(S,0,'home');S.paper.ship.want='Fire'"); ev("__game.paper.draw()"); ok('a boat that has been sent away is not there', ev("!document.querySelector('#paper [data-b=\"0\"]')&&!!document.querySelector('#paper [data-b=\"1\"]')"))
            # the net is explained while somebody holds something for it
            go("Q.ship=null;Object.assign(Q.b[0],{x:50,y:120,away:1})"); ev("__game.paper.away()"); wait(500); x = ev("(()=>{const S=__game.S,x=Object.keys(ONE).find(x=>BY[x].at==='sea'&&ONE[x].some(r=>!S.got[r]));S.got[x]=1;delete S.was[x];__game.draw();return x})()"); tile = lambda: ev("x=>[...document.querySelectorAll('.t')].find(t=>t.dataset.id===x).click()", x); msg = lambda: ev("document.querySelector('#msg').textContent")
            tile(); wait(300); ok('what the net is for', 'one for the net' in msg() and ev("(()=>{const r=document.querySelector('#msg').getBoundingClientRect(),t=document.querySelector('#msg').parentElement.getBoundingClientRect();return r.bottom<=t.bottom+1})()")); ev("document.querySelector('#alone').click()"); wait(500); tapped([50, 120]); click_ = g.locator('#pgo .btn').first; click_.tap(); wait(200); ok('it is let down', ev("!!__game.S.paper.b[0].net&&__game.S.seen.net===1")); ev("__game.paper.away()"); wait(500)
            # an invention made from the paper comes back to the shop
            go("S.coins=9000;S.got['Calculating machine']=1"); ev("__game.paper.come()"); wait(400); ev("__game.works.invented({item:'Calculating machine',text:'It counts.',woke:[]})"); wait(900); gone(); wait(900); ok('what is worked out over the paper is shown in the shop', ev("document.querySelector('#paper').hidden") and len(msg()) > 20)
            ok('no script errors', not errs); return
        if PART == 'paper':
            ev("(()=>{const S=__game.S;S.sales=3;S.coins=900;S.paper=BOATS.fresh();S.sib.sea=0;['Wireless','Sonar','Calculating machine','Trawler','Dinghy','Lamp oil','Weather forecast'].forEach(x=>delete S.got[x]);PLACE.sea.CRATES.forEach(c=>delete S.got[c[0]]);S.got['Warm rock']=1;S.vis.forEach(v=>v.left=9);__game.draw()})()"); wait(200)
            g.tap('#alone'); wait(500); tapped(boat()); ok('the first boat asks', 'Are you the word' in said()); x = keep(); lead([[74, 146]]); ok('an oar goes overboard', ev("__game.S.paper.drop===1") and ev("PLACE.sea.OARUP") == said()); y = keep(); ok('it has moved', x != y)
            g.tap('#paper .goin'); wait(450); ok('there is always a way in', ev("document.querySelector('#paper').hidden")); ev("__game.save()"); g.reload(); wait(500)
            if ev("!document.querySelector('#shut').hidden"): g.tap('#shut'); wait(1300)
            ok('it lies where the finger let go', keep() == y); g.tap('#alone'); wait(500); tapped(boat()); ok('a tap does not move it', keep() == y); lead([[70, 150], [56, 158], [52, 157.6]]); ok('fetched home', ev("__game.S.paper.oar===1") and '+40' in said()); g.tap('[data-p=thwart]'); wait(200); ok('there is a notebook', 'notebook' in said())
            lead([[46, 152], [42, 150]]); c0 = ev("__game.S.coins"); n = ev("__game.S.paper.s.length"); tapped([32, 139]); ok('the lead is thrown for nothing', ev("__game.S.paper.s.length") == n + 1 and ev("__game.S.coins") == c0); lead([[38, 146]]); wait(800); ok('a rock with a name', ev("Object.keys(__game.S.paper.r).length===1") and "Borghild's Nine" in ev("document.querySelector('.marks').textContent")); ok('back at the quay', not ev("BOATS.out(__game.S.paper.b[0])"))
            ev("__game.S.coins=900;__game.S.got.Herring=1;__game.paper.away();__game.draw()"); wait(450); g.tap('#nBoat'); wait(400); g.tap('[data-buy]'); wait(600); ok('the crate lies out there', ev("__game.S.paper.put.id==='Twine'&&!__game.S.got.Twine")); lead([[46, 151], [44, 149.6], [32, 149.4], [22, 144]]); ok('on board', ev("__game.S.paper.b[0].box==='Twine'")); lead([[32, 149.4], [44, 149.6], [52, 157.6]]); wait(500); ok('and home', ev("!!__game.S.got.Twine")); shut(); wait(400)
            ev("(()=>{const S=__game.S;S.got['Warm rock']=1;__game.paper.draw()})()"); tapped(boat()); g.tap('[data-p^=load]'); wait(350); ev("document.querySelector('[data-stow=\"0|Warm rock\"]').click()"); wait(400); ok('something on board', ev("__game.S.paper.b[0].id==='Warm rock'")); lead([[44, 149.6], [32, 149.4], [22, 142], [19, 134], [18, 122]]); ok('the pilots', ev("!!__game.S.paper.h.pilots") and ev("PLACE.sea.HARBOURS.pilots.ask") in said()); g.tap('[data-p^=hand]'); wait(300); ok('they have it', ev("__game.S.paper.h.pilots.id==='Warm rock'"))
            # letting something down where the boat lies, and what comes up
            x = ev("Object.keys(PLACE.sea.ONE).find(x=>!ONE[x].some(y=>__game.S.got[y]))"); ev("x=>{const S=__game.S;S.got[x]=1;__game.paper.away();setTimeout(()=>{__game.draw();document.querySelector('.t[data-id=\"'+x+'\"]').click();document.querySelector('#alone').click()},420)}", x); wait(1000); tapped(boat()); g.tap('[data-p^=net]'); wait(250); ok('the net is down', ev("!!__game.S.paper.b[0].net")); ev("__game.S.paper.b[0].net.left=0;__game.paper.away()"); wait(450); g.tap('#alone'); wait(500); g.tap('[data-p^=haul]'); wait(1500); ok('it comes up as something else', ev("x=>ONE[x].every(y=>__game.S.got[y])", x)); shut(); wait(500)
            return
        ev("(()=>{const S=__game.S;S.sales=30;S.paper=BOATS.fresh();const Q=S.paper;Q.oar=1;S.sib.sea=0;Q.h={pilots:{n:1,id:'Warm rock',ok:1}};Q.b[0].x=18;Q.b[0].y=122;Q.b[0].away=1;S.vis.forEach(v=>v.left=9);S.seen.wages=S.seen.hepays=1;__game.draw()})()"); wait(200)
        # the wireless, the bottom, the machine
        ev("(()=>{const S=__game.S;['Wireless','Sonar','Calculating machine','Trawler'].forEach(x=>S.got[x]=1);S.coins=30000;PEOPLE.forEach(p=>{if(p.at==='sea')S.folk[p.id].met=1});__game.draw()})()"); g.tap('#alone'); wait(500); tapped(boat()); g.tap('[data-p^=dial]'); wait(300); r = g.locator('.dial').bounding_box(); cx, cy = r['x'] + r['width'] / 2, r['y'] + r['height'] / 2; a = -90; to = ev("(()=>{const b=__game.S.paper.b[0],h=BOATS.PAPER.harbours[2].at,d=Math.atan2(h[1]-b.y,h[0]-b.x)*180/Math.PI;return d>-90?d-360:d})()"); turn = lambda d: m.move(cx + 70 * math.cos(math.radians(d)), cy + 70 * math.sin(math.radians(d))); turn(a); m.down()
        while a > to + 1.5: a -= 3; turn(a); wait(8)
        wait(1900); m.up(); ok('a voice in the noise', ev("!!__game.S.paper.heard.over&&__game.S.paper.l.length===1")); g.tap('[data-p=back]'); wait(150); tapped(boat()); g.tap('[data-p^=ping]'); wait(1400); ok('the bottom answers', ev("Object.keys(__game.S.paper.r).length>1"))
        ev("(()=>{const S=__game.S,Q=S.paper;Q.heard.forecast=1;S.got['Weather forecast']=1;__game.paper.away()})()"); wait(450); g.tap('#alone'); wait(500); g.tap('[data-p=strip]'); wait(300); ok('no bends', 'No bends' in said()); g.tap('[data-p=back]'); wait(150); g.tap('[data-p=strip]'); wait(250); tapped([18, 120]); ok('it counts them', 'The pilots' in said()); g.tap('[data-p=back]'); wait(150)
        ev("(()=>{const Q=__game.S.paper,b=Q.b[0];b.x=33;b.y=30;b.away=1;for(let y=10;y<40;y+=3)Q.k[Math.floor(y/5)*20+6]=1;__game.paper.draw()})()"); lead([[30, 13]]); wait(300); scenes(); wait(400); ok('ashore by the lamps', ev("!!__game.S.paper.shore")); ev("(()=>{const Q=__game.S.paper,b=Q.b[0];b.x=60;b.y=152;__game.paper.draw()})()"); wait(600); lead([[52, 157.6]]); wait(500); ok('word has come', ev("!!__game.S.got['Word from land']&&!!__game.S.ev")); shut(); wait(500)
        # the cable, a bit at a time
        ev("(()=>{const S=__game.S,Q=S.paper;BOATS.fit(S,'trawler');Q.c.seen=[0,1,2,3,4,5,6,7,8];Q.c.end=Q.c.far=1;const b=Q.b.at(-1);b.x=70;b.y=60.5;b.away=1;b.lay=null;__game.paper.draw()})()"); n = ev("__game.S.paper.b.length-1"); lead([[70, 60]], n); ok('they hold the end', ev("n=>__game.S.paper.b[n].hold===1", n)); lead([[66, 48]], n); ok('and go on holding it', ev("n=>__game.S.paper.b[n].hold===1", n) and 'hold it' in said()); lead([[62, 42], [56, 33], [48, 35], [46, 36]], n); wait(9500); ok('four words', ev("__game.S.seen.cable===1") and ev("document.querySelectorAll('.wire').length") >= 13); scenes(1); wait(500)
        # the captain's boat, the table, one lamp
        ev("__game.paper.away()"); wait(450); g.tap('#nBoat'); wait(400); g.tap('[data-coat]'); scenes(1); wait(1200); q = g.locator('.wick0 button').bounding_box(); m.move(q['x'] + 60, q['y'] + 60); m.down(); ev("performance.now=()=>window.__n=(window.__n||1e12)+400"); wait(1200); m.up(); ev("delete performance.now"); scenes(1); wait(500); ok('the lamp is lit', ev("!!__game.S.seen.tables&&document.querySelector('#paper').hidden"))
        # the last thing that is done with a finger out here is to take it away
        ev("(()=>{const S=__game.S,Q=S.paper;S.got.Homecoming=1;S.sib.sea=5;Q.h={pilots:{n:1},ship:{n:1},weather:{n:1}};Q.b.forEach((b,i)=>{b.x=BOATS.PAPER.berths[i][0];b.y=158;b.hold=0});Q.put=null})()"); g.tap('#alone'); wait(500); ok('the crew is to be changed', 'Sunday' in said()); lead([[58, 154], [66, 152]]); scenes(1); wait(500); ok('they row home by themselves', ev("__game.S.seen.word===1&&__game.S.paper.b.every(b=>!BOATS.out(b))")); ev("__game.S.sib.sea=0;__game.paper.away()"); wait(450)
    def street():
        # the night: a lamp and a thumb, what goes over the church, and who minds whom. Three parts that need nothing from each other
        wait = lambda ms: g.wait_for_timeout(ms); m = g.mouse; ev = g.evaluate; say = lambda: ev("document.querySelector('#ssay').textContent"); W, H = 390, 660
        def scenes():
            for i in range(60):
                if not ev("document.querySelector('#scene').classList.contains('on')"): break
                ev("(performance.now=()=>window.__n=(window.__n||1e12)+1e5,document.querySelector('#scene').click())"); wait(60)
            ev("delete performance.now"); wait(250)
        def give(js): ev("()=>{const S=__game.S,P=here(S);S.coins=6000;P.THINGS.filter(i=>i.fam!=='lost').slice(0,120).forEach(i=>S.got[i.id]=1);['Satellite','Real rocket','Network'].forEach(x=>delete S.got[x]);['Night shift','Shift book','Teddy bear','Shadow','Lantern'].forEach(x=>S.got[x]=1);S.fresh={};" + js + ";newDeeds(S);DEEDS.length=0;document.querySelector('#grid').textContent='';__game.draw()}"); wait(200)
        LIT = "S.works.came=1;const q={ward:'Teddy bear',oven:'Cocoa',line:'Scream',yard:'Shadow',phone:'Alarm clock',wall:'Lantern'};P.POSTS.forEach((p,i)=>{if(p.bad)S.works.q[p.id]={id:q[p.id],ok:'Teddy bear',low:1,turn:0,when:i}});S.got.Satellite=1"
        def tap(sel): g.locator(sel).first.click(); wait(180)
        def slow(until=0):  # down while they breathe out, still while they breathe in
            y = H * .25; m.move(300, y); m.down(); was = time.time(); end = was + 40
            while time.time() < end:
                s = ev("(()=>{const B=__game.street.B,W=__game.street.W;return W&&!W.done?[!!B.out,B.since,W.h]:null})()")
                if not s or s[2] <= until: break
                now = time.time(); d = min(.06, now - was); was = now
                if s[0] and s[1] > .1: y += 38 * d; m.move(300, y)
                if y > H - 12: m.up(); y = H * .25; m.move(300, y); m.down()
                wait(12)
            m.up(); wait(80); return s
        low = lambda: ev("low(__game.S)"); haze = lambda q: ev("q=>+document.querySelector(q+' .haze').style.opacity", q)
        if PART == 'street':
            give(''); ok('a dot on the sign', ev("document.querySelector('#alone').classList.contains('dot')")); g.tap('#alone'); wait(300); ok('somebody in the door', ev("document.querySelector('#scene').textContent.includes('coat')")); scenes(); wait(400)
            ok('the street', ev("!document.querySelector('#street').hidden&&document.querySelectorAll('#street [data-post]').length===7&&document.querySelectorAll('#street .lit').length===6")); h0 = haze('#street'); b0 = haze('#hills')
            tap('[data-post=oven]'); ok('it is not their turn', 'Mads' in say()); tap('[data-post=ward]'); c = ev('__game.S.coins'); tap('[data-s^=settle]'); ok('the overtime', ev('__game.S.coins') == c - 60); tap('[data-s^=give]'); tap('[data-sit="ward|Teddy bear"]'); wait(300); ok('one of yours sits there', ev("post(__game.S,'ward')==='lamp'") and 'oom four' in say())
            m.move(300, 200); m.down()
            for k in range(3):
                for q in range(8): m.move(300, 200 + k * 40 + q * 14); wait(12)
                wait(700)
            m.up(); ok('too fast three times', ev("__game.street.W.waked===1&&document.querySelector('#street').classList.contains('helped')") and 'breathes out' in say())
            slow(.55); h1 = ev('__game.street.W.h'); wait(2600); ok('a rest costs nothing', abs(ev('__game.street.W.h') - h1) < .01); tap('[data-s=street]'); tap('[data-s=out]'); wait(400); ev("(()=>{const s=JSON.stringify(__game.S);__game.load(JSON.parse(s));__game.S.works.at_=1})()"); wait(200); g.tap('#alone'); wait(400); tap('[data-post=ward]'); ok('the flame is where it was', abs(ev('__game.street.W.h') - h1) < .02)
            slow(); wait(1300); ok('it is dark', low() == 1 and 'clean' in say()); tap('[data-s^=street]'); wait(2700); ok('a star, and less haze', haze('#street') < h0 and 'a star' in say())
            ok('two doors', ev("document.querySelectorAll('#street .door').length===2")); tap('[data-post=oven]'); tap('[data-s^=settle]'); ok('somebody is left standing', 'on the step' in say()); tap('[data-s=street]'); tap('[data-s=out]'); wait(500); ok('and the same behind the customers', haze('#hills') < b0 and ev("document.querySelectorAll('#hills .win').length===1"))
            ev("__game.S.turn=__game.S.works.q.ward.turn;__game.draw()"); g.tap('#alone'); wait(400); tap('[data-post=ward]'); ok('it has bitten', ev("post(__game.S,'ward')==='wrong'")); tap('[data-s^=give]'); x = ev("(()=>{const S=__game.S,w=sitsHere(S,'ward');return Object.keys(S.got).find(x=>BY[x].at==='night'&&BY[x].fam!=='lost'&&!asleep(S,x)&&willDo(w,x))})()"); ev("x=>document.querySelector('[data-sit=\"ward|'+x+'\"]').click()", x); wait(300); ok('something minds it', ev("post(__game.S,'ward')==='lamp'&&__game.street.W.h<=.61"))
            slow(); wait(1200); ok('for good', ev("post(__game.S,'ward')==='well'")); tap('[data-s^=street]'); wait(300)
            t0 = ev("(document.querySelector('#street .put').innerHTML+document.querySelector('#ssay').textContent)"); g.clock.run_for(1800000) if hasattr(g, 'clock') and False else wait(2500); ok('nothing moves by itself', ev("(document.querySelector('#street .put').innerHTML+document.querySelector('#ssay').textContent)") == t0)
        if PART == 'sky':
            give(LIT.replace("P.POSTS.forEach((p,i)=>{if(p.bad)", "P.POSTS.forEach((p,i)=>{if(['ward','oven','line'].includes(p.id))") + ";S.at.city={coins:3000,got:{Telephone:1,Engine:1}}"); g.tap('#alone'); wait(500)
            def over(dy):  # the finger follows the light, or a hand beside it
                tap('[data-s=sky]'); m.move(40, 120); m.down()
                for i in range(330):
                    b = ev("(()=>{const s=document.querySelector('#street.passing .sat');if(!s)return null;const b=s.getBoundingClientRect();return [b.x+b.width/2,b.y+b.height/2]})()")
                    if not b: break
                    m.move(b[0], b[1] + dy); wait(30)
                m.up(); wait(1500)
            c = ev('__game.S.coins'); tap('[data-s=sky]'); ok('the first time it is explained, and costs nothing', 'finger on the light' in say() and ev('__game.S.coins') == c and not ev("!!document.querySelector('#street.passing')")); over(90); ok('beside it one hears nothing', ev("!Object.values(__game.S.works.ear||{}).join('').replace(/[ 0]/g,'').length||!/1{4}/.test(Object.values(__game.S.works.ear)[0])") and ev('__game.S.coins') == c and 'without you' in say())
            over(0); ok('it is paid for when it is heard', ev('__game.S.coins') == c - 12); ok('the middle of it', ev("/1{6}/.test(Object.values(__game.S.works.ear)[0])")); c = ev('__game.S.coins'); tap('[data-s=sky]'); ok('the rest needs a darker sky, and costs nothing', ev('__game.S.coins') == c and 'light' in say())
            tap('[data-quay]'); tap('[data-s=fetch]'); ok('he has rowed', ev("__game.S.at.city.coins===1500&&__game.S.works.bucket.c===Math.floor(3000/3)" ) or ev("!!__game.S.works.bucket")); ev("__game.S.turn+=9"); c = ev('__game.S.coins'); tap('[data-s=out]'); wait(400); g.tap('#alone'); wait(400); tap('[data-quay]'); ok('and he is back', ev('__game.S.coins') > c + 100)
            tap('[data-s=out]'); wait(400); ev("(()=>{const S=__game.S;S.works.flour=1;S.gone.at=0;S.t=Date.now()-6.5*36e5;document.dispatchEvent(new Event('visibilitychange'))})()"); wait(200); ok('a phone that slept', ev("document.querySelector('#tray').textContent.includes(PLACE.night.SHIFT.floor)")); ok('and a dot', ev("document.querySelector('#alone').classList.contains('dot')")); g.tap('#alone'); wait(400); tap('[data-s=book]'); wait(300); ok('there is a line in the book', ev("document.querySelectorAll('.hw3').length>0")); tap('[data-wage="0"]'); ok('struck out', ev("__game.S.wage===0&&document.querySelectorAll('.struck').length>0")); tap('[data-wage="1"]'); ok('and written in again', ev("__game.S.wage===undefined"))
        if PART == 'ring':
            give(LIT + ";S.works.q.dome={id:'Star chart',ok:'Star chart',low:1}"); g.tap('#alone'); wait(500); c = ev('__game.S.coins'); tap('[data-arvid]'); scenes(); wait(350); ok('two buttons', ev("(()=>{const b=[...document.querySelectorAll('[data-big]')].map(b=>b.getBoundingClientRect());return b.length===2&&b[0].width===b[1].width&&b[0].height===b[1].height})()")); keep = ev('JSON.stringify(__game.S)')
            tap('[data-big="1"]'); scenes(); wait(500); m.move(300, 150); m.down()
            for q in range(70): m.move(300, 150 + q * 5); wait(14)
            m.up(); wait(2100); scenes(); ok('no', ev("__game.S.no===1&&__game.S.works.street===1") and ev('__game.S.coins') == c)
            ev("s=>{document.querySelector('#street').hidden=true;__game.load(JSON.parse(s))}", keep); wait(300); g.tap('#alone'); wait(500); tap('[data-arvid]'); scenes(); wait(350); tap('[data-big="2"]'); wait(1700); ok('all of it is lit', ev("document.querySelector('#street').classList.contains('white')") and ev('__game.S.coins') == c + 800); scenes(); wait(500)
            for k in range(3):
                m.move(300, 150); m.down()
                for q in range(75): m.move(300, 150 + q * 6); wait(12)
                m.up(); wait(60); k == 0 and ok('is that all of it', 'all of it' in say())
            wait(2100); scenes(); wait(300); ok('a star is missing', ev("!!document.querySelector('#street .gap')&&__game.S.no===2") and 'come back' in say() and ev('__game.S.coins') == c)
            ev("__game.S.got.Network=1"); tap('[data-s=out]'); wait(400); g.tap('#alone'); wait(500); ok('they are up again', ev("document.querySelectorAll('#street .lit').length===6"))
            def tie(a, b):
                q = lambda i: g.locator('[data-arvid]' if i == 'street' else f'[data-post={i}]').bounding_box(); A, B = q(a), q(b); m.move(A['x'] + A['width'] / 2, A['y'] + A['height'] / 2); m.down(); m.move(B['x'] + B['width'] / 2, B['y'] + B['height'] / 2, steps=5); m.up(); wait(60)
            tap('[data-post=ward]'); ok('a tap says what to do', 'draw a line' in say() and ev("!Object.keys(__game.S.works.ring||{}).length")); tie('ward', 'phone'); ok('and says who has whom', ' has ' in say() and 'house' not in say()); ev("__game.S.works.ring={}")
            tie('ward', 'street'); ok('a house in between', 'house' in say() and ev("!(__game.S.works.ring||{}).ward")); RING = ['ward', 'phone', 'oven', 'street', 'line', 'yard', 'dome', 'wall']
            for a, b in [('ward', 'phone'), ('oven', 'street'), ('line', 'yard'), ('dome', 'wall')]: tie(a, b); tie(b, a)
            tap('[data-s=round]'); wait(7000); ok('two that mind each other', ev("!__game.S.works.tied&&__game.S.works.tries===1"))
            for a, b in zip(RING, RING[1:] + RING[:1]): tie(a, b)
            tap('[data-s=round]'); wait(6500); ok('it goes round', ev("!!__game.S.works.tied")); wait(20500); ok('nobody is needed', ev("document.querySelectorAll('#street .lit').length===0") and 'yours' in say())
            tap('[data-own]'); wait(300); m.move(300, 200); m.down(); y = 200
            for q in range(330): y = min(H - 6, y + 1.2); m.move(300, y); wait(16)
            ok('somebody pulls the other way', ev("!!__game.street.W.said&&__game.street.W.h>.2")); m.up(); wait(6500); ok('a blue bead', ev("__game.S.lampOn===1")); tap('[data-s^=street]'); wait(300); tap('[data-quay]'); scenes(); ok('one', ev("__game.S.works.sundry===1"))
    def mended():
        # what somebody else has found: everything here has been wrong once. Small screens, two fingers, a page that goes away in the middle
        wait = lambda ms: g.wait_for_timeout(ms); ev = g.evaluate; m = g.mouse; cd = g.context.new_cdp_session(g); size = lambda w, h: (g.set_viewport_size({'width': w, 'height': h}), wait(250))
        touch = lambda kind, *q: cd.send('Input.dispatchTouchEvent', {'type': 'touch' + kind, 'touchPoints': [{'x': x, 'y': y, 'id': i} for i, x, y in q]})
        hit = lambda sel: ev("s=>{const b=document.querySelector(s);if(!b)return 0;const r=b.getBoundingClientRect();let n=0;for(let x=.5;x<10;x++)for(let y=.5;y<10;y++){const e=document.elementFromPoint(r.x+r.width*x/10,r.y+r.height*y/10);if(e&&(e===b||b.contains(e)))n++}return n}", sel)
        def load(js):
            ev("()=>{const S=__game.S,P=here(S);" + js + ";newDeeds(S);__game.save();location.reload()}"); wait(700)
            if ev("!document.querySelector('#shut').hidden"): g.tap('#shut'); wait(1300)
        def scenes(soon=0):
            if soon: g.wait_for_function("document.querySelector('#scene').classList.contains('on')", timeout=12000)
            for i in range(60):
                if not ev("document.querySelector('#scene').classList.contains('on')"): break
                ev("(performance.now=()=>window.__n=(window.__n||1e12)+1e5,document.querySelector('#scene').click())"); wait(60)
            ev("delete performance.now"); wait(250)
        if PART == 'thumb':
            say = lambda: ev("document.querySelector('#psay2').textContent"); at = lambda q: (lambda r: (r[0] + q[0] * r[2], r[1] + q[1] * r[2]))(ev("(()=>{const r=document.querySelector('.sheet2').getBoundingClientRect();return [r.x,r.y,__game.paper.px]})()"))
            def put(x, y, n=0): ev("([x,y,n])=>{const b=__game.S.paper.b[n];b.x=x;b.y=y;b.away=y<154?1:0;__game.paper.draw()}", [x, y, n]); wait(80)
            boat = lambda n=0: ev("n=>{const b=__game.S.paper.b[n];return [b.x,b.y]}", n)
            size(375, 553); load("S.sales=30;S.coins=5000;S.paper=BOATS.fresh();const Q=S.paper;Q.oar=1;Q.b[0].x=52;Q.b[0].y=158;S.sib.sea=0;S.seen.hepays=S.seen.wages=1;['Wireless','Sonar','Calculating machine','Trawler','Dinghy'].forEach(x=>delete S.got[x]);['Foghorn','Telephone','Mast','Warm rock'].forEach(x=>S.got[x]=1);Q.h={pilots:{n:1,id:'Beach fire',ok:'',turn:0}};S.turn=9;S.trunk=['Bread']")
            ok('no paper before the first sale', ev("(()=>{const s=__game.S.sales;__game.S.sales=0;__game.draw();const h=document.querySelector('#alone').hidden;__game.S.sales=s;__game.draw();return h&&!document.querySelector('#alone').hidden})()"))
            g.tap('#alone'); wait(500); g.tap('[data-p=book]'); wait(400); ok('the notebook opens', ev("document.querySelector('#app').classList.contains('open')&&!!document.querySelector('.asked')") and not errs); ev("__game.hide()"); wait(300)
            g.tap('[data-letter]'); wait(450); ok('a letter has something in it', 'sheets' in say()); g.tap('[data-p=back]'); wait(450)
            X, Y = at(boat()); m.move(X, Y); m.down(); wait(60); m.up(); wait(60); ok('the finger that asked does not answer', ev("!document.querySelector('#app').classList.contains('open')")); wait(400)
            g.tap('[data-p^=load]'); wait(350); ev("document.querySelector('[data-stow=\"0|Bread\"]').click()"); wait(400); ok('something from home on board', ev("__game.S.paper.b[0].id==='Bread'"))
            ev("__game.S.got.Dinghy=1;__game.paper.slip(0)"); wait(450); g.tap('[data-p^=yard]'); wait(350); ok('boats have a page', ev("!!document.querySelector('[data-quaydo=\"fit:dinghy\"]')")); ev("__game.hide()"); wait(300); m.move(*at([50, 60])); m.down(); m.up(); wait(450); ok('a tap on the paper and the boat is free', hit('[data-b=\"0\"]') > 40)
            ev("__game.paper.slip(0)"); wait(450); g.tap('[data-p^=yard]'); wait(350); g.tap('[data-quaydo=\"fit:dinghy\"]'); wait(400); ok('one more boat', ev("__game.S.paper.b.length===2"))
            put(70, 149.5); X, Y = at([70, 149.5]); a, b2 = at([40, 60]); touch('Start', (1, X, Y)); wait(300); touch('Move', (1, X, Y + 34)); wait(200); z = boat(); touch('Start', (1, X, Y + 34), (2, a, b2))
            for i in range(20): touch('Move', (1, X, Y + 34), (2, a + i % 2 * 3, b2)); wait(30)
            q = boat(); touch('Move', (1, X, Y + 34)); wait(150); ok('the palm does not steer', abs(q[0] - z[0]) + abs(q[1] - z[1]) < 1.5 and ev("!!__game.paper.held")); touch('End'); wait(200); ok('and then they wait', ev("!__game.paper.held")); ok('Go in is always there', hit('#paper .goin') > 90)
            ev("BOATS.PAPER.rocks.forEach((q,i)=>{__game.S.paper.r[i]='Aslak '+(i+1);__game.S.paper.s.push([q[0]+6,q[1],i%4])});__game.S.paper.s.push([24,122,1]);__game.paper.draw()"); wait(100); ok('no name on top of another', ev("(()=>{const l=[...document.querySelectorAll('#paper .nm,#paper .hn')].map(e=>e.getBoundingClientRect()),o=[...document.querySelectorAll('#paper .no')].map(e=>e.getBoundingClientRect());return l.length>3&&o.length>3&&o.every(b=>l.every(a=>a.right<=b.left+2||b.right<=a.left+2||a.bottom<=b.top+5||b.bottom<=a.top+5))&&l.every((a,i)=>a.left>=-1&&a.right<=innerWidth+1&&a.height>=10&&l.every((b,j)=>i===j||a.right<=b.left+1||b.right<=a.left+1||a.bottom<=b.top+2||b.bottom<=a.top+2))})()"))
            ev("__game.S.paper.r={}"); put(93, 148); ev("(()=>{const e=document.querySelector('[data-b=\"0\"] em');})()"); X, Y = at([93, 148]); m.move(X, Y); m.down()
            for i in range(60):
                m.move(*[v + i % 2 for v in at([93, 126])]); wait(25)
                q = ev("(()=>{const e=document.querySelector('[data-b=\"0\"] em.cry');if(!e)return null;const r=e.getBoundingClientRect();return [r.left,r.right]})()")
                if q and (q[0] < 0 or q[1] > 375): break
            m.up(); wait(200); ok('what they shout stays on the paper', not q or (q[0] >= 0 and q[1] <= 375))
            # a page that goes away in the middle of the big moments
            load("const Q=S.paper;S.got.Sonar=S.got.Wireless=S.got.Trawler=1;S.coins=30000;BOATS.fit(S,'trawler');Q.r={};Q.c.seen=[0,1,2,3,4,5,6,7,8];Q.c.end=Q.c.far=1;const n=Q.b.length-1,b=Q.b[n];b.x=48;b.y=36;b.away=1;b.hold=1;b.lay=null;Q.c.path=[[60,40],[48,36]];window.__k=n;Q.h.pilots={n:2,ok:1,id:'Warm rock'}")
            n = ev("__game.S.paper.b.length-1"); g.tap('#alone'); wait(500); ok('the cable is drawn while it is laid', ev("[...document.querySelectorAll('#paper .cable')].some(e=>!e.classList.contains('old'))")); X, Y = at(boat(n)); m.move(X, Y); m.down()
            for i in range(80):
                m.move(*(lambda v: (v[0] + i % 2, v[1] + 34))(at([46, 36]))); wait(25)
                if ev("__game.S.seen.cable===1"): break
            c = ev("__game.S.coins"); wait(1200); g.reload(); wait(700); m.up()
            if ev("!document.querySelector('#shut').hidden"): g.tap('#shut'); wait(1300)
            g.tap('#alone'); wait(400); scenes(1); wait(400); ok('the cable speaks once more after a reload', ev("!__game.S.paper.due&&__game.S.coins") == c); g.tap('#paper .goin'); wait(500); g.tap('#alone'); wait(1500); ok('and only once', ev("!document.querySelector('#scene').classList.contains('on')&&!document.querySelector('#paper').classList.contains('still')")); return
        say = lambda: ev("document.querySelector('#ssay').textContent"); tap = lambda sel: (g.locator(sel).first.click(), wait(200))
        LIT = "S.coins=6000;P.THINGS.filter(i=>i.fam!=='lost').slice(0,120).forEach(i=>S.got[i.id]=1);['Satellite','Real rocket','Network'].forEach(x=>delete S.got[x]);['Night shift','Shift book','Teddy bear','Shadow','Lantern'].forEach(x=>S.got[x]=1);S.fresh={};S.works.came=1;const q={ward:'Teddy bear',oven:'Cocoa',line:'Scream',yard:'Shadow',phone:'Alarm clock',wall:'Lantern'};P.POSTS.forEach((p,i)=>{if(p.bad)S.works.q[p.id]={id:q[p.id],ok:'Teddy bear',low:1,turn:0,when:i}});S.got.Satellite=1;S.at.city={coins:3000,got:{Telephone:1,Engine:1}};S.works.q.dome={id:'Star chart',ok:'Star chart',low:1};S.works.street=1;S.no=1;"
        size(375, 553); load(LIT); g.tap('#alone'); wait(500); ok('the captain can be reached', hit('[data-quay]') > 40); size(320, 568); wait(200); ok('and on the smallest there is', hit('[data-quay]') > 40 and hit('[data-own]') > 40 and all(hit(f'#street [data-post={x}]') > 30 for x in ('ward', 'oven', 'line', 'yard', 'phone', 'dome', 'wall'))); size(360, 640); wait(200); ok('on a narrow one too', hit('[data-quay]') > 40 and hit('[data-own]') > 40); tap('[data-own]'); ok('your own shop answers', 'so small' in say() and ev("!!document.querySelector('[data-s=lamp]')")); tap('[data-s=street]'); tap('[data-arvid]'); ok('and Arvid', ev("PLACE.night.STREET.arvid") in say())
        size(375, 553); wait(200); tap('[data-s=sky]'); tap('[data-s=sky]'); m.move(40, 120); m.down(); up = 0
        for i in range(330):
            b2 = ev("(()=>{const s=document.querySelector('#street.passing .sat');if(!s)return null;const b=s.getBoundingClientRect(),c=document.querySelector('.scoin').getBoundingClientRect();return [b.x+b.width/2,b.y+b.height/2,c.bottom]})()")
            if not b2: break
            up += b2[1] < b2[2]; m.move(b2[0], max(2, b2[1])); wait(30)
            if i == 60: ok('no word is broken in two', ev("[...document.querySelectorAll('.tape u')].every(u=>new Set([...u.children].map(e=>Math.round(e.getBoundingClientRect().top))).size<2)"))
        m.up(); ok('the light stays on the screen, and is heard', up == 0); scenes(1); wait(500); gone(); wait(500)
        size(390, 760); load(LIT + "S.got.Network=1;S.works.tries=3;S.works.ring={};[...P.POSTS.map(p=>p.id),'street'].forEach(x=>S.works.ring[x]=x);S.works.q.dome={id:'Star chart',ok:'Star chart',low:1}"); g.tap('#alone'); wait(500); tap('[data-s=round]'); wait(4500); ok('Sverre has tied one', 'Sverre' in say() and ev("!!document.querySelector('[data-s=round]')"))
        load(LIT + "S.no=0;S.works.street=0;S.works.ring=null;delete S.works.tries;delete S.got.Network"); g.tap('#alone'); wait(500); c = ev('__game.S.coins')
        for k in range(2): tap('[data-arvid]'); scenes(); wait(350); tap('[data-big=\"2\"]'); wait(500); g.reload(); wait(700); ev("(()=>{const s=document.querySelector('#shut');s.hidden||s.click()})()"); wait(1400); g.tap('#alone'); wait(500)
        ok('the cap is emptied once', ev('__game.S.coins') <= c + 1000)
        load(LIT + "S.no=1;S.works.street=1;S.coins=0;delete S.works.cap;S.works.q.ward={id:'Teddy bear',low:1,turn:S.turn+1};S.at={};S.vis.forEach(v=>v.left=9)"); wait(200); ev("(()=>{const S=__game.S,v=S.vis[0],x=Object.keys(S.got).find(x=>BY[x].at==='night'&&!asleep(S,x)&&BY[x].tags.includes(v.tag));document.querySelector('.t[data-id=\"'+x+'\"]').click();document.querySelector('.v').click()})()"); wait(1200); ok('a dot when a window goes wrong', ev("post(__game.S,'ward')==='wrong'&&document.querySelector('#alone').classList.contains('dot')"))
        # two fingers on the wheel, in a window and at the shelf
        load(LIT + "S.no=1;S.works.street=0;S.works.q={ward:{id:'Teddy bear'}};delete S.got.Satellite;S.coins=900"); gone(); g.tap('#alone'); wait(500); tap('[data-post=ward]'); ok('a lamp to turn', ev("!!__game.street.W")); touch('Start', (1, 300, 200)); y = 200
        for i in range(30): y += .3; touch('Move', (1, 300, y)); wait(20)
        touch('Start', (1, 300, y), (2, 60, 330))
        for i in range(60): touch('Move', (1, 300, y), (2, 60, 330 + i % 2)); wait(25)
        ok('a hand that rests wakes nobody', ev("(__game.street.W.waked||0)===0&&(__game.street.W.no||0)===0&&__game.street.W.turned<60")); touch('End'); wait(100); tap('[data-s=street]'); tap('[data-s=out]'); wait(500)
        x = ev("Object.keys(P=PLACE.night.ONE).find(x=>!ONE[x].some(y=>__game.S.got[y])&&(__game.S.got[x]=1))"); ev("()=>{__game.S.coins=900;__game.draw()}"); wait(200); g.tap('#alone'); wait(400); tap('[data-s=out]') if ev("!document.querySelector('#street').hidden") else 0; wait(400); ev("()=>{const t=document.querySelector('.t');t.click();document.querySelector('#alone').click()}"); wait(500)
        ok('the lamp is up', ev("__game.S.dim===true||__game.app.classList.contains('dim')")); ev("x=>document.querySelector('.t[data-id=\"'+x+'\"]').click()", x); wait(600); ok('nothing is found in full light', ev("x=>!ONE[x].some(y=>__game.S.got[y])", x))
        g.emulate_media(color_scheme='dark'); ev("()=>{const r=document.querySelector('#street');if(r&&!r.hidden)document.querySelector('[data-s=out]').click();__game.show('watch',here(__game.S).POSTS.find(p=>!p.only&&!__game.S.works.q[p.id]).id)}"); wait(500); ok('what they need can be read in the dark', ev("!!document.querySelector('#wsay em')") and not ev(READ)); g.emulate_media(color_scheme='light'); ev('__game.hide()')
    def away(to):
        # another harbour: the rope, the trunk, the way to make something out of one thing, and the closed shop to the end
        wait = lambda ms: g.wait_for_timeout(ms)
        def scenes():
            for i in range(60):
                if not g.evaluate("document.querySelector('#scene').classList.contains('on')"): break
                g.evaluate("(performance.now=()=>window.__n=(window.__n||1e12)+1e5,document.querySelector('#scene').click())"); wait(60)
            g.evaluate('delete performance.now')
        g.goto(url + '?everywhere'); wait(500)
        frm = g.evaluate(f"PLACE['{to}'].TOW.from")
        g.evaluate(f"""()=>{{const s=newGame();s.seen.open=1;__game.load(s);const S=__game.S;S.tow=['home','city','sea','night'].slice(0,['home','city','sea','night'].indexOf('{to}'));if('{frm}'!=='home')travel(S,'{frm}');
          PLACE['{frm}'].START.concat(ITEMS.filter(i=>i.at==='{frm}'&&i.fam!=='lost').slice(0,100).map(i=>i.id)).forEach(x=>S.got[x]=1);S.end=1;S.got['Steam engine']=1;[].concat(PLACE['{to}'].TOW.wants||[]).forEach(x=>S.got[x]=1);fix(S);if('{to}'==='night'){{S.seen.word=S.seen.cable=S.seen.tables=S.paper.shore=S.paper.asked=S.paper.heard.forecast=1;S.seen.queue=4;S.sib.sea=5;S.got.Homecoming=1;PLACE.sea.CHART.harbours.forEach(h=>S.paper.h[h.id]='Mast')}}S.coins=9000;S.sales=20;document.querySelector('#grid').textContent='';document.querySelector('#shut').hidden=true;__game.app.classList.remove('shutting');__game.draw()}}"""); wait(300)
        g.evaluate("__game.show('boat')"); wait(350); g.tap('[data-tow]'); wait(300); g.locator('.bk [data-take]').nth(4).tap(); g.locator('.bk [data-take]').nth(9).tap(); ok('two things in the trunk', g.evaluate("__game.S.trunk.length===2")); g.tap('[data-go]'); wait(500); scenes(); wait(900)
        ok('towed to ' + to, g.evaluate(f"__game.S.place==='{to}'&&__game.S.coins<30&&document.querySelectorAll('#grid .t').length===6+INVENT.filter(x=>along(__game.S,x)).length")); ok('the old place is kept', g.evaluate(f"__game.S.at['{frm}'].coins>5000"))
        g.evaluate("(()=>{const t=[...document.querySelectorAll('#grid .t')],h=t.find(x=>BY[x.dataset.id].at!==__game.S.place),n=t.find(x=>BY[x.dataset.id].at===__game.S.place);h.click();n.click()})()"); wait(300); ok('strangers do not mix', g.evaluate("Object.keys(__game.S.mixes).length===0"))
        g.evaluate(f"""()=>{{const S=__game.S;PLACE['{to}'].THINGS.filter(i=>i.fam!=='lost').slice(0,70).forEach(i=>{{if(!Object.values(ONE).flat().includes(i.id))S.got[i.id]=1}});Object.keys(PLACE['{to}'].ONE).slice(0,3).forEach(x=>S.got[x]=1);fix(S);S.coins=3000;S.vis.forEach(v=>{{v.any=v.want=null}});document.querySelector('#grid').textContent='';__game.draw()}}"""); wait(300)
        x = g.evaluate(f"Object.keys(PLACE['{to}'].ONE).find(x=>__game.S.got[x]&&itches(__game.S,x))"); y = g.evaluate(f"ONE[{x!r}][0]"); tile = lambda t: f'.t[data-id="{t}"]'
        if PART in ('paper', 'cable', 'debt'): paper(); ok('no errors on the way', not errs); return
        if PART in ('thumb', 'small'): mended(); ok('no errors on the way', not errs); return
        if PART in ('street', 'sky', 'ring'): street(); ok('no errors on the way', not errs); return
        if to == 'sea': pass
        elif to == 'night':
            g.evaluate("document.querySelector('#alone').click()"); wait(300); b = g.locator('#dimwheel').bounding_box(); m = g.mouse; cx, cy = b['x'] + b['width'] / 2, b['y'] + b['height'] / 2; ok('the lamp is still up', g.evaluate("__game.app.classList.contains('dim')&&!__game.app.classList.contains('low')")); m.move(cx, cy); m.down()
            for q in range(65): m.move(cx, cy + q * 1.9); wait(16)
            ok('the lamp is down', g.evaluate("__game.app.classList.contains('low')")); f = g.evaluate('__game.street.D.h')
            for q in range(6): m.move(cx, cy + 124 + q * 12); wait(12)
            ok('too fast, and they hear it', g.evaluate("__game.app.classList.contains('heard')")); m.up(); wait(2100); g.evaluate(f"document.querySelector('{tile(x)}').click()".replace(tile(x), tile(x).replace("'", "\\'"))); wait(1700)
        else:
            g.evaluate(f"document.querySelector('{tile(x)}').click()".replace(tile(x), tile(x).replace("'", "\\'"))); wait(150); g.evaluate("document.querySelector('#alone').click()"); wait(1500)
        if to != 'sea': ok('one thing alone', g.evaluate("y=>!!__game.S.got[y]", y)); wait(1000); gone(); wait(400); g.evaluate("__game.app.classList.contains('dim')&&document.querySelector('#alone').click()")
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
        wait(900); scenes(); wait(500); ok('somebody has come out', g.evaluate("n=>kin(__game.S).length===n&&document.querySelector('#across').classList.contains('open')", 2 if to == 'night' else 1))
        for q in ('boat', 'book', 'village', 'more', 'win'): g.evaluate(f"__game.show('{q}')"); wait(80)
        g.evaluate("__game.hide()"); g.evaluate("__game.show('boat')"); wait(200); g.evaluate("document.querySelector('[data-pack=\"home\"]').click()"); wait(200); g.evaluate("document.querySelector('[data-go]').click()"); wait(400); scenes(); wait(900); ok('back home', g.evaluate("__game.S.place==='home'&&!!__game.S.got.Earth"))
    def yard():
        # the pit, the bench and the road, and that nobody meets them before they are painted
        wait = lambda ms: g.wait_for_timeout(ms); ev = g.evaluate; own = "Object.keys(R).filter(k=>BY[R[k]].own||k.split('+').some(x=>BY[x].own)).length"
        ok('closed until it is painted', ev("!!SHEETOF.finds") or ev(f"{own}===0&&!yard(__game.S)&&document.querySelector('#alone').hidden"))
        g.goto(url); wait(500)
        if g.locator('#shut').is_visible(): g.tap('#shut'); wait(1300)
        ev("(()=>{const s=newGame();s.seen.open=1;s.sales=30;s.got.Iron=1;__game.load(s)})()"); wait(300); a = ev("document.querySelector('#alone').hidden"); g.tap('.t[data-id="Earth"]'); wait(200); g.tap('.t[data-id="Iron"]'); wait(600); ok('the sign is there as soon as there is a spade', a and ev("!!__game.S.got.Spade&&!document.querySelector('#alone').hidden"))
        ev("""(()=>{const s=newGame();s.seen.open=1;s.sales=30;s.coins=900;['Iron','Museum','Map','Paper','House','Book','Glass','Glasses','Window','Lightning','Bread','Oven','Dough','Wool','Blanket'].forEach(x=>s.got[x]=1);['ragnar','viggo'].forEach(x=>s.folk[x]={bag:['Fire'],love:0,hate:0,next:null,met:1,step:0,rest:0});__game.load(s)})()"""); wait(300)
        ev("(()=>{for(const x of ['Earth','Iron'])document.querySelector('.t[data-id=\"'+x+'\"]').click()})()"); wait(2200); gone(); wait(300); ok('a spade can be made', ev("__game.S.got.Spade===1&&__game.S.how.Spade[0]==='m'"))
        g.tap('#alone', force=True); wait(500); g.tap('[data-pit]'); wait(700); ok('the hole opens', ev("!document.querySelector('#pit').hidden&&__game.S.pit.hole.length>0"))
        cd = g.context.new_cdp_session(g); r = g.locator('#phold').bounding_box(); X, Y = r['x'] + 40, r['y'] + 30
        def hold(ms): cd.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': [{'x': X, 'y': Y}]}); wait(ms); cd.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []}); wait(60)
        ev("(()=>{const S=__game.S;S.pit.hole[0].d=4;S.pit.hole[0].x='Glass pear'})()"); n = ev('__game.S.coins')
        for _ in range(60):
            if ev("!!__game.S.got['Glass pear']"): break
            hold(110)
        ok('stopping in time brings it up', ev("__game.S.how['Glass pear'][0]") == 'd'); ok('digging costs', ev('S=>__game.S.pit.at>2') and ev('__game.S.coins') != n); wait(800); gone(); wait(300)
        hold(7000); ok('holding on goes through things', ev("Object.keys(__game.S.pit.known).length>0||!__game.S.pit.hole.some(h=>!h.gone)")); g.tap('#pup'); wait(450); ok('up again', ev("document.querySelector('#pit').hidden"))
        ev("(()=>{const s=JSON.parse(JSON.stringify(__game.S));s.got['Flat black stone']=1;s.coins=900;__game.load(s)})()"); wait(200); g.tap('#alone'); wait(450); g.tap('[data-lay="Flat black stone"]'); wait(350)
        def try3(*l): ev("l=>{l.forEach(x=>document.querySelector('.bk [data-put=\"'+x+'\"]').click());document.querySelector('[data-study]').click()}", list(l)); wait(300)
        try3('Bread', 'Oven', 'Dough'); ok('a wrong idea is an idea', ev("!__game.S.got.Lens&&document.querySelector('#bsay').textContent.length>10")); seen = lambda: ev("({coins:__game.S.coins,ok:[...document.querySelectorAll('.slots .ok')].map(b=>b.dataset.put),lit:[...document.querySelectorAll('.bk .maybe')].map(b=>b.dataset.put),pale:[...document.querySelectorAll('.bk .had')].map(b=>b.dataset.put),first:document.querySelector('.bk button').dataset.put,say:document.querySelector('#bsay').textContent,ask:document.querySelector('.asks p').textContent,li:document.querySelectorAll('.asks li').length,done:document.querySelectorAll('.asks li.ok').length})")
        ev("(()=>{const S=__game.S;['Sun','Ghost','King','Queen','Moon','Hammer','Fire','Goat','Book','Glass','Window','Sand','Wool','Cat'].forEach(x=>S.got[x]=1);S.coins=5000;__game.show('yard');__game.show('bench','Flat black stone')})()"); a = seen(); ask0 = a['ask']; plain = lambda: ev("[...document.querySelectorAll('.asks li b')].map(b=>b.textContent)"); ok('three riddles, and nothing is lit yet', a['li'] == 3 and a['done'] == 0 and not a['lit'] and not plain())
        try3('Hammer', 'Ghost', 'Queen'); a = seen(); ok('a miss says in plain words what they mean', len(plain()) == 3 and not a['lit']); try3('Sun', 'Moon', 'King'); a = seen(); ok('the next one lights what will do, and only that', a['first'] in a['lit'] and {'Glass', 'Sand', 'Wool'} <= set(a['lit']) and ev("l=>l.every(x=>BENCH['Flat black stone'].groups.flat().includes(x))", a['lit'])); ok('and what has been tried is pale', {'Sun', 'Ghost', 'King'} <= set(a['pale'])); ok('the question stays', a['ask'] == ask0 and len(ask0) > 30)
        try3('Window', 'Fire', 'Goat'); b = seen(); ok('what belongs there stays on the cloth, and its line is ticked', b['ok'] == ['Window'] and b['done'] == 1 and b['coins'] < a['coins'] and 'Glass' not in b['lit'])
        try3('King', 'Book'); c = seen(); ok('nobody pays for the same wrong thing twice', c['coins'] == b['coins'] and 'king' in c['say'].lower()); ev("__game.show('yard');__game.show('bench','Flat black stone')"); ok('it is remembered', seen()['ok'] == ['Window'] and seen()['lit'] == c['lit'])
        try3('Sand', 'Wool'); wait(700); ok('the bench works it out', ev("__game.S.how.Lens[0]") == 'r'); gone(); wait(300)
        g.tap('#alone', force=True); wait(450); ok('nobody says the same about the road', ev("(()=>{const l=[...document.querySelectorAll('[data-send]')].map(b=>b.parentElement.querySelector('small').textContent);return l.length>1&&new Set(l).size===l.length})()")); ev("document.querySelector('[data-send=ragnar]').click()"); wait(250); ev("document.querySelector('[data-bag=\"Blanket\"]').click()"); wait(400); ok('somebody has gone', ev("__game.S.trip.who") == 'ragnar')
        ev("(()=>{__game.S.trip.left=0;__game.on.floor()})()"); wait(100); g.tap('#alone', force=True); wait(450); ev("document.querySelector('[data-back]').click()"); wait(700); ok('and come home', ev("!__game.S.trip&&(__game.S.how['Broken door']||'')[0]") == 'x')
        for _ in range(4): ok('he tells it, with a picture', ev("document.querySelector('#scene').classList.contains('wide')")) if _ == 0 else None; wait(1700); g.tap('#scene')
        wait(700); gone(); wait(300)
        n = ev("JSON.stringify(__game.S.vis.map(v=>v.left))"); ev("(()=>{for(const x of ['Glass pear','Lightning'])document.querySelector('.t[data-id=\"'+x+'\"]').click()})()"); wait(500); ok('some pairs only make you wonder', ev("document.querySelector('#msg').textContent.includes('earring')") and ev("JSON.stringify(__game.S.vis.map(v=>v.left))") == n)
        # from sixty things on the captain says what comes next on the way to the rope, and there is a dot where it can be done
        ev("""()=>{const s=newGame();s.seen.open=1;__game.load(s);const S=__game.S;ITEMS.filter(i=>i.at==='home'&&!i.own&&i.fam!=='lost'&&!['Iron','Paper','Map','Museum','Spade'].includes(i.id)).slice(0,64).forEach(i=>S.got[i.id]=1);CRATES.forEach(c=>S.got[c[0]]=1);fix(S);S.sales=40;S.coins=700;for(const x of ['Flat black stone','Glass pear','Iron goat'])S.seen['book '+x]=1;document.querySelector('#shut').hidden=true;__game.draw()}"""); wait(300)
        dot = lambda x: ev("x=>document.querySelector(x).classList.contains('dot')&&!document.querySelector(x).hidden", x); step = lambda js: (ev(f"(()=>{{const S=__game.S;{js};__game.draw();__game.save()}})()"), wait(120), ev("ropeway(__game.S)"))[2]
        def told(k): b = dot('#nBoat'); g.tap('#nBoat'); wait(300); r = ev("k=>document.querySelector('#body [data-tow]').disabled&&document.querySelector('#body [data-tow]').parentElement.textContent.includes(WAY[k])", k); g.tap('#x'); wait(400); return r and b and not dot('#nBoat')
        ok('he has something to say about the rope', step('') == 'spade' and told('spade')); ok('and something new when that is done', step('S.got.Spade=1') == 'map' and told('map'))
        ok('a dot out the back when somebody can go', step('S.got.Map=1') == 'send' and dot('#alone') and not dot('#nBoat')); g.tap('#alone'); wait(400); ok('and she is there to be sent', ev("!!document.querySelector('[data-send=solveig]')")); g.tap('#x'); wait(400)
        ok('meanwhile the museum', step("S.trip={who:'solveig',id:'Water',left:9}") == 'museum' and told('museum')); ok('then the hole', step('S.got.Museum=1') == 'dig' and dot('#alone')); ok('then the bench', step("S.got['Flat black stone']=1;['Glass','Window','Bottle'].forEach(x=>S.got[x]=1)") == 'lens' and dot('#alone'))
        ok('then nothing before she is home', step('S.got.Lens=1') == 'wait' and not dot('#alone')); ok('then the last question', step("S.trip=null;S.got['Iron goat']=1") == 'last' and dot('#alone')); ok('and then he has his engine', step("S.got['Steam engine']=1") == '' and ev("!nextTow(__game.S)[3]") and dot('#nBoat'))
    def shelf():
        # folding the shop away, keeping a thing in the tray, and picking up again what did nothing
        wait = g.wait_for_timeout; ev = g.evaluate; click = lambda x: ev("x=>document.querySelector('.t[data-id=\"'+x+'\"]').click()", x); shut = lambda: (gone(), wait(300))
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
    def counter():
        # what happens over the counter after a no, after a yes, and when nobody can be helped
        ev = g.evaluate; wait = g.wait_for_timeout; say = lambda n=0: ev("n=>document.querySelectorAll('.v')[n].querySelector('.say').textContent", n); tray = lambda: ev("document.querySelector('#msg').textContent"); tap = lambda x: g.tap(f'.t[data-id="{x}"]'); man = lambda n=0: g.locator('.v').nth(n).tap()
        def shop(js=''): ev("js=>{const s=newGame();s.seen.open=1;__game.load(s);const S=__game.S;Object.assign(S.vis[0],{p:'anton',tag:'build',text:'I want to build something.',any:null,want:null,also:null,back:'',left:9});new Function('S',js)(S);__game.draw()}", js); wait(250)
        shop(); tap('Air'); man(); wait(600); ok('nothing is drawn over the one who says no', ev("getComputedStyle(document.querySelector('.v'),'::after').content") == 'none'); no = say()
        tap('Earth'); man(); wait(700); ok('the second try counts at once', ev("__game.S.sales===1&&!Object.keys(__game.S.mixes).length&&!Object.keys(__game.S.tried).length") and say() != no)
        man(); wait(120); ok('a double tap does not send them away', say() != ev("__game.S.vis[0].text")); wait(500); man(); wait(600); ok('but a tap can hurry them', say() == ev("__game.S.vis[0].text"))
        shop("Object.assign(S.vis[0],{tag:'',any:PLACE.home.JOBS.anton[0][1],job:'anton0',n:0,text:PLACE.home.JOBS.anton[0][0]});S.sales=9;for(const x of PLACE.home.JOBS.anton[0][1])S.got[x]=1"); t = ev("PLACE.home.JOBS.anton[0][3]"); ev("document.querySelector(`.t[data-id=\"${PLACE.home.JOBS.anton[0][1][0]}\"]`).click()"); man(); wait(230 + 700 + 260 * len(t.split()) - 150); ok('what they say can be read to the end', say() == t); wait(900); ok('and then they go', say() != t)
        shop('S.sales=9'); tap('Air'); man(); wait(500); about = "It's about " + ev('TAGNAME.build'); ok('the first no is only a joke', about not in tray()); tap('Fire'); man(); wait(500); ok('the second one says what it is about', about in tray() and about not in say()); wait(4700); man(); wait(200); ok('and so does a tap with empty hands', about in tray())
        shop(); man(); wait(200); ok('the first shop is told how it is done', 'Pick something up' in tray() and 'Anton' in tray())
        # something burns. The village has a dot, and opens where it happened
        shop("S.sales=9;Object.assign(S.vis[0],{p:'magnus',tag:'warm'});for(const p of ['gudrun','anton','magnus'])S.folk[p].met=1"); ev("()=>{window.__r=Math.random;Math.random=()=>0}"); tap('Fire'); man(); ev("Math.random=__r"); wait(900)
        ok('a house burns', ev("__game.S.folk.magnus.home==='burnt'")); ok('and the village has a dot', ev("document.querySelector('#nPlace').classList.contains('dot')")); g.tap('#nPlace'); wait(500)
        ok('it opens where it happened', ev("(()=>{const v=document.querySelector('.view').getBoundingClientRect(),h=document.querySelector('[data-v=\"@magnus\"]').getBoundingClientRect(),m=h.left+h.width/2;return document.querySelector('.home b').textContent==='Mayor Magnus'&&m>v.left+20&&m<v.right-20})()")); ok('once', not ev("document.querySelector('#nPlace').classList.contains('dot')")); g.tap('#x'); wait(400)
        ok('a house will do for a shed', ev("(()=>{const s=fix(newGame()),r=PLACE.home.AFTERS.hot.find(r=>/shed/.test(r[1]));s.got.House=1;s.vis[0]={p:'gudrun',tag:r[0],or:r[3],text:'',back:'',left:9};return offer(s,0,'House').type==='sold'})()"))
        ev("()=>{const s=newGame();s.seen.open=1;s.sales=12;for(const x of ['Mud','Dust','Lava','Steam','Rain'])s.got[x]=1;for(const d of DEEDS.filter(d=>d[2](fix(s))))s.deeds[d[0]]=1;s.streak=4;__game.load(s)}"); wait(200); tap('Fire'); wait(200); tap('Air'); wait(500); ok('coins for a deed are told about', '25 for something in the book' in tray() and ev("document.querySelector('#purse').textContent===''+__game.S.coins||new Promise(r=>setTimeout(()=>r(document.querySelector('#purse').textContent===''+__game.S.coins),500))")); ok('and it is not named', not ev("Object.keys(__game.S.deeds).some(d=>document.querySelector('#msg').textContent.includes(d))"))
        # nobody sinks behind the counter, however much they have to say
        for w, h in ((375, 667), (390, 760), (375, 553)):
            g.set_viewport_size({'width': w, 'height': h}); wait(500); r = ev("""()=>{const P=PLACE.home,bad=[],all=[...Object.values(P.PLEAS).flatMap(l=>Object.values(l).flat()),...Object.values(P.JOBS).flat().flatMap(j=>[j[0],j[2],j[3]]),...Object.values(P.SEASON).flat(),...Object.values(STORIES).flatMap(s=>s.steps.map(x=>x[0]))].sort((a,b)=>b.length-a.length).slice(0,260);__game.app.classList.remove('fold');
              const sill=document.querySelector('#sill').getBoundingClientRect().top,top=document.querySelector('#folk').getBoundingClientRect().top;for(const t of all){__game.S.vis[1]={p:'ida',tag:'warm',text:t,back:'',left:9};__game.draw();const v=document.querySelectorAll('.v'),a=v[1].querySelector('.say').getBoundingClientRect().top,f=[...v].map(e=>e.querySelector('.face').getBoundingClientRect().bottom);if(a<top-1||f.some(y=>Math.abs(y-sill)>1.5))bad.push([Math.round(a-top),f.map(y=>Math.round(y-sill)).join(),t])}return bad}"""); [print('      ', x) for x in r[:4]]; ok(f'nobody is pushed down behind the counter, {w} by {h}', not r)
        g.set_viewport_size({'width': 390, 'height': 760}); wait(400)
    def page_():
        # the big page, the crate, the pages, and a shop that is open twice
        ev = g.evaluate; wait = g.wait_for_timeout; cd = g.context.new_cdp_session(g); T = lambda k, *q: cd.send('Input.dispatchTouchEvent', {'type': k, 'touchPoints': [{'x': q[0], 'y': q[1]}] if q else []})
        ev("(()=>{const s=newGame();s.seen.open=1;s.coins=600;s.sales=3;__game.load(s)})()"); wait(200); g.tap('#nBoat'); wait(400); r = g.locator('[data-buy]').bounding_box(); x, y = r['x'] + 20, r['y'] + 12; g.touchscreen.tap(x, y); wait(100)
        ok('nothing behind the crate knows what is in it', ev("!document.querySelector('.t[data-id=Seed]')&&document.querySelector('#out').hidden&&!document.querySelector('#msg').textContent.includes('Seed')&&!document.querySelector('#fams [data-f=plant]')")); g.touchscreen.tap(x, y); wait(500); ok('the second half of a double tap does not close it', ev("document.querySelector('#reveal').className") == 'on box')
        wait(900); g.touchscreen.tap(x, y); wait(300); ok('a tap that has seen it does', ev("!document.querySelector('#reveal').className&&!!document.querySelector('.t[data-id=Seed]')&&document.querySelector('#msg').textContent.includes('Seed')&&!!document.querySelector('#fams [data-f=plant]')"))
        # Back on an Android phone, and a page that is pulled down by its head
        ev("()=>{window.CloseWatcher=class{constructor(){window.__w=this}destroy(){if(window.__w===this)window.__w=null}}}"); g.tap('#nBook'); wait(400); ok('Back closes the page', ev("(()=>{const w=__w;window.__w=null;w.onclose();return !__game.app.classList.contains('open')&&!window.__w})()")); wait(400)
        def pull(n): r = g.locator('#sheet h2').bounding_box(); T('touchStart', r['x'] + 20, r['y'] + 8); [(T('touchMove', r['x'] + 20, r['y'] + 8 + n * i / 8), wait(24)) for i in range(1, 9)]; at = g.locator('#sheet').bounding_box()['y']; T('touchEnd'); wait(450); return at
        g.tap('#nBook'); wait(450); y0 = g.locator('#sheet').bounding_box()['y']; ok('the page follows the finger', abs(pull(60) - y0 - 60) < 3); ok('a little is not enough', ev("__game.app.classList.contains('open')") and abs(g.locator('#sheet').bounding_box()['y'] - y0) < 1); pull(150); ok('pulled down', not ev("__game.app.classList.contains('open')"))
        # the last thing in the village, before the ending and after it
        ev("()=>{const s=newGame();s.seen.open=1;s.sales=300;s.end=Date.now();ITEMS.filter(i=>i.at==='home').forEach(i=>s.got[i.id]=1);delete s.got.Kite;s.low.open=1;fix(s);newDeeds(s);s.seen.deeds=Object.keys(s.deeds).length;__game.load(s)}"); wait(300); dot = "document.querySelector('#nBook').classList.contains('dot')"; a = ev(dot); ev("()=>{const S=__game.S,k=openMixes(S).find(k=>R[k]==='Kite').split('+');for(const x of k)document.querySelector('.t[data-id=\"'+x+'\"]').click()}"); wait(600); ok('the last thing gives the book a dot', not a and ev(dot))
        g.tap('#nBook'); wait(600); ok('and somebody says so', 'He has your book open' in ev("document.querySelector('#scene.on').textContent")); [(wait(500), g.tap('#scene')) for _ in range(3)]; wait(500); ok('and the book is full', ev("document.querySelector('#body').textContent.includes('the book of this place is full')&&!document.querySelector('#scene').className")); g.tap('#x'); wait(400); g.tap('#nBook'); wait(400); ok('said once', ev("!document.querySelector('#scene').className&&__game.app.classList.contains('open')")); g.tap('#x'); wait(400)
        ev("()=>{const S=__game.S;S.end=0;delete S.got.Sundry;delete S.seen['full home'];__game.load(S)}"); wait(200); a = ev(dot); g.tap('#nBook'); wait(600); ok('before the ending somebody else says it', a and 'The captain has your book' in ev("document.querySelector('#scene.on').textContent")); [(wait(500), g.tap('#scene')) for _ in range(2)]; wait(500); ok('and that one line is left', ev("!document.querySelector('#scene').className&&!document.querySelector('#body').textContent.includes('book of this place is full')")); g.tap('#x'); wait(400)
        g.tap('#nBoat'); wait(300); ok('he will tow the shop from here', ev("!!document.querySelector('#body [data-tow]')&&!document.querySelector('#body').textContent.includes('still painting')") and 'until you buy a crate' not in ev("document.querySelector('#body').textContent")); g.tap('#x'); wait(400)
        ev("()=>{const s=newGame();s.seen.open=1;s.sales=300;s.end=Date.now();ITEMS.filter(i=>i.at==='home').forEach(i=>s.got[i.id]=1);fix(s);s.tow.push(READY[READY.length-1]);const t=travel(s,READY[READY.length-1],[]);t.sales=300;ITEMS.filter(i=>i.at===t.place).slice(0,120).forEach(i=>t.got[i.id]=1);fix(t);__game.load(t)}"); wait(400); g.tap('#nBoat'); wait(400); ok('and from the last place that is open he will later', ev("READY.length===4||!document.querySelector('#body [data-tow]')&&document.querySelector('#body').textContent.includes('still painting')&&[...document.querySelectorAll('#body h3')].filter(h=>h.textContent==='The rope').length===1")); g.tap('#x'); wait(400)
        # an old tab must not write over what has been played since
        ev("(()=>{const s=newGame();s.seen.open=1;__game.load(s);__game.save()})()"); o = g.context.new_page(); o.goto(url); o.wait_for_timeout(500); o.evaluate("()=>{const S=__game.S;for(const x of ['Mud','Dust','Lava'])S.got[x]=1;S.coins=77;__game.save()}"); o.close(); g.tap('.t[data-id="Fire"]'); wait(150); g.tap('.t[data-id="Air"]'); wait(500); ok('an old tab does not wipe out newer play', ev("(()=>{const s=JSON.parse(localStorage.getItem('mud-and-sundry'));return !!s.got.Lava&&!!__game.S.got.Lava&&s.coins>=77})()"))
        ev("(()=>{const s=JSON.parse(localStorage.getItem('mud-and-sundry'));s.got.Kite=1;localStorage.setItem('mud-and-sundry',JSON.stringify(s));__game.save()})()"); wait(100); ok('and says why it looks different', ev("!!__game.S.got.Kite&&document.querySelector('#msg').textContent.includes('another window')"))
        ev("()=>{const s=newGame();s.seen.open=1;__game.load(s);window.__set=Storage.prototype.setItem;Storage.prototype.setItem=()=>{throw 1};__game.save()}"); wait(100); g.tap('nav [data-open=more].dot'); wait(400); ok('Settings says that nothing is written down', "Your shop isn't being saved" in ev("document.querySelector('#body').textContent") and 'Your shop lives' not in ev("document.querySelector('#body').textContent")); ev("()=>{Storage.prototype.setItem=__set;__game.save()}"); g.tap('#x'); wait(400); ok('and stops when it is', not ev("document.querySelector('nav [data-open=more]').classList.contains('dot')"))
    def tray():
        # the tray and a long shelf: nothing moves before the answer, nothing is lost, and everything has a name
        ev = g.evaluate; wait = g.wait_for_timeout; click = lambda x: ev("x=>document.querySelector('.t[data-id=\"'+x+'\"]').click()", x); cd = g.context.new_cdp_session(g); T = lambda k, *q: cd.send('Input.dispatchTouchEvent', {'type': k, 'touchPoints': [{'x': q[0], 'y': q[1]}] if q else []}); text = lambda: ev("document.querySelector('#msg').innerText")
        def shop(n=150, js=''): ev("([n,js])=>{const s=newGame();s.seen.open=1;ITEMS.filter(i=>i.at==='home'&&i.fam!=='lost').slice(0,n).forEach(i=>s.got[i.id]=1);s.sales=30;s.coins=3000;new Function('S',js)(s);fix(s);newDeeds(s);s.seen.deeds=Object.keys(s.deeds).length;document.querySelector('#grid').textContent='';__game.reset();__game.load(s)}", [n, js]); wait(300)
        # a drag of one row on a shelf that could roll. Chromium only rolls it in a page that has just been opened with a full shelf, so this is one
        shop(); ev('__game.save()'); q = g.context.new_page(); q.set_viewport_size({'width': 390, 'height': 844}); q.goto(url); q.wait_for_timeout(500); cq = q.context.new_cdp_session(q); Q = lambda k, *p: cq.send('Input.dispatchTouchEvent', {'type': k, 'touchPoints': [{'x': p[0], 'y': p[1]}] if p else []})
        for d in (1, -1):
            q.evaluate("document.querySelector('#shelf').scrollTop=310"); q.wait_for_timeout(300); r = q.evaluate("""d=>{const b=document.querySelector('#shelf').getBoundingClientRect(),all=[...document.querySelectorAll('#grid .t')],l=all.filter(t=>{const r=t.getBoundingClientRect();return r.top>b.top+36&&r.bottom<b.bottom-4}),a=d>0?l[2]:l[l.length-3],o=all[all.indexOf(a)+5*d],c=e=>{const r=e.getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]};return[a.dataset.id,o.dataset.id,...c(a),...c(o)]}""", d); x, y, X, Y = r[2:6]; Q('touchStart', x, y); q.wait_for_timeout(280)
            for i in range(1, 17): Q('touchMove', x + (X - x) * i / 16, y + (Y - y) * i / 16); q.wait_for_timeout(16)
            q.wait_for_timeout(120); Q('touchEnd'); q.wait_for_timeout(700); ok(f'dragged one row {"down" if d > 0 else "up"} on a long shelf', q.evaluate("([a,b])=>!!(__game.S.tried[key(a,b)]||__game.S.mixes[key(a,b)])&&document.querySelector('#shelf').scrollTop===310", r[:2]))
        # the shop stands there as it was left: the sign of an event does not push everything down in front of you
        q.evaluate("()=>{__game.S.ev={i:0,left:4};__game.save()}"); q.add_init_script("(function o(){const t=document.querySelector('#tray'),y=t&&Math.round(t.getBoundingClientRect().top);if(t&&document.querySelector('.t'))(window.__y=window.__y||[]).push(y);requestAnimationFrame(o)})()"); q.reload(); q.wait_for_timeout(900); ok('nothing slides when it is opened', q.evaluate("__y.length>9&&new Set(__y).size===1&&!!__game.S.ev&&!__game.app.classList.contains('still')"))
        q.close(); shop()
        g.set_viewport_size({'width': 390, 'height': 760}); wait(200); r = g.locator('.t[data-id="Earth"]'); ev("document.querySelector('#shelf').scrollTop=0"); wait(100); r = r.bounding_box(); T('touchStart', r['x'] + 30, r['y'] + 30); wait(280); T('touchMove', r['x'] + 60, r['y'] + 60); T('touchMove', 200, 750); wait(60); T('touchEnd'); wait(60); n = ev("document.querySelectorAll('.fly').length"); wait(400); ok('let go over nothing it goes home', n == 1 and not ev("document.querySelector('.fly,.lifted,#app.held,#app.lifting')"))
        # the last mix of something: it lies still until the tray has said what came of it
        shop(); r = ev("""()=>{const S=__game.S,k=openMixes(S).find(k=>k.split('+').some(x=>left(S,x)[1]===1)&&k.split('+')[0]!==k.split('+')[1]);return k.split('+')}"""); click(r[0]); wait(250); order = "[...document.querySelectorAll('#grid>*')].map(t=>t.dataset.id||'-').join()+document.querySelectorAll('.t.done').length"; a = ev(order); click(r[1]); wait(60); b1 = ev(order); wait(600); ok('the shelf does not give the answer away', a == b1 and ev(order) != a)
        # a hand that is quicker than the tray
        shop(); r = ev("""()=>{const S=__game.S,k=openMixes(S)[0].split('+'),d=shelf(S).find(i=>i.id!==k[0]&&!R[key(k[0],i.id)]&&!WONDER[key(k[0],i.id)]&&i.fam!=='lost').id;return[...k,d,R[key(...k)]]}"""); click(r[0]); wait(200); g.tap('#keep') if ev("!document.querySelector('#keep').hidden") else None; wait(100); click(r[1]); wait(60); click(r[2]); wait(700); ok('what was made in passing is told about', f'You made: {r[3]}.' in text())
        shop(60, "S.mixes[key('Earth','Air')]=1;S.clue.Earth='air';S.rep.air='Air'"); click('Earth'); wait(300); ok('a clue knows what has been used', "You've already used Air" in text() and "Air won't do" not in text())
        # the captain
        shop(); g.tap('#nBoat'); wait(400); c0 = ev("+document.querySelector('[data-rumour]').textContent.match(/\\d+/)[0]"); g.tap('[data-rumour]'); wait(400); n = ev('count(__game.S)'); g.tap('[data-try]'); wait(700); ok('what he said can be tried where it lies', ev('count(__game.S)') == n + 1); gone(); wait(200)
        price = lambda: ev('rumourCost(__game.S)')
        for _ in range(3): ev('rumour(__game.S)')
        ok('he gets dearer when he is asked and asked', c0 * 2 < price() <= c0 * 4 + 4); g.tap('#nBoat'); wait(400); ok('and says so, and what he said last', 'it costs more to remember now' in ev("document.querySelector('#body').textContent") and 'The last thing he said was' in ev("document.querySelector('#body').textContent")); g.tap('#x'); wait(400); a = price()
        ev("()=>{const S=__game.S;for(let n=0;n<3;n++){const k=openMixes(S).find(k=>k!==S.told).split('+');mix(S,...k)}}"); ok('and cheaper for every thing that is found without him', price() < a)
        ev("()=>{const s=newGame();s.seen.open=1;s.coins=9;s.rum=9;__game.load(s)}"); ok('somebody who is stuck can always pay him', ev("rumourCost(__game.S)<=9"))
        # what waits is said to whoever has been here a while
        shop(150, "S.coins=99999"); g.tap('.t[data-id="Earth"]'); wait(200); g.tap('#w0'); wait(200); ok('the empty tray says what is waiting', 'on the boat you can afford' in text())
        # everything has a name: in the tray, on every small screen
        for w, h in ((320, 568), (360, 740), (375, 667)):
            g.set_viewport_size({'width': w, 'height': h}); wait(400); r = ev("""()=>{const bad=[],m=document.querySelector('#msg');for(const f of [0,1]){__game.app.classList.toggle('fold',!!f);for(const i of ITEMS)if(i.at==='home'&&i.rec.length){__game.msg(i.id,i.line,'<p class="dim" data-told>+4, 3 in a row. New button above the shelf: '+FAM[i.fam][0]+'.</p>');if(!m.innerText.includes(i.id)||m.offsetHeight>document.querySelector('#tray').clientHeight)bad.push(i.id)}}__game.app.classList.remove('fold');return bad}"""); [print('      ', x) for x in r[:4]]; ok(f'a discovery has its name, {w} by {h}', not r)
        r = []
        for w in (320, 360, 375, 390): g.set_viewport_size({'width': w, 'height': 760}); wait(200); shop(400); r += ev("w=>[...document.querySelectorAll('#grid .t')].filter(t=>{const s=t.lastElementChild.matches('.clue')?t.children[1]:t.lastElementChild,d=document.createRange();d.selectNodeContents(s);const a=d.getBoundingClientRect(),b=t.getBoundingClientRect();return a.left<b.left-.5||a.right>b.right+.5||a.bottom>b.bottom}).map(t=>w+' '+t.dataset.id)", w)
        [print('      ', x) for x in r[:4]]; ok('no name is wider than its tile', not r)
        ev("localStorage.removeItem('mud-and-sundry-fold')"); shop(150); ev('__game.save()'); g.set_viewport_size({'width': 375, 'height': 553}); g.reload(); wait(500); a = ev("__game.app.classList.contains('fold')&&localStorage.getItem('mud-and-sundry-fold')===null"); g.tap('#fold'); wait(500); g.reload(); wait(500); ok('a short screen starts folded until somebody has touched the arrow', a and not ev("__game.app.classList.contains('fold')")); g.set_viewport_size({'width': 390, 'height': 760}); wait(300)
    def feel():
        # nothing gives way because something else has turned up, and the way about is always there
        ev = g.evaluate; wait = g.wait_for_timeout
        def shop(n): ev("n=>{const s=newGame();s.seen.open=1;ITEMS.filter(i=>i.at==='home'&&i.fam!=='lost').slice(0,n).forEach(i=>s.got[i.id]=1);s.sales=30;s.coins=3000;fix(s);newDeeds(s);s.seen.deeds=Object.keys(s.deeds).length;document.querySelector('#grid').textContent='';__game.reset();__game.load(s)}", n); wait(400)
        STAND = "()=>JSON.stringify([...document.querySelectorAll('#w0,#w1,#plus,#tray,#row,#shelf,nav,.v .say,#sill')].concat([...document.querySelectorAll('.t:not(.on)')].slice(0,12)).map(e=>[e.offsetLeft,e.offsetTop,e.offsetHeight]).concat([['#w0','#w1'].map(q=>Math.round(document.querySelector(q).getBoundingClientRect().top))]))"
        ev("localStorage.removeItem('mud-and-sundry-fold')")
        for w, h in ((390, 780), (320, 568), (844, 390), (1280, 800)):
            g.set_viewport_size({'width': w, 'height': h}); wait(200); shop(150); a = ev(STAND); g.tap('.t[data-id="Air"]'); wait(500); ok(f'picking something up moves nothing else, {w} by {h}', ev(STAND) == a and ev("!document.querySelector('#keep').hidden")); ok('the tag covers neither the wells nor the buttons under it', ev("()=>{const r=q=>document.querySelector(q).getBoundingClientRect(),k=r('#keep'),o=b=>Math.max(0,Math.min(k.right,b.right)-Math.max(k.left,b.left))*Math.max(0,Math.min(k.bottom,b.bottom)-Math.max(k.top,b.top)),w=r('#w0');return o(w)<w.width*w.height*.2&&o(r('#w1'))===0&&[...document.querySelectorAll('#alone,#fams button')].every(e=>o(e.getBoundingClientRect())<60)}"))
            g.tap('#w0'); wait(300)
            # one page after another without closing any of them, and the same button once more to get out
            here = lambda: ev("[document.querySelector('#st').textContent,[...document.querySelectorAll('nav .here')].map(b=>b.dataset.open).join(),document.querySelectorAll('nav [aria-current=page]').length,__game.app.classList.contains('open')]")
            g.tap('nav [data-open=boat]'); wait(500); x = here(); g.tap('nav [data-open=village]'); wait(500); y = here(); g.tap('nav [data-open=more]'); wait(500); z = here(); g.tap('nav [data-open=more]'); wait(500); ok('from page to page, and out where you came in', x == ['The boat', 'boat', 1, True] and y[1:] == ['village', 1, True] and z[1:] == ['more', 1, True] and here()[1:] == ['', 0, False])
            g.tap('nav [data-open=boat]'); wait(500); ok('the page ends where the buttons begin', ev("()=>{const s=document.querySelector('#sheet').getBoundingClientRect(),n=document.querySelector('nav').getBoundingClientRect(),v=document.querySelector('#veil').getBoundingClientRect(),side=n.height>n.width;return side?s.right<=n.left+1&&s.bottom>=innerHeight-1&&v.bottom>=innerHeight-1:Math.abs(s.bottom-n.top)<1.5&&Math.abs(v.bottom-n.top)<1.5}")); g.tap('#x'); wait(500)
        # a mix: the two go together, and nothing is left standing in the wrong place afterwards
        g.set_viewport_size({'width': 390, 'height': 780}); shop(60); a = ev("()=>openMixes(__game.S).map(k=>k.split('+')).find(([a,b])=>a!==b)"); n = ev('count(__game.S)')
        for x in a: ev("x=>document.querySelector('.t[data-id=\"'+x+'\"]').click()", x); wait(700)
        gone(); wait(700); ok('something new comes out in the middle', ev('count(__game.S)') == n + 1 and ev("()=>{const o=document.querySelector('#out');return !o.hidden&&getComputedStyle(o).opacity==='1'}")); ok('and every tile stands where it belongs', ev("[...document.querySelectorAll('.t')].every(t=>!t.getAnimations().some(a=>a.playState==='running'&&!(a instanceof CSSTransition)))"))
        ok('a row is as high before it has been seen as after', ev("async()=>{const s=document.querySelector('#shelf');let b=s.scrollHeight;for(let y=0;y<b;y+=300){s.scrollTop=y;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))}const a=s.scrollHeight;s.scrollTop=0;return a===b}"))
        # folded away and out again: the arrow turns, a new request shows, and what they say fits when it is back
        shop(150); long = "If I tell the truth about the hole in the boat, I'd like to have something in my hand to point at while I am doing it, and it can't be the boat."
        ev("t=>{for(const v of __game.S.vis)Object.assign(v,{text:t});__game.draw()}", long); wait(300); g.tap('#fold'); wait(600); ok('the arrow says that the shop is folded away', ev("document.querySelector('#fold').getAttribute('aria-pressed')==='true'&&document.querySelector('#fold').getAttribute('aria-label')==='Show the whole shop'"))
        ev("()=>{__game.S.vis[1].text='Something nobody has read.';__game.draw()}"); wait(300); ok('and who has something new to say', ev("document.querySelectorAll('.v.unread').length===1")); g.tap('#fold'); wait(700); ok('the arrow turns back', ev("document.querySelector('#fold').getAttribute('aria-pressed')==='false'&&!document.querySelector('.v.unread')")); ok('and everything they say has room', ev("[...document.querySelectorAll('.v .say')].every(s=>s.offsetTop>=0&&s.scrollHeight<=s.offsetHeight+8)"))
        ev("()=>{localStorage.removeItem('mud-and-sundry-fold');__game.save()}")
    GROWN = "()=>{const s=newGame();s.seen.open=1;s.sales=400;s.coins=9000;s.riddles=8;s.low.open=1;ITEMS.filter(i=>i.at==='home'&&i.fam!=='lost').forEach(i=>s.got[i.id]=1);__game.load(fix(s));__game.save()}"
    SKIP = """async until=>{const W=ms=>new Promise(r=>setTimeout(r,ms)),s=document.querySelector('#scene'),p=performance.now;for(let i=0;i<90&&s.className;i++){if(until&&s.querySelector('.say').textContent.includes(until))break;performance.now=()=>window.__n=(window.__n||1e12)+1e5;if(document.querySelector('#app').classList.contains('naming'))document.querySelector('#nMud').click();else s.click();await W(40)}delete performance.now;await W(300)}"""
    def looks():
        # the same for the village: names on their tiles, the big moments after a reload, the two columns, and what a page looks like
        reqs = []; c = b.new_context(viewport={'width': 390, 'height': 760}, has_touch=True, is_mobile=True, service_workers='block'); q = c.new_page(); q.on('pageerror', lambda e: errs.append(str(e))); q.on('request', lambda r: reqs.append(r.url)); q.set_default_timeout(8000); q.goto(url)
        ev, wait = q.evaluate, q.wait_for_timeout; size = lambda w, h: (q.set_viewport_size({'width': w, 'height': h}), wait(250)); TXT, SKY = "document.querySelector('#scene .say').textContent", "document.querySelector('meta[name=theme-color]').content"
        q.wait_for_function("document.querySelector('#shut').classList.contains('there')"); ok('the note comes with its paper', ev("(()=>{const i=document.querySelector('#shut img');return i.complete&&i.naturalWidth>0&&document.fonts.check('40px \"Reenie Beanie\"')})()")); q.tap('#shut'); wait(1300)
        ok('the letters are our own', ev("Promise.all(['16px \"Bowlby One\"','500 16px \"Familjen Grotesk\"','700 16px \"Familjen Grotesk\"'].map(f=>document.fonts.load(f))).then(l=>l.every(x=>x.length))") and all(r.startswith((url, 'data:', 'blob:')) for r in reqs)); ok('nobody else is asked for anything', not [r for r in reqs if not r.startswith((url, 'data:', 'blob:'))])
        ev(GROWN); wait(300)
        for w, h in ((320, 568), (375, 667), (430, 860)):
            size(w, h); r = ev("""()=>{const W=t=>{const g=document.createRange();g.selectNodeContents(t.lastElementChild||t);const b=g.getBoundingClientRect(),k=t.getBoundingClientRect();return b.left<k.left-.5||b.right>k.right+.5};return [...document.querySelectorAll('.t')].filter(t=>W(t)&&(t.classList.add('long'),W(t))).map(t=>t.dataset.id)}"""); print('       ', r[:6]) if r else None; ok(f'every name stays on its tile, {w} wide', not r)
        size(320, 568); ev("()=>{if(!__game.app.classList.contains('fold'))document.querySelector('#fold').click();if(!__game.app.classList.contains('held'))document.querySelector('.t').click()}"); wait(500); ok('Give hides the dots, and the folded shop reaches the edge', ev("document.querySelector('#stall').offsetTop===0&&[...document.querySelectorAll('.pips')].every(p=>{const b=p.querySelector('b').getBoundingClientRect(),i=p.querySelectorAll('i');return i[0].getBoundingClientRect().left>=b.left&&i[6].getBoundingClientRect().right<=b.right})")); ev("()=>{document.querySelector('.t.on').click();document.querySelector('#fold').click()}"); wait(500)
        size(390, 760); ok('nothing red through somebody who says no', ev("(()=>{const v=document.querySelector('.v');v.classList.add('no');const c=getComputedStyle(v,'::after').content;v.classList.remove('no');return c==='none'})()"))
        ok('a thing in the air does not take the shelf along', ev("(()=>{const a=__game.app;a.classList.add('lifting');const o=getComputedStyle(document.querySelector('#shelf')).overflowY;a.classList.remove('lifting');return o==='hidden'})()"))
        # the bar over the page, the cellar when there is nothing to lower, and the one who sits there afterwards
        c0 = ev(SKY); q.tap('#nBook'); wait(400); ev('__game.hide()'); ev("(()=>{const S=__game.S;Object.keys(LOST).filter(x=>BY[x].at==='home').forEach(x=>{S.got[x]=1;if(LOST[x][2])S.back[x]=LOST[x][2]});S.nob=5;S.body='';fix(S);S.low.ask=[];S.low.on='';__game.down()})()"); wait(500)
        ok('a cellar with nothing in it to do says why', ev("document.querySelector('#cellar').classList.contains('still')&&getComputedStyle(document.querySelector('#lgrid')).display==='none'&&document.querySelector('#lsay').textContent.length>40")); ok('the bar over the page is as dark as the cellar', ev(SKY) != c0); q.tap('#up'); wait(500); ok('and red again upstairs', ev(SKY) == c0)
        # a quick hand mixes something new and then something that does nothing, before the first has landed: the streak is over by then, and the tune has to find a bar all the same
        ok('a hit that lands after a miss still sounds', ev("(()=>{try{__game.snd.hit(0);return true}catch(e){return e.message}})()") is True)
        ev("(()=>{const S=__game.S;S.got.Sundry=1;S.end=Date.now();S.body='Golem';S.coins=100;__game.save();__game.draw()})()"); l = []
        for _ in range(3): ev("document.querySelector('#hatch').click()"); wait(150); l.append(ev("document.querySelector('#msg').textContent")); q.reload(); wait(450)
        ok('Sundry goes on where he was after a reload', len(set(l)) == 3); dot = lambda n: (ev(f"(()=>{{const S=__game.S;CRATES.forEach(c=>S.got[c[0]]=1);S.cards=S.cards||0;S.coins={n};__game.drawPurse()}})()"), wait(80), ev("document.querySelector('#nBoat').classList.contains('dot')"))[2]
        ok('a dot on the boat when a passage can be paid', [dot(100), dot(1600), dot(100)] == [False, True, False]); l = []
        for k in range(3): ev(f"__game.S.coins=9000;__game.S.cards={k};__game.on.passage()"); wait(250); l.append(ev(TXT)); wait(500); q.tap('#scene'); wait(700); q.tap('#scene'); wait(700); ev("document.querySelector('#scene').className&&document.querySelector('#scene').click()"); wait(500)
        ok('no two passages begin alike', len(set(l)) == 3)
        # the last tap has been paid with an evening's work: a reload in the middle of it must not swallow it
        ev(GROWN); ev("(()=>{const S=__game.S;S.nob=5;S.body='Golem';ITEMS.filter(i=>i.at==='home').forEach(i=>{if(i.id!=='Sundry')S.got[i.id]=1});__game.save();__game.draw();__game.down()})()"); wait(500); ev("document.querySelector('.lt[data-id=\"Mud\"]').click();document.querySelector('[data-go]').click()"); wait(400); ev(SKIP, 'Nothing comes off')
        q.reload(); wait(700); ok('the rain is still there after a reload', 'You go out' in ev(TXT) and ev('!!__game.S.end')); ev(SKIP, ''); q.reload(); wait(700); ok('and only once', not ev("document.querySelector('#scene').className"))
        ev("__game.show('book')"); wait(400); ok('a picture in the book is a button', ev("(()=>{const h=document.querySelector('#body [data-hung]');h&&h.click();return !!h&&document.querySelector('#scene').classList.contains('wide')})()")); ev(SKIP, ''); ev('__game.hide()'); wait(300)
        # a hole that is finished with this spade
        ev(GROWN); ev("(()=>{const S=__game.S;delete S.got['Spade with a twist'];GROUND.slice(0,3).forEach(z=>S.got[z.need]!==0&&(z.need===''||z.need==='Spade'||S.got[z.need])&&z.in.forEach(x=>S.got[x]=1));fix(S);delete S.got['Glass pear'];__game.pit.down();S.pit.hole=[{d:4,x:'Glass pear'}]})()"); wait(500)
        for _ in range(80):
            if ev("!!__game.S.got['Glass pear']"): break
            ev('__game.pit.press()'); wait(90); ev('__game.pit.release()'); wait(20)
        wait(900); q.tap('#reveal'); wait(400); ok('a hole that is finished says what it wants', ev("document.querySelector('#phold').disabled&&document.querySelector('#phold').textContent==='Not with this one'&&document.querySelector('#psay').textContent.length>20")); q.tap('#pup'); wait(400); c.close()
    def wide():
        # two columns: a phone on its side, tablets, a laptop
        c = b.new_context(viewport={'width': 568, 'height': 320}, has_touch=True, is_mobile=True, service_workers='block'); q = c.new_page(); q.on('pageerror', lambda e: errs.append(str(e))); q.set_default_timeout(8000); q.goto(url); ev, wait = q.evaluate, q.wait_for_timeout; size = lambda w, h: (q.set_viewport_size({'width': w, 'height': h}), wait(250)); ev(GROWN); wait(200); ev("document.querySelector('#shut').hidden=true;__game.app.classList.remove('shutting')")
        IN = "l=>l.filter(s=>{const e=document.querySelector(s);if(!e)return 1;const r=e.getBoundingClientRect();return r.width<8||r.left<-1||r.top<-1||r.right>innerWidth+1||r.bottom>innerHeight+1})"
        ev("()=>{const S=__game.S;['Glass pear'].forEach(x=>delete S.got[x]);S.vis.forEach((v,i)=>Object.assign(v,{p:['gudrun','anton','holm'][i],text:'It is quiet over there. '.repeat(5).slice(0,116),back:null,left:9}));S.ev={i:0,left:4};__game.save();__game.draw()}")
        for w, h in ((568, 320), (667, 331), (844, 390), (1280, 800), (820, 1180)):
            size(w, h); ev('__game.draw()'); wait(500)
            r = ev(IN, ['#tray', '#stall', '#shelf', 'nav', '#purse', '#sign', '#nBoat', '[data-open=more]']) + ev("""()=>{const l=[],a=document.querySelector('header').getBoundingClientRect(),s=document.querySelector('#shelf').getBoundingClientRect(),f=[...document.querySelectorAll('.v')];if(document.documentElement.scrollWidth>innerWidth)l.push('wider than the screen');if(__game.app.offsetWidth<innerWidth-1)l.push('a strip in the middle');
              f.forEach((v,i)=>{const r=v.querySelector('.say').getBoundingClientRect(),c=v.querySelector('.face').getBoundingClientRect(),n=f[i+1]&&f[i+1].getBoundingClientRect();if(r.top<a.bottom-15||n&&r.right>n.left+1||r.right>innerWidth||(r.bottom>c.top+4&&r.left<c.right-4))l.push('what '+i+' says')});
              if([...document.querySelectorAll('.t')].filter(t=>{const r=t.getBoundingClientRect();return r.top>=s.top-1&&r.bottom<=s.bottom+3}).length<(innerHeight<330?3:8))l.push('hardly any shelf');return l}""")
            ev("__game.down()"); wait(500); r += [x + ' in the cellar' for x in ev(IN, ['#up', '#lcoin', '#voices', '#lsay', '#lfams', '#hole'])] + ev("(()=>{const q=s=>document.querySelector(s).getBoundingClientRect(),l=[];if(q('.lt').top>innerHeight-40)l.push('no shelf in the cellar');if(q('#beam').right>q('#lcoin').left||q('#beam').left<q('#up').right-12)l.push('the writing in the cellar');return l})()"); ev("document.querySelector('#up').click()"); wait(450)
            ev("__game.pit.down()"); wait(400); r += [x + ' in the hole' for x in ev(IN, ['#phold', '#pup', '#deep', '#pcoin', '#psay'])]; ev("__game.pit.up()"); wait(350); ev("__game.show('boat')"); wait(400); r += [x + ' on a page' for x in ev(IN, ['#x', '#st'])]; ev('__game.hide()'); wait(350)
            ev("__game.scene([{cam:[.46,.61,3.3],text:'Nothing comes off.'}])"); wait(300); r += [x + ' in a scene' for x in ev(IN, ['#scene p'])]; wait(300); ev(SKIP, ''); print('       ', r) if r else None; ok(f'everything in its place, {w} by {h}', not r)
        size(844, 390); ev("localStorage.removeItem('mud-and-sundry')"); q.goto('about:blank'); q.goto(url); wait(900); ok('the shutters can be opened on their side', not ev(IN, ['#shut .openup', '#shut .note'])); c.close()
    def twice():
        # what went wrong when somebody tapped twice, had the game open for a long time, or went back on what they had done
        ev = g.evaluate; wait = g.wait_for_timeout; body = lambda: ev("document.querySelector('#body').textContent")
        def shop(n, js=''): ev("([n,js])=>{const s=newGame();s.seen.open=1;ITEMS.filter(i=>i.at==='home'&&i.fam!=='lost').slice(0,n).forEach(i=>s.got[i.id]=1);s.sales=30;s.coins=3000;new Function('S',js)(s);fix(s);newDeeds(s);s.seen.deeds=Object.keys(s.deeds).length;document.querySelector('#grid').textContent='';__game.reset();__game.load(s);__game.save()}", [n, js]); wait(250)
        kinds = "Object.keys(__game.S.got).length"
        shop(140); n = ev(kinds); g.tap('nav [data-open=more]'); wait(300); r = ev("(()=>{const b=document.querySelector('[data-reset]');b.scrollIntoView({block:'center'});const r=b.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]})()")
        g.touchscreen.tap(*r); wait(80); ev("document.querySelector('[data-reset]').click()"); wait(200); ok('a double tap does not empty the shop', ev(kinds) == n and 'Tap again' in body())
        if ev("!!document.querySelector('#fold,#knob')||1"): ev("localStorage.setItem('mud-and-sundry-fold','1')")
        wait(1000); ev("document.querySelector('[data-reset]').click()"); wait(400); ok('two taps do', ev(kinds) == 4); ok('and the new shop is not folded away', ev("!document.querySelector('#app').classList.contains('fold')"))
        if ev("!document.querySelector('#shut').hidden"): g.tap('#shut'); wait(1500)
        g.tap('nav [data-open=more]'); wait(300); ok('the old one can be had back', ev("!!document.querySelector('[data-old]')")); ev("document.querySelector('[data-old]').click()"); wait(500); ok('with everything in it', ev(kinds) == n and ev("Object.keys(JSON.parse(localStorage.getItem('mud-and-sundry')).got).length") == n)
        g.tap('nav [data-open=more]'); wait(300); ev("document.querySelector('[data-import]').click();document.querySelector('#pre').value='MUD'+btoa(JSON.stringify({...JSON.parse(JSON.stringify(__game.S)),ed:99}))"); ev("document.querySelector('[data-load]').click()"); wait(300); ok('a shop from a newer game says so', 'newer version' in body() and ev(kinds) == n)
        ev("document.querySelector('#pre').value='MUD'+btoa(JSON.stringify({...newGame(),vis:[{},null,null]}))"); ev("document.querySelector('[data-load]').click()"); wait(300); ok('a broken one changes nothing', ev(kinds) == n and ev("Object.keys(JSON.parse(localStorage.getItem('mud-and-sundry')).got).length") == n); ev("document.querySelector('#x').click()"); wait(300)
        # two big moments at once, with a hand that goes on tapping
        ev("()=>{for(const n of ['Mud','Dust'])__game.reveal({id:n,title:'x',name:n,line:'y'})}"); name = "(document.querySelector('#reveal.on h2')||{}).textContent"
        for _ in range(8): ev("document.querySelector('#reveal').click()"); wait(200)
        ok('a hand that is still tapping closes nothing', ev(name) == 'Mud'); wait(800); ev("document.querySelector('#reveal').click()"); wait(100); ok('the second one waits its turn', ev(name) == 'Dust'); wait(800); ev("document.querySelector('#reveal').click()"); wait(100); ok('and then it is over', not ev(name))
        # the road, the stranger, the last lost thing, the bench
        r = ev("""()=>{const S=__game.S,go=Object.keys(TRIPS)[0],bad={road:0,two:0};S.got.Map=S.got.Spade=S.got.Museum=1;S.sales=60;S.folk[go].met=1;S.vis=[null,null,null];S.vis=[{p:go,tag:'warm',text:'x',back:'',left:9},null,null];S.vis[1]=visitor(S);S.vis[2]=visitor(S);const b=Object.keys(S.got).find(x=>!BY[x].tags.includes(PEOPLE.find(p=>p.id===go).hate));S.trip=null;const t=send(S,go,b);
          for(let n=0;n<900;n++){if(S.vis.some(v=>v&&v.p===go))bad.road++;const i=n%3;S.vis[i]=null;S.last='';S.vis[i]=visitor(S);if(S.vis.filter(v=>v&&v.p==='stranger').length>1)bad.two++;}S.trip=null;return [t.type,bad.road,bad.two]}"""); ok('whoever is on the road is not in the shop as well', r[0] == 'gone' and r[1] == 0); ok('one stranger at a time', r[2] == 0)
        shop(60, "const x=lostHere(S).find(x=>LOST[x][2]);S.got[x]=1;S.low.open=1;S.seen.x=x"); ev("document.querySelector('#fams [data-f=lost]').click()"); wait(200); a = ev("document.querySelectorAll('#grid .t').length"); ev("()=>{const S=__game.S;delete S.got[S.seen.x];__game.drawShelf()}"); wait(100); ok('no empty shelf when the last of a kind goes home', a == 1 and ev("document.querySelectorAll('#grid .t').length") == 60)
        r = ev("""()=>{const S=__game.S;S.coins=5000;const x=Object.keys(BENCH).find(x=>BENCH[x].else&&BENCH[x].else.length>1&&BENCH[x].cost),B=BENCH[x];S.got[x]=1;S.got.Museum=1;if(B.needs)S.got[B.needs]=1;const l=B.else.map(e=>e[0].slice(0,3));l.flat().forEach(y=>S.got[y]=1);if(B.after)Object.keys(BENCH).forEach(y=>{if(y!==x)S.bench[y]=1});const c=[];for(const n of [0,1,0,1]){const a=S.coins,r=study(S,x,l[n]);c.push(r.type==='belief'?a-S.coins:r.type)}return [B.cost,c]}"""); ok('a wrong idea costs nothing, the second time either', r[1] == [0, 0, 0, 0])
        # the page about the last thing
        shop(60); ev("()=>{const W=PLACE.home.WIN;for(const k of BY[W].rec)k.split('+').forEach(x=>__game.S.got[x]=1);__game.drawShelf();window.__w=BY[W].rec[0].split('+')}"); wait(100); ev("()=>__w.forEach(x=>document.querySelector('.t[data-id=\"'+x+'\"]').click())"); wait(300); g.tap('nav [data-open=more]'); wait(2500); ok('the last page does not push in over another one', 'Settings' in ev("document.querySelector('#st').textContent")); g.tap('#x'); wait(900); ok('it comes when you are free', ev("!!document.querySelector('#win')")); g.tap('#x'); wait(300)
        ev("__game.show('book',PLACE.home.WIN)"); wait(200); g.locator('[data-win]').tap(); wait(200); ok('and can be opened again', ev("!!document.querySelector('#win')")); g.tap('#x'); wait(300)
    def update():
        # a new version is out, and the line goes when half of it has come. Whoever plays keeps a whole shop, the old one or the new
        st = {'two': 0, 'cut': None}; here_ = os.path.abspath(ROOT)
        class Line(http.server.SimpleHTTPRequestHandler):
            def log_message(self, *a): pass
            def do_GET(self):
                p = self.path
                if st['cut'] and st['cut'](p): self.connection.close(); return
                if st['two'] and p in ('/', '/index.html', '/sw.js'):
                    t = open(os.path.join(here_, 'sw.js' if p == '/sw.js' else 'index.html'), encoding='utf-8').read(); t = __import__('re').sub(r'(engine|game)\.js\?v=\w+', lambda m: m.group(1) + '.js?v=two', t).encode(); self.send_response(200); self.send_header('Content-Type', 'text/javascript' if p == '/sw.js' else 'text/html'); self.send_header('Cache-Control', 'no-cache'); self.send_header('Content-Length', str(len(t))); self.end_headers(); self.wfile.write(t); return
                try: super().do_GET()
                except OSError: pass
            def end_headers(self): self.send_header('Cache-Control', 'no-cache') if not st['two'] or self.path not in ('/', '/index.html', '/sw.js') else None; super().end_headers()
        sv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Line, directory=ROOT)); threading.Thread(target=sv.serve_forever, daemon=True).start(); u = f'http://127.0.0.1:{sv.server_port}/'
        c = b.new_context(viewport={'width': 390, 'height': 760}, has_touch=True, is_mobile=True); q = c.new_page(); q.set_default_timeout(9000); q.goto(u); q.wait_for_timeout(500); q.tap('#shut'); q.wait_for_timeout(1200)
        q.evaluate("navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready).then(()=>1)"); q.wait_for_function("caches.keys().then(async k=>{const c=await caches.open(k.find(x=>x.startsWith('mud-')));return (await c.keys()).length>30&&!!navigator.serviceWorker.controller})")
        whole = lambda: q.evaluate("!!(window.__game&&__game.S&&__game.scene&&__game.pit)&&document.querySelectorAll('.t').length>3"); st['cut'] = lambda p: True; q.reload(); q.wait_for_timeout(700); ok('without a line the shop opens', whole())
        ok('and the letters are there', q.evaluate("document.fonts.load('16px \"Bowlby One\"').then(l=>l.length>0,()=>false)")); st.update(two=1, cut=lambda p: p not in ('/', '/index.html')); q.reload(); q.wait_for_timeout(3600); ok('half a new version is not used', whole())
        st['cut'] = lambda p: True; q.reload(); q.wait_for_timeout(700); ok('and not the next time either', whole()); st['cut'] = None; q.reload(); q.wait_for_timeout(1500); ok('when the line is back the whole of it comes', whole() and q.evaluate("[...document.scripts].some(s=>s.src.endsWith('engine.js?v=two'))")); c.close(); sv.shutdown()
    def pictures():
        # what is taken in the hand has its picture at once, and no picture is asked for twice
        log = []
        class Line(http.server.SimpleHTTPRequestHandler):
            def log_message(self, *a): pass
            def do_GET(self):
                log.append(self.path)
                try: super().do_GET()
                except OSError: pass
            def end_headers(self): self.send_header('Cache-Control', 'public, max-age=604800' if '.webp?v=' in self.path else 'no-cache'); super().end_headers() # as in hosting/nginx.conf
        sv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Line, directory=ROOT)); threading.Thread(target=sv.serve_forever, daemon=True).start(); u = f'http://127.0.0.1:{sv.server_port}/'
        c = b.new_context(viewport={'width': 390, 'height': 760}, has_touch=True, is_mobile=True, device_scale_factor=2); q = c.new_page(); q.set_default_timeout(9000); errs = []; q.on('pageerror', lambda e: errs.append(str(e))); q.goto(u); q.wait_for_timeout(500); q.tap('#shut'); q.wait_for_timeout(1000)
        q.evaluate("caches.open('mud-v5').then(c=>Promise.all(['icons/sheet1.webp','icons/sheet2.webp?v=0ld'].map(f=>c.put(f,new Response('old')))))")
        q.evaluate("navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready).then(()=>1)"); q.wait_for_function("caches.open('mud-v5').then(async c=>{const l=(await c.keys()).map(r=>r.url);return l.filter(u=>/webp/.test(u)).length>15&&!l.some(u=>/sheet1\\.webp$|0ld/.test(u))&&!!navigator.serviceWorker.controller})"); ok('the offline copy lets go of pictures that have been painted anew', True)
        q.reload(); q.wait_for_function("Object.values(__game.INK).length>8&&Object.values(__game.INK).every(Boolean)"); q.wait_for_timeout(400); log.clear(); q.evaluate("performance.clearResourceTimings()")
        lit = "const lit=c=>{if(!c||c.tagName!=='CANVAS')return 0;const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0;for(let i=3;i<d.length;i+=4)n+=d[i]>200;return n/d.length>.03};"
        got = [q.evaluate("async id=>{" + lit + "const t=document.querySelector('.t[data-id=\"'+id+'\"]');t.click();const a=lit(document.querySelector('.fly .ic'));await new Promise(r=>setTimeout(r,350));const b=lit(document.querySelector('#w0 .ic'));document.querySelector('#w0').click();await new Promise(r=>setTimeout(r,120));return a&&b}", x) for x in ('Earth', 'Water', 'Fire', 'Air')]
        ok('what you pick up has its picture at once', all(got))
        q.evaluate("['Fire','Water'].forEach(x=>document.querySelector('.t[data-id='+x+']').click())"); q.wait_for_function("__game.result"); ok('and so has what comes out of it', q.evaluate("(()=>{" + lit + "return lit(document.querySelector('#out .ic'))})()"))
        q.wait_for_timeout(500); ok('and nothing is asked for again', not [x for x in log if '.webp' in x] and q.evaluate("performance.getEntriesByType('resource').filter(e=>/webp/.test(e.name)).length") == 0); ok('pictures: no errors', not errs); c.close(); sv.shutdown()
    if PART in AWAY: away(AWAY[PART])
    if PART in ('', 'small'): looks()
    if PART in ('', 'twice'): twice()
    if PART in ('', 'thumb'): update(); pictures(); wide()
    if PART in ('', 'calm'): calm()
    if PART in ('', 'shop'): upstairs(); page_()
    if PART in ('', 'read'): readable()
    if PART in ('', 'asks'): requests(); counter()
    if PART in ('', 'feel'): feel()
    if PART in ('', 'shelf'): shelf(); tray()
    if PART in ('', 'cellar'): cellar()
    if PART in ('', 'yard'): yard()
    if PART in ('', 'way'): way()
    n = g.evaluate("count(__game.S)"); g.reload(); g.wait_for_timeout(500); ok('save survives reload', g.evaluate("count(__game.S)") == n); ok('no script errors', not errs)
