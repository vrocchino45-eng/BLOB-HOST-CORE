"""Offline Chromium replay. The only inputs to the game are keyboard events.
The driver clocks frame requests at 96 ms intervals to exercise substeps.
This clock and software rendering are unsuitable for measuring player FPS.
"""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

os.chdir(Path(__file__).resolve().parent)

def web(play, width, height):
    browser=play.chromium.launch(headless=True,
        executable_path=os.getenv('BLOB_CHROMIUM'),
        args=['--enable-unsafe-swiftshader','--use-angle=swiftshader'])
    page=browser.new_page(viewport={'width':width,'height':height})
    return browser,page
import json,time
with sync_playwright() as pl:
 b,p=web(pl,608,344)
 failures=[]
 p.on('console',lambda msg:failures.append(msg.text) if msg.type=='error' else None)
 p.on("pageerror",lambda e:failures.append(e))
 p.add_init_script("""
   window.framesQueued=[];
   window.requestAnimationFrame=f=>window.framesQueued.push(f);
   window.present=()=>{
     window.stamp=(window.stamp??performance.now())+96;
     const list=window.framesQueued.splice(0);
     list.forEach(f=>f(stamp))
     const get=k=>document.getElementById(k).textContent;
     return [get("task"),get("cue"),get("tag"),get("note"),get("place")];
   };
 """)
 p.goto(Path('dist/BLOB_HOST_CORE_02.html').resolve().as_uri())
 keys=set();state=['']*5;dur=[]
 def setkeys(combo):
  global keys
  if combo in ['Enter','ArrowUp','Escape']:combo=[combo]
  for k in keys-set(combo):p.keyboard.up(k)
  for k in set(combo)-keys:p.keyboard.down(k)
  keys=set(combo)
 def advance(combo='',n=1):
  global state
  setkeys(combo)
  for _ in range(n):
   a=time.time()
   s=p.evaluate('present()')
   dur.append(time.time()-a)
   if s[:2]!=state[:2]:
    print(len(dur),*(s[:3]),flush=True)
   state=s
 def until(combo,part,slot=0,n=150):
  for _ in range(n):
   if part in state[slot]:return
   advance(combo)
  raise RuntimeError(str(state))
 def pulse(target):
  until('g','Tap',1)
  advance('gx');advance('g')
  until('g',target)
 def capture(name):
  if os.getenv('BLOB_FRAMES'):
   p.screenshot(path=str(Path(os.getenv('BLOB_FRAMES'))/(name+'.png')),timeout=60000)
 advance()
 advance('n');advance();advance('n');advance()
 advance('f');advance()
 assert p.locator('#heading').text_content()=='Core Work'
 advance('Enter');advance();advance('ArrowUp');advance()
 advance('Enter');advance();advance('Escape');advance()
 advance('x',3);advance('xb');advance()
 assert 'drifting' in state[0]
 pulse('Steady');until('gq','Draw the clean');until('gv','Bring the seed')
 # Release assisted swim on delivery. No new input is needed to start the response.
 for _ in range(90):
  advance('g')
  if not state[0]:break
 assert not state[0] and not state[1] and not state[3]
 assert p.locator('#marker svg').is_hidden() and p.locator('#mission').is_hidden()
 advance('',8)
 capture('wave')
 advance('',8)
 capture('answer')
 assert not state[0] and p.locator('#marker svg').is_hidden()
 # Leave the signal behind and wait out the help delay before reapproaching.
 advance('s',11)
 advance('',48)
 assert 'Listening Fold' in state[0] and p.locator('#marker svg').is_visible(),state
 pulse('Hold steady')
 advance('gq',4);advance()
 assert 'early' in state[3] and 'Hold' in state[0],state
 advance('s',8);until('gq','Release Stabilize');advance()
 pulse('Brace and swim');until('gq','Release Stabilize');advance()
 until('g','Swim toward')
 advance('g',3);assert 'Release' in state[1]
 advance()
 capture('hub')
 for i,route in enumerate(['Silt','Vascular','Grave']):
  assert route in state[0],state
  if route=='Silt':
   advance('u');advance();assert 'Vascular' in state[0]
   advance('u');advance();advance('u');advance()
   until('g','porous grain');pulse('Draw the porous')
   until('g','grip',1)
   advance('qe');advance('r',4)
   assert 'Aim the grain' in state[0]
   advance('qrx',5);advance('qrbx');advance()
   assert 'Aim the grain' in state[0]
   advance('qrx',13);advance('qr')
   assert 'Draw the porous' in state[0]
   advance('',21)
   until('gv','Carry the reading')
  elif route=='Vascular':
   until('g','living knot')
   for goal in ['2 / 3','3 / 3','Carry the reading']:pulse(goal)
  else:
   until('g','reveal the memory');pulse('Brace and draw');until('gqv','Carry the reading')
  until('g','Swim toward' if i<2 else 'paired filters')
  advance()
 pulse('Draw through');until('gv','Steady the paired');until('gq','Touch the living')
 advance('e');until('g','Swim freely')
 capture('aperture')
 advance()
 with p.expect_download(timeout=7500) as result:
  p.keyboard.press('Shift+t')
 log=json.loads(Path(result.value.path()).read_text())
 assert log['session']['cycles']==1 and log['session']['memories']==['silt','vascular','grave']
 assert log['session']['layout']==[2,2,0]
 assert sum(e['type']=='tender-fed' for e in log['events'])==1
 assert sum(e['type']=='fold-beat' for e in log['events'])>=2
 assert sum(e['type']=='guidance' and e['reason']=='elapsed' for e in log['events'])==1
 assert sum(e['type']=='retry' for e in log['events'])==1
 assert sum(e['type']=='contact' for e in log['events'])==1
 assert sum(e['type']=='launch' for e in log['events'])==1
 assert sum(e['type']=='incorporate' for e in log['events'])==1
 assert not failures,failures
 print('Aperture OK',len(log['events']),'events,',len(dur),'frames',flush=True)
 p.reload();advance()
 assert 'Swim freely' in state[0]
 print('Resume OK',flush=True)
 b.close()
