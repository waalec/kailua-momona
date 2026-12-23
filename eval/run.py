"""Scores the game against what Alec asked for. Run: python3 eval/run.py   (needs playwright + chromium)
Each check is worth its weight; every measure, and every single check inside it, must reach 95."""
import threading,http.server,functools,re,os,sys,json,collections
from playwright.sync_api import sync_playwright
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
class Q(http.server.SimpleHTTPRequestHandler):
  def log_message(s,*a):pass
S=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=ROOT));threading.Thread(target=S.serve_forever,daemon=True).start()
URL=f'http://127.0.0.1:{S.server_port}/';M=collections.OrderedDict()
def ck(m,name,frac,w=1,note=''):M.setdefault(m,[]).append((name,float(frac),w,str(note)[:300]))
K='1 Grounded knowledge';L='2 Learning for ages 6 to 8';G='3 Start, goals and finish';C='4 Controls';F='5 Screens and access';Z='6 What was ruled out';P='7 Living today, designing forward';W='8 Oʻahu, place and VR'
html=open(ROOT+'/index.html').read();game=open(ROOT+'/game.js').read();cont=open(ROOT+'/content.js').read()
SZ=[('iPad Pro',1366,1024),('iPad Pro tall',1024,1366),('iPad',1024,768),('phone',390,844),('laptop',1280,720),('TV',1920,1080),('phone wide',844,390)]
with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);errs=[];ext=[]
  def op(w,h,scheme='light',start=True):
    g=b.new_page(viewport=dict(width=w,height=h),reduced_motion='reduce',color_scheme=scheme);g.on('pageerror',lambda e:errs.append(str(e)));g.on('console',lambda m:m.type=='error' and errs.append(m.text));g.on('request',lambda r:r.url.startswith(('http://127','data:','blob:')) or ext.append(r.url))
    g.goto(URL);g.wait_for_function('window.game',timeout=120000)
    if start:g.click('#start');g.wait_for_timeout(350)
    return g
  g=op(1366,1024,start=False)
  D=g.evaluate("({K:KINDS,S:SOURCES,P:PARTS,L:PLACES,A:AREAS,G:GLOSS,SI:SITES,N:NEIGHBORS,M:MOKU,LK:LINKS,R:ROUTES,SC:SCHOOLS.length})")
  # 1
  it=list(D['K'].items());bad=[k for k,v in it if v.get('src') not in D['S']];ck(K,'every plant, animal, tool and person card names a source',1-len(bad)/len(it),3,bad)
  pl=D['P']+D['L']+D['N']+D['LK'];bad=[x['n'] for x in pl if x.get('s') not in D['S']];ck(K,'every place card names a source',1-len(bad)/len(pl),3,bad)
  pri={'ks','kslife','moku','desilva','parks','aina','konohiki','water','ahu','kelly','gon','kur','kumu','bishop','seag','uhero','poepoe','oopulink','clear','hui','dofaw','birds','isle','nrhp','nps','rainlink','aeolink','honus','reef'}
  cl=[x for x in pl if x['s']!='common'];ck(K,'at least 80% of place cards rest on a named source, not common usage',min(1,len(cl)/len(pl)/.8),2,[x['n'] for x in pl if x['s']=='common'])
  hs=[x['n'] for x in D['L'] if x.get('reg')];ck(K,'only Native Hawaiian historic sites are pinned',set(hs)=={'Ulupō Heiau','Pahukini Heiau'},2,hs)
  past=html[html.index('id="past"'):html.index('id="ahu"')];n=past.count('<h3>');ck(K,'each Long ago fact links to its source',past.count('target="_blank"')/n,3)
  ck(K,'Long ago says plainly what is not known','we will not guess' in past,2);ck(K,'no invented old landscape can be switched on',"'#now'" not in game and D['R']['ago']==[] and g.evaluate("(()=>{game.setEra('ago');return !document.querySelector('#now')})()"),3)
  ck(K,'game rules, map limits and missing kumu review are disclosed',sum(t in html for t in('not a survey','game rules','approximate','not yet been reviewed by a kumu','1.5 times'))/5,2)
  # 2
  txt=[v[x] for _,v in it for x in('t','h') if v.get(x)]+[x['t'] for x in pl]+[a[x] for a in D['A'] for x in('sick','well','back')]+[s[x] for s in D['SI'].values() for x in('do','done','t','ask')]
  sen=[s for t in txt for s in re.split(r'(?<=[.!?])\s+',t) if s];wl=[len(s.split()) for s in sen];ck(L,'sentences average 10 words or fewer',min(1,10/(sum(wl)/len(wl))),2,round(sum(wl)/len(wl),1));lo=[s for s in sen if len(s.split())>18];ck(L,'no sentence over 18 words',1-len(lo)/len(sen),2,lo)
  names=' '.join([x['n'] for x in pl+D['M']]+[v['n'] for v in D['K'].values()]+list(D['G'])).lower();HW=set(w.lower() for t in txt for w in re.findall(r"[A-Za-zāēīōūĀĒĪŌŪʻ]+",t) if re.search('[āēīōūĀĒĪŌŪʻ]',w))
  ok={'hawaiʻi','oʻahu','koʻolau','hauwahine','hoʻokuaʻāina','koʻolaupoko','puʻuloa','pili','pakuʻi'};un=[w for w in HW if w not in names and w not in ok];ck(L,'Hawaiian words are explained or are names',1-len(un)/len(HW),3,un)
  ck(L,'each place shows a sick state, a healed state and who came back',sum(bool(a.get('sick') and a.get('well') and a.get('back')) for a in D['A'])/5,3);ck(L,'each place needs people with the right kuleana',sum(any(n.get('who') for n in a['needs']) for a in D['A'])/5,3);ck(L,'every real clearing job ends with a question',sum(s['ask'].strip().endswith('?') or '?' in s['ask'] for s in D['SI'].values())/len(D['SI']),2)
  ck(L,'a wrong spot gives a kind hint',sum(bool(v.get('h')) for _,v in it)/len(it),2);ck(L,'parts are labelled in Hawaiian and English',sum(bool(x.get('e')) for x in D['P'])/len(D['P']),2);ck(L,'the fuller meaning of ahupuaʻa is one tap away',g.locator('[data-ahu]').count()>=2 and 'community that lives with it' in html,2)
  # 3
  ck(G,'first visit starts clean with a welcome',g.is_visible('#hello') and g.evaluate('game.items.size')==0,3);g.click('#how');g.wait_for_timeout(300);ck(G,'tutorial opens',g.is_visible('#tour'),2);g.locator('#tour button',has_text='Skip').click();g.wait_for_timeout(300);ck(G,'tutorial can be skipped',not g.is_visible('#tour'),2)
  ck(G,'goals are on screen without looking for them',g.is_visible('#goals .gh') and g.is_visible('#goals .gb'),3);x,y=g.evaluate("(()=>{for(let y=innerHeight*.25;y<innerHeight*.7;y+=12)for(let x=300;x<innerWidth*.6;x+=12)if(document.elementFromPoint(x,y).id==='c')return[x,y]})()");g.mouse.click(x,y);g.wait_for_timeout(200);ck(G,'goals stay after tapping the map',g.is_visible('#goals .gb'),3)
  g.click('#goals .gh');a=not g.is_visible('#goals .gb') and g.is_visible('#goals .gh');g.click('#goals .gh');ck(G,'goals fold and unfold, never vanish',a and g.is_visible('#goals .gb'),3)
  g.evaluate("(()=>{for(let e=626000;e<629000;e+=150){const[x,z]=game.e2w(e,2361300);if(game.areasAt(x,z).includes('uka'))return game.putNew('ohia',{x,z})}})()");n1=g.evaluate('game.items.size');g.locator('#side .pill[title*="ndo"]').click();g.wait_for_timeout(200);ck(C,'undo works',n1==1 and g.evaluate('game.items.size')==0,2)
  g.evaluate("game.openItem&&0");g.evaluate('game.assist()');g.wait_for_function('game.state.all',timeout=240000);g.wait_for_timeout(600);ck(G,'the whole game can be finished','momona' in g.inner_text('#card h2').lower(),4);ck(G,'animals return when places heal',g.evaluate("Object.values(game.state.done).filter(Boolean).length")>=5,2)
  id=g.evaluate("(()=>{for(const [k,i] of game.items)if(i.d.k==='ohia')return k})()");g.evaluate("k=>game.openItem(k)",id);g.wait_for_timeout(200);ck(K,'the source shows on the card a child opens','From:' in g.inner_text('#card'),2)
  g.reload();g.wait_for_function('window.game');g.wait_for_timeout(300);ck(G,'refresh starts a new game',g.evaluate('game.items.size')==0 and g.is_visible('#hello'),3);g.click('#start')
  # 4
  d=lambda:g.evaluate("game.cam.position.distanceTo(game.oc.target)");g.wait_for_timeout(400);a=d();g.click('#zin');g.wait_for_timeout(500);z=d();g.click('#zout');g.wait_for_timeout(500);ck(C,'plus and minus zoom',z<a and d()>z,3);a=d();g.mouse.move(600,420);g.mouse.wheel(0,-300);g.wait_for_timeout(500);ck(C,'scroll or trackpad zooms',d()<a,2)
  a=g.evaluate('game.cam.position.x');g.mouse.move(x,y);g.mouse.down();g.mouse.move(x+140,y,steps=6);g.mouse.up();g.wait_for_timeout(300);ck(C,'drag turns the map',abs(g.evaluate('game.cam.position.x')-a)>.05,2)
  T=g.evaluate("[...document.querySelectorAll('#side .pill')].map(e=>e.title||e.innerText)");s0=g.evaluate("game.sound&&localStorage.getItem('kailua-sound')");q=[t for t in T if 'ound' in t];g.click(f'#side .pill[title="{q[0]}"]') if q else 0;ck(C,'sound button on the main page',bool(q) and g.evaluate("localStorage.getItem('kailua-sound')")!=s0,3,T)
  g.click('#side .pill[title="Full screen"]');g.wait_for_timeout(400);ck(C,'full screen button',g.evaluate('!!document.fullscreenElement'),2);g.evaluate('document.exitFullscreen()');g.wait_for_timeout(300);g.locator('#side .pill',has_text='New game').click();g.wait_for_timeout(200);ck(C,'New game asks first',g.is_visible('#fresh'),2);g.click('#yes');g.wait_for_timeout(400);g.click('#start');g.wait_for_timeout(500);g.locator('.tile').first.click();ck(C,'pick-and-place works without dragging',g.evaluate('!!game.armed'),2)
  # 7
  tw=[a for a in D['A'] if a['id']=='town'][0];kk={k for n in tw['needs'] for k in n.get('k',[])};ck(P,'the town goal asks for homes, schools or markets and living systems',len(kk&{'home','school','store'})/3*.5+len(kk&{'garden','barrel','ulu'})/3*.5,3);ck(P,'modern things can be placed',len([1 for _,v in it if v['tab']=='now'])>=8,2)
  he=html[html.index('id="hello"'):html.index('id="name"')];ck(P,'the welcome speaks of living here now, design, momona and māʻona',sum(t in he for t in('We live here today','Design what comes next','ʻāina momona','māʻona'))/4,3);ck(P,'no "put back" or "go back" framing for children',not re.search(r'where (they|it) belong|put (it|them) back|back to how',re.sub(r'//.*','',cont)+he),3)
  # 8
  g.evaluate('game.showIsle()');g.wait_for_timeout(2600);ck(W,'Kailua sits inside Oʻahu, moku and neighbors',g.evaluate('game.isleOn') and len(D['M'])==6 and len(D['N'])>=3,3);ck(W,'the island view has a north mark',g.is_visible('#north'),2);dx=g.evaluate("(()=>{const c=game.cam.position,t=game.oc.target;return [t.x-c.x,t.z-c.z]})()");ck(W,'north is up',dx[1]<0 and abs(dx[0])<abs(dx[1])*.1,3,dx);ck(W,'nothing can be placed outside Kailua',not g.is_visible('#dock'),3);ck(W,'connections beyond the boundary are taught',len(D['LK'])>=4,2);g.click('#back');g.wait_for_timeout(2500);ck(W,'back to Kailua',not g.evaluate('game.isleOn'),2)
  ck(W,'schools and the racquet club show as symbols',D['SC']>=20 and 'Kailua Racquet Club' in cont,2);ck(W,'VR is offered, marked ages 10 and up',html.count('ages 10 and up')>=2 and 'enterVR' in game,3);g.close()
  # 5
  for n,w,h in SZ:
    g=op(w,h);g.evaluate("game.visit('uka')");g.wait_for_timeout(400)
    r=g.evaluate("""()=>{const v=e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width&&r.height&&s.visibility!=='hidden'&&s.display!=='none'?r:null},B=[...document.querySelectorAll('button')].map(e=>[e,v(e)]).filter(x=>x[1]&&!x[0].closest('#tray')&&!x[0].closest('#tags'));
      const nm=e=>e.title||e.getAttribute('aria-label')||e.innerText.slice(0,24);return{n:B.length,small:B.filter(([e,r])=>Math.min(r.width,r.height)<40).map(([e,r])=>nm(e)+' '+Math.round(r.width)+'x'+Math.round(r.height)),off:B.filter(([e,r])=>r.x<-1||r.right>innerWidth+1||r.y<-1||r.bottom>innerHeight+1).filter(([e])=>!e.closest('#tabs')&&!e.closest('#goals')).map(([e])=>nm(e)),cov:B.filter(([e,r])=>!e.closest('#goals')&&!e.closest('#tabs')).filter(([e,r])=>[[.5,.5],[.25,.2],[.75,.2],[.25,.8],[.75,.8]].some(([a,b])=>{const t=document.elementFromPoint(r.x+r.width*a,r.y+r.height*b);return t&&!e.contains(t)&&!t.contains(e)})).map(([e])=>nm(e)),nameless:B.filter(([e])=>!nm(e)).length,scroll:document.documentElement.scrollWidth>innerWidth}}""")
    ck(F,f'{n}: buttons big enough for small fingers (40px or more)',1-len(r['small'])/r['n'],2,r['small']);ck(F,f'{n}: nothing off screen',1-len(r['off'])/r['n'],2,r['off']);ck(F,f'{n}: no button covered',1-len(r['cov'])/r['n'],2,r['cov']);ck(F,f'{n}: every button has a name',r['nameless']==0,1);g.screenshot(path=f'/tmp/ev_{w}x{h}.png',timeout=90000)
    if g.is_visible('.moreb'):
      g.click('.moreb');g.wait_for_timeout(200);o=all(g.is_visible(f'#side .pill[title="{t}"]') and g.evaluate("t=>{const e=document.querySelector(`#side .pill[title=\"${t}\"]`),r=e.getBoundingClientRect();return r.bottom<=innerHeight&&e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))}",t) for t in('New game','How to play','Teacher','See Oʻahu'));g.screenshot(path=f'/tmp/ev_{w}x{h}m.png',timeout=90000);ck(F,f'{n}: New game, help and teacher open from More',o,2);g.keyboard.press('Escape');g.click('.moreb')
    g.click('#ago');g.wait_for_timeout(200);q=g.evaluate("(()=>{const r=document.querySelector('#past .box').getBoundingClientRect();return r.x>=0&&r.right<=innerWidth&&r.y>=0})()");ck(F,f'{n}: Long ago panel fits',q,1);g.keyboard.press('Escape');g.close()
  for sch in('light','dark'):
    g=op(1366,1024,sch);bad=g.evaluate("""()=>{const cv=document.createElement('canvas').getContext('2d',{willReadFrequently:true}),P=c=>{cv.clearRect(0,0,1,1);cv.fillStyle=c;cv.fillRect(0,0,1,1);return[...cv.getImageData(0,0,1,1).data]},L=c=>{const f=c.slice(0,3).map(v=>(v/=255)<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*f[0]+.7152*f[1]+.0722*f[2]},o=[];let n=0;for(const id of['#past','#ahu','#grown','#fresh'])document.querySelector(id).hidden=false;
      for(const e of document.querySelectorAll('body *')){if(![...e.childNodes].some(t=>t.nodeType===3&&t.data.trim()))continue;const r=e.getBoundingClientRect();if(!r.width||getComputedStyle(e).visibility==='hidden'||e.disabled||/SCRIPT|STYLE/.test(e.tagName))continue;let q=e,bg;while(q){const c=P(getComputedStyle(q).backgroundColor);if(c[3]>250){bg=c;break}q=q.parentElement}if(!bg)continue;n++;const a=L(P(getComputedStyle(e).color)),b=L(bg),k=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);if(k<4.5)o.push(e.innerText.slice(0,30)+' '+k.toFixed(1))}return[n,o]}""");ck(F,f'text contrast 4.5 to 1, {sch}',1-len(bad[1])/bad[0],3,bad[1]);g.close()
  b.close()
# 6
low=(html+game+cont).lower();ck(Z,'no lesson feature','30-minute' not in low and '30 minute' not in low and 'startlesson' not in low,3);ck(Z,'not open source, all rights reserved','All rights reserved' in open(ROOT+'/README.md').read() and not os.path.exists(ROOT+'/LICENSE'),3)
ck(Z,'nothing leaves the page: no trackers or outside requests',not ext,3,ext[:3]);ck(Z,'no game progress is stored',not [k for k in re.findall(r"setItem\(([^,]+),",game) if k not in("'kailua-sound'",'SEEN')],3);ck(Z,'no errors in any run',not errs,3,errs[:3])
sp=r'\b(unlock|unleash|seamless|game.chang|empower|leverage|cutting.edge|revolution|journey|elevate|delve|transformative|not just)\b';hit=re.findall(sp,re.sub(r'<style>.*?</style>','',html,flags=re.S)+cont,re.I);ck(Z,'plain human language, no pitch talk',not hit,3,hit);ck(Z,'hidden from search until kumu review','noindex' in html,2)
fail=0;out=['# Latest result','','| Measure | Score | Checks |','|---|---|---|']
for m,c in M.items():
  s=100*sum(f*w for _,f,w,_ in c)/sum(w for _,_,w,_ in c);fail+=s<95 or any(f<.95 for _,f,_,_ in c);out.append(f'| {m[2:]} | {s:.1f} | {len(c)} |');print(f'{s:5.1f}  {m}')
  for n,f,w,t in c:
    if f<1:print(f'        {f*100:5.1f}  {n}  {t}');out.append(f'| – {n} | {f*100:.0f} | |')
open(ROOT+'/eval/RESULTS.md','w').write('\n'.join(out)+'\n');sys.exit(fail)
