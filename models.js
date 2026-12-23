// Low-poly models, each built from simple shapes and merged into one coloured mesh. 1 unit is about a tree's height / 3.
const MODELS=(()=>{
  const V=THREE;let out;
  const add=(g,c,x,y,z,o={})=>{
    if(g.index)g=g.toNonIndexed();
    const m=new V.Matrix4().compose(new V.Vector3(x,y,z),new V.Quaternion().setFromEuler(new V.Euler(o.rx||0,o.ry||0,o.rz||0)),new V.Vector3(o.sx||1,o.sy||1,o.sz||1));
    g.applyMatrix4(m);g.computeVertexNormals();
    const k=new V.Color(c).convertSRGBToLinear(),n=g.attributes.position.count;
    out.p.push(...g.attributes.position.array);out.n.push(...g.attributes.normal.array);
    for(let i=0;i<n;i++)out.c.push(k.r,k.g,k.b);
  };
  const box=(c,w,h,d,x,y,z,o)=>add(new V.BoxGeometry(w,h,d),c,x,y,z,o);
  const cyl=(c,a,b,h,x,y,z,o,s=9)=>add(new V.CylinderGeometry(a,b,h,s),c,x,y,z,o);
  const cone=(c,r,h,x,y,z,o,s=9)=>add(new V.ConeGeometry(r,h,s),c,x,y,z,o);
  const ball=(c,r,x,y,z,o,d=1)=>add(new V.IcosahedronGeometry(r,d),c,x,y,z,o);
  const ring=(c,r,t,x,y,z,o)=>add(new V.TorusGeometry(r,t,6,22),c,x,y,z,o);
  const TR='#7a5a3c',PI=Math.PI,around=(n,f)=>{for(let i=0;i<n;i++)f(i/n*2*PI,i)};
  const roof=(c,w,h,d,y)=>{const g=new V.CylinderGeometry(d*.58,d*.58,w,3);add(g,c,0,y,0,{rz:PI/2,rx:PI/2,sy:1,sx:h/d*1.15})};
  const gable=(c,w,h,d,y)=>{const s=new V.Shape();s.moveTo(-d/2,0);s.lineTo(d/2,0);s.lineTo(0,h);add(new V.ExtrudeGeometry(s,{depth:w,bevelEnabled:false}),c,-w/2,y,0,{ry:PI/2})};
  const person=(cloth,x=0,z=0,skin='#9a6440')=>{
    cyl(skin,.09,.08,.5,x-.12,.25,z);cyl(skin,.09,.08,.5,x+.12,.25,z);cyl(cloth,.2,.28,.45,x,.62,z);cyl(skin,.23,.2,.5,x,1.05,z);
    ball(skin,.24,x,1.52,z,{},2);ball('#2b1d16',.25,x,1.6,z-.05,{sy:.8},2);
    cyl(skin,.065,.06,.6,x-.3,1.02,z+.08,{rz:-.35,rx:-.4});cyl(skin,.065,.06,.6,x+.3,1.02,z+.08,{rz:.35,rx:-.4});
  };
  const bird=(body,belly,leg,beak,o={})=>{
    const y=o.y||.9;ball(body,.42,0,y,0,{sx:.8,sy:.75,sz:1.25},2);ball(belly,.36,0,y-.1,.1,{sx:.8,sy:.7,sz:1.1},2);
    cyl(o.neck||body,.11,.15,.45,0,y+.35,.38,{rx:.3});ball(o.head||body,.2,0,y+.6,.48,{},2);
    cone(beak,.05,o.bl||.4,0,y+.58,.62+(o.bl||.4)/2,{rx:PI/2});cone(body,.2,.55,0,y+.05,-.65,{rx:-PI/2-.2,sz:.5});
    for(const x of[-.12,.12]){cyl(leg,.03,.03,y-.2,x,(y-.2)/2,0);box(leg,.12,.03,.22,x,.02,.06)}
    for(const x of[-.08,.08])ball('#111111',.035,x*1.9,y+.64,.58);
  };
  const boat=(c,l,w)=>{ball(c,1,0,.1,0,{sx:w,sy:.24,sz:l},2);ball('#4b2f1c',1,0,.2,0,{sx:w*.7,sy:.18,sz:l*.86},2)};
  const M={
    ohia(){cyl(TR,.12,.2,1.5,0,.75,0);cyl(TR,.07,.1,.8,.3,1.5,0,{rz:-.6});for(const[x,y,z,r]of[[0,2.1,0,.8],[.6,1.9,.2,.55],[-.55,1.85,-.1,.6],[.1,1.85,-.55,.5]])ball('#47733f',r,x,y,z,{sy:.75});around(9,(a,i)=>ball('#d8302f',.15,Math.cos(a)*.72,2.1+(i%3)*.25,Math.sin(a)*.7))},
    koa(){cyl('#8b7355',.16,.27,2,0,1,0);cyl('#8b7355',.09,.12,1.1,.45,1.9,0,{rz:-.8});cyl('#8b7355',.09,.12,1.1,-.45,1.9,.1,{rz:.8});for(const[x,y,z,r]of[[0,2.75,0,.95],[1,2.45,.1,.65],[-1,2.5,.1,.7],[.1,2.5,.75,.6]])ball('#6f8f4e',r,x,y,z,{sy:.5})},
    kukui(){cyl(TR,.14,.22,1.3,0,.65,0);for(const[x,y,z,r]of[[0,1.9,0,.95],[.6,1.6,.3,.65],[-.6,1.6,-.2,.7]])ball('#a9c494',r,x,y,z,{sy:.8});around(7,(a,i)=>ball('#6d5a35',.12,Math.cos(a)*.85,1.5+(i%2)*.35,Math.sin(a)*.85))},
    hapuu(){cyl('#5a3b25',.2,.26,1.1,0,.55,0);around(9,a=>{for(let k=0;k<3;k++)box(k%2?'#4c8a3c':'#5b9b47',.34-k*.08,.05,.5,Math.sin(a)*(.35+k*.4),1.2+[.12,.16,-.02][k],Math.cos(a)*(.35+k*.4),{ry:a,rx:[-.35,.2,.7][k]})});ball('#8fae5a',.13,0,1.3,0)},
    apapane(){cyl(TR,.08,.1,1.6,-.1,.75,0,{rz:.1});cyl(TR,.05,.06,1.1,.15,1.35,0,{rz:PI/2-.15});ball('#47733f',.3,.6,1.35,0);ball('#d8302f',.17,.62,1.65,0);
      ball('#c4262b',.3,0,1.75,0,{sx:.8,sy:.85,sz:1.25},2);ball('#c4262b',.2,0,2.05,.28,{},2);cone('#20262c',.04,.26,0,2.02,.55,{rx:PI/2+.35});box('#221f22',.2,.06,.5,0,1.72,-.5,{rx:.2});for(const x of[-1,1]){box('#2a2326',.06,.24,.5,x*.24,1.78,-.05);ball('#111111',.035,x*.13,2.1,.42)}},
    kalo(){box('#6b4e34',2.7,.3,2.7,0,.1,0);box('#5fa3a8',2.3,.05,2.3,0,.26,0);box('#6b4e34',2.4,.12,.16,0,.28,0);for(let i=0;i<4;i++)for(let j=0;j<4;j++){const x=-.86+i*.57,z=-.86+j*.57;for(const[a,h]of[[0,.75],[2.1,.6],[4.2,.65]]){cyl('#7fa85a',.02,.03,h,x+Math.sin(a)*.08,.28+h/2,z+Math.cos(a)*.08,{},5);cone('#3f8a47',.19,.36,x+Math.sin(a)*.17,.3+h,z+Math.cos(a)*.17,{ry:a,rx:PI*.68,sz:.3},4)}}},
    uala(){for(const z of[-.75,0,.75]){ball('#80573a',.5,0,.02,z,{sx:2.5,sy:.5,sz:.6},2);around(8,(a,i)=>ball(i%2?'#4f8b45':'#69a154',.2,-1.05+i*.3,.3,z+Math.sin(i*2)*.13,{sy:.45}))}ball('#a3476a',.19,1.25,.17,.35,{sx:1.5},2);ball('#a3476a',.17,1.2,.15,-.4,{sx:1.5},2)},
    maia(){for(const[x,z,s]of[[0,0,1],[.85,.45,.7]]){cyl('#a6b06a',.12*s,.17*s,1.5*s,x,.75*s,z);around(7,a=>{for(let k=0;k<2;k++)box('#6fb04c',.34*s,.04,.62*s,x+Math.sin(a)*(.32+k*.5)*s,(1.62+(k?0:.14))*s,z+Math.cos(a)*(.32+k*.5)*s,{ry:a,rx:k?.75:-.3})})}around(8,(a,i)=>cyl('#f0cc3b',.055,.055,.28,.2+Math.cos(a)*.11,1.15+(i%2)*.17,.2+Math.sin(a)*.11))},
    ko(){for(let i=0;i<13;i++){const a=i*2.4,r=.16*Math.sqrt(i)*1.5,x=Math.cos(a)*r,z=Math.sin(a)*r,h=1.5+(i%4)*.18;for(let k=0;k<4;k++)cyl(k%2?'#a9574a':'#c2b45d',.055,.055,h/4,x,h/8+k*h/4,z,{},6);for(let k=0;k<4;k++)box('#86b557',.06,.02,.7,x+Math.sin(k*1.6)*.28,h+.12,z+Math.cos(k*1.6)*.28,{ry:k*1.6,rx:-.2+(k%2)*.7})}},
    ulu(){cyl(TR,.17,.25,1.3,0,.65,0);for(const[x,y,z,r]of[[0,2.05,0,1],[.65,1.7,.35,.7],[-.7,1.75,.1,.7],[0,1.7,-.7,.65]])ball('#2f7340',r,x,y,z,{sy:.85});around(8,(a,i)=>ball('#b5cf55',.21,Math.cos(a)*1.05,1.45+(i%3)*.4,Math.sin(a)*1.05))},
    hale(){box('#8a857c',2.5,.2,1.9,0,.1,0);box('#a9834a',2.1,.8,1.5,0,.6,0);gable('#c9a55c',2.5,1.25,2.1,.85);for(const y of[1.1,1.45,1.8])for(const s of[-1,1])box('#ab8744',2.54,.05,.05,0,y,s*(1.05-(y-.85)*.83));box('#3b281a',.5,.7,.06,0,.55,.77)},
    mahiai(){person('#b5652f');cyl('#6b4527',.04,.04,2,.48,.95,.36,{rz:.06});cone('#6b4527',.07,.25,.54,-.02,.36,{rx:PI});box('#6b4e34',1.5,.12,1.1,.1,.02,.3);around(5,(a,i)=>ball('#5f9f4b',.14,-.45+i*.27,.15,.65))},
    puaa(){ball('#4a3d38',.6,0,.7,0,{sx:.8,sy:.8,sz:1.3},2);ball('#4a3d38',.38,0,.85,.85,{},2);cyl('#c98f83',.15,.18,.25,0,.78,1.22,{rx:PI/2});for(const x of[-1,1]){cone('#3b302c',.13,.28,x*.22,1.2,.8,{rz:-x*.35},5);ball('#ffffff',.05,x*.17,.97,1.15);for(const z of[-.45,.45])cyl('#3b302c',.1,.09,.5,x*.27,.22,z)}ring('#4a3d38',.11,.03,0,.9,-.85,{ry:PI/2})},
    loko(){add(new V.CircleGeometry(1.45,28),'#5ba6b0',0,.12,0,{rx:-PI/2});around(26,(a,i)=>{if(i===6||i===7)return;ball(['#5d5a57','#77726c','#4c4a49'][i%3],.27,Math.cos(a)*1.5,.16,Math.sin(a)*1.5,{sy:.85,ry:i})});for(let i=0;i<6;i++)cyl('#8a6136',.035,.035,.75,-.33+i*.13,.35,1.5);for(const y of[.25,.6])box('#8a6136',.85,.05,.05,0,y,1.5);for(const[x,z,r]of[[-.5,.1,.6],[.5,-.4,2.4],[.3,.5,4]]){ball('#c9d3d6',.17,x,.15,z,{sz:1.8,sy:.5,ry:r},2)}},
    amaama(){ball('#aebcc2',.55,0,.6,0,{sx:.5,sy:.65,sz:1.6},2);ball('#e6ecec',.5,0,.5,.02,{sx:.47,sy:.55,sz:1.5},2);cone('#8a9aa2',.42,.55,0,.6,-1.02,{rx:PI/2,sx:.25},4);cone('#8a9aa2',.24,.4,0,1,.05,{sx:.2},4);for(const x of[-1,1]){ball('#fff',.09,x*.22,.7,.62);ball('#111',.055,x*.28,.71,.66)}ring('#d7f0f2',.75,.05,0,.05,0,{rx:PI/2})},
    aeo(){bird('#23262b','#f6f6f2','#e58a92','#23262b',{y:1.45,bl:.5,neck:'#f6f6f2'})},
    alae(){bird('#33363d','#474b54','#c5b53c','#f0c23b',{y:.75,bl:.24});ball('#d62f2b',.1,0,1.42,.66,{sz:.7},2)},
    niu(){for(let i=0;i<7;i++)cyl('#9c8462',.1,.13,.42,Math.sin(i*.17)*.45*i/4,.2+i*.38,0,{rz:-.12-i*.02});const x=.72,y=2.7;around(9,a=>{for(let k=0;k<3;k++)box('#5c9d49',.28-k*.06,.04,.52,x+Math.sin(a)*(.3+k*.42),y+[.12,.08,-.22][k],Math.cos(a)*(.3+k*.42),{ry:a,rx:[-.3,.35,.95][k]})});around(4,a=>ball('#7b6b35',.15,x+Math.cos(a)*.2,y-.12,Math.sin(a)*.2))},
    waa(){boat('#3f2616',1.8,.3);ball('#7a4a28',1,-1.05,.08,0,{sx:.12,sy:.12,sz:1.15},2);for(const z of[-.6,.6])cyl('#a5733f',.045,.045,1.25,-.5,.38,z,{rz:PI/2});cyl('#a5733f',.045,.05,2.3,.0,1.3,.35);const s=new V.Shape();s.moveTo(0,0);s.quadraticCurveTo(1.15,.8,.75,1.9);s.quadraticCurveTo(.4,1.4,0,1.95);add(new V.ExtrudeGeometry(s,{depth:.04,bevelEnabled:false}),'#e8d7a6',.03,.5,.36,{ry:-.5})},
    lawaia(){person('#3f7f7a');const g=new V.ConeGeometry(.75,.8,12,1,true);add(g,'#efe6c8',.75,.95,.75);ring('#d8cba0',.75,.035,.75,.55,.75,{rx:PI/2});around(8,a=>ball('#6a6660',.055,.75+Math.cos(a)*.75,.53,.75+Math.sin(a)*.75));cyl('#efe6c8',.02,.02,.5,.55,1.3,.5,{rz:.8,rx:-.6})},
    honu(){ball('#5e7a3c',.75,0,.42,0,{sy:.5,sz:1.15},2);ball('#7f9850',.5,0,.62,0,{sy:.4,sz:1.15},1);ball('#d9d29b',.7,0,.3,0,{sy:.25,sz:1.1},2);ball('#8ba163',.25,0,.45,1.02,{sz:1.2},2);for(const x of[-1,1]){ball('#8ba163',.45,x*.85,.28,.5,{sx:1.1,sy:.16,sz:.5,ry:x*.6},2);ball('#8ba163',.27,x*.6,.25,-.72,{sy:.2,sz:.9},2);ball('#111',.045,x*.15,.53,1.2)}},
    hee(){ball('#b4543f',.55,0,1,0,{sy:1.25},2);for(const x of[-1,1]){ball('#fff',.14,x*.24,.8,.42);ball('#111',.075,x*.26,.8,.53)}around(8,a=>{cyl('#b4543f',.09,.15,.7,Math.sin(a)*.5,.25,Math.cos(a)*.5,{ry:a,rx:1.05});ball('#c56a52',.12,Math.sin(a)*.9,.16,Math.cos(a)*.9)})},
    koral(){ball('#8c7f74',.8,0,.05,0,{sy:.4},1);for(const[x,z,h,c,l]of[[0,0,1.1,'#ea8f6f',.0],[.35,.2,.8,'#ea8f6f',.4],[-.35,.1,.85,'#ea8f6f',-.4],[.1,-.35,.7,'#ea8f6f',.15]]){cyl(c,.08,.13,h,x,.2+h/2,z,{rz:-l});ball(c,.12,x+Math.sin(l)*h/2,.2+h*.97,z)}ball('#d8c25a',.38,.75,.25,.4,{sy:.7},2);ball('#a878b5',.33,-.7,.25,.45,{sy:.8},2);cone('#e6d9c0',.3,.5,-.45,.4,-.45,{rx:PI},8)},
    limu(){ball('#6e665c',.6,0,.02,0,{sy:.35});around(11,(a,i)=>{const r=.12+(i%3)*.16;for(let k=0;k<4;k++)ball(i%3?'#3f8a4a':'#8a3f46',.15-k*.02,Math.cos(a)*(r+k*.05*Math.sin(k+i)),.25+k*.27,Math.sin(a)*(r+k*.06),{sx:.7,sy:1.3,sz:.4,ry:a})})},
    makaloa(){ball('#5b7a6a',.8,0,-.02,0,{sy:.12},2);for(let i=0;i<26;i++){const a=i*2.4,r=.13*Math.sqrt(i),h=1+((i*7)%5)*.14;cyl(i%3?'#7fa650':'#5d8f45',.018,.04,h,Math.cos(a)*r,h/2,Math.sin(a)*r,{rz:-Math.cos(a)*.16,rx:Math.sin(a)*.16},5);if(i%2)ball('#a9773f',.065,Math.cos(a)*(r+h*.08),h,Math.sin(a)*(r+h*.08))}},
    kiai(){person('#7a4a86');for(const[x,y,r]of[[.75,.18,.3],[1.2,.17,.27],[.95,.5,.25],[.6,.15,.2]])ball(['#5d5a57','#77726c','#4c4a49'][Math.round(r*10)%3],r,x,y,.35,{sy:.85});ball('#77726c',.2,.05,1.02,.42,{sy:.8})},
    oopu(){ball('#7f8a86',.5,0,.02,-.2,{sy:.45},1);ball('#6d5a3a',.38,0,.42,0,{sx:.62,sy:.62,sz:1.9},2);ball('#8a744c',.32,0,.45,.55,{sx:.9,sy:.75},2);cone('#5a4a30',.26,.45,0,.45,-.85,{rx:PI/2,sx:.3},4);for(const x of[-1,1]){ball('#fff',.09,x*.17,.63,.68);ball('#111',.05,x*.2,.65,.74);ball('#a08a5e',.2,x*.3,.32,.25,{sy:.25})}box('#5a4a30',.04,.25,.7,0,.72,-.1)},
    garden(){ball('#8a7f74',1.25,0,0,0,{sy:.16},2);ball('#5b4630',1.08,0,.08,0,{sy:.14},2);ball('#58a9b8',.55,0,.17,0,{sy:.13},2);around(12,(a,i)=>{const r=.78+(i%2)*.12,x=Math.cos(a)*r,z=Math.sin(a)*r;cone(i%2?'#4f9a4a':'#6fb04c',.17,.6,x,.45,z,{},5);if(i%3===0)ball(i%2?'#f3c33c':'#e76f9a',.12,x,.8,z)})},
    barrel(){cyl('#f2e3c2',.06,.06,1.9,-.55,.95,-.2);box('#8fa3ad',1.1,.1,.18,-.1,1.88,-.2);cyl('#8fa3ad',.06,.06,.5,.1,1.62,-.05);cyl('#2f6fa3',.5,.42,.6,.1,.95,0,{},14);cyl('#2f6fa3',.42,.5,.55,.1,.4,0,{},14);for(const y of[.68,1.22,.16])cyl('#1d4a70',.51,.51,.07,.1,y,0,{},14);cyl('#dddddd',.05,.05,.25,.1,.35,.52,{rx:PI/2});ball('#58a9b8',.1,.1,.18,.66);cone('#4f9a4a',.2,.5,.85,.25,.4,{},6);cone('#6fb04c',.17,.4,1.05,.2,.05,{},6)},
    ohana(){person('#c1533b',-.62,0,'#9a6440');person('#2f7f86',.62,-.05,'#b98055');const o=out;out={p:[],n:[],c:[]};person('#f3b52f',0,0,'#a87350');const k=out;out=o;for(let i=0;i<k.p.length;i+=3)out.p.push(k.p[i]*.66,k.p[i+1]*.66,k.p[i+2]*.66+.3);out.n.push(...k.n);out.c.push(...k.c);cyl('#7fb0c0',.13,.1,.2,.98,.62,.35)},
    keiki(){const o=out;out={p:[],n:[],c:[]};person('#f3b52f',-.5,0,'#a87350');person('#3c86b0',.5,.3,'#c58f68');const k=out;out=o;for(let i=0;i<k.p.length;i++)out.p.push(k.p[i]*.75);out.n.push(...k.n);out.c.push(...k.c);ball('#e0533d',.2,0,.75,.5,{},2)},
    rubble(){ball('#6f675e',.55,-.35,.3,0,{sy:.8});ball('#877d72',.45,.45,.25,.2,{sy:.8});ball('#5b544c',.38,.05,.6,-.25);cyl('#5a4027',.13,.16,2.1,0,.72,.2,{rz:PI/2-.18,ry:.5});cyl('#6b4d30',.09,.11,1.5,.1,.45,.55,{rz:PI/2+.12,ry:-.4});ball('#5b4630',1,0,0,0,{sy:.18})},
    trash(){ring('#26282b',.42,.17,-.55,.2,.35,{rx:PI/2});ring('#303337',.42,.17,-.5,.5,.3,{rx:PI/2+.12});box('#d9d3c4',1.2,.2,.75,.35,.45,-.35,{rz:.5,ry:.3});box('#f1f1ee',.5,1,.5,.75,.42,.35,{rz:-.35});ball('#23262b',.36,.1,.28,.6,{sy:.85});ball('#2d3a2f',.32,-.2,.26,-.45,{sy:.85});box('#c8432f',.3,.4,.3,-.95,.2,-.35);ball('#6b5a45',1.15,0,0,0,{sy:.08},2)},
    mangrove(){around(9,(a,i)=>{const r=.75+(i%2)*.18;cyl('#6e4a33',.045,.06,1.15,Math.sin(a)*r*.5,.5,Math.cos(a)*r*.5,{ry:a,rx:-.75})});cyl('#6e4a33',.12,.13,.9,0,1.25,0);for(const[x,y,z,r]of[[0,1.95,0,.75],[.5,1.7,.2,.5],[-.5,1.75,-.1,.52],[0,1.7,-.5,.45]])ball('#3d6b3a',r,x,y,z,{sy:.75});for(const x of[-.3,.35])cyl('#7d8f3f',.05,.02,.45,x,1.2,.45,{},6)},
    leak(){cyl('#8b9298',.3,.3,1.9,0,.35,0,{rz:PI/2},14);for(const x of[-.75,.75])cyl('#6f767c',.38,.38,.18,x,.35,0,{rz:PI/2},14);around(6,a=>cone('#8a6a3a',.09,.75,Math.sin(a)*.22,.95,Math.cos(a)*.22,{rx:PI+Math.cos(a)*.35,rz:-Math.sin(a)*.35},6));ball('#7a5c30',.95,0,.02,.2,{sy:.08},2)},
    patch(){cyl('#8b9298',.3,.3,1.9,0,.35,0,{rz:PI/2},14);for(const x of[-.75,.75])cyl('#6f767c',.38,.38,.18,x,.35,0,{rz:PI/2},14);cyl('#2fa866',.34,.34,.5,0,.35,0,{rz:PI/2},14)},
    gate(){for(const x of[-.85,.85])box('#a39d92',.35,1.5,.8,x,.7,0);box('#a39d92',2.1,.25,.8,0,.05,0);box('#7a4a28',1.4,1,.12,0,.6,0);for(const y of[.35,.7,1])box('#5c3519',1.4,.07,.16,0,y,0);cyl('#444a50',.05,.05,1,0,1.5,0);ring('#c8432f',.28,.05,0,1.95,0,{rx:PI/2})},
    gate2(){for(const x of[-.85,.85])box('#a39d92',.35,1.5,.8,x,.7,0);box('#a39d92',2.1,.25,.8,0,.05,0);box('#7a4a28',1.4,.55,.12,0,1.15,0);box('#3f9fb8',1.35,.35,2.4,0,.28,0);cyl('#444a50',.05,.05,1,0,1.8,0);ring('#2fa866',.28,.05,0,2.25,0,{rx:PI/2})},
    s1(){cyl(TR,.08,.13,.9,0,.45,0,{},5);ball('#3f7a3e',.62,0,1.3,0,{sy:.85});ball('#5a9148',.4,.38,1.05,.15);for(const a of[0,2.1,4.2])ball('#d8302f',.13,Math.cos(a)*.52,1.55,Math.sin(a)*.52,{},0)},
    s2(){cyl('#8b7355',.09,.14,1.2,0,.6,0,{},5);ball('#6f8f4e',.72,0,1.6,0,{sy:.5});ball('#86a35c',.42,.48,1.35,0,{sy:.55})},
    s3(){cone('#6fb04c',.3,.7,0,.35,0,{},6);cone('#4f9a4a',.24,.55,.3,.27,.15,{},6);ball('#f3c33c',.1,0,.75,0,{},0)},
    home(){box('#f2e3c2',2,.95,1.6,0,.5,0);gable('#4d8fae',2.4,.85,2.05,.95);box('#c1533b',.42,.72,.06,0,.37,.82);for(const x of[-.65,.65])box('#a9dbe8',.42,.38,.06,x,.6,.82);box('#26394f',1,.05,.75,-.2,1.47,-.5,{rx:-.69});ball('#5f9f4b',.3,1.25,.2,.65);ball('#5f9f4b',.25,-1.25,.15,.7)},
    school(){box('#f0c869',3,1,1.1,0,.5,-.2);box('#b4483c',3.2,.16,1.35,0,1.07,-.2);box('#f0c869',.9,1.5,1.2,0,.75,-.1);gable('#b4483c',1.1,.55,1.45,1.5);for(const x of[-1.15,-.75,.75,1.15])box('#a9dbe8',.28,.4,.06,x,.6,.38);box('#7a4a28',.4,.65,.06,0,.33,.52);cyl('#dddddd',.03,.03,2.2,1.35,1.1,.8);box('#2f7f86',.55,.33,.03,1.64,2,.8)},
    park(){box('#86b557',2.6,.1,2,0,.05,0);for(const x of[-1,.1])for(const z of[-.4,.4])cyl('#e0533d',.05,.05,1.5,x,.8,z,{rx:z<0?.25:-.25});cyl('#e0533d',.05,.05,1.2,-.45,1.5,0,{rz:PI/2});for(const x of[-.75,-.2]){box('#2d6f9e',.25,.05,.2,x,.6,.1);for(const s of[-.11,.11])cyl('#666',.012,.012,.9,x+s,1.05,.05)}box('#f3c33c',.42,.06,1.5,.8,.62,.1,{rx:.6});box('#2d6f9e',.5,.06,.5,.8,1.03,-.7);for(const s of[-.2,.2])cyl('#2d6f9e',.04,.04,1.1,.8+s,.5,-.85)},
    court(){box('#3b7d5d',2.3,.12,3.2,0,.06,0);box('#2f74a8',1.7,.03,2.7,0,.13,0);for(const x of[-.85,.85,0])box('#fff',.04,.03,x?2.7:1.4,x,.145,0);for(const z of[-1.35,1.35,-.7,.7])box('#fff',1.7,.03,.04,0,.145,z);box('#f4f4f4',2,.36,.03,0,.32,0);for(const x of[-1,1])cyl('#333',.04,.04,.5,x,.35,0);ball('#d9ec3f',.11,.4,.42,.8,{},2)},
    bus(){box('#f7f5ee',.95,.95,2.6,0,.78,0);box('#e2a62d',.97,.22,2.62,0,.58,0);box('#2b4a5a',.98,.36,2.2,0,.98,-.05);box('#2b4a5a',.8,.42,.06,0,.95,1.3);for(const x of[-1,1])for(const z of[-.8,.8])cyl('#222',.22,.22,.14,x*.45,.22,z,{rz:PI/2},14);for(const x of[-.3,.3])ball('#fff3b0',.08,x,.45,1.31)},
    store(){box('#efe8da',2.3,1.05,1.4,0,.53,0);box('#3d8f7e',2.45,.14,1.55,0,1.12,0);for(let i=0;i<8;i++)box(i%2?'#fff':'#e0704a',.3,.05,.6,-1.05+i*.3,.92,.95,{rx:.4});for(const[x,c]of[[-.75,'#f0b93b'],[0,'#6fb04c'],[.75,'#d8443a']]){box('#9a6b3c',.6,.3,.4,x,.18,1);around(5,a=>ball(c,.11,x+Math.cos(a)*.16,.38,1+Math.sin(a)*.1))}},
    crew(){person('#e58b2f',-.55,0,'#c58f68');person('#3c86b0',.45,-.25,'#8a5a3b');cyl('#8a6136',.035,.035,1.5,-.05,.8,.3,{rz:.15});box('#8a8f94',.3,.06,.2,-.16,.1,.32);box('#6b4e34',1.8,.1,.7,0,.03,.65);for(const x of[-.6,-.1,.45]){cyl(TR,.03,.03,.35,x,.25,.7);ball('#5f9f4b',.17,x,.48,.7)}},
    kayak(){ball('#e8a02c',1,0,.12,0,{sx:.32,sy:.2,sz:1.6},2);ball('#5c3b16',.27,0,.25,-.1,{sy:.4,sz:1.4},2);cyl('#2f7f86',.2,.22,.5,0,.55,-.15);ball('#a87350',.2,0,.97,-.15,{},2);cyl('#2f7f86',.24,.2,.1,0,1.12,-.15);cyl('#ddd',.03,.03,1.9,0,.65,.2,{rz:PI/2-.3});for(const s of[-1,1])box('#c8432f',.35,.05,.2,s*.92,.65+s*.29,.2,{rz:.3})}
  };
  const made={};
  return k=>{
    if(made[k])return made[k];
    out={p:[],n:[],c:[]};M[k]();const g=new V.BufferGeometry();
    for(const[a,b]of[['position','p'],['normal','n'],['color','c']])g.setAttribute(a,new V.Float32BufferAttribute(out[b],3));
    g.computeBoundingSphere();return made[k]=g;
  };
})();
