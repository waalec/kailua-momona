{
const $=s=>document.querySelector(s),el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const U=.01,EX=1.5,BASE=-3.2,cv=$('#c'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const ICON={
  more:'<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>',
  label:'<path d="M3 5h11l6 7-6 7H3z"/><path d="M7 12h6"/>',parts:'<path d="M2 20 9 6l4 7 3-4 6 11z"/>',places:'<path d="M12 21s7-6.5 7-12a7 7 0 1 0-14 0c0 5.500 7 12 7 12z"/><circle cx="12" cy="9" r="2.300"/>',
  schools:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.500V17c3 2.500 9 2.500 12 0v-5.500M22 9v6"/>',pencil:'<path d="M5 19l1-4.500L16 4.500l3.500 3.500L9.500 18z"/>',blocks:'<path d="M3.500 12.500h7.500v7.500H3.500zM13 12.500h7.500v7.500H13zM8.200 4h7.600v7H8.200z"/>',
  drop:'<path d="M12 3c4 5 6.500 8 6.500 11.500a6.500 6.500 0 0 1-13 0C5.500 11 8 8 12 3z"/>',labels:'<path d="M4 6h16M4 12h16M4 18h10"/>',
  rain:'<path d="M7 13a4 4 0 1 1 1-7.900A5 5 0 0 1 17.500 7 3 3 0 0 1 17 13z"/><path d="M8 17l-1 3M12.500 17l-1 3M17 17l-1 3"/>',undo:'<path d="M4 9h10a5 5 0 0 1 0 10H8"/><path d="M8 5 4 9l4 4"/>',home:'<path d="M12 4v16M4 12h16"/><circle cx="12" cy="12" r="8"/>',snd:'<path d="M4 9.500v5h3.500l4.500 4v-13l-4.500 4z" fill="currentColor"/><path d="M15.500 9a4.200 4.200 0 0 1 0 6M18 6.300a8 8 0 0 1 0 11.400"/>',full:'<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>',unfull:'<path d="M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5"/>',mute:'<path d="M4 9.500v5h3.500l4.500 4v-13l-4.500 4z" fill="currentColor"/><path d="M16 9.500l5 5M21 9.500l-5 5"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.200 9.300a2.900 2.900 0 1 1 4.200 2.700c-.9.5-1.400 1-1.400 2M12 17v.1"/>',isle:'<path d="M3 14c2-5 5-8 9-8s6 3 9 8c-5 3-13 3-18 0z"/><path d="M14 9l2.500 5.500"/>',fresh:'<path d="M20 12a8 8 0 1 1-2.500-5.800"/><path d="M20 3v5h-5"/>',grown:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.500v.1"/>'};
const svg=n=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.300" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[n]}</svg>`;

/* ---------- terrain ---------- */
let G,Z,S,O,K,T,Wt,W,H,c,cx,cy,partsOn=false,placesOn=innerWidth>700,schoolsOn=true;
const era='now'; // the land as it is today. We do not draw an old Kailua: no source maps it closely enough.
const lin=h=>new THREE.Color(h).convertSRGBToLinear();
const STOPS=[[0,'#a3b377'],[2.5,'#a9b57c'],[12,'#b4b67d'],[60,'#8fa561'],[160,'#668a4b'],[350,'#47713f'],[620,'#355f3b'],[960,'#5d7a55']].map(([m,h])=>[m,lin(h)]);
const COL={rock:lin('#7b6a50'),water:lin('#2f95b8'),sand:lin('#efdfb2'),marsh:lin('#7d9a55'),near:lin('#7fd0c8'),far:lin('#2f86a6'),foam:lin('#eefaf8'),dirt:lin('#b07a4c'),glow:lin('#ffd23c'),mud:lin('#a07c4e'),grey:lin('#b3aca0'),dry:lin('#c9ad72'),choke:lin('#94824a'),uka:lin('#2f7d4a'),kula:lin('#e0a93a'),kai:lin('#2f8fc4')};
const tint=(m,st,o)=>{let i=1;while(i<STOPS.length-1&&m>STOPS[i][0])i++;const[a,p]=STOPS[i-1],[b,q]=STOPS[i];o.copy(p).lerp(q,Math.min(1,Math.max(0,(m-a)/(b-a))));return o.lerp(COL.rock,Math.min(.55,Math.max(0,(st-.75)*.6)))};
// how healthy each place looks right now, 0 to 1 (uka, kahawai, nui, town, and how clear the bay is)
const seen=[0,0,0,0,0],HE=i=>era==='ago'?1:seen[i];let NZ;
const isWater=t=>t===1||(era==='ago'?t===3:t===5||t===6);
async function load(){
  const r=await fetch('terrain.json');if(!r.ok)throw 0;
  const rd=r.body.getReader(),ps=[];let n=0;
  for(;;){const{done,value}=await rd.read();if(done)break;ps.push(value);n+=value.length;$('#load i').style.width=Math.min(100,n/24100)+'%'}
  return JSON.parse(await new Blob(ps).text());
}
const hz=(i,j)=>Z[Math.min(H-1,Math.max(0,j))*W+Math.min(W-1,Math.max(0,i))];
const cell=(x,z)=>{const i=Math.round((x/U+cx)/c),j=Math.round((z/U+cy)/c);return i<0||j<0||i>=W||j>=H?-1:j*W+i};
const hAt=(x,z)=>{const u=(x/U+cx)/c,v=(z/U+cy)/c,i=Math.floor(u),j=Math.floor(v),s=u-i,t=v-j;return((hz(i,j)*(1-s)+hz(i+1,j)*s)*(1-t)+(hz(i,j+1)*(1-s)+hz(i+1,j+1)*s)*t)*EX*U};
const inside=(x,z)=>{const q=cell(x,z);return q>=0&&S[q]>4};
const w2e=(x,z)=>[Math.round(x/U+cx+G.east0),Math.round(G.north0-(z/U+cy))],e2w=(e,n)=>[(e-G.east0-cx)*U,(G.north0-n-cy)*U];
// NW: fresh water within a short walk (250 m). NM: Kawainui within 250 m. Worked out once, at the start.
let NW,NM;
const spread=(from,to)=>{const n=Math.ceil(250/c),disc=[];for(let b=-n;b<=n;b++)for(let a=-n;a<=n;a++)if(Math.hypot(a,b)*c<=250)disc.push([a,b]);
  for(let j=0;j<H;j++)for(let i=0;i<W;i++){const q=j*W+i;if(!from(q))continue;to[q]=1;if(i&&i<W-1&&j&&j<H-1&&from(q-1)&&from(q+1)&&from(q-W)&&from(q+W))continue;for(const[a,b]of disc){const x=i+a,y=j+b;if(x>=0&&y>=0&&x<W&&y<H)to[y*W+x]=1}}};
const nearStream=q=>NW[q]===1;
// Show me: light up every spot where a thing belongs
let glow=null,glowT=0;
const zoneSet=q=>{const t=T[q];if(t===2)return['kai'];if(isWater(t)||t===3||t===4)return['wai'];const o=[];
  if(K[q]<=25&&Z[q]<12){o.push('kahakai');if(K[q]>12)o.push('kula')}else o.push(Z[q]>=100?'uka':'kula');if(Wt[q]&&!(era==='ago'&&t===5))o.push('wai');return o};
const zoneAt=(x,z)=>{
  const q=cell(x,z);if(q<0)return null;const t=T[q],set=zoneSet(q);
  if(t===2)return{id:'kai',n:'Kai',e:'the sea',set};
  if(set[0]==='wai')return{id:'wai',n:t===3||t===4||t===6?'Kawainui':'Wai',e:isWater(t)?'fresh water':'marsh',set};
  const r={kahakai:{n:'Kahakai',e:'the beach'},uka:{n:'Uka',e:'the uplands'},kula:{n:'Kula',e:'plains and fields'}}[set[0]];
  return{id:set[0],n:r.n,e:r.e+(set.includes('wai')?', by fresh water':Z[q]<100&&NW[q]?', near fresh water':''),set};
};
function buildLand(data){
  G=data[0];c=G.cell_m;W=G.cols;H=G.rows;cx=(W-1)*c/2;cy=(H-1)*c/2;
  const N=W*H;Z=new Float32Array(N);S=new Float32Array(N).fill(-60);O=new Float32Array(N).fill(99);K=new Uint8Array(N).fill(200);NZ=new Float32Array(N);{const rn=(a,b)=>{const v=Math.sin(a*127.1+b*311.7)*43758.5453;return v-Math.floor(v)},sm=t=>t*t*(3-2*t),vn=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),u=sm(x-i),v=sm(y-j);return(rn(i,j)*(1-u)+rn(i+1,j)*u)*(1-v)+(rn(i,j+1)*(1-u)+rn(i+1,j+1)*u)*v};for(let j=0;j<H;j++)for(let i=0;i<W;i++)NZ[j*W+i]=Math.min(1,Math.max(0,(vn(i/19,j/19)*.65+vn(i/6+40,j/6)*.35-.18)*1.55))}T=new Uint8Array(N);Wt=new Uint8Array(N);
  for(let j=0;j<H;j++){const r=data[j+1];for(let k=0;k<r.z.length;k++){const q=j*W+r.x+k;Z[q]=r.z[k]/10;S[q]=r.e[k];O[q]=r.o[k];K[q]=r.k[k];T[q]=+r.t[k];Wt[q]=+r.w[k]}}
  NW=new Uint8Array(N);NM=new Uint8Array(N);spread(q=>Wt[q]&&T[q]!==2&&S[q]>0,NW);spread(q=>T[q]===3||T[q]===4||T[q]===6,NM);
  const P=[],M=[],I=[],src=[],id=new Int32Array(N).fill(-1);
  const vert=q=>{if(id[q]>=0)return id[q];const i=q%W,j=(q-i)/W,gx=(hz(i+1,j)-hz(i-1,j))/(2*c)*EX,gy=(hz(i,j+1)-hz(i,j-1))/(2*c)*EX,l=Math.hypot(gx,1,gy);P.push((i*c-cx)*U,Z[q]*EX*U,(j*c-cy)*U);M.push(-gx/l,1/l,-gy/l);src.push(q,q,0);return id[q]=P.length/3-1};
  const mix=(a,b)=>{const t=S[a]/(S[a]-S[b]),u=vert(a)*3,v=vert(b)*3;for(const A of[P,M])for(let k=0;k<3;k++)A.push(A[u+k]+(A[v+k]-A[u+k])*t);src.push(a,b,t);return P.length/3-1};
  const tri=(...q)=>{const n=q.filter(k=>S[k]>0).length;if(!n)return;if(n===3){I.push(vert(q[0]),vert(q[1]),vert(q[2]));return}
    while(!(n===1?S[q[0]]>0:S[q[0]]<=0))q.push(q.shift());const[a,b,d]=q;
    if(n===1)I.push(vert(a),mix(a,b),mix(a,d));else{const e=mix(b,a),f=mix(d,a);I.push(vert(b),vert(d),e,vert(d),f,e)}};
  for(let j=0;j<H-1;j++)for(let i=0;i<W-1;i++){const a=j*W+i,b=a+1,d=a+W,e=d+1;tri(a,d,b);tri(b,d,e)}
  const g=new THREE.BufferGeometry(),f=(k,A)=>g.setAttribute(k,new THREE.Float32BufferAttribute(A,3));
  f('position',P);f('normal',M);f('color',new Float32Array(P.length));g.setIndex(I);
  const tmp=new THREE.Color();
  const paint=()=>{ // colours depend on the time and on whether the parts are showing
    const A=g.attributes.color.array,buf=new Float32Array(N*3),done=new Uint8Array(N);
    const one=q=>{
      if(!done[q]){done[q]=1;const i=q%W,j=(q-i)/W,t=T[q],sh=.35+.65*Math.pow(O[q]/99,1.6);let area=Z[q]>=100?'uka':'kula';
        if(t===2){tmp.copy(COL.near).lerp(COL.far,Math.min(1,Math.pow(K[q]/130,.7)));const mud=(1-HE(4))*(.3+.7*Math.exp(-K[q]/70))*(.8+.2*NZ[q]);tmp.lerp(COL.mud,mud);if(S[q]<58&&K[q]>60)tmp.lerp(COL.foam,.8*Math.min(1,(58-S[q])/26));area='kai'}
        else if(isWater(t)||(t===3&&NZ[q]<HE(2)*1.02-.01))tmp.copy(COL.water).lerp(COL.mud,(1-HE(t===1?1:2))*.6);
        else{
          if((t===3||t===4||t===6))tmp.copy(COL.marsh).lerp(COL.choke,(1-HE(2))*.85);else tint(Z[q],Math.hypot(hz(i+1,j)-hz(i-1,j),hz(i,j+1)-hz(i,j-1))/(2*c),tmp);
          if(t===0){
            const up=Math.min(1,Math.max(0,(Z[q]+NZ[q]*26-82)/46)); // uka fades into kula instead of stopping at a line
            if(up>0)tmp.lerp(COL.dirt,up*.85*Math.min(1,Math.max(0,(NZ[q]-.3-HE(0))*3+.3*(1-HE(0)))));
            if(up<1){const p=Math.min(1,Math.max(0,(NZ[q]-.15-HE(3)*.95)*4));tmp.lerp(COL.dry,(1-up)*.55*(1-HE(3)));if(Z[q]<32&&K[q]>7&&!(Wt[q]&&HE(1)>.6))tmp.lerp(COL.grey,p*.85)}
            if(Wt[q]&&Z[q]<100)tmp.lerp(COL.marsh,.5*HE(1));
          }
          if(Z[q]<6&&K[q]<9)tmp.lerp(COL.sand,Math.max(0,1-K[q]/9)*Math.min(1,6-Z[q]));
          tmp.multiplyScalar(sh);if(K[q]<=25&&Z[q]<12)area='kai';
        }
        if(partsOn)tmp.lerp(COL[area],isWater(t)?.12:area==='kai'&&t===2?.25:.3);
        if(glow&&glow(q))tmp.lerp(COL.glow,.62);
        buf[q*3]=tmp.r;buf[q*3+1]=tmp.g;buf[q*3+2]=tmp.b}
      return q*3};
    for(let v=0;v<src.length;v+=3){const a=one(src[v]),b=one(src[v+1]),t=src[v+2];for(let k=0;k<3;k++)A[v+k]=buf[a+k]+(buf[b+k]-buf[a+k])*t}
    g.attributes.color.needsUpdate=true};
  // cut sides
  const wp=[],wc=[],ring=G.boundary_m,pts=[];
  for(let k=1;k<ring.length;k++){const[x,y]=ring[k],[a,b]=ring[k-1],n=Math.max(1,Math.ceil(Math.hypot(x-a,y-b)/c));for(let s=0;s<n;s++)pts.push([a+(x-a)*s/n,b+(y-b)*s/n])}
  pts.push(pts[0]);
  const top=[lin('#6d5540'),lin('#57b4bd')],bot=[lin('#33291f'),lin('#1c5b73')];
  const p3=([x,y])=>{const X=(x-cx)*U,Y=(y-cy)*U;return[X,hAt(X,Y)+.004,Y]};
  for(let k=1;k<pts.length;k++){const a=p3(pts[k-1]),b=p3(pts[k]),q=cell(a[0],a[2]),s=q>=0&&T[q]===2?1:0,A=[a[0],BASE,a[2]],B=[b[0],BASE,b[2]];for(const v of[a,A,b,b,A,B]){wp.push(...v);const l=v[1]===BASE?bot[s]:top[s];wc.push(l.r,l.g,l.b)}}
  const w=new THREE.BufferGeometry();w.setAttribute('position',new THREE.Float32BufferAttribute(wp,3));w.setAttribute('color',new THREE.Float32BufferAttribute(wc,3));w.computeVertexNormals();
  return{g,w,paint};
}
function buildStreams(canal){
  const p=[],I=[];
  for(const s of G.streams){if(s.canal!==canal)continue;const a=s.p.map(([x,y])=>[(x-cx)*U,(y-cy)*U]),b=p.length/3;
    a.forEach(([x,z],i)=>{const u=a[Math.max(0,i-1)],v=a[Math.min(a.length-1,i+1)],l=Math.hypot(v[0]-u[0],v[1]-u[1])||1,h=canal?.2:.15,nx=-(v[1]-u[1])/l*h,nz=(v[0]-u[0])/l*h,y=Math.max(hAt(x,z),hAt(x+nx,z+nz),hAt(x-nx,z-nz))+.05;p.push(x+nx,y,z+nz,x-nx,y,z-nz);if(i){const k=b+i*2;I.push(k-2,k-1,k,k-1,k+1,k)}})}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(I);g.computeVertexNormals();
  return new THREE.Mesh(g,new THREE.MeshLambertMaterial({color:lin('#3f9fb8'),side:THREE.DoubleSide}));
}

(async()=>{
const isleP=Promise.all([fetch('island.json').then(q=>q.json()),fetch('island.bin').then(q=>{if(!q.ok)throw 0;return q.arrayBuffer()})]).catch(()=>null);
const data=await load(),land=buildLand(data),isleD=await isleP;
const R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});
R.outputEncoding=THREE.sRGBEncoding;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;
const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(30,1,2,3200),mat=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide});
const ground=new THREE.Mesh(land.g,new THREE.MeshLambertMaterial({vertexColors:true})),wall=new THREE.Mesh(land.w,mat);ground.castShadow=ground.receiveShadow=true;sc.add(ground,wall);
const creeks=buildStreams(0),canals=buildStreams(1);sc.add(creeks,canals);
const sun=new THREE.DirectionalLight('#fff0d6',1.2);sun.position.set(95,80,25);sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-85,right:85,top:85,bottom:-85,near:1,far:280});sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.001;sun.shadow.normalBias=.2;
const sky=()=>new THREE.HemisphereLight('#e2f0f7','#8a7a5c',.68);sc.add(sun,sky());
let dirty=true;const redraw=sh=>{dirty=true;if(sh)R.shadowMap.needsUpdate=true};
const repaint=()=>{land.paint();canals.visible=era==='now';const b=lin('#3f9fb8'),m=lin('#a5804f');isleMud();creeks.material.color.copy(m).lerp(b,(HE(0)+HE(1))/2);canals.material.color.copy(m).lerp(b,(HE(1)+HE(3))/2);grow();redraw(true)};

/* ---------- the rest of Oʻahu: there to look at, not to play on ---------- */
let isleOn=false,iAt=()=>-1,isleMud=()=>{};const isle=new THREE.Group(),isleArt=new THREE.Group();sc.add(isle);isle.add(isleArt);
if(isleD){
  const[J,buf]=isleD,X=J.x.map(e=>e2w(e,0)[0]),Y=J.y.map(n=>e2w(0,n)[1]),w=X.length,h=Y.length,N=w*h,hh=new Int16Array(buf,0,N),sd=new Int8Array(buf,N*2,N),sh=new Uint8Array(buf,N*3,N),ao=new Uint8Array(buf,N*4,N),EDGE=9;
  const find=(A,v)=>{let a=0,b=A.length-1;while(b-a>1){const m=(a+b)>>1;if(A[m]<=v)a=m;else b=m}return a};
  iAt=(x,z)=>{if(x<X[0]||z<Y[0]||x>X[w-1]||z>Y[h-1])return-1;const i=find(X,x),j=find(Y,z),s=(x-X[i])/(X[i+1]-X[i]),t=(z-Y[j])/(Y[j+1]-Y[j]),q=j*w+i;return((hh[q]*(1-s)+hh[q+1]*s)*(1-t)+(hh[q+w]*(1-s)+hh[q+w+1]*s)*t)/10*EX*U};
  const mk=sea=>({P:[],M:[],C:[],I:[],id:new Int32Array(N).fill(-1),sea}),L=mk(0),A=mk(1),t1=new THREE.Color(),haze=lin('#a9c4bd');
  const vert=(B,q)=>{if(B.id[q]>=0)return B.id[q];const i=q%w,j=(q-i)/w,a=Math.max(0,i-1),b=Math.min(w-1,i+1),u=Math.max(0,j-1),v=Math.min(h-1,j+1),gx=(hh[j*w+b]-hh[j*w+a])/10*EX*U/(X[b]-X[a]),gy=(hh[v*w+i]-hh[u*w+i])/10*EX*U/(Y[v]-Y[u]),l=Math.hypot(gx,1,gy);
    B.P.push(X[i],sh[q]&&B.sea?-.02:hh[q]/10*EX*U,Y[j]);
    if(B.sea){const d=sh[q]*40;t1.copy(COL.near).lerp(COL.far,Math.min(1,Math.pow(d/1500,.7)));const f=Math.min(1,Math.max(0,(d-3500)/4500));B.C.push(t1.r,t1.g,t1.b,1-f*f*(3-2*f))}
    else{B.M.push(-gx/l,1/l,-gy/l);const m=hh[q]/10;tint(m,Math.hypot(gx,gy)/EX,t1);if(m<3&&sh[q]===0&&m<1.5)t1.lerp(COL.sand,.5);t1.multiplyScalar(.35+.65*Math.pow(ao[q]/99,1.6)).lerp(haze,.24);B.C.push(t1.r,t1.g,t1.b)}
    return B.id[q]=B.P.length/3-1};
  const inn=q=>sd[q]>EDGE,cut=(B,a,b)=>{const t=(EDGE-sd[a])/(sd[b]-sd[a]),u=vert(B,a),v=vert(B,b),n=B.P.length/3,m=B.sea?4:3;for(let k=0;k<3;k++)B.P.push(B.P[u*3+k]+(B.P[v*3+k]-B.P[u*3+k])*t);B.P[n*3+1]=B.sea?-.02:Math.max(-.02,hAt(B.P[n*3],B.P[n*3+2])-.03);
    if(!B.sea)for(let k=0;k<3;k++)B.M.push(B.M[u*3+k]);for(let k=0;k<m;k++)B.C.push(B.C[u*m+k]);return n};
  const tri=(...q)=>{const B=q.every(k=>sh[k]>0)?A:L;if(B.sea&&q.every(k=>sh[k]>=200))return;const n=q.filter(k=>!inn(k)).length;if(!n)return;if(n===3){B.I.push(vert(B,q[0]),vert(B,q[1]),vert(B,q[2]));return}
    while(!(n===1?!inn(q[0]):inn(q[0])))q.push(q.shift());const[a,b,d]=q;if(n===1)B.I.push(vert(B,a),cut(B,a,b),cut(B,a,d));else{const e=cut(B,b,a),f=cut(B,d,a);B.I.push(vert(B,b),vert(B,d),e,vert(B,d),f,e)}};
  for(let j=0;j<h-1;j++)for(let i=0;i<w-1;i++){const a=j*w+i;tri(a,a+w,a+1);tri(a+1,a+w,a+w+1)}
  const geo=B=>{const o=new THREE.BufferGeometry();o.setAttribute('position',new THREE.Float32BufferAttribute(B.P,3));if(!B.sea)o.setAttribute('normal',new THREE.Float32BufferAttribute(B.M,3));o.setAttribute('color',new THREE.Float32BufferAttribute(B.C,B.sea?4:3));o.setIndex(B.I);return o};
  const seaG=geo(A),seaM=new THREE.Mesh(seaG,new THREE.MeshBasicMaterial({vertexColors:true,transparent:true}));seaM.renderOrder=-1;
  isle.add(new THREE.Mesh(geo(L),new THREE.MeshLambertMaterial({vertexColors:true})),seaM);
  // mud from Kailua does not stop at the line: it spreads into the sea next door
  const sp=seaG.attributes.position.array,sc_=seaG.attributes.color.array,base0=sc_.slice(),[bx,bz]=e2w(632600,2368000),nearV=[];for(let i=0;i<sp.length/3;i++){const d=Math.hypot(sp[i*3]-bx,sp[i*3+2]-bz);if(d<70)nearV.push([i,Math.pow(1-d/70,1.4)*.8])}
  let was=-1;isleMud=()=>{const m=1-HE(4);if(m===was)return;was=m;for(const[i,k]of nearV)for(let a=0;a<3;a++)sc_[i*4+a]=base0[i*4+a]+([COL.mud.r,COL.mud.g,COL.mud.b][a]-base0[i*4+a])*k*m;seaG.attributes.color.needsUpdate=true};
  // boundary lines, laid over the land
  const strip=(lines,wd,col,lift,op=1)=>{const p=[],I=[];for(const a of lines){const pts=[];for(let i=0;i<a.length;i++){if(i){const[u,v]=a[i-1],[s,t]=a[i],n=Math.max(1,Math.ceil(Math.hypot(s-u,t-v)/2));for(let k=1;k<=n;k++)pts.push([u+(s-u)*k/n,v+(t-v)*k/n])}else pts.push(a[0])}
      const b=p.length/3;pts.forEach(([x,z],i)=>{const u=pts[Math.max(0,i-1)],v=pts[Math.min(pts.length-1,i+1)],l=Math.hypot(v[0]-u[0],v[1]-u[1])||1,nx=-(v[1]-u[1])/l*wd,nz=(v[0]-u[0])/l*wd,y=Math.max(0,iAt(x,z),iAt(x+nx,z+nz),iAt(x-nx,z-nz))+lift;p.push(x+nx,y,z+nz,x-nx,y,z-nz);if(i){const k=b+i*2;I.push(k-2,k-1,k,k-1,k+1,k)}})}
    const o=new THREE.BufferGeometry();o.setAttribute('position',new THREE.Float32BufferAttribute(p,3));o.setIndex(I);return new THREE.Mesh(o,new THREE.MeshBasicMaterial({color:lin(col),side:THREE.DoubleSide,transparent:op<1,opacity:op}))};
  const un=l=>{const o=[];for(let i=0;i<l.length;i+=2)o.push(e2w(l[i],l[i+1]));return o},ring=G.boundary_m.map(([x,y])=>[(x-cx)*U,(y-cy)*U]);
  isleArt.add(strip(J.ahu.map(un),.35,'#f4f7ea',.35,.45),strip(J.moku.map(un),1,'#ffffff',.6,.9),strip([ring],1.5,'#ffc93c',.8));
  isle.add(strip([ring],.16,'#ffc93c',.16));
}
// how places are tied together: lines with beads that travel along them
const ties={};let tie=null;for(const l of LINKS){const o=new THREE.Group(),m=new THREE.MeshBasicMaterial({color:lin(l.c)});o.visible=false;o.runs=l.path.map(p=>{const v=new THREE.CatmullRomCurve3(p.map(([e,n,y])=>{const[x,z]=e2w(e,n);return new THREE.Vector3(x,y*EX*U,z)}));o.add(new THREE.Mesh(new THREE.TubeGeometry(v,40,.42,6),m));
    const end=new THREE.Mesh(new THREE.ConeGeometry(1.7,4,14),m);end.position.copy(v.getPoint(1));end.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v.getTangent(1));o.add(end);const b=[0,1,2].map(()=>{const q=new THREE.Mesh(new THREE.SphereGeometry(1.15,12,8),m);o.add(q);return q});return{v,b}});isleArt.add(o);ties[l.id]=o}
const stepTie=now=>{if(!tie)return;for(const q of ties[tie].runs)q.b.forEach((b,i)=>b.position.copy(q.v.getPoint(calm?(i+.7)/3.6:((now/5200+i/3)%1))));if(!calm)dirty=true};
const isleC=()=>{const[x,z]=e2w(608500,2374500);return new THREE.Vector3(x,0,z)};
const free=()=>{const b=$('#hello').hidden?null:$('#hello .box').getBoundingClientRect(),l=innerWidth>innerHeight&&innerWidth>800;return b?l?{l:b.right,t:0,r:innerWidth,b:innerHeight}:{l:0,t:0,r:innerWidth,b:b.top}:{l:0,t:innerWidth<641?90:20,r:tie&&innerWidth>640&&!$('#card').hidden?$('#card').getBoundingClientRect().left:innerWidth,b:tie&&innerWidth<641&&!$('#card').hidden?$('#card').getBoundingClientRect().top:dockTop()}};
const NEAR={rain:[629000,2370000,290],oopu:[630300,2368200,190],aeo:[627000,2368000,130],wai:[631200,2362600,110]};let isleT=isleC(),isleR=1000;
function isleCam(smooth){oc.maxDistance=2600;const p=cam.position.clone(),a=oc.target.clone(),v=NEAR[tie],[wx,wy]=v?[v[2],v[2]*.75]:[740,520],f=free(),d=Math.max(wx/(f.r-f.l),wy/Math.max(120,f.b-f.t))*innerHeight/(2*Math.tan(Math.PI/12))*1.02;
  isleR=d;isleT=isleC();if(v){const[x,z]=e2w(v[0],v[1]);isleT.set(x,0,z)}fly.on=0;oc.target.copy(isleT);cam.position.set(0,.84,.54).normalize().multiplyScalar(d).add(isleT);oc.update();
  if(smooth&&!calm){Object.assign(fly,{on:1,d:1400,t:performance.now(),a,b:isleT.clone(),p,q:cam.position.clone()});cam.position.copy(p);oc.target.copy(a)}else offset(true);moved=false;dirty=true}
function showIsle(smooth){if(inVR||!isleD)return;if(riding)endRide(false);endTour();hush();arm(null);closeCard();isleOn=true;isleArt.visible=true;document.body.classList.add('isl');tie=null;for(const k in ties)ties[k].visible=false;document.querySelectorAll('#ties button').forEach(b=>b.setAttribute('aria-pressed',false));refit();isleCam(smooth===true)}
function hideIsle(go){if(!isleOn)return;isleOn=false;tie=null;isleArt.visible=false;document.body.classList.remove('isl');closeCard();refit();if(go)goHome(true)}
function setTie(id){tie=id;for(const k in ties)ties[k].visible=k===id;document.querySelectorAll('#ties button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===id));if(!id){closeCard();if(isleOn)isleCam(true);return}
  const l=LINKS.find(l=>l.id===id);closeCard();base(l.n);card.append(el('p','t',l.t),el('p','real',l.ask),el('p','s','From: '+SOURCES[l.s]));isleCam(true)}
isleArt.visible=false;
/* ---------- pictures for the tray ---------- */
const pics={};
{const r=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});r.setSize(160,160);r.outputEncoding=THREE.sRGBEncoding;const s=new THREE.Scene(),l=new THREE.DirectionalLight('#fff0d6',1.1);l.position.set(3,5,4);s.add(l,sky());const v=new THREE.PerspectiveCamera(28,1,.1,50);
 for(const k of[...Object.keys(KINDS),'rubble','trash','mangrove','leak','gate']){const g=MODELS(k),m=new THREE.Mesh(g,mat),b=g.boundingSphere;s.add(m);v.position.set(.55,.5,1).normalize().multiplyScalar(b.radius*4.1).add(b.center);v.lookAt(b.center);r.render(s,v);pics[k]=r.domElement.toDataURL();s.remove(m)}
 r.dispose();r.forceContextLoss()}

/* ---------- camera ---------- */
const oc=new THREE.OrbitControls(cam,cv);oc.enableDamping=!calm;oc.dampingFactor=.1;oc.maxPolarAngle=1.42;oc.minDistance=14;oc.maxDistance=420;oc.screenSpacePanning=false;oc.addEventListener('change',()=>dirty=true);
const vo={x:0,y:0,tx:0,ty:0};let moved=false,big=false,riding=null,inVR=false;
const RS=()=>parseFloat(getComputedStyle(document.documentElement).fontSize)/16;
const dockTop=()=>document.body.classList.contains('ride')?innerHeight:innerHeight-$(isleOn?'#isle':'#dock').getBoundingClientRect().height;
const tourTop=()=>{const e=$('#tour');return!e.hidden&&!document.body.classList.contains('ride')?Math.min(e.getBoundingClientRect().bottom,innerHeight*.5):0}; // the tutorial box sits over the top of the map
const freeBot=()=>innerWidth<641&&tourTop()&&!$('#say').hidden?$('#say').getBoundingClientRect().top:dockTop();
const offset=now=>{ // how far to slide the picture so panels do not cover it
  if(isleOn){const f=free();vo.tx=(innerWidth-f.l-f.r)/2;vo.ty=(innerHeight-f.t-f.b)/2}else{vo.ty=(innerHeight-freeBot()-tourTop())/2;vo.tx=(!$('#card').hidden||!$('#goals').hidden&&gOpen)&&innerWidth>900?$('#goals').getBoundingClientRect().width/2||$('#card').getBoundingClientRect().width/2:0}if(document.body.classList.contains('ride')){vo.tx=0;vo.ty=innerHeight*.09}
  const k=now||calm?1:.14;if(Math.abs(vo.tx-vo.x)+Math.abs(vo.ty-vo.y)<.4&&!now)return;vo.x+=(vo.tx-vo.x)*k;vo.y+=(vo.ty-vo.y)*k;cam.setViewOffset(innerWidth,innerHeight,vo.x,vo.y,innerWidth,innerHeight);dirty=true};
const homeD=()=>{const vis=dockTop()-30-tourTop(),side=innerWidth<641?16:innerWidth<innerHeight?90*RS():300*RS();return Math.max(214*.81*innerHeight/vis,214*.82*innerHeight/(innerWidth-side))};
const goHome=smooth=>{if(isleOn){isleCam();return}if(smooth&&!calm){const p=cam.position.clone(),t=oc.target.clone();goHome();Object.assign(fly,{on:1,d:2600,t:performance.now(),a:t,b:oc.target.clone(),p,q:cam.position.clone()});cam.position.copy(p);oc.target.copy(t);moved=false;return}fly.on=0;oc.target.set(3,0,3);cam.position.set(.5,.72,-.62).normalize().multiplyScalar(homeD()).add(oc.target);offset(true);oc.update();moved=false;dirty=true};
const fly={on:0};
oc.addEventListener('start',()=>{moved=true;fly.on=0});
const scaleUI=()=>{const w=innerWidth,h=innerHeight,b=w<641?16:Math.max(16,Math.min(w/58,h/54,24));document.documentElement.style.fontSize=(big&&w>640?Math.min(b*1.4,h/30,34):b).toFixed(2)+'px';document.documentElement.style.setProperty('--dock',$(isleOn?'#isle':'#dock').getBoundingClientRect().height+'px');document.documentElement.style.setProperty('--side',$('#side').getBoundingClientRect().height+'px');for(const t of tags)t.w=t.h=t.W=0};
const size=()=>{if(inVR)return;scaleUI();fits();R.setPixelRatio(Math.min(1.75,devicePixelRatio));R.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();offset(true);if(!moved&&!riding)goHome();dirty=true};
const fits=()=>{const t=$('#tray');t.classList.toggle('fits',t.scrollWidth<=t.clientWidth+4)};
const refit=()=>{if(inVR)return;scaleUI();fits();if(!moved&&!riding)goHome();dirty=true};
addEventListener('resize',size);
const spin=(dt,dp,f)=>{if(f!==1){addZoom(Math.log(f)*1.6);return}moved=true;const s=new THREE.Spherical().setFromVector3(cam.position.clone().sub(oc.target));s.theta+=dt;s.phi=Math.min(1.42,Math.max(.05,s.phi+dp));s.radius=Math.min(oc.maxDistance,Math.max(14,s.radius*f));cam.position.setFromSpherical(s).add(oc.target);oc.update();dirty=true};
cv.addEventListener('keydown',e=>{const k={ArrowLeft:[-.12,0,1],ArrowRight:[.12,0,1],ArrowUp:[0,-.08,1],ArrowDown:[0,.08,1],'+':[0,0,.88],'=':[0,0,.88],'-':[0,0,1.14]}[e.key];if(k){e.preventDefault();spin(...k)}else if(e.key==='Escape')arm(null)});

/* ---------- zoom: toward the finger or cursor, and all the way out to Oʻahu ---------- */
oc.enableZoom=false;let zq=0,zp=null,zlock=0;
const floor=(x,y)=>{aim(x,y);const o=ray.ray.origin,d=ray.ray.direction;if(d.y>-.05)return null;const t=-o.y/d.y,p=new THREE.Vector3(o.x+d.x*t,0,o.z+d.z*t);return p.distanceTo(oc.target)<cam.position.distanceTo(oc.target)*1.5?p:null};
const farOut=()=>homeD()*1.5;
function zoomBy(f,p){ // scale the whole view about one point on the ground
  const R0=cam.position.distanceTo(oc.target),R1=Math.min(isleOn?isleR*1.25:farOut()*1.02,Math.max(isleOn?90:14,R0*f)),k=R1/R0;p=p||oc.target.clone();cam.position.sub(p).multiplyScalar(k).add(p);oc.target.sub(p).multiplyScalar(k).add(p);moved=true;dirty=true;
  if(TR||performance.now()<zlock)return;
  if(!isleOn&&f>1&&R1>=farOut()*.99){zlock=performance.now()+2400;zq=0;showIsle(true)}
  else if(isleOn&&f<1&&R1<isleR*(tie?.62:.5)){const[x,z]=e2w(629600,2364500);if(Math.hypot(oc.target.x-x,oc.target.z-z)<150){zlock=performance.now()+3200;zq=0;hideIsle(true)}}}
function addZoom(l,x,y){if(riding||inVR||performance.now()<zlock)return;if(!turned){turned=true;turnFrom=cam.position.clone()}fly.on=0;zq=Math.max(-1.6,Math.min(1.6,zq+l));
  if(x==null){zp=null;if(isleOn){const[a,b]=e2w(629600,2364500);zp=l<0?new THREE.Vector3(a,0,b):isleC()}}else zp=floor(x,y);dirty=true}
const stepZoom=()=>{if(Math.abs(zq)<.002){zq=0;return}const s=calm?zq:zq*.2;zq-=s;zoomBy(Math.exp(s),zp)};
const onMap=e=>e.target===cv||!!(e.target.closest&&e.target.closest('#tags')); // labels count as the map too
addEventListener('wheel',e=>{if(!onMap(e))return;e.preventDefault();addZoom(Math.max(-.5,Math.min(.5,e.deltaY*(e.deltaMode?.05:e.ctrlKey?.012:.0022))),e.clientX,e.clientY)},{passive:false});
let pinch=null;const two=e=>{const[a,b]=e.touches;return{d:Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY),x:(a.clientX+b.clientX)/2,y:(a.clientY+b.clientY)/2}};
addEventListener('touchstart',e=>{if(!onMap(e))return;pinch=e.touches.length===2?two(e):null;if(pinch){fly.on=0;zq=0;if(!turned){turned=true;turnFrom=cam.position.clone()}}});
addEventListener('touchmove',e=>{if(!pinch||e.touches.length!==2||riding||performance.now()<zlock)return;const n=two(e);if(n.d>10)zoomBy(Math.pow(pinch.d/n.d,1.15),floor(n.x,n.y));pinch=n});
for(const k of['touchend','touchcancel'])addEventListener(k,()=>pinch=null);
{let dn=null,last=null;cv.addEventListener('pointerdown',e=>dn={x:e.clientX,y:e.clientY},true);cv.addEventListener('pointerup',e=>{const x=e.clientX,y=e.clientY,t=e.timeStamp,touch=e.pointerType==='touch';if(!dn||armed||Math.hypot(x-dn.x,y-dn.y)>8||(!isleOn&&(hit(x,y,touch)||siteHit(x,y,touch)))){last=null;return}
  if(last&&t-last.t<420&&Math.hypot(x-last.x,y-last.y)<34){addZoom(-.75,x,y);last=null}else last={x,y,t}})}
$('#zin').onclick=()=>addZoom(-.45);$('#zout').onclick=()=>addZoom(.45);

/* ---------- finding the spot under a finger ---------- */
const ray=new THREE.Raycaster(),nd=new THREE.Vector2();
const aim=(x,y)=>{nd.set(x/innerWidth*2-1,1-y/innerHeight*2);ray.setFromCamera(nd,cam)};
const spot=(x,y)=>{aim(x,y);const o=ray.ray.origin,d=ray.ray.direction;if(d.y>=0)return null;
  let t=Math.max(0,(15-o.y)/d.y),last=t;const end=(-1-o.y)/d.y,st=Math.max(.15,Math.min(.5,(end-t)/400));
  for(;t<=end;last=t,t+=st){const X=o.x+d.x*t,Zz=o.z+d.z*t;if(!inside(X,Zz)&&o.y+d.y*t<iAt(X,Zz)-.4&&cell(X,Zz)<0)return null;if(inside(X,Zz)&&o.y+d.y*t<=hAt(X,Zz)){let a=last,b=t;for(let i=0;i<10;i++){const m=(a+b)/2;if(o.y+d.y*m<=hAt(o.x+d.x*m,o.z+d.z*m))b=m;else a=m}const px=o.x+d.x*b,pz=o.z+d.z*b;return inside(px,pz)?{x:px,z:pz}:null}}
  return null};

/* ---------- life that comes back by itself ---------- */
const flock=[],guests=[];
{let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;const pick=(n,ok)=>{const o=[];for(let t=0;t<60000&&o.length<n;t++){const q=Math.floor(rnd()*W*H);if(S[q]>25&&ok(q))o.push(q)}return o};
 const add=(kind,ar,sc0,qs)=>{const m=new THREE.InstancedMesh(MODELS(kind),mat,qs.length);m.castShadow=true;m.frustumCulled=false;sc.add(m);flock.push({m,ar,list:qs.map(q=>{const i=q%W,j=(q-i)/W;return{x:(i*c-cx)*U,y:Z[q]*EX*U,z:(j*c-cy)*U,s:sc0*(.75+rnd()*.5),r:rnd()*6.3,at:rnd()*.75}})})};
 const wet=q=>Wt[q]&&Z[q]<100&&T[q]===0&&K[q]>20;
 add('s1',0,1.05,pick(105,q=>T[q]===0&&Z[q]>=105));add('s2',0,1.1,pick(85,q=>T[q]===0&&Z[q]>=105));add('s3',1,1,pick(75,wet));add('s2',1,.8,pick(18,wet));
 add('s3',2,.9,pick(26,q=>T[q]===4));add('s3',3,.9,pick(40,q=>T[q]===0&&Z[q]<40&&!Wt[q]&&K[q]>14));add('s2',3,.95,pick(40,q=>T[q]===0&&Z[q]<40&&!Wt[q]&&K[q]>14));
 add('koral',4,.8,pick(18,q=>T[q]===2&&K[q]>25&&K[q]<130));add('limu',4,.7,pick(18,q=>T[q]===2&&K[q]>15&&K[q]<110));
 for(const[k,ar,...ps]of[['apapane',0,[627900,2361300],[626700,2362700],[629900,2362900]],['oopu',1,[628250,2363050],[628450,2364900],[631150,2363600]],['aeo',2,[628450,2366850],[629000,2366900]],['alae',2,[628350,2366150]],['amaama',2,[628900,2366350]],['keiki',3,[630700,2366900],[630250,2368000]],['honu',4,[632150,2367500],[633700,2366500]],['hee',4,[633100,2367700]],['amaama',4,[631500,2368600]]])
  for(const p of ps){const m=new THREE.Mesh(MODELS(k),mat),[x,z]=e2w(...p);m.position.set(x,hAt(x,z),z);m.rotation.y=2.3+rnd();m.scale.setScalar(1.3);m.castShadow=true;m.visible=false;sc.add(m);guests.push({m,ar})}}
const M4=new THREE.Matrix4(),Q4=new THREE.Quaternion(),UP=new THREE.Vector3(0,1,0),P4=new THREE.Vector3(),S4=new THREE.Vector3();
function grow(){
  for(const f of flock){let n=0;const h=HE(f.ar);for(const a of f.list){const u=Math.min(1,(h-a.at)*4);if(u<=.02)continue;f.m.setMatrixAt(n++,M4.compose(P4.set(a.x,a.y,a.z),Q4.setFromAxisAngle(UP,a.r),S4.setScalar(a.s*u)))}f.m.count=n;f.m.instanceMatrix.needsUpdate=true}
  for(const g of guests)g.m.visible=era==='ago'?g.ar!==3:seen[g.ar]>.995;
}
const bow=new THREE.Group();['#e8505b','#f39a3c','#f7d448','#5cb85c','#3d8fd1','#7d5bb5'].forEach((k,i)=>{const m=new THREE.Mesh(new THREE.TorusGeometry(57-i*1.7,.87,8,80,Math.PI),new THREE.MeshBasicMaterial({color:k,transparent:true,opacity:.85}));bow.add(m)});
bow.position.set(3,-3,6);bow.rotation.y=Math.atan2(.5,-.62);bow.scale.y=.8;bow.visible=false;sc.add(bow);

/* ---------- is each place healing? ---------- */
const state={have:{},prog:[0,0,0,0,0],done:{},note:new Map(),all:false,first:true};
const AI=Object.fromEntries(AREAS.map((a,i)=>[a.id,i]));
const areasOf=q=>{const t=T[q];if(t===2)return['kai'];const o=NM[q]?['nui']:[];if(t===3||t===4||t===6)return o;
  if(Z[q]>=100)o.push('uka');else{if(NW[q])o.push('kahawai');if(t===0)o.push('town')}if(K[q]<=25&&Z[q]<12)o.push('kai');return o};
const areasAt=(x,z)=>{const q=cell(x,z);return q<0?[]:areasOf(q)};
const belongs=(k,area)=>{const z=KINDS[k].z,A=area&&AREAS.find(a=>a.id===area),nd=A&&A.needs.find(n=>n.k&&n.k.includes(k)),by=nd&&nd.near?[...items.values()].filter(i=>nd.near.includes(i.d.k)&&i.ar&&i.ar.includes(area)).map(i=>[(i.d.e-G.east0)/c,(G.north0-i.d.n)/c]):null;
  return q=>{if(S[q]<5)return false;const i=q%W,j=(q-i)/W;if(by&&!by.some(b=>Math.hypot(b[0]-i,b[1]-j)*c<1300))return false;if(area&&!areasOf(q).includes(area))return false;return z.some(a=>zoneSet(q).includes(a))||(k==='kalo'&&areasOf(q).includes('kahawai'))}};
const showMe=(k,area)=>{glow=belongs(k,area);glowT=performance.now()+6000;repaint()};
// which part of the ahupuaʻa is this spot in?
const far=(a,b)=>Math.hypot(a.d.e-b.d.e,a.d.n-b.d.n);
function judge(){
  const all=[...items.values()].filter(i=>i.mesh&&i.pos).sort((a,b)=>a.d.t-b.d.t||(a.id<b.id?-1:1)),built=all.filter(i=>['home','school','store','bus','court'].includes(i.d.k)).length;
  for(const i of all)i.ar=areasAt(i.pos.x,i.pos.z);
  state.note.clear();const was={...state.done},wasAll=state.all;
  AREAS.forEach((A,ai)=>{let have=0,want=0;state.have[A.id]=A.needs.map(n=>{
      const c=n.c+(n.grow?Math.min(3,Math.floor(built/3)):0);let got=[],over=false;
      if(n.clean)got=AREAS.slice(0,4).filter(a=>state.done[a.id]);
      else if(n.clear)got=SITES[n.clear].at.filter((_,i)=>items.has(`c_${n.clear}_${i}`));
      else{const cand=all.filter(i=>n.k.includes(i.d.k)&&i.ar.includes(A.id));
        for(const i of cand){
          if(n.near&&!all.some(o=>n.near.includes(o.d.k)&&far(i,o)<1300)){state.note.set(i.id,state.note.get(i.id)||[0,'Almost! Move closer to a '+KINDS[n.near[0]].n+' so they can care for it.']);continue}
          if(got.some(g=>far(g,i)<230)){state.note.set(i.id,state.note.get(i.id)||[0,'Give it more room. Spread them out to help more land.']);continue}
          got.push(i);const m=Math.min(c,got.length);if(got.length<=c)state.note.set(i.id,[1,`This helps ${A.n}! ${m} of ${c}.`])}
        if(n.max&&cand.length>n.max){over=true;cand.forEach(i=>state.note.set(i.id,[0,'Too many fishers! The fish need time to rest and grow.']))}}
      const h=over?0:Math.min(c,got.length);have+=h;want+=c;return{h,c,over}});
    state.prog[ai]=have/want;state.done[A.id]=have>=want});
  state.all=AREAS.every(a=>state.done[a.id]);
  const goal=[...state.prog.slice(0,4),(state.prog[0]+state.prog[1]+state.prog[2]+state.prog[3])/4*.85+state.prog[4]*.15];if(state.all)goal[4]=1;
  if(goal.some((g,i)=>g!==ease.to[i])){ease.from=[...seen];ease.to=goal;ease.t=performance.now();ease.n=0;if(calm||state.first)ease.t=-1e5}
  paths();if(AREAS.some(a=>!!was[a.id]!==state.done[a.id]))tray();
  const quiet=state.first;
  if(!quiet&&!mute){const nw=AREAS.find(a=>state.done[a.id]&&!was[a.id]);if(state.all&&!wasAll)later(finale);else if(nw)later(()=>healed(nw))}
}
let mute=0,queued=0,wait=0;const later=f=>{clearTimeout(wait);wait=setTimeout(f,calm?50:900)};
const rejudge=()=>{if(queued)return;queued=1;Promise.resolve().then(()=>{queued=0;judge()})};
const ease={from:[0,0,0,0,0],to:[0,0,0,0,0],t:-1e5,n:9};
const stepEase=now=>{if(ease.n>7)return;const u=Math.min(1,(now-ease.t)/1500),k=Math.floor(u*7);if(k<ease.n&&u<1)return;ease.n=u>=1?9:k+1;const v=u*u*(3-2*u);for(let i=0;i<5;i++)seen[i]=ease.from[i]+(ease.to[i]-ease.from[i])*v;bow.visible=state.all&&era==='now';repaint()};

/* ---------- things on the map ---------- */
const items=new Map(); // id -> {d, mesh?, tag?}
const SIZE=1.55,pops=[];
const visible=d=>era==='now'||(d.k!=='label'?KINDS[d.k].tab!=='now':true);
const place=it=>{if(it.d.k==='clear')return;const[x,z]=e2w(it.d.e,it.d.n),y=hAt(x,z);it.pos=new THREE.Vector3(x,y,z);if(it.mesh){it.mesh.position.copy(it.pos);it.mesh.rotation.y=it.d.r||0;it.mesh.scale.setScalar(SIZE*(it.d.s||1));it.mesh.visible=visible(it.d)}};
const okDoc=d=>d&&(d.k==='clear'?!!(SITES[d.site]&&SITES[d.site].at[d.i]):d.k==='label'?typeof d.text==='string':typeof d.k==='string'&&Object.prototype.hasOwnProperty.call(KINDS,d.k))&&Number.isFinite(d.e)&&Number.isFinite(d.n);
function put(id,d,pop){
  if(!okDoc(d))return;let it=items.get(id);
  if(d.k==='clear'){if(!it)items.set(id,{id,d:{k:'clear',site:d.site,i:d.i,e:0,n:0,t:+d.t||0}});siteLook();redraw(true);rejudge();return}
  if(!it){it={id};items.set(id,it);if(d.k!=='label'){it.mesh=new THREE.Mesh(MODELS(d.k),mat);it.mesh.castShadow=true;it.mesh.userData.id=id;sc.add(it.mesh)}else it.tag=mkTag('kid',d.text,()=>openItem(id),4,id)}
  it.d={k:d.k,e:d.e,n:d.n,r:+d.r||0,s:Math.min(2.2,Math.max(.6,+d.s||1)),t:+d.t||0};
  if(d.k==='label'){it.d.text=String(d.text).slice(0,40);it.tag.b.textContent=it.d.text}
  if(drag&&drag.id===id)return;
  place(it);if(it.tag)it.tag.at=it.pos;if(pop&&it.mesh&&!calm)pops.push({m:it.mesh,t:performance.now(),s:it.mesh.scale.x});redraw(true);rejudge();
}
const drop=id=>{const it=items.get(id);if(!it)return;if(it.mesh)sc.remove(it.mesh);if(it.tag){it.tag.b.remove();tags.splice(tags.indexOf(it.tag),1)}items.delete(id);if(it.d.k==='clear')siteLook();if(open===id)closeCard();redraw(true);rejudge()};

/* ---------- saving: shared class map, or this device ---------- */
// Nothing is saved: every visit, and every refresh, starts a new game.
const mode='local',stat=t=>$('#stat').textContent=t,write=()=>{};
const homeStat=()=>{if(!armed)stat(`${AREAS.filter(a=>state.done[a.id]).length} of ${AREAS.length} places healthy`)};
try{for(const k of['kailua-ahupuaa-v1','kailua-ahupuaa-q4x7mb'])localStorage.removeItem(k)}catch{}
addEventListener('pageshow',e=>{if(e.persisted)location.reload()}); // Back button: do not bring an old game back
const undo=[];const did=f=>{undo.push(f);if(undo.length>40)undo.shift();B.undo.disabled=false};
const save=(id,d,note=true)=>{const old=items.get(id)?{...items.get(id).d}:null;if(note)did(()=>old?save(id,old,false):kill(id,false));put(id,d,!old);write(id,d)};
const kill=(id,note=true)=>{const it=items.get(id);if(!it)return;const old={...it.d};if(note)did(()=>save(id,old,false));drop(id);write(id,null)};
const newId=()=>'i'+Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const locked=()=>false;

/* ---------- labels floating over the land ---------- */
const tags=[],v3=new THREE.Vector3();
function mkTag(cls,text,tap,rank,id){const b=el('button','tag '+cls,text);$('#tags').append(b);const t={b,rank,at:null,cls};tags.push(t);
  if(id)b.addEventListener('pointerdown',e=>{if(!locked())startDrag(e,{id})});b.addEventListener('click',()=>{if(b._skip){b._skip=0;return}tap()});return t}
const fixed=(p,cls,rank,list)=>{const[x,z]=e2w(...p.at),t=mkTag(cls,p.n,()=>openInfo(p),rank);t.at=new THREE.Vector3(x,hAt(x,z),z);t.on=list;if(p.e&&!p.now&&cls!=='krc'){t.en=1;t.b.append(el('small','',p.e));t.b.setAttribute('aria-label',p.n+', '+p.e)}};
PARTS.forEach(p=>fixed(p,p.big?'big':'part',p.big?0:2,()=>p.big||partsOn));
// the racquet club: a full label and a court, only in Today
fixed(KRC,'krc',-1,()=>era==='now');
const court=new THREE.Mesh(MODELS('court'),mat);{const[x,z]=e2w(...KRC.at);court.position.set(x,hAt(x,z)+.02,z);court.rotation.y=.6;court.scale.setScalar(.95);court.castShadow=true;sc.add(court)}
// schools: symbols at their real spots, never hidden by other labels
const pins=SCHOOLS.map(p=>{const[x,z]=e2w(...p.at),b=el('button','sch'+(p.pre?' pre':'')),kind=p.pre?'preschool':'elementary school';b.innerHTML=svg(p.pre?'blocks':'pencil');b.setAttribute('aria-label',p.n+', '+kind);
  b.onclick=()=>openInfo({n:p.n,e:kind,s:'schools',t:'Kids learn and play here. How could this school help the rain soak in?'});$('#tags').append(b);return{b,at:new THREE.Vector3(x,hAt(x,z)+.15,z)}});
function layPins(){
  const on=schoolsOn&&era==='now'&&!isleOn,size=Math.round(RS()*Math.max(20,Math.min(36,3600/cam.position.distanceTo(oc.target)))),bot=dockTop(),P=[];
  $('#kl').hidden=!on;
  for(const p of pins){v3.copy(p.at).project(cam);const x=(v3.x+1)/2*innerWidth,y=(1-v3.y)/2*innerHeight,ok=on&&v3.z<1&&x>0&&x<innerWidth&&y>0&&y<bot-size/2;if(p.ok!==ok){p.ok=ok;p.b.style.visibility=ok?'':'hidden'}if(ok)P.push({p,x,y})}
  const gap=size*.92;for(let k=0;k<10;k++)for(let i=0;i<P.length;i++)for(let j=0;j<i;j++){const a=P[i],b=P[j];let dx=a.x-b.x,dy=a.y-b.y,d=Math.hypot(dx,dy);if(d<gap){if(d<.01){dx=1;dy=0;d=1}const m=(gap-d)/2;a.x+=dx/d*m;a.y+=dy/d*m;b.x-=dx/d*m;b.y-=dy/d*m}}
  return P.map(({p,x,y})=>{p.b.style.width=p.b.style.height=size+'px';p.b.style.transform=`translate(${(x-size/2).toFixed(1)}px,${(y-size/2).toFixed(1)}px)`;return[x-size/2,y-size/2,x+size/2,y+size/2]});
}
PLACES.forEach(p=>fixed(p,p.big?'big':p.reg?'reg':'',p.big?0:p.reg?1:3,()=>(p.big||placesOn)&&(era==='now'||!p.now)));
const isleTag=(p,cls,rank,isl,f)=>{const[x,z]=e2w(...p.at),t=mkTag(cls,p.n,f,rank);t.at=new THREE.Vector3(x,Math.max(0,iAt(x,z)),z);t.isl=isl;return t};
if(isleD){isleTag({n:'Kailua',at:[629600,2364500]},'big',-2,2,()=>hideIsle(true)).b.append(el('small','','we are here'));tags[tags.length-1].en=1;
  MOKU.forEach(p=>isleTag(p,'part',1,2,()=>openInfo({...p,e:'a moku, or district',s:'isle'})));NEIGHBORS.forEach(p=>{const t=isleTag(p,'nb',5,1,()=>openInfo(p));t.b.setAttribute('aria-label',p.n+', '+p.e)})}
function layTags(){
  const used=[],more=[],dots=layPins(),dt=dockTop(),pan=['#ttl','#top .seg','#path','#side','#key','#card','#goals','#say','#tour','#hello .box','#zoom'].map(q=>$(q)).filter(e=>e&&!e.hidden).map(e=>e.getBoundingClientRect()).filter(b=>b.width);
  for(const t of[...tags].sort((a,b)=>a.rank-b.rank)){
    let ok=t.at&&(isleOn?!!t.isl:t.isl!==2)&&(!t.on||t.on());
    if(ok){if(!t.w)t.b.classList.remove('two');v3.copy(t.at);v3.y+=t.rank===0?1.6:t.cls==='krc'?0:.5;v3.project(cam);
      const w=t.w||(t.w=t.b.offsetWidth||80),h=t.h||(t.h=t.b.offsetHeight||26),side=t.cls==='krc',px=(v3.x+1)/2*innerWidth,py=(1-v3.y)/2*innerHeight,narrow=innerWidth<=640,
        // the club's name sits beside its court so it does not cover the labels above
        tight=side&&!narrow&&pan.some(b=>px+60+w>b.left&&px<b.right&&py+h>b.top&&py-h<b.bottom),
        x=!side||tight?px-w/2:narrow?(px>innerWidth?px:Math.min(px-w/2,innerWidth-w-60)):px+Math.min(60,2600/cam.position.distanceTo(oc.target)),y=!side?py-h-12:narrow||tight?py+12:py-h/2;
      ok=v3.z<1&&x>-w&&x<innerWidth&&y>-10&&y<dt&&!(t.cls!=='kid'&&pan.some(b=>x<b.right&&x+w>b.left&&y<b.bottom&&y+h>b.top));
      if(ok&&t.cls!=='kid')ok=!used.some(u=>x<u[2]+3&&x+w>u[0]-3&&y<u[3]+3&&y+h>u[1]-3);
      if(ok&&t.rank>1&&t.cls!=='kid')ok=!dots.some(u=>x<u[2]&&x+w>u[0]&&y<u[3]&&y+h>u[1]);
      if(ok){const r=[x,y,x+w,y+h];used.push(r);if(t.en)more.push([t,r,px]);t.b.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`}}
    if(t.vis!==ok){t.vis=ok;t.b.style.visibility=ok?'':'hidden'}
  }
  // the English line joins a label only where there is room, so it never pushes another label off the map
  const meet=(a,u)=>a[0]<u[2]+3&&a[2]>u[0]-3&&a[1]<u[3]+3&&a[3]>u[1]-3;
  for(const[t,r,px]of more){
    if(!t.W){t.b.classList.add('two');t.W=t.b.offsetWidth;t.H=t.b.offsetHeight}
    const a=[px-t.W/2,r[3]-t.H,px+t.W/2,r[3]],fit=a[0]>4&&a[1]>4&&a[2]<innerWidth-4&&!used.some(u=>u!==r&&meet(a,u))&&!pan.some(b=>a[0]<b.right&&a[2]>b.left&&a[1]<b.bottom&&a[3]>b.top)&&!dots.some(u=>meet(a,u)&&!meet(r,u));
    t.b.classList.toggle('two',fit);
    if(fit){a.forEach((v,i)=>r[i]=v);t.b.style.transform=`translate(${a[0].toFixed(1)}px,${a[1].toFixed(1)}px)`}
  }
}
document.fonts&&document.fonts.ready.then(()=>{tags.forEach(t=>t.w=t.h=t.W=0);dirty=true});

/* ---------- cards ---------- */
let open=null;const card=$('#card');
// Hawaiian words inside a card: tap one and its English meaning opens right beside it
const glossRe=new RegExp('(^|[^\\p{L}ʻ])('+Object.keys(GLOSS).sort((a,b)=>b.length-a.length).join('|')+')(?![\\p{L}ʻ])','giu');
const gloss=p=>{
  const s=p.textContent,title=(card.querySelector('h2')||p).textContent.toLowerCase(),told=new Set(),bits=[];let i=0,m;glossRe.lastIndex=0;
  while((m=glossRe.exec(s))){const w=m[2],k=w.toLowerCase(),at=m.index+m[1].length;
    if(told.has(k)||title===k||title.split(/[\s!?]+/).includes(k))continue;told.add(k);
    const b=el('button','gw',w),g=el('span','gm',` (${GLOSS[k]})`);b.type='button';b.setAttribute('aria-expanded',false);g.hidden=true;
    b.onclick=()=>{const show=g.hidden;card.querySelectorAll('.gm').forEach(x=>{x.hidden=true;x.previousSibling.setAttribute('aria-expanded',false)});g.hidden=!show;b.setAttribute('aria-expanded',show)};
    bits.push(s.slice(i,at),b,g);i=at+w.length}
  if(bits.length)p.replaceChildren(...bits,s.slice(i))};
new MutationObserver(l=>{for(const r of l)for(const n of r.addedNodes)if(n.isConnected&&n.matches&&n.matches('p.t,p.h,p.yes'))gloss(n)}).observe(card,{childList:true});
const closeCard=()=>{const s=$('#say');if(s&&!quest)s.hidden=true;card.hidden=true;open=null;halo.visible=false;dirty=true};
const halo=new THREE.Mesh(new THREE.RingGeometry(.9,1.12,36).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:'#ffc93c',depthTest:false,transparent:true}));halo.renderOrder=5;halo.visible=false;sc.add(halo);
const base=(n,e)=>{card.textContent='';const x=el('button','x','✕');x.setAttribute('aria-label','Close');x.onclick=closeCard;card.append(x,el('h2','',n));if(e)card.append(el('p','en',e));card.hidden=false};
function openInfo(p){closeCard();base(p.n,p.e);card.append(el('p','t',p.t));if(p.x)card.append(el('p','t',p.x));if(p.reg)card.append(el('p','r','National Register of Historic Places. '+p.reg+'.'));card.append(el('p','s','From: '+SOURCES[p.s]))}
function openItem(id){
  hush();
  const it=items.get(id);if(!it)return;const d=it.d,k=KINDS[d.k];closeCard();open=id;
  base(k?k.n:d.text,k?k.e:'a class label');
  if(k){const z=zoneAt(it.pos.x,it.pos.z),fits=z&&(k.z.some(a=>z.set.includes(a))||d.k==='kalo'&&areasAt(it.pos.x,it.pos.z).includes('kahawai'));card.append(el('p','t',k.t));if(k.o)card.append(el('p','o',k.o));if(k.src)card.append(el('p','s','From: '+SOURCES[k.src]));const nt=state.note.get(id);if(!fits)card.append(el('p','h',k.h));else if(nt)card.append(el('p',nt[0]?'yes':'h',nt[1]));
    halo.visible=true;halo.position.copy(it.pos);halo.position.y+=.08;halo.scale.setScalar(MODELS(d.k).boundingSphere.radius*SIZE*d.s*.85)}
  if(!locked()){const a=el('div','acts'),b=(t,f)=>{const q=el('button','',t);q.onclick=f;a.append(q)};
    const ch=o=>{const now=items.get(id);if(!now)return;save(id,{...now.d,...o});openItem(id)};
    if(k){b('Turn',()=>ch({r:((items.get(id).d.r||0)+Math.PI/4)%(Math.PI*2)}));b('Bigger',()=>ch({s:Math.min(2.2,items.get(id).d.s*1.25)}));b('Smaller',()=>ch({s:Math.max(.6,items.get(id).d.s/1.25)}))}
    else b('Rename',()=>askName(null,id));
    b('Remove',()=>kill(id));if(!k)a.style.gridTemplateColumns='1fr 1fr';card.append(a)}
  dirty=true;
}

/* ---------- dragging ---------- */
let drag=null,armed=null,ghost=null;
const zoneChip=z=>{const e=$('#zone');e.hidden=!z;if(z){e.textContent=z.n;e.append(el('small','',z.e))}};
const lift=e=>e.pointerType==='touch'?46:0; // keep the thing above the finger
function startDrag(e,o){drag={...o,pid:e.pointerId,x0:e.clientX,y0:e.clientY,on:false,at:null};if(o.id)oc.enabled=false}
function moveDrag(e){
  if(!drag||e.pointerId!==drag.pid)return;
  if(!drag.on){const dx=e.clientX-drag.x0,dy=e.clientY-drag.y0;if(Math.hypot(dx,dy)<9)return;
    const tr=$('#tray');if(drag.kind&&e.pointerType==='touch'&&tr.scrollWidth>tr.clientWidth+4&&Math.abs(dx)>Math.abs(dy)*1.3){drag=null;return} // a sideways swipe scrolls the tray, only when it can scroll
    drag.on=true;closeCard();arm(null);
    if(drag.kind){if(drag.kind==='label'){ghost=el('div','tag kid','Label');ghost.style.pointerEvents='none';document.body.append(ghost)}else{ghost=new THREE.Mesh(MODELS(drag.kind),mat);ghost.scale.setScalar(SIZE);sc.add(ghost);const im=el('img');im.src=pics[drag.kind];im.alt='';im.style.cssText='position:fixed;left:0;top:0;width:84px;height:84px;pointer-events:none;z-index:5';document.body.append(im);drag.img=im}}}
  const x=e.clientX,y=e.clientY-lift(e),over=y<$('#dock').getBoundingClientRect().top,p=over?spot(x,y):null;drag.at=p;zoneChip(p&&zoneAt(p.x,p.z));
  if(drag.id){const it=items.get(drag.id);if(!it){drag=null;oc.enabled=true;return}if(p){it.pos.set(p.x,hAt(p.x,p.z),p.z);if(it.mesh)it.mesh.position.copy(it.pos)}}
  else if(drag.kind==='label'){ghost.style.transform=`translate(${x-ghost.offsetWidth/2}px,${y-34}px)`}
  else{ghost.visible=!!p;if(p)ghost.position.set(p.x,hAt(p.x,p.z),p.z);drag.img.style.transform=`translate(${x-42}px,${y-42}px)`;drag.img.style.opacity=p?0:1}
  redraw(drag.id);
}
function endDrag(e,cancel){
  if(!drag||e.pointerId!==drag.pid)return;const d=drag;drag=null;oc.enabled=true;zoneChip(null);
  if(ghost){ghost.isMesh?sc.remove(ghost):ghost.remove();ghost=null}if(d.img)d.img.remove();
  if(!d.on){if(!cancel&&d.id&&!e.target.closest('.tag'))openItem(d.id);return}
  const tile=e.target.closest&&e.target.closest('.tile');if(tile)tile._skip=1;
  if(d.id){const it=items.get(d.id);if(it){if(it.tag){it.tag.b._skip=1;setTimeout(()=>it.tag.b._skip=0,60)}
      if(cancel||!d.at){place(it);redraw(true)}else{const[a,b]=w2e(d.at.x,d.at.z);save(d.id,{...it.d,e:a,n:b});judge();if(it.mesh)openItem(d.id)}}}
  else if(d.at&&!cancel)putNew(d.kind,d.at);
  dirty=true;
}
let quest=null;
const sayBox=$('#say'),hush=()=>{quest=null;work=null;sayBox.hidden=true;if(glow){glow=null;repaint()}};
const chips=n=>{const w=el('div','chips');if(n.k.length>1)for(const k of n.k){const b=el('button','chip');const i=el('img');i.src=pics[k];i.alt=KINDS[k].n;b.append(i);b.setAttribute('aria-pressed',armed===k);b.onclick=()=>{arm(k,1);w.querySelectorAll('.chip').forEach(x=>x.setAttribute('aria-pressed',x===b))};w.append(b)}return w};
function drawSay(title,msg,kind,opt={}){
  sayBox.textContent='';sayBox.className=kind||'';if(opt.pic){const i=el('img');i.src=pics[opt.pic];i.alt='';sayBox.append(i)}
  const t=el('div','tx');t.append(el('b','',title));if(opt.pic&&KINDS[opt.pic]&&KINDS[opt.pic].n===title)t.firstChild.append(el('small','',' '+KINDS[opt.pic].e));if(msg)t.append(el('span','',msg));if(opt.n)t.append(chips(opt.n));sayBox.append(t);if(opt.count)sayBox.append(el('b','ct',opt.count));
  if(opt.show){const b=el('button','mini','Show me');b.onclick=()=>showMe(...opt.show);sayBox.append(b)}
  const x=el('button','mini x2','✕');x.setAttribute('aria-label','Close');x.onclick=()=>{hush();arm(null)};sayBox.append(x);sayBox.hidden=false}
function startQuest(id,i){ // tap a job on a place's card, then tap the land until it is done
  const n=AREAS[AI[id]].needs[i],k=n.k[0];if(locked())return;if(era==='ago'&&KINDS[k].tab==='now')setEra('now');tab=KINDS[k].tab;tray();closeCard();quest={id,i};arm(k,1);showing=id;if(small())gOpen=false;drawGoals();if(big)$('#dock').classList.add('slim');
  const h=state.have[id][i];drawSay(n.t,'Tap the land where it can help the most.','',{pic:k,count:`${h.h}/${h.c}`,n})}
function say(id){const it=items.get(id);if(!it)return;const k=it.d.k,K_=KINDS[k];if(!K_)return;const z=zoneAt(it.pos.x,it.pos.z),fits=z&&(K_.z.some(a=>z.set.includes(a))||k==='kalo'&&it.ar&&it.ar.includes('kahawai')),nt=state.note.get(id);
  const q=quest,n=q&&AREAS[AI[q.id]].needs[q.i],h=q&&state.have[q.id][q.i],good=nt&&nt[0],bad=!fits?K_.h:nt&&!nt[0]?nt[1]:q&&!good?(it.ar&&it.ar.includes(q.id)?'':`That is outside ${AREAS[AI[q.id]].n}. Try closer.`):'';
  drawSay(K_.n,bad||(good?(q?nt[1].replace(/ \d+ of \d+\./,''):nt[1])+' '+K_.t:K_.t),bad?'bad':good?'good':'',{pic:k,count:q?`${h.h}/${h.c}`:'',show:bad?[k,q&&q.id]:null,n:q&&h.h<h.c?n:null});if(bad)sound('soft');
  if(q&&h.h>=h.c){const a=q.id;quest=null;arm(null);if(!state.done[a])setTimeout(()=>{if(!quest&&!riding&&!sayBox.hidden){hush();areaCard(a)}},calm?60:2400)}}
// clearing work: each piece is a thing you tap away
let work=null;const junk=[];for(const s in SITES)SITES[s].at.forEach((p,i)=>{const[x,z]=e2w(...p),y=hAt(x,z),mk=(k,sc_)=>{const m=new THREE.Mesh(MODELS(k),mat);m.position.set(x,y,z);m.rotation.y=i*1.9+.4;m.scale.setScalar(sc_);m.castShadow=true;sc.add(m);return m};junk.push({s,i,id:`c_${s}_${i}`,m:mk(SITES[s].m,{gate:1.15,auwai:.72,dump:.78,pipes:.85}[s]||.9),a:mk(SITES[s].after,SITES[s].after==='s3'?1.1:s==='gate'?1.15:.95)})});
const left=s=>junk.filter(j=>j.s===s&&!items.has(j.id)).length;
const leaving=[];
function siteLook(){for(const j of junk){const c=items.has(j.id);j.m.visible=era==='now'&&(!c||leaving.some(l=>l.m===j.m));j.a.visible=c&&era==='now'}}
for(const s in SITES){const S_=SITES[s],mid=S_.at[Math.floor(S_.at.length/2)];const t=mkTag('site',S_.n,()=>goSite(s),1.5);const[x,z]=e2w(...mid);t.at=new THREE.Vector3(x,hAt(x,z)+1.5,z);t.on=()=>era==='now'&&left(s)>0&&work!==s;t.en=1;t.b.append(el('small','',S_.e));t.b.setAttribute('aria-label',S_.n+', '+S_.e)}
function goSite(s){const S_=SITES[s],n=left(s);if(era!=='now')setEra('now');hush();arm(null);closeCard();const m=S_.at[Math.floor(S_.at.length/2)];flyTo(m[0],m[1],S_.at.length>1?26:22);if(!n){siteCard(s);return}work=s;if(showing)showing=S_.area;if(small())gOpen=false;drawGoals();drawSay(S_.n,S_.do,'',{pic:S_.m,count:`${S_.at.length-n}/${S_.at.length}`})}
function siteCard(s){const S_=SITES[s];hush();closeCard();base(S_.done,S_.n);card.append(el('p','t',S_.t),el('p','real','A story: '+S_.story),el('p','t',S_.ask));const b=el('button','go','Back to '+AREAS[AI[S_.area]].n);b.style.marginTop='.75rem';b.onclick=()=>visit(S_.area);card.append(b);dirty=true}
function clearOne(j){if(locked()||items.has(j.id))return;const S_=SITES[j.s];closeCard();if(!calm)leaving.push({m:j.m,t:performance.now(),y:j.m.position.y,s:j.m.scale.x});mute++;save(j.id,{k:'clear',site:j.s,i:j.i,e:0,n:0,t:Date.now()});judge();mute--;sound(j.s==='gate'?'pop':'crunch');
  const n=left(j.s);if(n)drawSay(S_.n,S_.do,'good',{pic:S_.m,count:`${S_.at.length-n}/${S_.at.length}`});else{sound('chime');siteCard(j.s);if(state.all)later(finale)}}
function putNew(kind,p){
  if(locked()||lockedKind(kind))return;if(items.size>=400){stat('The map is full. Remove something first.');return}
  const[a,b]=w2e(p.x,p.z);if(kind==='label'){askName([a,b]);return}
  const id=newId();save(id,{k:kind,e:a,n:b,r:Math.atan2(cam.position.x-p.x,cam.position.z-p.z),s:1,t:Date.now()});judge();sound('pop');say(id);
}
addEventListener('pointermove',moveDrag);addEventListener('pointerup',e=>endDrag(e));addEventListener('pointercancel',e=>endDrag(e,true));
const hit=(x,y,touch)=>{aim(x,y);const vis=[...items.values()].filter(i=>i.mesh&&i.mesh.visible),h=ray.intersectObjects(vis.map(i=>i.mesh))[0];
  if(h){const s=spot(x,y);if(!s||new THREE.Vector3(s.x,hAt(s.x,s.z),s.z).distanceTo(cam.position)>=h.distance-2)return h.object.userData.id}
  if(!touch)return null;let best=null,bd=30; // a finger may land just beside a small thing
  for(const i of vis){v3.copy(i.pos);v3.y+=1.4;v3.project(cam);const d=Math.hypot((v3.x+1)/2*innerWidth-x,(1-v3.y)/2*innerHeight-y);if(v3.z<1&&d<bd){bd=d;best=i.id}}return best};
let tap=null;
const outside=()=>{sound('soft');const k=armed,q=quest,n=q&&AREAS[AI[q.id]].needs[q.i],h=q&&state.have[q.id][q.i];drawSay('That is outside Kailua','Our kuleana is inside the yellow line. Try there.','bad',{pic:k&&k!=='label'?k:null,count:q?`${h.h}/${h.c}`:'',n:q?n:null})};
const siteHit=(x,y,touch)=>{if(era!=='now')return null;aim(x,y);const on=junk.filter(j=>j.m.visible);let h=ray.intersectObjects(on.map(j=>j.m))[0];if(h){const s=spot(x,y);if(!s||new THREE.Vector3(s.x,hAt(s.x,s.z),s.z).distanceTo(cam.position)>=h.distance-2)return on.find(j=>j.m===h.object)}
  let best=null,bd=touch?38:16;for(const j of on){v3.copy(j.m.position);v3.y+=.8;v3.project(cam);const d=Math.hypot((v3.x+1)/2*innerWidth-x,(1-v3.y)/2*innerHeight-y);if(v3.z<1&&d<bd){bd=d;best=j}}return best};
cv.addEventListener('pointerdown',e=>{if(isleOn){tap=null;return}tap={x:e.clientX,y:e.clientY};const id=hit(e.clientX,e.clientY,e.pointerType==='touch');if(id&&!armed){if(locked()){openItem(id);return}e.stopImmediatePropagation();cv.setPointerCapture&&cv.setPointerCapture(e.pointerId);startDrag(e,{id})}},true);
cv.addEventListener('pointerup',e=>{if(!tap||Math.hypot(e.clientX-tap.x,e.clientY-tap.y)>8||(drag&&drag.id))return;const jk=!armed&&siteHit(e.clientX,e.clientY,e.pointerType==='touch');if(jk){clearOne(jk);return}if(armed){const p=spot(e.clientX,e.clientY);if(!p)outside();if(p){const k=armed;const q=quest;if(!q)arm(null);putNew(k,p)}}else if(!hit(e.clientX,e.clientY,e.pointerType==='touch'))closeCard()});
for(const k of['gesturestart','gesturechange'])document.addEventListener(k,e=>e.preventDefault(),{passive:false}); // no page zoom on iPad
cv.addEventListener('webglcontextrestored',()=>redraw(true));
cv.addEventListener('contextmenu',e=>e.preventDefault());

/* ---------- naming ---------- */
let naming=null;
const askName=(at,id)=>{naming={at,id};$('#nameh').textContent=promise?'Our promise to Kailua':'Name this place';$('#txt').placeholder=promise?'We will plant a rain garden':'My favorite beach';promise=0;$('#txt').value=id?items.get(id).d.text:'';$('#name .go').textContent=id?'Save':'Add label';$('#name').hidden=false;$('#txt').focus()};
$('#name').onsubmit=e=>{e.preventDefault();const t=$('#txt').value.trim().replace(/\s+/g,' ').slice(0,40);if(!t){$('#txt').focus();return}
  if(naming.id){const it=items.get(naming.id);if(it){save(naming.id,{...it.d,text:t});it.tag.w=0;openItem(naming.id)}}else save(newId(),{k:'label',e:naming.at[0],n:naming.at[1],text:t,t:Date.now()});$('#name').hidden=true;dirty=true};
$('#nox').onclick=()=>$('#name').hidden=true;

/* ---------- tray ---------- */
let tab='uka';const lockedKind=k=>LOCKED[k]&&!state.done[LOCKED[k]];
const sayLocked=k=>{const a=AREAS[AI[LOCKED[k]]];closeCard();base(KINDS[k].n,KINDS[k].e);card.append(el('p','t',`${KINDS[k].n} will come back when ${a.n} is healthy again.`));const b=el('button','go',`Help ${a.n}`);b.style.marginTop='.75rem';b.onclick=()=>visit(a.id);card.append(b);dirty=true};
const arm=(k,keep)=>{armed=k;if(!keep&&quest)hush();$('#tags').classList.toggle('off',!!k);document.querySelectorAll('.tile').forEach(t=>t.setAttribute('aria-pressed',t.dataset.k===k));if(k&&!keep)drawSay(k==='label'?'Label':KINDS[k].n,'Tap the land to put it there.','',{pic:k==='label'?null:k});else if(!k&&!sayBox.hidden&&/Tap the land/.test(sayBox.textContent))sayBox.hidden=true;if(k)stat('Now tap the map to put it there.');else homeStat()};
function tray(){
  $('#tabs').textContent='';$('#tray').textContent='';if(era==='ago'&&tab==='now')tab='kula';
  for(const[id,n,e]of TABS){if(era==='ago'&&id==='now')continue;const b=el('button');b.append(el('b','',n),el('i','',' '+e));b.setAttribute('role','tab');b.setAttribute('aria-selected',id===tab);b.onclick=()=>{if(big)$('#dock').classList.toggle('slim',tab===id&&!$('#dock').classList.contains('slim'));tab=id;tray();$('#tray').scrollLeft=0};$('#tabs').append(b)}
  const add=(k,n,pic)=>{const b=el('button','tile');b.dataset.k=k;b.setAttribute('aria-pressed',false);if(pic){const i=el('img');i.src=pic;i.alt='';i.draggable=false;b.append(i);if(lockedKind(k)){b.classList.add('lock');const l=el('b','lk','?');b.append(l)}}else b.innerHTML=svg('label');b.append(el('span','',n));const en=KINDS[k]&&(KINDS[k].tab==='now'?KINDS[k].s:KINDS[k].e);if(en)b.append(el('small','',en));
    b.addEventListener('pointerdown',e=>{if(!locked()&&!lockedKind(k)&&e.button===0)startDrag(e,{kind:k})});b.addEventListener('click',()=>{if(b._skip){b._skip=0;return}if(lockedKind(k)){sayLocked(k);return}if(!locked())arm(armed===k?null:k)});$('#tray').append(b)};
  add('label','Label');for(const k in KINDS)if(KINDS[k].tab===tab)add(k,KINDS[k].n,pics[k]);fits();
}

/* ---------- rain: water runs from uka to kai ---------- */
const drops=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.42,1),new THREE.MeshBasicMaterial({color:'#e9fbff'}),700);drops.visible=false;drops.frustumCulled=false;sc.add(drops);
const clouds=new THREE.Group();clouds.visible=false;sc.add(clouds);
{const m=new THREE.MeshLambertMaterial({color:'#ffffff',transparent:true,opacity:.92}),g=new THREE.IcosahedronGeometry(1,2);for(let i=0;i<34;i++){const a=i/33,e=625900+a*3300+Math.sin(i*5)*350,n=2362300-Math.pow(a,.8)*2500+Math.cos(i*3)*350,[x,z]=e2w(e,n),b=new THREE.Mesh(g,m);b.position.set(x,15.5+Math.sin(i*2)*1.2,z);b.scale.set(3.4+i%3,1.5+(i%2)*.5,3+(i%4)*.5);clouds.add(b)}}
let rain=null;const clear=()=>era==='ago'?1:seen[4];const mm=new THREE.Matrix4();
const startRain=()=>{sound('rain');rain={t:performance.now(),runs:[]};
  for(const s of G.streams){if(s.canal&&era==='ago')continue;const p=s.p.map(([x,y])=>{const X=(x-cx)*U,Y=(y-cy)*U;return[X,hAt(X,Y)+.25,Y]}),d0=(1-Math.min(1,p[0][1]/(500*EX*U)))*6.5+1.2,L=s.p.length*25;for(let w=0;w<3;w++)for(let q=0;q<Math.min(4,Math.ceil(L/500));q++)rain.runs.push({p,d:d0+w*1.6+q*.25,l:Math.max(1.6,L/900)})}
  rain.runs.length=Math.min(rain.runs.length,560);clouds.visible=drops.visible=true;drops.material.color.set('#b98d55').lerp(new THREE.Color('#e9fbff'),clear());closeCard();base('Ua','rain');card.append(el('p','t','Rain falls on uka. Watch where the water goes!'));dirty=true};
const rained=()=>{if(riding)return;const w=AREAS.slice(0,4).filter(a=>!state.done[a.id]);closeCard();base('What did the rain do?');card.append(el('p','t',era==='ago'?'The forest, the loʻi and the fishpond slowed the water down. It reached kai clear.':!w.length?'Uka soaked it up, loʻi slowed it down, Kawainui held the mud, and our town drank it in. It reached kai clear!':'The water ran fast and carried mud all the way to kai. '+w[0].sick));if(era==='now'&&w.length){const b=el('button','go',`Help ${w[0].n}`);b.style.marginTop='.75rem';b.onclick=()=>visit(w[0].id);card.append(b)}};
const stepRain=now=>{const t=(now-rain.t)/1000;let i=0;
  for(const r of rain.runs){const u=(t-r.d)/r.l;let y=-99,x=0,z=0,s=1;if(u>=0&&u<1){const f=u*(r.p.length-1),k=Math.floor(f),a=r.p[k],b=r.p[Math.min(k+1,r.p.length-1)],q=f-k;x=a[0]+(b[0]-a[0])*q;y=a[1]+(b[1]-a[1])*q;z=a[2]+(b[2]-a[2])*q}mm.makeTranslation(x,y,z);drops.setMatrixAt(i++,mm)}
  for(let k=0;k<140;k++){const cl=clouds.children[k%clouds.children.length].position,f=(t*1.3+k*.37)%1,x=cl.x+Math.sin(k*7)*3.5,z=cl.z+Math.cos(k*11)*3,g=hAt(x,z);mm.makeScale(.35,.9,.35);mm.setPosition(x,t<9&&inside(x,z)?cl.y-f*(cl.y-g):-99,z);drops.setMatrixAt(i++,mm)}
  drops.count=i;drops.instanceMatrix.needsUpdate=true;clouds.children.forEach((b,k)=>b.position.x+=Math.sin(t+k)*.003);dirty=true;if(t>14){rain=null;clouds.visible=drops.visible=false;if(card.querySelector('h2')&&card.querySelector('h2').textContent==='Ua'||card.hidden)rained()}};

/* ---------- the path from mauka to makai ---------- */
const flyTo=(e,n,d)=>{moved=true;const[x,z]=e2w(e,n),to=new THREE.Vector3(x,0,z),k=d*(innerWidth<640?1.5:1)*Math.max(.9,.78*innerHeight/dockTop()),off=new THREE.Vector3(.45,.66,-.6).normalize().multiplyScalar(k);if(calm){oc.target.copy(to);cam.position.copy(to).add(off);oc.update();dirty=true}else Object.assign(fly,{on:1,d:cam.position.length()>450?2600:1300,t:performance.now(),a:oc.target.clone(),b:to,p:cam.position.clone(),q:to.clone().add(off)})};
const ringSvg=(p,done)=>`<svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="18" fill="none" stroke="var(--soft)" stroke-width="7"/><circle cx="22" cy="22" r="18" fill="none" opacity="${p?1:0}" stroke="${done?'#2fa866':'#2f95b8'}" stroke-width="7" stroke-linecap="round" stroke-dasharray="${(p*113.1).toFixed(1)} 200" transform="rotate(-90 22 22)"/>${done?'<path d="M14 23l6 6 11-13" fill="none" stroke="#2fa866" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>':'<path d="M22 11c4 5.500 6.500 8.500 6.500 12a6.500 6.500 0 0 1-13 0c0-3.500 2.500-6.500 6.500-12z" fill="#2f95b8" opacity="'+(.25+p*.75).toFixed(2)+'"/>'}</svg>`;
const pb={};AREAS.forEach(a=>{const b=el('button','step');b.onclick=()=>visit(a.id);$('#path').append(b);pb[a.id]=b});
function paths(){AREAS.forEach((a,i)=>{const b=pb[a.id],h=state.have[a.id]||[],n=h.reduce((s,x)=>s+x.h,0),c=h.reduce((s,x)=>s+x.c,0);b.innerHTML=ringSvg(state.prog[i],state.done[a.id]);const nm=el('span','',a.n);nm.append(el('small','',a.e));b.append(nm);b.setAttribute('aria-label',`${a.n}, ${a.e}: ${n} of ${c}${state.done[a.id]?', healthy':''}`)});drawGoals();homeStat()}
let showing=null;
// the goals for one place: always on screen, folds down to a bar, never closes
let gOpen=true,gSig='';const goals=$('#goals'),small=()=>innerWidth<641||innerHeight<561;
const fold=v=>{gOpen=v;drawGoals()};
function areaCard(id){hush();closeCard();showing=id;gOpen=true;drawGoals();const b=goals.querySelector('.gb');if(b)b.scrollTop=0}
function drawGoals(){
  goals.hidden=!showing;if(!showing){gSig='';return}
  const a=AREAS[AI[showing]],have=state.have[a.id]||[],done=!!state.done[a.id],n=have.filter(x=>x.h>=x.c).length,sig=[a.id,done,gOpen,quest&&quest.id+quest.i,work,...have.map(x=>x.h+'/'+x.c+!!x.over)].join();if(sig===gSig)return;gSig=sig;
  const top=goals.querySelector('.gb'),keep=top?top.scrollTop:0;goals.textContent='';goals.classList.toggle('open',gOpen);
  const hd=el('button','gh');hd.type='button';hd.setAttribute('aria-expanded',gOpen);const t=el('span','tx');t.append(el('b','',done?`${a.n} is healthy`:`${a.n} needs`),el('small','',`${a.e} · ${n} of ${a.needs.length} done`));const ic=el('span','ic');ic.innerHTML=ringSvg(state.prog[AI[a.id]],done);const ch=el('span','ch');ch.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg>';hd.append(ic,t,ch);
  hd.onclick=()=>{if(!card.hidden){closeCard();fold(true)}else fold(!gOpen)};goals.append(hd);
  const bd=el('div','gb');bd.append(el('p','t',done?a.well:a.sick));
  const ul=el('div','need');a.needs.forEach((n,i)=>{const s=have[i];if(!s)return;const ok=s.h>=s.c,on=quest&&quest.id===a.id&&quest.i===i||n.clear&&work===n.clear,q=el(n.clean?'div':'button','nr'+(ok?' ok':'')+(on?' on':''));if(n.k||n.clear){const im=el('img');im.src=pics[n.pic||n.k[0]];im.alt='';q.append(im);q.onclick=()=>n.clear?goSite(n.clear):startQuest(a.id,i)}else{const d=el('span','im');d.innerHTML=ringSvg(s.h/s.c,ok);q.append(d)}
    const t=el('span','tx',n.t);if(n.who)t.prepend(el('b','','Kuleana: '));if(s.over)t.append(' (too many! remove one)');if(n.e)t.append(el('small','',(n.who?'responsibility: ':'')+n.e));q.append(t,el('b','ct',ok?'✓':`${s.h}/${s.c}`));ul.append(q)});bd.append(ul);
  if(done){const nx=AREAS.find(x=>!state.done[x.id]);if(nx){const b=el('button','go',`Next: ${nx.n}`);b.style.marginTop='.75rem';b.onclick=()=>visit(nx.id);bd.append(b)}}
  goals.append(bd);bd.scrollTop=keep;dirty=true}
function visit(id){hideIsle();flyTo(...AREAS[AI[id]].look);areaCard(id);dirty=true}
function healed(a){hush();arm(null);sound('chime');flyTo(...a.look);closeCard();base(a.n+' is healthy!');card.append(el('p','t',a.well),el('p','yes',a.back));const nx=AREAS.find(x=>!state.done[x.id]);if(nx){const b=el('button','go',`Next: ${nx.n}`);b.style.marginTop='.75rem';b.onclick=()=>visit(nx.id);card.append(b)}dirty=true}
function finale(){hush();arm(null);sound('win');moved=false;goHome();closeCard();base('ʻĀina momona!','land full of life');
  card.append(el('p','t','You did it! You designed a Kailua where people live today and the land stays full of life. Everyone here can be māʻona.'),el('p','t','It stays this way only if people keep up their kuleana. What is yours? How could you help rain soak in at home or school?'));{const b=el('button','go','See what your land gives');b.style.marginTop='.75rem';b.onclick=results;card.append(b);if(!locked()&&!inVR)setTimeout(()=>{if(state.all&&!inVR&&!document.querySelector('.veil:not([hidden])')&&!isleOn&&!riding)results()},calm?300:3200)}{const b=el('button','go','Who else did we help?');b.style.marginTop='.75rem';b.onclick=()=>showIsle();card.append(b)}
  if(!locked()){const b=el('button','go','Put our promise on the map');b.style.marginTop='.75rem';b.onclick=()=>{closeCard();promise=1;arm('label')};const g=el('button','go','New game');g.style.cssText='margin:.75rem 0 0 .5rem;background:var(--soft);color:var(--ink)';g.onclick=()=>askFresh();card.append(b,g)}dirty=true}
let promise=0;
// Everything the finished Kailua gives: counted from what is really on the map.
const tally=()=>{const on=[...items.values()].filter(i=>i.mesh&&i.pos&&KINDS[i.d.k]).filter(i=>{const z=zoneAt(i.pos.x,i.pos.z);return z&&(KINDS[i.d.k].z.some(a=>z.set.includes(a))||i.d.k==='kalo'&&areasAt(i.pos.x,i.pos.z).includes('kahawai'))}),num=k=>on.filter(i=>i.d.k===k).length;
  const gives=GIVES.map(v=>({...v,c:v.k.reduce((s,k)=>s+num(k),0)+(v.sites||[]).filter(s=>!left(s)).length})).filter(v=>v.c);
  const food=FOOD.map(f=>({...f,c:num(f.k),t:num(f.k)*f.lb})).filter(f=>f.c);return{gives,food,also:ALSO.filter(k=>num(k)),lb:food.reduce((s,f)=>s+f.t,0)}};
function results(){const T=tally(),B=$('#endb'),fmt=n=>n.toLocaleString('en-US');B.textContent='';
  const img=k=>{const i=el('img');i.src=pics[k];i.alt='';return i};
  B.append(el('h3','',`Food for people, in one year`));const big=el('p','sum');big.append(el('b','',`About ${fmt(T.lb)} pounds`),el('span','','that could be one meal for each pound'));B.append(big);
  const F=el('div','eg');for(const f of T.food){const d=el('div','er'),x=el('span','tx');x.append(el('b','',f.n),el('small','',f.e));d.append(img(f.k),x,el('b','ct',fmt(f.t)+' lb'));F.append(d)}B.append(F);
  if(T.also.length)B.append(el('p','t','Also growing: '+T.also.map(k=>`${KINDS[k].n} (${KINDS[k].e})`).join(', ')+'.'));
  B.append(el('h3','',`${T.gives.length} ways your land takes care of life`));const G=el('div','eg');for(const v of T.gives){const d=el('div','er'),x=el('span','tx');x.append(el('b','',v.n),el('small','',v.e));d.append(img(v.pic),x,el('b','ct','✓ '+v.c));d.title=SOURCES[v.s];G.append(d)}B.append(G);
  B.append(el('p','fine','Grown-ups call these ecosystem services. The number shows how many things you placed or fixed that help. Food is an estimate, and the Teacher page shows how it is counted.'),(()=>{const d=el('details','fine'),u=el('ul');d.append(el('summary','','Where this comes from'));for(const s of new Set(['food',...T.gives.map(v=>v.s)]))u.append(el('li','',SOURCES[s]));d.append(u);return d})());
  $('#end').hidden=false;$('#end').scrollTop=0;$('#endok').focus({preventScroll:true})}

/* ---------- buttons ---------- */
const B={};
const pill=(id,t,f,press)=>{const b=el('button','pill');b.innerHTML=svg(id);b.append(el('span','',t));b.setAttribute('aria-label',t);b.title=t;if(press!=null)b.setAttribute('aria-pressed',press);b.onclick=f;$('#side').append(b);return B[id]=b};
pill('rain','Make it rain',()=>startRain());
pill('drop','Ride a raindrop',()=>startRide());
pill('undo','Undo',()=>{const f=undo.pop();if(f&&!locked())f();B.undo.disabled=!undo.length;hush()}).disabled=true;
pill('home','See it all',()=>{closeCard();goHome()});
pill('labels','Labels',()=>{closeCard();base('Labels','show or hide');const w=el('div','need'),row=(t,sub,on,f)=>{const b=el('button','nr'+(on()?' ok':''));const x=el('span','tx');x.append(el('b','',t),el('span','',' '+sub));b.append(x,el('b','ct',on()?'✓':''));b.setAttribute('aria-pressed',on());b.onclick=()=>{f();b.classList.toggle('ok',on());b.setAttribute('aria-pressed',on());b.lastChild.textContent=on()?'✓':''};w.append(b)};
  row('Parts','of the ahupuaʻa',()=>partsOn,()=>{partsOn=!partsOn;repaint()});row('Places','and heiau',()=>placesOn,()=>{placesOn=!placesOn;dirty=true});row('Schools','in Kailua today',()=>schoolsOn,()=>{schoolsOn=!schoolsOn;dirty=true});card.append(w)});
pill('grown','Teacher',()=>$('#grown').hidden=false);
pill('full','Full screen',()=>goFull(!isFull()));
pill('snd','Sound on',()=>setSound(!soundOn));
pill('help','How to play',()=>startTour());
pill('isle','See Oʻahu',()=>showIsle(true)).classList.add('new');
pill('fresh','New game',()=>askFresh()).classList.add('new');
$('#side').children[0].classList.add('main');
{const M=pill('more','More',e=>{e.stopPropagation();const o=document.body.classList.toggle('more');M.setAttribute('aria-expanded',o)});M.classList.add('moreb');M.setAttribute('aria-expanded',false);
 for(const p of $('#side').children)if(p!==M&&!['Make it rain','Ride a raindrop','Undo','Full screen','Sound on','Sound off'].includes(p.title))p.classList.add('ex');
 $('#side').insertBefore(M,$('#side').querySelector('.ex'));addEventListener('click',e=>{if(!M.contains(e.target)){document.body.classList.remove('more');M.setAttribute('aria-expanded',false)}})}
const setEra=()=>{const e=era;court.visible=e==='now';bow.visible=state.all&&e==='now';closeCard();arm(null);for(const it of items.values())place(it);siteLook();tray();repaint()};

const begin=()=>{$('#hello').hidden=true;try{localStorage.setItem(SEEN,'1')}catch{}wake()};
$('#how').onclick=()=>startTour();
$('#start').onclick=()=>{begin();hideIsle(true);if(!state.all)visit((AREAS.find(a=>!state.done[a.id])||AREAS[0]).id)};
$('#gx').onclick=()=>$('#grown').hidden=true;
$('#endok').onclick=()=>{$('#end').hidden=true};$('#endnew').onclick=()=>{$('#end').hidden=true;askFresh()};addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#end').hidden){e.stopImmediatePropagation();$('#end').hidden=true}},true);
{let from=null,cur=null;const shut=()=>{if(!cur)return;cur.hidden=true;cur=null;from&&from.focus({preventScroll:true})},show=(id,b)=>{from=b;cur=$(id);cur.hidden=false;cur.scrollTop=0;cur.querySelector('[data-shut]').focus({preventScroll:true})};
  $('#ahus').textContent='From: '+SOURCES.ahu;document.querySelectorAll('[data-ahu]').forEach(b=>b.onclick=()=>show('#ahu',b));$('#ago').onclick=()=>show('#past',$('#ago'));document.querySelectorAll('[data-shut]').forEach(b=>b.onclick=shut);
  for(const id of['#ahu','#past'])$(id).addEventListener('click',e=>{if(e.target===$(id))shut()});addEventListener('keydown',e=>{if(e.key==='Escape'&&cur){e.stopImmediatePropagation();shut()}},true)}
// new game: clear the land, then go back to the welcome screen. Undo brings the last game back.
const askFresh=()=>{if(locked())return;if(busyA){stat('Still placing things. Try again in a moment.');return}$('#fresh').hidden=false;$('#yes').focus()};
$('#clear').onclick=()=>askFresh();
$('#no').onclick=()=>$('#fresh').hidden=true;
const restore=async old=>{state.first=true;for(const[id,d]of old)put(id,d);judge();state.first=false;$('#hello').hidden=true;showing=(AREAS.find(a=>!state.done[a.id])||AREAS[0]).id;drawGoals();hideIsle(true);for(const[id,d]of old){if(!items.has(id))continue;write(id,d)}};
$('#yes').onclick=async()=>{if(locked())return;$('#fresh').hidden=$('#grown').hidden=true;hush();clearTimeout(wait);if(rain){rain=null;clouds.visible=drops.visible=false}
  const old=[...items].map(([id,it])=>[id,{...it.d}]);undo.length=0;B.undo.disabled=true;for(const[id]of old)drop(id);if(old.length)did(()=>restore(old));
  endTour();setEra('now');goHome();hello();};
for(const k in SOURCES)if(k!=='common')$('#srcs').append(el('li','',SOURCES[k]));

$('#kl').innerHTML=`<span class="sch">${svg('pencil')}</span>Elementary<span class="sch pre">${svg('blocks')}</span>Preschool`;

/* ---------- sound: made in the browser, no recordings ---------- */
let AC=null,soundOn=true,bus,seaG,rainG,brookG;try{soundOn=localStorage.getItem('kailua-sound')!=='off'}catch{}
const wake=()=>{ // browsers allow sound only after a tap
  if(AC){AC.resume&&AC.resume();return}const K=window.AudioContext||window.webkitAudioContext;if(!K)return;
  try{AC=new K();bus=AC.createGain();bus.gain.value=soundOn?1:0;bus.connect(AC.destination);const n=AC.sampleRate*4,b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<n;i++){l=l*.97+(Math.random()*2-1)*.03;d[i]=(Math.random()*2-1)*.5+l*3}
    const loop=(type,f,q,g)=>{const s=AC.createBufferSource();s.buffer=b;s.loop=true;const F=AC.createBiquadFilter();F.type=type;F.frequency.value=f;F.Q.value=q;const G_=AC.createGain();G_.gain.value=g;s.connect(F).connect(G_).connect(bus);s.start();return G_};
    seaG=loop('lowpass',420,.4,.05);const o=AC.createOscillator(),og=AC.createGain();o.frequency.value=.11;og.gain.value=.028;o.connect(og).connect(seaG.gain);o.start();rainG=loop('highpass',2600,.3,0);brookG=loop('bandpass',900,1.4,0)}catch{AC=null}};
const tone=(f,t,len,v,type='sine')=>{const o=AC.createOscillator(),g=AC.createGain(),n=AC.currentTime+t;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v,n+.012);g.gain.exponentialRampToValueAtTime(.0004,n+len);o.connect(g).connect(bus);o.start(n);o.stop(n+len+.05)};
const swell=(g,v,sec)=>{if(!AC)return;const n=AC.currentTime;g.gain.cancelScheduledValues(n);g.gain.setTargetAtTime(v,n,sec/3)};
function sound(k){if(!AC||!soundOn)return;
  if(k==='pop'){tone(330,0,.16,.16,'triangle');tone(495,.05,.2,.1,'triangle')}
  else if(k==='soft')tone(196,.1,.35,.12);
  else if(k==='crunch'){tone(92,0,.16,.22,'square');tone(61,.05,.22,.2,'triangle');const g=AC.createGain(),n=AC.currentTime,s=AC.createBufferSource(),b=AC.createBuffer(1,AC.sampleRate*.22,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,2);s.buffer=b;g.gain.value=.16;s.connect(g).connect(bus);s.start(n)}
  else if(k==='chime')[392,494,587,784].forEach((f,i)=>{tone(f,i*.13,1.1,.13);tone(f*2,i*.13,.7,.03)});
  else if(k==='win')[392,494,587,784,988,784,988,1175].forEach((f,i)=>{tone(f,i*.16,1.5,.12);tone(f/2,i*.16,1.2,.06)});
  else if(k==='rain'){swell(rainG,.09,1.5);setTimeout(()=>{if(!riding)swell(rainG,0,3)},9000)}}
const setSound=v=>{soundOn=v;try{localStorage.setItem('kailua-sound',v?'on':'off')}catch{}wake();if(AC)bus.gain.setTargetAtTime(v?1:0,AC.currentTime,.1);sndLook();if(v)sound('pop')};
const sndLook=()=>{const t='Sound '+(soundOn?'on':'off'),b=B.snd;b.innerHTML=svg(soundOn?'snd':'mute');b.append(el('span','',t));b.title=t;b.setAttribute('aria-label',t);$('#snd').textContent='Sound: '+(soundOn?'on':'off')};
sndLook();$('#snd').onclick=()=>setSound(!soundOn);

/* ---------- animals breathe a little ---------- */
const LIVE=new Set(Object.keys(LOCKED));let lastA=0;
function alive(now){
  if(calm||now-lastA<33)return;lastA=now;let any=false;const t=now/1000;
  const bob=(m,p,i)=>{m.position.y=p+Math.max(0,Math.sin(t*2.2+i*1.7))*.22;m.rotation.z=Math.sin(t*1.6+i)*.06;any=true};
  guests.forEach((g,i)=>{if(g.m.visible){if(g.y==null)g.y=g.m.position.y;bob(g.m,g.y,i)}});
  let i=9;for(const it of items.values())if(it.mesh&&it.mesh.visible&&LIVE.has(it.d.k)&&!(drag&&drag.id===it.id))bob(it.mesh,it.pos.y,i++);
  if(any)dirty=true}

/* ---------- ride a raindrop from the ridge to the bay ---------- */
const bead=new THREE.Group(),beadM=new THREE.MeshPhongMaterial({color:'#3fb0ee',emissive:'#0d4f7c',specular:'#99ccee',shininess:90});
bead.add(new THREE.Mesh(new THREE.SphereGeometry(.42,24,18),beadM));{const c=new THREE.Mesh(new THREE.ConeGeometry(.3,.62,24),beadM);c.position.y=.5;bead.add(c);const g=new THREE.Mesh(new THREE.SphereGeometry(.11,10,8),new THREE.MeshBasicMaterial({color:'#ffffff'}));g.position.set(-.16,.16,.3);bead.add(g)}
bead.visible=false;sc.add(bead);
const beadA=new THREE.Color('#3fb0ee'),beadB=new THREE.Color('#7a4517');
function startRide(){
  hideIsle();  if(riding||inVR)return;wake();hush();closeCard();arm(null);if(rain){rain=null;clouds.visible=drops.visible=false}
  const pts=ROUTES[era].map(p=>{const[x,z]=e2w(...p);return new THREE.Vector3(x,hAt(x,z)+.55,z)});
  riding={t:performance.now(),line:new THREE.CatmullRomCurve3(pts,false,'centripetal'),i:-1,mud:0,keep:{p:cam.position.clone(),t:oc.target.clone()},len:calm?30000:50000,cam:null};riding.line.arcLengthDivisions=600;
  document.body.classList.add('ride');$('#cap').hidden=false;oc.enabled=false;bead.visible=true;offset(true);swell(rainG||{gain:{}},.05,2);swell(brookG||{gain:{}},.05,6);dirty=true}
function stepRide(now){
  const r=riding,fall=calm?0:3200,k=Math.min(1,Math.max(0,(now-r.t-fall)/r.len)),u=k<.34?k*.2/.34:.2+(k-.34)*.8/.66,p=r.line.getPointAt(u),q=r.line.getPointAt(Math.min(1,u+.035)),b=r.line.getPointAt(Math.max(0,u-.02));
  if(now-r.t<fall){const f=(now-r.t)/fall;p.y+=(1-f*f)*13}
  bead.position.copy(p);bead.position.y+=.2+Math.sin(now/260)*.06;bead.rotation.y=Math.atan2(cam.position.x-p.x,cam.position.z-p.z);
  let i=0;while(i<RIDE.length-1&&u>=RIDE[i+1].u)i++;
  if(i!==r.i){r.i=i;const s=RIDE[i],ok=era==='ago'||(s.area==='kai'?seen[4]>.9:state.done[s.area]);if(!ok&&s.area!=='kai')r.mud=Math.min(1,r.mud+.3);r.snap=calm;$('#cap').firstChild.textContent=AREAS[AI[s.area]].n;$('#cap').children[1].textContent=ok?s.well:s.sick;sound(ok?'pop':'soft');if(i===4)swell(brookG||{gain:{}},0,4)}
  r.c=(r.c||0)+(r.mud-(r.c||0))*.02;beadM.color.copy(beadA).lerp(beadB,calm?r.mud:r.c);beadM.emissive.set('#0d4f7c').lerp(new THREE.Color('#2e1805'),calm?r.mud:r.c);
  const d=q.clone().sub(b);d.y=0;if(d.lengthSq()<1e-6)d.set(0,0,-1);d.normalize();
  const wide=2+6*Math.min(1,u*1.4),want=p.clone().addScaledVector(d,-6-wide*.55);want.y=Math.max(p.y+2.6+wide*.42,hAt(want.x,want.z)+1.6);
  // keep the camera over the land, with nothing between it and the drop
  if(!inside(want.x,want.z)){const rx=want.x-p.x,rz=want.z-p.z;for(const a of[.6,-.6,1.1,-1.1,1.6,-1.6,2.1,-2.1,2.7,3.14]){const x=p.x+rx*Math.cos(a)-rz*Math.sin(a),z=p.z+rx*Math.sin(a)+rz*Math.cos(a);if(inside(x,z)){want.x=x;want.z=z;break}}}
  for(let n=0;n<14&&!inside(want.x,want.z);n++){want.x+=(p.x-want.x)*.18;want.z+=(p.z-want.z)*.18}
  for(let n=0;n<24;n++){let clearSky=true;for(let t=0;t<.86;t+=.12){const x=want.x+(p.x-want.x)*t,z=want.z+(p.z-want.z)*t,y=want.y+(p.y-want.y)*t;if(y<hAt(x,z)+.35){clearSky=false;break}}if(clearSky)break;want.y+=.7}
  const look=p.clone().addScaledVector(d,1.5);
  if(!r.cam){r.cam=want.clone();r.look=look.clone()}else if(calm){if(r.snap){r.cam.copy(want);r.look.copy(look);r.snap=false}}else{r.cam.lerp(want,want.y>r.cam.y+1?.09:.04);r.look.lerp(look,.07);if(!inside(r.cam.x,r.cam.z))r.cam.copy(want);r.cam.y=Math.max(r.cam.y,hAt(r.cam.x,r.cam.z)+1.3)}
  cam.near=.4;cam.updateProjectionMatrix();cam.position.copy(r.cam);cam.lookAt(r.look);dirty=true;if(k>=1&&now-r.t>fall+r.len+3500)endRide(true)}
function endRide(all){
  const r=riding;if(!r)return;riding=null;bead.visible=false;document.body.classList.remove('ride');$('#cap').hidden=true;oc.enabled=true;cam.near=2;cam.updateProjectionMatrix();swell(rainG||{gain:{}},0,2);swell(brookG||{gain:{}},0,2);goHome();
  if(all){base(r.mud?'Our raindrop got muddy':'Our raindrop stayed clear');card.append(el('p','t',r.mud?'It picked up mud in every place that needs care. How can we help the next raindrop?':'Uka, kahawai, Kawainui and our town all took care of it. That is how kai stays clean.'));
    const w=AREAS.find(a=>!state.done[a.id]);if(era==='now'&&w){const g=el('button','go',`Help ${w.n}`);g.style.marginTop='.75rem';g.onclick=()=>visit(w.id);card.append(g)}}}
$('#stop').onclick=()=>endRide(false);

/* ---------- finish for us: fills in whatever is still missing ---------- */
let busyA=0;
async function assist(){
  if(busyA||locked())return;busyA=1;mute=1;hideIsle();hush();closeCard();if(era==='ago')setEra('now');moved=false;goHome();
  const cells=[];for(let q=0;q<W*H;q++)if(S[q]>30)cells.push(q);
  for(const A of AREAS)for(const[i,n]of A.needs.entries()){if(n.clear)for(const j of junk.filter(j=>j.s===n.clear&&!items.has(j.id))){save(j.id,{k:'clear',site:j.s,i:j.i,e:0,n:0,t:Date.now()});judge();sound('crunch');await new Promise(f=>setTimeout(f,calm?2:110))}
    if(!n.k)continue;for(let t=0;t<14&&state.have[A.id][i].h<state.have[A.id][i].c;t++){
      const k=n.k[t%n.k.length],ok=belongs(k,A.id);let got=null;
      for(let m=0;m<9000&&!got;m++){const q=cells[Math.floor(Math.random()*cells.length)];if(!ok(q))continue;if(A.id==='town'&&(NW[q]||K[q]<18))continue;const e=G.east0+(q%W)*c,o=G.north0-Math.floor(q/W)*c;if([...items.values()].some(x=>x.mesh&&Math.hypot(x.d.e-e,x.d.n-o)<(m<6000?300:240)))continue;got=[e,o]}
      if(!got)break;save(newId(),{k,e:Math.round(got[0]),n:Math.round(got[1]),r:Math.random()*6.2,s:1,t:Date.now()});judge();sound('pop');await new Promise(f=>setTimeout(f,calm?5:170))}}
  mute=0;busyA=0;judge();if(state.all)finale()}

$('#fin').onclick=()=>{$('#grown').hidden=true;endTour();assist()};
addEventListener('keydown',e=>{if(/INPUT/.test((e.target||{}).tagName))return;
  if(riding&&(e.key==='Escape'||e.key===' ')){e.preventDefault();endRide(false)}else if(TR&&e.key==='Escape'&&!document.querySelector('.veil:not([hidden])'))leaveTour()});

/* ---------- how to play: a short tour where you do each thing for real ---------- */
let TR=null;const tourBox=$('#tour'),spotBox=$('#spot'),SEEN='kailua-toured';
const toured=()=>{try{return localStorage.getItem(SEEN)==='1'}catch{return false}};
function hello(){const old=toured(),a=$('#how'),b=$('#start');a.textContent=old?'How to play':'Show me how to play';b.textContent=old?'Let’s help':'Skip, I know how';
  a.classList.toggle('alt',old);b.classList.toggle('alt',!old);(old?b.after(a):a.after(b));$('#hello').hidden=false;showing=null;drawGoals();showIsle();(old?b:a).focus({preventScroll:true})}
const nextNeed=()=>{for(const a of AREAS)if(!state.done[a.id]){const i=a.needs.findIndex((n,k)=>n.k&&state.have[a.id][k].h<state.have[a.id][k].c&&!lockedKind(n.k[0]));if(i>=0)return{a:a.id,i}}return null};
let turned=false,turnFrom=null;oc.addEventListener('start',()=>{turned=true;turnFrom=cam.position.clone()});
function startTour(){
  showing=null;drawGoals();  $('#hello').hidden=$('#grown').hidden=true;hideIsle(true);if(riding)endRide(false);if(rain){rain=null;clouds.visible=drops.visible=false}wake();hush();arm(null);closeCard();if(era!=='now')setEra('now');
  const t=nextNeed(),site=Object.keys(SITES).find(s=>left(s)),touch=matchMedia('(pointer:coarse)').matches,A=t&&AREAS[AI[t.a]],S=[];
  S.push({t:'Look around',m:touch?'Slide one finger to turn the land. Pinch, or use + and −, to zoom.':'Drag the land to turn it. Scroll, or use + and −, to zoom.',go(){goHome(cam.position.length()>450);turned=false},ok:()=>turned&&turnFrom&&cam.position.distanceTo(turnFrom)>2.5&&!fly.on});
  if(t){
    S.push({t:'Find out what a place needs',m:`These five places need your help. Tap ${A.n}.`,go(){closeCard();showing=null;drawGoals()},at:()=>pb[t.a],ok:()=>showing===t.a});
    S.push({t:'Pick a job',m:`Your goals for ${A.n} stay right here. Tap the box with the yellow ring.`,go(){if(showing!==t.a||!gOpen)visit(t.a)},at:()=>showing===t.a&&gOpen?goals.querySelectorAll('.nr')[t.i]:null,ok:()=>quest&&quest.id===t.a});
    S.push({t:'Put it on the land',m:()=>`Tap ${A.n} on the map to put it there. You can also drag pieces up from the tray.`,go(){if(!quest||quest.id!==t.a)startQuest(t.a,t.i);TR.n=items.size;const q=quest;showMe(armed,q&&q.id)},lost:()=>!quest&&items.size<=TR.n,ok:()=>items.size>TR.n&&[...items.values()].some(x=>x.ar&&x.ar.includes(t.a)&&state.note.get(x.id)&&state.note.get(x.id)[0]),wait:2600,yes:'You did it! The land is healing.'})}
  if(site)S.push({t:'Clear the way',m:`Some things have to go. ${SITES[site].do}`,go(){goSite(site);TR.n=left(site)},lost:()=>work!==site&&left(site)===TR.n,ok:()=>left(site)<TR.n,wait:1500,yes:'Nice work!'});
  S.push({t:'Make it rain',m:'Tap the blue button. Rain shows how the land is doing.',go(){hush();closeCard();goHome()},at:()=>B.rain,ok:()=>!!rain,wait:6500,yes:'Watch where the water goes. Is it clear or muddy?'});
  S.push({t:'You are ready!',m:'When all five places are healthy, the water runs clear.',keys:[['undo','Undo','takes back a move'],['home','See it all','shows the whole map'],['help','How to play','shows this again']],go(){},at:()=>$('#side'),last:1});
  TR={S,i:-1,n:0,won:0,miss:0};tourStep(0)}
function tourStep(i){const s=TR.S[i];if(!s){leaveTour();return}TR.i=i;TR.won=0;TR.miss=0;
  tourBox.textContent='';const top=el('div','tt'),x=el('button','mini x2 sk',s.last?'Close':'Skip');x.onclick=leaveTour;if(!s.last)x.setAttribute('aria-label','Skip the tutorial');
  top.append(el('small','',`How to play · ${i+1} of ${TR.S.length}`));if(!s.last)top.append(x);
  tourBox.append(top,el('strong','',s.t),el('p','',typeof s.m==='function'?s.m():s.m));
  if(s.keys){const u=el('ul');for(const[k,n,d]of s.keys){const l=el('li');l.innerHTML=svg(k);const w=el('span');w.append(el('b','',n),' '+d);l.append(w);u.append(l)}tourBox.append(u)}
  const row=el('div','tr'),dots=el('span','dots');TR.S.forEach((_,k)=>dots.append(el('i',k<=i?'on':'')));dots.setAttribute('aria-hidden','true');row.append(dots);
  if(i){const b=el('button','mini x2 bk','Back');b.onclick=()=>tourStep(i-1);row.append(b)}
  const n=el('button','mini',s.last?'Start':'Next');n.onclick=()=>tourStep(i+1);row.append(n);tourBox.append(row);tourBox.hidden=false;tourTick(performance.now(),true);s.go();tourTick(performance.now(),true);dirty=true}
function endTour(){if(!TR)return;TR=null;tourBox.hidden=spotBox.hidden=true;dirty=true}
function leaveTour(){endTour();try{localStorage.setItem(SEEN,'1')}catch{}hush();arm(null);const a=AREAS.find(a=>!state.done[a.id]);if(a)visit(a.id);else{showing=AREAS[0].id;drawGoals();closeCard()}}
function tourTick(now,force){
  if(!TR)return;const s=TR.S[TR.i],away=!!(drag&&drag.on)||!!riding;tourBox.style.visibility=away?'hidden':'';
  if(TR.won){if(now>TR.won){tourStep(TR.i+1);return}}
  else if(!force&&!s.last&&s.ok()){sound('chime');TR.won=now+(s.wait||700);const p=tourBox.querySelector('p');p.textContent=s.yes||'Yes, like that!';tourBox.classList.add('won')}
  if(!TR.won)tourBox.classList.remove('won');
  // closed the thing we were talking about? open it again
  const lost=!TR.won&&!away&&!force&&(s.lost?s.lost():s.at&&!s.at());if(lost){TR.miss=TR.miss||now;if(now-TR.miss>900){TR.miss=0;s.go()}}else TR.miss=0;
  if(!force&&now-(TR.lay||0)<90)return;TR.lay=now;
  const R_=q=>$(q).getBoundingClientRect(),L=Math.max(...['#ttl','#top .seg','#path'].map(q=>R_(q).right)),side=R_('#side'),rem=RS()*16,gap=side.left-L,wide=gap>17*rem&&innerWidth>640,w=wide?Math.min(30*rem,gap-1.4*rem):Math.min(30*rem,side.left-1.4*rem);
  tourBox.style.width=w+'px';tourBox.style.left=(wide?L+(gap-w)/2:.75*rem)+'px';tourBox.style.top=(wide?.625*rem:R_('#path').bottom+.5*rem)+'px';
  const e=!TR.won&&!away&&s.at&&s.at(),b=e&&e.getBoundingClientRect();spotBox.hidden=!b||!b.width;
  if(b){const m=6;Object.assign(spotBox.style,{left:b.left-m+'px',top:b.top-m+'px',width:b.width+2*m+'px',height:b.height+2*m+'px'})}}

/* ---------- big screen: TV or projector ---------- */
const isFull=()=>!!(document.fullscreenElement||document.webkitFullscreenElement);
function goFull(v){const d=document,E=d.documentElement;try{const f=v?E.requestFullscreen||E.webkitRequestFullscreen:d.exitFullscreen||d.webkitExitFullscreen,p=f&&v!==isFull()&&f.call(v?E:d);p&&p.catch&&p.catch(()=>{})}catch{}}
const fullLook=()=>{const v=isFull(),t=v?'Exit full screen':'Full screen';for(const b of[B.full,$('#full')]){b.innerHTML=svg(v?'unfull':'full');b.title=t;b.setAttribute('aria-label',t)}B.full.append(el('span','',t))};
$('#full').onclick=()=>goFull(!isFull());for(const k of['fullscreenchange','webkitfullscreenchange'])document.addEventListener(k,fullLook);fullLook();
B.full.hidden=$('#full').hidden=!(document.fullscreenEnabled||document.webkitFullscreenEnabled); // iPhones cannot do this
function bigScreen(v){big=v;document.body.classList.toggle('big',v);$('#dock').classList.toggle('slim',v);$('#bigb').textContent=v?'Leave big screen':'Big screen';
  goFull(v);
  moved=false;size()}
$('#bigb').onclick=()=>{$('#grown').hidden=true;bigScreen(!big)};

/* ---------- which way is mauka? ---------- */
const MK=(()=>{const a=e2w(632300,2367600),b=e2w(626200,2361600);return new THREE.Vector2(b[0]-a[0],b[1]-a[1]).normalize()})();
const compass=()=>{const f=new THREE.Vector3();cam.getWorldDirection(f);document.querySelectorAll('.nx').forEach(e=>e.style.transform=`rotate(${Math.atan2(-f.x,-f.z).toFixed(3)}rad)`);const l=Math.hypot(f.x,f.z)||1,fx=f.x/l,fz=f.z/l,ang=Math.atan2(MK.x*-fz+MK.y*fx,MK.x*fx+MK.y*fz);$('#mk').style.transform=`rotate(${ang.toFixed(3)}rad)`;$('#ks').style.transform=`rotate(${(ang+Math.PI).toFixed(3)}rad)`};

/* ---------- VR: a tabletop Kailua, or stand inside it (needs its own web address, see README) ---------- */
let rig=null,vr=null;
const sign=(t,sub,w=1)=>{const k=document.createElement('canvas');k.width=1024;k.height=sub?256:160;const g=k.getContext('2d');g.fillStyle='#12343b';g.beginPath();g.moveTo(40,0);g.arcTo(1024,0,1024,k.height,40);g.arcTo(1024,k.height,0,k.height,40);g.arcTo(0,k.height,0,0,40);g.arcTo(0,0,1024,0,40);g.fill();g.fillStyle='#fff';g.textAlign='center';g.font='800 92px Lexend,sans-serif';g.fillText(t,512,sub?110:112,970);if(sub){g.font='600 50px Lexend,sans-serif';g.fillStyle='#ffd23c';g.fillText(sub,512,200,980)}
  const x=new THREE.CanvasTexture(k);x.encoding=THREE.sRGBEncoding;const m=new THREE.Mesh(new THREE.PlaneGeometry(w,w*k.height/1024),new THREE.MeshBasicMaterial({map:x,transparent:true,side:THREE.DoubleSide}));m.userData.free=()=>{x.dispose();m.geometry.dispose();m.material.dispose()};return m};
async function enterVR(){
  const ses=await navigator.xr.requestSession('immersive-vr',{optionalFeatures:['local-floor','bounded-floor','hand-tracking']});
  wake();hideIsle();endTour();hush();closeCard();$('#grown').hidden=true;$('#hello').hidden=true;if(riding)endRide(false);cam.clearViewOffset();const keep={p:cam.position.clone(),q:cam.quaternion.clone()};
  if(!rig){rig=new THREE.Group();sc.add(rig)}rig.add(cam);cam.near=.05;cam.far=2000;cam.updateProjectionMatrix();sc.background=new THREE.Color('#a9d6e0');inVR=true;isle.visible=false;R.xr.enabled=true;R.xr.setReferenceSpaceType('local-floor');await R.xr.setSession(ses);
  vr={ses,yaw:2.46,scale:62,at:new THREE.Vector3(3,0,3),stand:null,pads:[],shelf:[],sig:'',mv:0};
  for(const i of[0,1]){const h=R.xr.getController(i);rig.add(h);const line=new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(),new THREE.Vector3(0,0,-1)]),new THREE.LineBasicMaterial({color:'#ffd23c'}));h.add(line);const dot=new THREE.Mesh(new THREE.SphereGeometry(.012,12,8),new THREE.MeshBasicMaterial({color:'#ffd23c'}));rig.add(dot);
    const P={h,line,dot,src:null,b:[]};h.addEventListener('connected',e=>P.src=e.data);h.addEventListener('selectstart',()=>vrPick(P));h.addEventListener('squeezestart',()=>vrStand(P));vr.pads.push(P)}
  ses.addEventListener('end',()=>{inVR=false;isle.visible=true;R.xr.enabled=false;for(const P of vr.pads){rig.remove(P.h);rig.remove(P.dot);P.h.remove(P.line)}vr.shelf.forEach(m=>rig.remove(m));sc.remove(cam);rig.remove(cam);sc.background=null;cam.near=2;cam.far=3200;cam.scale.setScalar(1);cam.position.copy(keep.p);cam.quaternion.copy(keep.q);vr=null;R.setAnimationLoop(frame);moved=false;size();redraw(true)});
  placeRig();redraw(true)}
function placeRig(){const a=vr.stand;isle.visible=!!a;rig.scale.setScalar(a?2.4:vr.scale);rig.rotation.set(0,vr.yaw,0);if(a)rig.position.set(a.x,hAt(a.x,a.z),a.z);else{const o=new THREE.Vector3(0,.82,-1.15).multiplyScalar(vr.scale).applyAxisAngle(new THREE.Vector3(0,1,0),vr.yaw);rig.position.copy(vr.at).sub(o)}rig.updateMatrixWorld(true)}
const vrRay=P=>{const o=new THREE.Vector3().setFromMatrixPosition(P.h.matrixWorld),d=new THREE.Vector3(0,0,-1).transformDirection(P.h.matrixWorld);return{o,d}};
const landHit=(o,d)=>{let last=0;for(let t=0;t<320;t+=.4){const x=o.x+d.x*t,y=o.y+d.y*t,z=o.z+d.z*t;if(y<-1)break;if(y<20&&inside(x,z)&&y<=hAt(x,z)){let a=last,b=t;for(let i=0;i<8;i++){const m=(a+b)/2;if(o.y+d.y*m<=hAt(o.x+d.x*m,o.z+d.z*m))b=m;else a=m}return{x:o.x+d.x*b,z:o.z+d.z*b,t:b}}last=t}return null};
function vrPick(P){const{o,d}=vrRay(P);ray.set(o,d);const h=ray.intersectObjects(vr.shelf.filter(m=>m.userData.k||m.userData.f))[0];if(h){const u=h.object.userData;if(u.f){u.f();return}vr.hold=u.k;vr.shelf.forEach(m=>m.userData.k&&(m.userData.big=m.userData.k===u.k));sound('pop');return}
  const jh=ray.intersectObjects(junk.filter(j=>j.m.visible).map(j=>j.m))[0];if(jh){clearOne(junk.find(j=>j.m===jh.object));return}
  const g=landHit(o,d);if(g&&vr.hold&&!lockedKind(vr.hold)){putNew(vr.hold,g);hush();sayBox.hidden=true;redraw(true)}}
function vrStand(P){if(vr.stand){vr.stand=null}else{const g=landHit(...Object.values(vrRay(P)));if(!g)return;vr.stand={x:g.x,z:g.z}}placeRig()}
function vrShelf(){ // the pieces the next place still needs float in front of you
  const A=AREAS.find(a=>!state.done[a.id]),h=A&&state.have[A.id],sig=(A?A.id+h.map(x=>x.h).join():'all')+!!vr.stand;if(sig===vr.sig)return;vr.sig=sig;vr.shelf.forEach(m=>{rig.remove(m);m.userData.free&&m.userData.free()});vr.shelf=[];
  const put=(m,x,y,z,f)=>{m.position.set(x,y,z);m.userData.f=f;rig.add(m);vr.shelf.push(m)};
  put(sign(A?A.n+' needs you':'ʻĀina momona!',A?A.needs.map((n,i)=>`${n.k?KINDS[n.k[0]].n:n.clear?SITES[n.clear].n:'Clean water'} ${h[i].h}/${h[i].c}`).join('   '):'Kailua is full of life',.95),0,1.72,-1.55);
  put(sign('Make it rain',null,.3),.62,1.28,-.75,()=>{rainVR()});vr.shelf[1].rotation.y=-.6;
  if(A){const ks=[...new Set(A.needs.flatMap((n,i)=>n.k&&h[i].h<h[i].c?n.k:[]))];ks.forEach((k,i)=>{const m=new THREE.Mesh(MODELS(k),mat);m.scale.setScalar(.05);m.userData.k=k;const x=(i-(ks.length-1)/2)*.2;put(m,x,.98,-.52);const t=sign(KINDS[k].n,null,.17);put(t,x,.93,-.48)});if(!ks.includes(vr.hold))vr.hold=ks[0];vr.shelf.forEach(m=>m.userData.k&&(m.userData.big=m.userData.k===vr.hold))}}
const rainVR=()=>{startRain();closeCard()};
function vrFrame(){const now=performance.now();stepEase(now);if(rain)stepRain(now);if(!card.hidden)card.hidden=true;vrShelf();const t=now/1000;
  for(const m of vr.shelf)if(m.userData.k){m.rotation.y=t*.8;m.scale.setScalar(m.userData.big?.068:.046)}
  for(const P of vr.pads){const{o,d}=vrRay(P);ray.set(o,d);const h=ray.intersectObjects(vr.shelf)[0],g=h?null:landHit(o,d),L=(h?h.distance:g?g.t:rig.scale.x*3)/rig.scale.x;P.line.scale.z=L;P.dot.visible=!!(h||g);P.dot.position.copy(P.h.position).addScaledVector(new THREE.Vector3(0,0,-1).applyQuaternion(P.h.quaternion),L);
    const gp=P.src&&P.src.gamepad;if(gp){const x=gp.axes[2]||0,y=gp.axes[3]||0;if(vr.stand){if(Math.abs(x)>.7&&!P.snap){vr.yaw-=Math.sign(x)*Math.PI/6;P.snap=1;placeRig()}else if(Math.abs(x)<.3)P.snap=0}else if(Math.abs(x)>.2||Math.abs(y)>.2){vr.yaw-=x*.02;vr.scale=Math.min(110,Math.max(24,vr.scale*(1+y*.012)));placeRig()}
      const a=gp.buttons[4]&&gp.buttons[4].pressed;if(a&&!P.b[4])rainVR();P.b[4]=a}}}
if(navigator.xr&&navigator.xr.isSessionSupported)navigator.xr.isSessionSupported('immersive-vr').then(ok=>{if(ok){$('#vrb').hidden=$('#vrh').hidden=false;$('#vrn').hidden=false}}).catch(()=>{});
$('#vrb').onclick=$('#vrh').onclick=()=>enterVR().catch(()=>{$('#vrn').textContent=$('#vrh').textContent='VR could not start in this browser.'});

/* ---------- go ---------- */
judge();tray();setEra('now');state.first=false;homeStat();$('#load').hidden=true;new ResizeObserver(refit).observe($('#dock'));size();goHome();
const frame=now=>{
  if(inVR){vrFrame();R.render(sc,cam);return}
  if(glow&&now>glowT){glow=null;repaint()}
  for(let i=leaving.length;i--;){const l=leaving[i],u=(now-l.t)/420;if(u>=1){l.m.scale.setScalar(l.s);l.m.position.y=l.y;leaving.splice(i,1);siteLook();redraw(true)}else{l.m.scale.setScalar(l.s*(1-u*u));l.m.position.y=l.y+u*2.4;l.m.rotation.y+=.12;dirty=true}}
  if(riding)stepRide(now);else offset();
  if(!riding)alive(now);
  if(!riding&&!fly.on)stepZoom();
  drawGoals();
  const t=oc.target;if(!isleOn&&!fly.on){oc.maxDistance=farOut()*1.03;const tx=t.x,tz=t.z;t.x=Math.max(-52,Math.min(52,t.x));t.z=Math.max(-56,Math.min(56,t.z));cam.position.x+=t.x-tx;cam.position.z+=t.z-tz}if(isleOn&&!fly.on){const m=isleC(),tx=t.x,tz=t.z;t.x=Math.max(m.x-330,Math.min(m.x+330,t.x));t.z=Math.max(m.z-260,Math.min(m.z+260,t.z));cam.position.x+=t.x-tx;cam.position.z+=t.z-tz}if(!riding&&!fly.on)oc.update();stepTie(now);
  for(let i=pops.length;i--;){const p=pops[i],u=(now-p.t)/420;if(u>=1){p.m.scale.setScalar(p.s);pops.splice(i,1);R.shadowMap.needsUpdate=true}else p.m.scale.setScalar(p.s*(1+Math.sin(u*Math.PI*2.5)*.35*(1-u))*Math.min(1,u*3+.2));dirty=true}
  if(fly.on){const u=Math.min(1,(now-fly.t)/(fly.d||1300)),v=u*u*(3-2*u);oc.target.lerpVectors(fly.a,fly.b,v);{const A=new THREE.Spherical().setFromVector3(fly.p.clone().sub(fly.a)),B_=new THREE.Spherical().setFromVector3(fly.q.clone().sub(fly.b));let dt=B_.theta-A.theta;dt=Math.atan2(Math.sin(dt),Math.cos(dt));A.radius=Math.exp(Math.log(A.radius)*(1-v)+Math.log(B_.radius)*v);A.theta+=dt*v;A.phi+=(B_.phi-A.phi)*v;cam.position.setFromSpherical(A).add(oc.target)}cam.lookAt(oc.target);if(u>=1)fly.on=0;dirty=true}
  stepEase(now);if(rain)stepRain(now);tourTick(now);
  if(dirty){dirty=false;R.render(sc,cam);if(!riding){layTags();compass()}}
};
for(const l of LINKS){const b=el('button','',l.n);b.dataset.k=l.id;b.onclick=()=>setTie(tie===l.id?null:l.id);$('#ties').append(b)}$('#back').onclick=()=>hideIsle(true);
hello();new ResizeObserver(refit).observe($('#isle'));R.setAnimationLoop(frame);
window.game={clearOne,goSite,siteCard,junk,left,startRide,stepRide,get riding(){return riding},set riding(v){riding=v},assist,bigScreen,showMe,startQuest,goHome,vo,sound,get armed(){return armed},enterVR,get inVR(){return inVR},judge,state,seen,visit,areasAt,healed,finale,tally,results,R,sc,cam,oc,frame,items,putNew,e2w,zoneAt,startRain,setEra,startTour,showIsle,hideIsle,setTie,get isleOn(){return isleOn},iAt,get tour(){return TR&&TR.i},spot,hAt,get rain(){return rain},set rain(v){rain=v},redraw,openItem};
})().catch(e=>{console.error(e);$('#load').hidden=true;$('#stat').textContent='The 3D map could not open in this browser.'});
}
