"""Plays the game in a phone-sized Chromium. pip install playwright && playwright install chromium; python3 tests/play.py
Covers: an old save, tapping, dragging, selling, opening a crate, every page, and 500 fast random taps."""
import functools, http.server, os, threading
from playwright.sync_api import sync_playwright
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
    b = p.chromium.launch(); c = b.new_context(viewport={'width': 390, 'height': 760}, has_touch=True, is_mobile=True); g = c.new_page()
    errs = []; g.on('pageerror', lambda e: errs.append(str(e))); url = f'http://127.0.0.1:{srv.server_port}/'; g.goto(url); g.wait_for_timeout(400)
    def ok(name, v): print('ok  ' if v else 'FAIL', name); assert v, name
    # a save from the first version: fewer people, no newer fields, and a failed mix that is a recipe today
    g.evaluate("""()=>{const s=JSON.parse(JSON.stringify(newGame()));['hint','warm','asked','deeds','riddles','good','rep','evNext'].forEach(k=>delete s[k]);['holm','solveig','ragnar','lund','jonas','kaja','stranger'].forEach(k=>delete s.folk[k]);Object.values(s.folk).forEach(f=>{delete f.met;delete f.step;delete f.rest});
      ITEMS.slice(0,40).forEach(i=>s.got[i.id]=1);s.tried['Earth+Cloud']=1;s.coins=77;s.t=1;localStorage.setItem('mud-and-sundry',JSON.stringify(s))}""")
    g.reload(); g.wait_for_timeout(500); ok('old save opens', g.evaluate("count(__game.S)===40&&__game.S.coins===77&&!__game.S.tried['Earth+Cloud']"))
    g.evaluate("__game.load(newGame())"); g.wait_for_timeout(200)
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
    for n in ('boat', 'book', 'village', 'more', 'win'): g.evaluate(f"__game.show('{n}')"); g.wait_for_timeout(80)
    g.tap('#x'); g.wait_for_timeout(400); r = g.evaluate(MONKEY); print('    ', r)
    ok('random taps', r['things'] == r['tiles'] and r['coins'] == r['shown'] and not r['left'] and not r['scrolled'] and r['people'])
    n = r['things']; g.reload(); g.wait_for_timeout(500); ok('save survives reload', g.evaluate("count(__game.S)") == n); ok('no script errors', not errs)
