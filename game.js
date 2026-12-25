{
const $=s=>document.querySelector(s), rnd=(a,b)=>a+Math.random()*(b-a), pick=a=>a[Math.random()*a.length|0], clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const low=s=>s.toLowerCase(), k$=n=>n+'k', cls=(e,c,v)=>{if(e.classList.contains(c)!==!!v)e.classList.toggle(c,!!v)};
const V=(x,y,z)=>new T3.Vector3(x,y,z);

/* =================== ÂM THANH =================== */
let ac,master,nb,musT=0,musI=0;
const tone=(f,t=.1,type='triangle',v=.16,to=0,at=0)=>{if(!ac||save.mute)return;const s=ac.currentTime+at,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,s);if(to)o.frequency.exponentialRampToValueAtTime(to,s+t);g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.001,s+t);o.connect(g).connect(master);o.start(s);o.stop(s+t)};
const hiss=(t,f,v,at=0)=>{if(!ac||save.mute)return;if(!nb){nb=ac.createBuffer(1,ac.sampleRate/2,ac.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}const s=ac.currentTime+at,n=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain();n.buffer=nb;b.type='bandpass';b.frequency.value=f;g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.001,s+t);n.connect(b).connect(g).connect(master);n.start(s);n.stop(s+t)};
const sfx={
 tap:()=>tone(rnd(480,560),.09,'triangle',.22,820),un:()=>tone(520,.1,'triangle',.16,260),bread:()=>{hiss(.07,1800,.2);tone(330,.1,'triangle',.18,0,.05)},
 bad:()=>{tone(230,.13,'triangle',.2,160);tone(180,.16,'triangle',.2,120,.12)},coin:()=>[880,1175,1568].forEach((f,i)=>tone(f,.2,'triangle',.17,0,i*.07)),
 cut:()=>[0,.05,.1].forEach((t,i)=>hiss(.05,3200-i*500,.2,t)),wrap:()=>{hiss(.1,5200,.16);hiss(.13,3800,.18,.1);tone(700,.07,'square',.04,900,.2)},
 pate:()=>hiss(.26,1100,.16),trung:()=>{hiss(.35,4500,.12);tone(420,.16,'triangle',.16,900)},thit:()=>{hiss(.4,3600,.16);tone(300,.1,'triangle',.18,500)},
 ready:()=>tone(990,.18,'sine',.1),win:()=>[523,659,784,1047].forEach((f,i)=>tone(f,.3,'triangle',.2,0,i*.12)),hi:()=>[784,988].forEach((f,i)=>tone(f,.12,'sine',.12,0,i*.1)),
 boss:()=>{[0,.22,.36,.5,.74].forEach((t,i)=>{tone(130,.42,'sine',i===4?.6:.42,52,t);hiss(.06,500,.3,t)});[349,440,523,698].forEach((f,i)=>tone(f,.4,'triangle',.12,0,.74+i*.05))},
 meow(p=1){if(!ac||save.mute)return;const s=ac.currentTime,o=ac.createOscillator(),b=ac.createBiquadFilter(),g=ac.createGain();o.type='sawtooth';o.frequency.setValueAtTime(420*p,s);o.frequency.linearRampToValueAtTime(760*p,s+.12);o.frequency.linearRampToValueAtTime(430*p,s+.42);b.type='bandpass';b.Q.value=3;b.frequency.setValueAtTime(900,s);b.frequency.linearRampToValueAtTime(2100,s+.15);b.frequency.linearRampToValueAtTime(800,s+.42);g.gain.setValueAtTime(.001,s);g.gain.linearRampToValueAtTime(.2,s+.07);g.gain.linearRampToValueAtTime(.001,s+.44);o.connect(b).connect(g).connect(master);o.start(s);o.stop(s+.46)}
};
const unlock=()=>{try{if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=.8;master.connect(ac.destination)}if(ac.state!=='running')ac.resume()}catch(e){}};
// Jingle Bells rồi tới giai điệu ngũ cung, tiếng gảy kiểu đàn tranh kèm lục lạc
const TUNE=[76,0,76,0,76,0,0,0,76,0,76,0,76,0,0,0,76,0,79,0,72,0,0,74,76,0,0,0,0,0,0,0,77,0,77,0,77,0,0,77,77,0,76,0,76,0,76,76,79,0,79,0,77,0,74,0,72,0,0,0,0,0,0,0,72,0,74,77,79,0,77,74,72,0,69,72,74,0,0,0,77,0,79,81,84,0,81,79,77,79,77,74,72,0,0,0,69,0,72,74,77,0,74,72,69,67,69,72,74,0,77,0,79,81,79,77,74,0,72,74,77,0,72,0,65,0,0,0],BASS=[48,48,48,48,53,48,55,48,53,53,57,60,53,58,60,53];
const pluck=(m,v,at)=>{const f=440*2**((m-69)/12);tone(f*1.02,.55,'triangle',v,f,at);tone(f*2,.22,'sine',v*.5,0,at)};
function music(){
  if(!ac||save.mute||!save.music||!G||G.pause||ac.state!=='running'){musT=0;return}
  if(!musT)musT=ac.currentTime+.05;
  while(musT<ac.currentTime+.5){const at=musT-ac.currentTime,i=musI%128,n=TUNE[i];if(n)pluck(n,.07,at);if(i%8===0)pluck(BASS[i>>3],.1,at);if(i%8===4)pluck(BASS[i>>3]+7,.05,at);if(i%2===0)hiss(.05,7200,i%4?.05:.09,at);musI++;musT+=.175}
}
const buzz=n=>{try{navigator.vibrate&&navigator.vibrate(n)}catch(e){}};

/* =================== TIẾN TRÌNH =================== */
const KEY='banhmi-thai-an-v1', fresh=()=>({day:1,money:0,up:{},stars:{},served:0,mute:false,music:true,taught:false});
let save=fresh();const store=()=>{try{localStorage.setItem(KEY,JSON.stringify(save))}catch(e){}};
const UPS=[
 {k:'lo',n:'Lò đất của Tôm',t:'Bánh chín nhanh hơn',c:[100,200,340,520,760]},{k:'dao',n:'Dao xịn của Cherry',t:'Châm topping nhanh hơn',c:[100,190,320,500,720]},
 {k:'tra',n:'Trà đá của Xoài',t:'Khách kiên nhẫn hơn',c:[120,220,360,540,780]},{k:'loa',n:'Áo gấm của sếp',t:'Sếp ra tay sớm và lâu hơn',c:[180,340,560]},{k:'den',n:'Đèn lồng Hội An',t:'Quán đẹp hơn, thêm tiền boa',c:[140,280,460]}];
const lv=k=>save.up[k]||0, goalOf=d=>Math.min(600,Math.round((150+(d-1)*35)/10)*10);
const MENU=[
 {n:'Bánh mì chả',w:['cha','dua','ngo']},{n:'Pate chả',w:['pate','cha','chua']},{n:'Bánh mì chay',w:['dua','chua','ngo']},{n:'Pate rau ngò',w:['pate','dua','ngo']},
 {n:'Que pate',w:['pate','ngo'],l:'que'},{n:'Que chả',w:['pate','cha'],l:'que'},{n:'Thịt nướng',w:['thit','chua','ngo']},{n:'Thịt nướng đủ rau',w:['thit','dua','chua','ngo']},
 {n:'Ốp la',w:['trung','dua','ngo']},{n:'Ốp la pate',w:['pate','trung','chua']},{n:'Que Hải Phòng',w:['pate','ot'],l:'que'},{n:'Thịt nướng cay',w:['thit','chua','ngo','ot']},{n:'Thập cẩm',w:['pate','cha','thit','chua','ngo'],d:5}];
MENU.forEach(m=>m.d=Math.max(m.d||1,m.l?LOAVES[m.l].d:1,...m.w.map(k=>TOP[k].d)));

/* =================== SÂN KHẤU =================== */
let R;const cv=$('#view'),sc=new T3.Scene(),cam=new T3.PerspectiveCamera(38,1,.5,60);
try{R=new T3.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'})}catch(e){$('#fade').textContent='Máy này chưa bật được đồ hoạ 3D (WebGL). Bạn thử mở bằng Chrome hoặc Safari mới hơn nhé.';throw e}
R.shadowMap.enabled=true;R.shadowMap.type=T3.PCFSoftShadowMap;
const hemi=new T3.HemisphereLight('#ffffff','#f7d3c8',2.15),sun=new T3.DirectionalLight('#fff0dc',1.45);
sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:1,far:30});sun.shadow.normalBias=.04;sun.shadow.radius=4;
sc.add(hemi,sun,sun.target);

/* ảnh nhỏ của topping/bánh chụp từ chính mô hình 3D */
const IMG={};
function trim(){ // cắt sát hình để ảnh nhỏ vẫn rõ
  const n=cv.width,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(cv,0,0);const d=x.getImageData(0,0,n,n).data;let a=n,b=n,e=0,f=0;
  for(let i=0;i<n*n;i++)if(d[i*4+3]>20){const u=i%n,v=i/n|0;a=Math.min(a,u);e=Math.max(e,u);b=Math.min(b,v);f=Math.max(f,v)}
  const o=document.createElement('canvas');o.width=e-a+1;o.height=f-b+1;o.getContext('2d').drawImage(c,-a,-b);return o.toDataURL()}
function shoot(obj,dir=[0,1.1,1],pad=1.05,ty=0){
  const s=new T3.Scene();s.add(new T3.HemisphereLight('#ffffff','#f7d3c8',2.2));const l=new T3.DirectionalLight('#fff',1.3);l.position.set(-2,4,3);s.add(l,obj);
  const b=new T3.Box3().setFromObject(obj),c=b.getCenter(V()),r=b.getSize(V()).length()/2*pad,cm=new T3.OrthographicCamera(-r,r,r,-r,.01,50);c.y+=ty;
  cm.position.copy(c).add(V(...dir).normalize().multiplyScalar(10));cm.lookAt(c);R.render(s,cm);s.remove(obj);return trim();
}
function icons(){
  R.setPixelRatio(1);R.setSize(160,160,false);R.setClearColor(0,0);R.shadowMap.enabled=false;
  for(const k of TK)IMG[k]=shoot(heapMesh(k),[0,1.3,1],.7);
  for(const k of LK)IMG[k]=shoot(loafAdd(new Mk(),k).mesh(),[0,1.1,1],.8);
  const b=makeBoss();IMG.boss=shoot(b,[0,.12,1],.62,.36);
  IMG.xoai=shoot(makeXoai(),[.1,.15,1],.86);R.shadowMap.enabled=true;
}

/* ---- cảnh cố định ---- */
const front=grp('front'),back=grp('back'),lights=grp('lights'),play=grp('play'),staff=grp('staff');sc.add(front,back,lights,play,staff);
let signTex;
function drawSign(){
  const c=document.createElement('canvas');c.width=1024;c.height=300;const x=c.getContext('2d');x.fillStyle='#e0473f';x.fillRect(0,0,1024,300);x.strokeStyle='#ffe9b8';x.lineWidth=12;x.strokeRect(20,20,984,260);x.fillStyle='#fff6dc';x.textAlign='center';x.textBaseline='middle';x.font='150px Lobster, "Baloo 2", cursive';x.fillText('Bánh mì Thái An',512,154,930);
  if(!signTex){signTex=new T3.CanvasTexture(c);signTex.colorSpace=T3.SRGBColorSpace;signTex.anisotropy=4}else{signTex.image=c;signTex.needsUpdate=true}return signTex}
function world(){
  const g=new Mk();
  g.add(new T3.CircleGeometry(16,48),(x,y)=>C((Math.floor(x*1.1+50)+Math.floor(y*1.1+50))%2?'#f6f9ff':'#eef3fd'),mt(0,0,-3,1,1,1,-PI/2)); // sân gạch
  const gm=g.mesh('ground');gm.castShadow=false;sc.add(gm);
  // quầy ngoài + mái ngói + cột
  const s=new Mk();
  s.add(rbox(5.6,.86,.6,.06),(x,y)=>C(Math.floor((x+3)*3.4)%2?'#8ecdb9':'#9dd8c5'),mt(0,.43,-1.75)).add(rbox(5.9,.1,.84,.045),'#fff1da',mt(0,.9,-1.75));
  for(const x of[-2.72,2.72])s.add(cyl(.5,.5,14),'#d9705a',mt(x,1.6,-1.75,.17,3.2,.17)).add(cyl(.5,.5,14),'#ffffff',mt(x,.09,-1.75,.32,.18,.32));
  s.add(rbox(5.9,.13,.13,.03),'#d9705a',mt(0,3.02,-1.75));
  const rf=tileRoof(6.2,.72,.5,3.1,-1.75).mesh('roof');rf.castShadow=false;sc.add(rf);sc.add(...fairy(6,3.02,-2.62),...fairy(6,3.02,-.9));
  sc.add(s.mesh('stall'));
  const sg=new T3.Mesh(new T3.PlaneGeometry(3.3,.97),new T3.MeshStandardMaterial({map:drawSign(),roughness:.5}));sg.rotation.y=PI;sg.position.set(0,3.62,-2.6);
  const bd=new Mk().add(rbox(3.42,1.08,.08,.04),'#ffffff',mt(0,3.62,-2.55)).mesh();front.add(sg,bd);
  // dãy phố bên kia đường, chỉ hiện khi đứng trong quầy
  const h=new Mk();[[-6.6,'#ffd98f',3.3],[-3.9,'#ffe6b0',2.6],[-1.2,'#ffcf9a',3.4],[1.5,'#fff0d0',2.7],[4.2,'#ffd98f',3.3],[6.9,'#ffe6b0',2.6]].forEach(([x,c,y],i)=>house(h,x,-9.4,2.5,y,c,i%2?'#8fd0c0':'#9fc9e8'));back.add(h.mesh());
  [[-6.6,3.3],[-3.9,2.6],[-1.2,3.4],[1.5,2.7],[4.2,3.3],[6.9,2.6]].forEach(([x,y])=>{const m=tileRoof(2.7,1,.7,y,-9.4,'#e88f78','#df8069').mesh();m.castShadow=false;back.add(m)});
  // tường sau bếp, chỉ hiện ở màn hình đầu
  const w=new Mk();w.add(rbox(7.4,4,.2,.04),'#ffe0a3',mt(0,2,3.2)).add(rbox(7.4,.8,.24,.04),'#9dd8c5',mt(0,.4,3.18));
  for(const x of[-2.1,2.1])w.add(rbox(1.2,1.5,.1,.03),(a,b)=>C(Math.sin(b*34)>0?'#8fd0c0':'#74bba9'),mt(x,2.1,3.06)).add(rbox(1.36,.1,.14,.03),'#ffffff',mt(x,1.3,3.05));front.add(w.mesh());
  // chậu tre hai bên quán
  for(const x of[-3.3,3.3]){const p=new Mk().add(lathe([[0,0],[.2,0],[.3,.3],[.33,.42],[.28,.42],[.25,.3],[0,.3]]),'#ef8a72',mt(x,0,-2));for(let i=0;i<11;i++){const a=i*2.4;p.add(LEAF,i%2?'#7cc68a':'#63b57a',mt(x+Math.cos(a)*.24,.72+(i%4)*.17,-2+Math.sin(a)*.22,.09,.3,.05,Math.sin(a)*.6,a,-Math.cos(a)*.6))}sc.add(p.mesh())}
  // Giáng sinh: cây thông, quà, người tuyết đội nón lá, tuyết rơi
  for(const[x,s]of[[-1.95,1.0],[1.95,1.0]]){const t=tree();t.position.set(x,0,-2.5);t.scale.setScalar(s);front.add(t);front.userData.t=(front.userData.t||[]).concat(t)}
  const gf=new Mk();gift(gf,-.95,0,-3.9,.34,'#ff9fbb','#ffffff',.3);gift(gf,.95,0,-3.95,.3,'#8ecdb9','#ffffff',-.2);gift(gf,1.25,0,-3.75,.22,'#ffd76a','#f0584e',.4);const gm2=gf.mesh();front.add(gm2);front.userData.t.push(gm2);
  const t2=tree();t2.position.set(2.7,0,-5);t2.scale.setScalar(1.15);back.add(t2);const sm2=snowman();sm2.position.set(-.05,0,-5.3);back.add(sm2);
}
const flakes=(()=>{const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d'),q=x.createRadialGradient(16,16,2,16,16,15);q.addColorStop(0,'#fff');q.addColorStop(.6,'rgba(255,255,255,.9)');q.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=q;x.fillRect(0,0,32,32);
  const N=130,p=new Float32Array(N*3);for(let i=0;i<N;i++){p[i*3]=rnd(-6,6);p[i*3+1]=rnd(0,8);p[i*3+2]=rnd(-9,-2.4)}const ge=new T3.BufferGeometry();ge.setAttribute('position',new T3.BufferAttribute(p,3));const o=new T3.Points(ge,new T3.PointsMaterial({size:.13,map:new T3.CanvasTexture(c),transparent:true,depthWrite:false}));o.frustumCulled=false;sc.add(o);return o})();
function snow(dt,t){const a=flakes.geometry.attributes.position,p=a.array;for(let i=0;i<p.length;i+=3){p[i+1]-=dt*(.45+(i%7)*.06);p[i]+=Math.sin(t+i)*dt*.2;if(p[i+1]<0)p[i+1]=8}a.needsUpdate=true;const w=Math.sin(t*2.4)*.5+.5;GLOW[0].color.setScalar(.72+.28*w);GLOW[1].color.setScalar(1-.28*w)}
function lanterns(){lights.clear();const n=2+lv('den')*2;for(let i=0;i<n;i++){const m=LANT(['#e5392f','#f08a24','#e5392f','#2f9f8c'][i%4]),side=i%2?1:-1,x=side*(2.35-(i>>1)*.42);m.position.set(x,3,-2.35);m.scale.setScalar(.95);lights.add(m)}}

/* ---- nhân vật quán ---- */
const vy=makeVy(),tom=makeTom(),cherry=makeCherry(),xoaiM=makeXoai(),boss=makeBoss();
[vy,tom,cherry,xoaiM,boss].forEach((c,i)=>{c.userData.ph=i*1.7;staff.add(c)});boss.visible=false;

/* ---- bố cục: dọc (điện thoại) và ngang ---- */
let wide=false,W=1,H=1,mode='home',L={},ease=1;
const camA={p:V(),t:V()},camB={p:V(),t:V()};
const table=grp('table');play.add(table);
const trays={},baskets={},spots=[]; // spots: điểm chạm được
function layout(){
  W=innerWidth;H=innerHeight;const a=W/H;wide=a>1;cam.aspect=a;cam.fov=wide?32:38;cam.updateProjectionMatrix();
  R.setPixelRatio(Math.min(devicePixelRatio||1,2)*qual);R.setSize(W,H,false);
  L.board=V(0,.86,wide?.66:.78);L.cust=wide?[-1.05,.45,1.95]:[-.62,.6,1.82];L.custZ=-2.75;
  const th=Math.tan(cam.fov*PI/360);
  // camera chơi: đứng trong bếp nhìn ra phố
  const need=wide?Math.max(4.05/(th*a),9.2):Math.max(1.86/(th*a),9.6),pit=wide?.6:.66;
  camB.t.set(0,wide?1.2:.92,wide?-.35:.05);const f=need+(wide?1.2:1.75);camB.p.set(0,camB.t.y+Math.sin(pit)*f,camB.t.z+Math.cos(pit)*f);
  // camera đầu game: đứng ngoài phố nhìn vào quán
  const d=Math.max((wide?4.9:2.05)/(th*a),wide?8.7:9),ox=wide?-1.75:0;camA.t.set(ox,wide?1.95:1.35,-1.9);camA.p.set(ox,wide?2.5:2.0,-1.9-d);
  buildTable();placeStaff();if(mode!=='fly')setCam(mode==='play'?1:0);
}
function buildTable(){
  table.clear();spots.length=0;for(const o of[trays,baskets])for(const k in o)delete o[k];
  const open=TK.filter(k=>TOP[k].d<=(G?G.d:save.day)),lo=LK.filter(k=>LOAVES[k].d<=(G?G.d:save.day)),k=new Mk(),w=wide?8.4:4.3,z0=.28,z1=wide?2.12:5.2;
  k.add(rbox(w,.09,z1-z0,.04),(x)=>C(Math.floor((x+6)*2.2)%2?'#f9d9b0':'#f5d0a2'),mt(0,.76,(z0+z1)/2)).add(rbox(w-.14,.7,z1-z0-.14,.04),'#8ecdb9',mt(0,.38,(z0+z1)/2));
  k.add(rbox(2.0,.07,.74,.035),'#e6ae78',mt(0,.83,L.board.z)).add(rbox(1.9,.02,.64,.008),'#efbd8a',mt(0,.865,L.board.z));
  table.add(k.mesh('table'));
  const put=(arr,z,gap)=>arr.map((_,i)=>[(i-(arr.length-1)/2)*gap,z]);
  const lp=wide?lo.map((_,i)=>[[-1.75,-2.75,-3.6][i]-.05,.72]):put(lo,1.52,1.14);
  lo.forEach((t,i)=>{const g=grp('bk',lp[i][0],.8,lp[i][1],basketMesh());g.scale.setScalar(wide?.8:1);table.add(g);baskets[t]={g,m:[]};for(let j=0;j<4;j++){const m=memo('lm'+t,()=>loafAdd(new Mk(),t).mesh()).clone();m.scale.setScalar(.52);m.position.set((j%2-.5)*.04,.2+(j>>1)*.15,(j%2-.5)*.26);m.rotation.y=(j%2-.5)*.12;g.add(m);baskets[t].m.push(m)}spots.push({type:'loaf',k:t,p:V(lp[i][0],.95,lp[i][1]),r:.5})});
  const rows=wide?[open]:open.length>5?[open.slice(0,4),open.slice(4)]:open.length===5?[open.slice(0,3),open.slice(3)]:[open];
  rows.forEach((row,ri)=>{const gap=wide?.98:rows.length>1&&open.length<=6?1.02:.86;put(row,(wide?1.62:2.3)+ri*.86,gap).forEach(([x,z],i)=>{const id=row[i],g=grp('tr',x,.8,z,bowlMesh()),h=memo('hp'+id,()=>heapMesh(id)).clone();h.position.y=.1;g.scale.setScalar(1.08);g.add(h);table.add(g);trays[id]={g,h};spots.push({type:'top',k:id,p:V(x,.98,z),r:.44})})});
  spots.push({type:'board',p:L.board.clone(),r:.75});
  if(G){TK.forEach(drawStock);drawLoaves()}
}
function placeStaff(){
  const s=wide?1.55:1.22;
  if(mode==='home'){ // cả nhà đứng trước quầy đón khách
    const g=wide?1.15:.94;[[boss,0,.93,-1.7,.98],[vy,-g*.52,0,-2.75,1.02],[xoaiM,g*.62,0,-2.85,1],[tom,-g*1.42,0,-2.95,.98],[cherry,g*1.45,0,-3.0,.92]].forEach(([c,x,y,z,k])=>{c.visible=true;c.position.set(x,y,z);c.rotation.set(0,PI,0);c.scale.setScalar(k*(c===boss?1.12:c===xoaiM?.88:1))});
  }else{boss.visible=false;vy.scale.setScalar(1.05);
    [[vy,0,.12,-.42],[tom,-s,.3,-.4],[cherry,s,.3,-.4],[xoaiM,wide?-2.5:-1.72,.42,L.custZ+.1]].forEach(([c,x,y,z])=>{c.position.set(x,y,z);c.rotation.set(0,0,0)});tom.scale.setScalar(.98);cherry.scale.setScalar(.95);xoaiM.scale.setScalar(.86)}
}
/* đường bay: từ phố, vòng qua hông mái, vào trong quầy */
const vP=V(),vT=V();
function setCam(e){
  const s=e*e*(3-2*e);if(e<=0){cam.position.copy(camA.p);vT.copy(camA.t)}else if(e>=1){cam.position.copy(camB.p);vT.copy(camB.t)}
  else{const th=PI*(1-s),ra=Math.abs(camA.p.z),rb=Math.hypot(camB.p.x,camB.p.z),r=ra+(rb-ra)*s;cam.position.set(Math.sin(th)*r*.9,camA.p.y+(camB.p.y-camA.p.y)*Math.min(1,s*1.35)+Math.sin(s*PI)*1.2,Math.cos(th)*r);vT.lerpVectors(camA.t,camB.t,s)}
  cam.lookAt(vT);const inside=cam.position.z>-1;for(const w of front.children)w.visible=!inside;back.visible=e>.45;play.visible=e>.25;
  sun.position.set(-4,9,inside?6:-9);cam.updateMatrixWorld();
}
function flyIn(done){mode='fly';let t=0;hops.push(d=>{t+=d/1.7;if(t>.42&&mode!=='play'&&!placed){placed=1;mode='play';placeStaff();mode='fly'}setCam(Math.min(1,t));if(t>=1){mode='play';setCam(1);done();return true}});let placed=0}

/* =================== CHUYỂN ĐỘNG =================== */
const hops=[]; // hàm trả về true là xong
const tw=(d,f,done,wait=0)=>{let t=-wait;hops.push(dt=>{t+=dt;if(t<0)return;const k=Math.min(1,t/d);f(k);if(k>=1){done&&done();return true}})};
const pop3=(o,s=1)=>tw(.24,k=>{const e=1+Math.sin(k*PI*2)*.12*(1-k);o.scale.set(s*(2-e),s*e,s*(2-e))},()=>o.scale.setScalar(s));
const arc=(o,a,b,d,h,done)=>tw(d,k=>{o.position.lerpVectors(a,b,k);o.position.y+=Math.sin(k*PI)*h},done);
function idle(c,t,amp=1){
  const p=c.userData.ph||0,b=c.getObjectByName('body'),h=c.getObjectByName('head'),tl=c.getObjectByName('tail');
  const s=Math.sin(t*2.6+p);b.scale.y=1+s*.035*amp;h.position.y=(c.userData.hy??=h.position.y)+s*.022*amp;h.rotation.x=mode==='home'?0:c===boss?-.1:-.24;h.rotation.z=Math.sin(t*1.3+p)*.085*amp;h.rotation.y=Math.sin(t*.8+p*2)*.12*amp;
  if(tl)tl.rotation.z=Math.sin(t*2.1+p)*.28;
  const w=((t+p*1.9)%3.4)<.11?.08:1;for(const n of['eyeL','eyeR'])c.getObjectByName(n).scale.y=w;
}
const _p=V();const proj=(x,y,z)=>{_p.set(x,y,z).project(cam);return[(_p.x+1)/2*W,(1-_p.y)/2*H]};
const pxr=(p,r)=>r*H/(2*Math.tan(cam.fov*PI/360)*cam.position.distanceTo(p)); // bán kính thế giới -> pixel
const lay=$('#lay'),at2=(e,x,y)=>e.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
function word(t,p,c='pop'){const e=document.createElement('div');e.className=c;e.textContent=t;lay.append(e);const[x,y]=proj(p.x,p.y,p.z),q=`translate(${clamp(x,60,W-60)}px,`;e.animate(c==='pop'?[{transform:q+`${y}px) translate(-50%,-50%) scale(.4)`},{transform:q+`${y-26}px) translate(-50%,-50%) scale(1.15)`,offset:.2},{transform:q+`${y-70}px) translate(-50%,-50%)`,opacity:0}]:[{transform:q+`${y}px) translate(-50%,-100%) scale(.5)`,opacity:0},{transform:q+`${y}px) translate(-50%,-100%)`,opacity:1,offset:.12},{transform:q+`${y}px) translate(-50%,-100%)`,opacity:1,offset:.85},{transform:q+`${y}px) translate(-50%,-100%)`,opacity:0}],{duration:c==='pop'?1000:1500}).onfinish=()=>e.remove()}
/* hạt bay: dùng chung một nhóm lưới có sẵn */
const heartG=new Mk().add(ball(12,8),'#ff5d7d',mt(-.03,.02,0,.048,.048,.03)).add(ball(12,8),'#ff5d7d',mt(.03,.02,0,.048,.048,.03)).add(cyl(0,1,4),'#ff5d7d',mt(0,-.03,0,.066,.085,.034,PI)).mesh(),coinG=new Mk().add(cyl(),GOLD,mt(0,0,0,.075,.02,.075,PI/2)).add(cyl(),'#d99412',mt(0,0,0,.045,.028,.045,PI/2)).mesh();
const bits=Array.from({length:28},(_,i)=>{const m=(i%2?heartG:coinG).clone();m.castShadow=false;m.visible=false;sc.add(m);return m});
function burst(p,heart,n=7){let c=0;for(const m of bits){if(m.visible||(m.geometry===heartG.geometry)!==heart)continue;if(c++>=n)break;const a=rnd(0,6.28),v=rnd(.4,1),x=Math.cos(a)*v,z=Math.sin(a)*v*.6,u=rnd(1.4,2.4);m.visible=true;const r=rnd(-6,6);tw(rnd(.6,.9),k=>{m.position.set(p.x+x*k,p.y+u*k-2.6*k*k,p.z+z*k);m.rotation.y=r*k;m.scale.setScalar(1.3*(1-k*k*.8))},()=>m.visible=false)}}

/* =================== VÁN CHƠI =================== */
let G=null,san=grp('san'),busy=0,toastT=0,hintP=null;play.add(san);
const toast=(t,ms=1900)=>{const e=$('#toast');if(e.textContent!==t)e.textContent=t;e.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('on'),ms)};
const newB=()=>({bread:null,cut:false,wrap:false,items:[]});
function startDay(){
  clearCust();const d=save.day,open=TK.filter(k=>TOP[k].d<=d),cap=6+lv('dao'),lo=LK.filter(k=>LOAVES[k].d<=d);
  G={d,goal:goalOf(d),cash:0,time:75,open,cap,stock:Object.fromEntries(open.map(k=>[k,cap])),loaves:lo,bread:Object.fromEntries(lo.map(k=>[k,3+(lv('lo')>2)])),breadCap:3+(lv('lo')>2),bakeK:null,bake:0,bakeT:2.3*.84**lv('lo'),tomCd:0,
    fill:null,fillP:0,fillT:1.8*.82**lv('dao'),cherryCd:0,b:newB(),cust:[null,null,null],next:.3,combo:0,best:0,served:0,lost:0,xoaiCd:0,power:0,boss:0,pause:true,vip:rnd(20,45),vipIn:false,tut:!save.taught,spawned:0,menu:MENU.filter(m=>m.d<=d),n:0};
  $('#over').hidden=true;$('#home').hidden=true;tags(false);lanterns();
  const go=()=>{G.pause=false;$('#hud').hidden=false;$('#boss').hidden=false;hud();redraw();toast(G.tut?'Khách tới kìa!':'Mở hàng rồi!')};
  if(mode==='home'){mode='play';layoutKeep();mode='home';flyIn(go)}else{mode='play';layout();go()}
}
const layoutKeep=()=>{const m=mode;buildTable();placeStaffHome();mode=m};
const placeStaffHome=()=>{const m=mode;mode='home';placeStaff();mode=m};
function hud(){
  $('#cash').textContent=k$(G.cash);$('#goal').textContent='/ '+k$(G.goal);$('#money i').style.transform=`scaleX(${Math.min(1,G.cash/G.goal)})`;
  const f=G.power>=1&&G.boss<=0;$('#boss').style.setProperty('--p',(G.boss>0?G.boss/bossT():G.power)*100+'%');cls($('#boss'),'full',f);
}
const bossT=()=>8+lv('loa')*2;
function drawStock(k){const t=trays[k];if(!t||!G)return;const r=G.stock[k]/G.cap;t.h.visible=r>0;t.h.scale.set(.6+.4*r,.45+.55*r,.6+.4*r)}
function drawLoaves(){for(const t in baskets)baskets[t].m.forEach((m,i)=>m.visible=i<G.bread[t])}

/* ổ bánh trên thớt: mở ra như quyển sách để thấy nhân */
function redraw(fx){
  san.clear();const b=G.b;san.position.copy(L.board);san.position.y+=.02;san.rotation.set(0,0,0);san.scale.setScalar(1);
  if(b.bread){
    const o=LOAVES[b.bread];
    if(b.wrap)san.add(memo('w'+b.bread,()=>wrapMesh(b.bread)).clone());
    else if(!b.cut){const m=memo('lm'+b.bread,()=>loafAdd(new Mk(),b.bread).mesh()).clone();m.position.y=.17;san.add(m)}
    else{
      const lo=memo('lb'+b.bread,()=>loafAdd(new Mk(),b.bread,-1).mesh()).clone(),hi=memo('lh'+b.bread,()=>loafAdd(new Mk(),b.bread,1).mesh()).clone(),z=.27*o.h;
      lo.position.set(0,.2,.1);const hin=grp('lid',0,.23,.1-z*.9,hi);hi.position.set(0,0,z*.9);san.add(lo,hin);
      const open=-2.62;if(fx==='cut')tw(.24,k=>hin.rotation.x=open*k);else hin.rotation.x=open;
      b.items.forEach((k,i)=>{const m=memo('ly'+k,()=>layerMesh(k)).clone();m.scale.set(o.l,1,.55+.45*o.h);const y=.21+i*.035;m.position.set(0,y,.1);san.add(m);if(fx===k)dropIn(k,m,y)});
    }
    if(fx==='bread'||fx==='wrap')pop3(san);
  }
  marks();ui();
}
// mỗi loại topping vào bánh một kiểu
function dropIn(k,m,y){
  const sx=m.scale.x,z=m.scale.z;
  if(k==='pate')tw(.3,t=>{m.scale.x=sx*Math.max(.05,t);m.position.x=-.5*(1-t)});           // phết từ trái sang phải
  else if(k==='trung')tw(.34,t=>{m.position.y=y+Math.sin(t*PI)*.7;m.rotation.x=-6.28*t});    // lật trứng
  else if(k==='chua'||k==='ngo'||k==='ot')tw(.28,t=>{m.position.y=y+(1-t*t)*.8;m.scale.set(sx*(.35+.65*t),1+(1-t)*5,z*(.5+.5*t));m.rotation.y=(1-t)*1.6}); // rắc
  else tw(.24,t=>{m.position.y=y+(1-t*t)*.7;m.rotation.z=(1-t)*.5},()=>pop3(san));          // xếp lát
}
const match=(b,c)=>b.bread===c.loaf&&b.cut&&b.items.length===c.want.length&&c.want.every(k=>b.items.includes(k));
function marks(){for(const c of G.cust)if(c){c.want.forEach((k,i)=>cls(c.ic[i],'ok',G.b.items.includes(k)));cls(c.br,'ok',G.b.bread===c.loaf);cls(c.bub,'ready',match(G.b,c))}}
function ui(){
  const b=G.b,a=$('#act'),t=!b.bread||mode!=='play'?'':!b.cut?'Rạch bánh':b.wrap?'':b.items.length?'Gói bánh':'';a.hidden=!t;$('#undo').hidden=!b.bread||mode!=='play';if(t&&a.textContent!==t)a.textContent=t;
  if(t){const[x,y]=wide?proj(3.05,.45,2.15):proj(0,.85,3.98);a.style.transform=`translate(${Math.min(x,W-80)}px,${Math.min(y,H-(wide?34:80))}px) translate(-50%,-50%)`}
  const[u,v]=proj(L.board.x+1.0,L.board.y+.05,L.board.z-.1);$('#undo').style.transform=`translate(${Math.min(u,W-28)}px,${v}px) translate(-50%,-50%)`;
}

/* ---- khách ---- */
const stockLook={};const look=(kind,i)=>{const id=kind+i,g=stockLook[id]||(stockLook[id]=kind==='santa'?LOOKS.santa():LOOKS[kind][i]());const c=g.clone();c.userData={ph:rnd(0,6)};return[c,id]};
function clearCust(){if(G)G.cust.forEach(c=>c&&(sc.remove(c.m),c.bub.remove()));[...lay.querySelectorAll('.bub,.pop,.say')].forEach(e=>e.remove());hintP=null;ring(null)}
function spawn(i){
  const vip=!G.vipIn&&!G.tut&&75-G.time>G.vip,isCat=vip||Math.random()<.5,kind=vip?'santa':isCat?'cats':'people',n=vip?0:Math.random()*LOOKS[kind].length|0;
  if(!vip&&G.cust.some(c=>c&&c.id===kind+n))return spawn(i);if(vip)G.vipIn=true;
  const[m,id]=look(kind,n),z=L.custZ,s=isCat?1.02:.98;m.scale.setScalar(s);
  let mn=vip?{w:['cha','chua','ngo'],l:'gion',n:'Khách quen'}:G.tut&&!G.spawned?MENU[1]:null;
  if(!mn){const hot=G.menu.filter(m=>m.d>=G.d-1);mn=pick(hot.length&&Math.random()<.4?hot:G.menu)}
  const want=[...mn.w].sort((a,b)=>TK.indexOf(a)-TK.indexOf(b)),loaf=mn.l||pick(G.loaves.filter(k=>k!=='que'));G.spawned++;
  const pat=Math.max(20,35-G.d*1.1)*(1+.08*lv('tra'))+want.length*1.3;
  const e=document.createElement('div');e.className='bub';e.style.visibility='hidden';e.innerHTML=`<span class="bread"><img src="${IMG[loaf]}" alt="${LOAVES[loaf].n}"></span><div class="it">${want.map(k=>`<span><img src="${IMG[k]}" alt="${TOP[k].n}"></span>`).join('')}</div><div class="bar"><i></i></div>`;lay.append(e);
  const c={id,m,cat:isCat,vip,want,loaf,name:mn.n,pat,left:pat,bub:e,br:e.firstChild,ic:[...e.querySelectorAll('.it span')],bar:e.querySelector('.bar i'),x:L.cust[i],i,on:false,mood:'happy',gone:false};
  e.firstChild.style.borderRadius='9px';G.cust[i]=c;setMood(m,'happy');m.position.set(7,.05,z-.9);m.rotation.y=-PI/2;sc.add(m);marks();
  tw(1.0,k=>{m.position.x=7+(c.x-7)*k;m.position.y=.05+Math.abs(Math.sin(k*PI*5))*.14;if(k>.8){const q=(k-.8)*5;m.position.z=z-.9*(1-q);m.rotation.y=-PI/2*(1-q)}},()=>{m.position.set(c.x,c.cat?.3:.05,z);m.rotation.y=0;c.on=true;e.style.visibility='';placeBub(c)});
  if(isCat)sfx.meow(rnd(.85,1.35));else sfx.hi();
  const hello=vip?'Khách quen tới!':isCat?pick(['Chào bạn mèo!','Meo meo!','Mèo xinh quá!']):pick(['Em chào ạ!','Mời cô chú!','Ăn gì ạ?']);word(hello,V(xoaiM.position.x+.15,2.0,xoaiM.position.z),'say');
  if(vip)toast('“Thúi ơi thúi, bánh mì cs rau ko? Mih thít ăng chả”',3600);
}
function placeBub(c){const[x,y]=proj(c.m.position.x,c.cat?1.98:1.88,c.m.position.z);const w=c.bub.offsetWidth/2+3;at2(c.bub,clamp(x,w,W-w)-w+3,Math.max(4,y-c.bub.offsetHeight-6))}
const mood=(c,m)=>{if(c.mood!==m){c.mood=m;setMood(c.m,m)}};
function leave(c,happy){
  c.gone=true;G.cust[c.i]=null;c.bub.remove();G.next=Math.max(G.next,Math.max(.5,1.9-G.d*.15));const m=c.m,z=m.position.z,y=m.position.y;
  if(happy)tw(.45,k=>m.position.y=y+Math.abs(Math.sin(k*PI*2))*.2);
  tw(.9,k=>{m.rotation.y=-PI/2*Math.min(1,k*4);m.position.set(c.x-(c.x+7)*k,y*(1-k)+Math.abs(Math.sin(k*PI*5))*.12,z-Math.min(1,k*3)*.95)},()=>sc.remove(m),happy?.6:0);
}

/* ---- thao tác ---- */
const reach=(x)=>{const a=vy.getObjectByName(x<vy.position.x?'armL':'armR'),v0=vy.position.x,v1=clamp(x*.28,-.32,.32);tw(.26,k=>{vy.position.x=v0+(v1-v0)*k;a.rotation.x=-Math.sin(k*PI)*1.7},()=>a.rotation.x=0)};
const shake=o=>{const x=o.position.x;tw(.26,k=>o.position.x=x+Math.sin(k*PI*6)*.06*(1-k),()=>o.position.x=x)};
const no=(o,t)=>{sfx.bad();o&&!o.userData.sh&&(o.userData.sh=1,shake(o),setTimeout(()=>o.userData.sh=0,320));if(t)toast(t)};
function takeBread(t){
  const b=G.b,g=baskets[t].g;
  if(b.bread&&(b.cut||b.bread===t))return no(san,b.cut?'Làm xong ổ này đã nhé':'Bánh ở trên thớt rồi, rạch thôi!');
  if(!G.bread[t])return no(g,'Tôm đang nướng, đợi xíu nha');
  if(b.bread)G.bread[b.bread]++;G.bread[t]--;G.b=newB();G.b.bread=t;sfx.bread();buzz(8);drawLoaves();reach(g.position.x);redraw('bread');
}
function workBoard(){
  const b=G.b;if(!b.bread)return no(null,'Lấy bánh trước đã nhé');
  if(!b.cut){b.cut=true;sfx.cut();buzz(14);const kn=memo('knife',()=>new Mk().add(rbox(.62,.13,.02,.009),'#e8eef0',mt(.2,0,0)).add(rbox(.3,.09,.06,.028),'#6b3a1e',mt(-.25,.01,0)).mesh()).clone();sc.add(kn);tw(.22,k=>{kn.position.set(-.8+1.5*k,1.2-Math.sin(k*PI)*.08,L.board.z+.22);kn.rotation.set(PI/2-.3,0,Math.sin(k*12)*.08)},()=>sc.remove(kn));redraw('cut');return}
  if(!b.items.length)return no(null,'Cho topping vào đã nhé');
  b.wrap=!b.wrap;b.wrap?sfx.wrap():sfx.un();buzz(12);redraw('wrap');toast(b.wrap?'Gói xong, đưa cho khách nào!':'Mở gói ra sửa lại nhé');
}
function addTop(k,drag){
  const b=G.b,t=trays[k];
  if(!b.bread||!b.cut||b.wrap)return no(b.bread?san:t.g,!b.bread?'Lấy bánh mì trước đã nhé':!b.cut?'Rạch bánh ra đã nhé':'Bánh gói rồi, chạm vào bánh để mở ra');
  const j=b.items.indexOf(k);if(j>=0){if(drag)return;b.items.splice(j,1);G.stock[k]=Math.min(G.cap,G.stock[k]+1);sfx.un();drawStock(k);redraw();return}
  if(!G.stock[k]){if(G.fill!==k){G.fill=k;G.fillP=0}return no(t.g,'Cherry đang châm thêm '+low(TOP[k].n))}
  G.stock[k]--;b.items.push(k);(sfx[k]||sfx.tap)();buzz(8);drawStock(k);pop3(t.g,1.08);reach(t.g.position.x);redraw(k);
  if(!G.tut)toast(TOP[k].n,700);if(G.cust.some(c=>c&&match(b,c)))sfx.ready();
}
function serve(i){
  const c=G.cust[i],b=G.b;if(!c||!c.on)return;
  if(!b.bread){toast(c.name+' với '+low(LOAVES[c.loaf].n));sfx.tap();return}
  if(!match(b,c)){
    if(b.bread!==c.loaf)return no(c.m,'Khách muốn '+low(LOAVES[c.loaf].n));const miss=c.want.filter(k=>!b.items.includes(k)),ex=b.items.filter(k=>!c.want.includes(k));
    return no(c.m,[miss.length?'Thiếu '+miss.map(k=>low(TOP[k].n)).join(', '):'',ex.length?'Dư '+ex.map(k=>low(TOP[k].n)).join(', '):''].filter(Boolean).join('. '))}
  if(!b.wrap)return no(san,'Gói bánh lại đã nhé');
  const r=c.left/c.pat,w=memo('w'+b.bread,()=>wrapMesh(b.bread)).clone(),to=V(c.x,1.05,c.m.position.z+.4);sc.add(w);
  arc(w,san.position.clone(),to,.34,.9,()=>sc.remove(w));tw(.34,k=>w.rotation.y=k*6.28);tw(.5,k=>vy.rotation.y=k*2*PI,()=>vy.rotation.y=0);
  G.combo++;G.best=Math.max(G.best,G.combo);G.served++;save.served++;
  const price=LOAVES[c.loaf].p+c.want.reduce((s,k)=>s+TOP[k].p,0),tip=Math.round(price*.4*r*(1+.15*lv('den'))*(1+Math.min(G.combo-1,10)*.1)),gain=Math.round((price+tip)*(c.vip?1.5:1)*(G.boss>0?2:1));
  G.cash+=gain;if(G.boss<=0)G.power=Math.min(1,G.power+(r>.5?.125:.09)*(1+.2*lv('loa')));G.b=newB();c.on=false;mood(c,'love');leave(c,true);redraw();
  tw(.34,()=>{},()=>{sfx.coin();if(c.cat)sfx.meow(1.3);const p=V(c.x,1.7,c.m.position.z);word('+'+k$(gain),p);burst(p,c.cat||c.vip);hud()});buzz([10,30,14]);
  toast(c.vip?'“Ngon xỉu thúi ơi!”':G.combo>2?G.combo+' khách vui liên tiếp!':pick(['Ngon quá trời!','Mai ghé nữa nha!','Bánh giòn rụm!']));
  if(G.power>=1&&G.boss<=0)toast('Sếp Thái An sẵn sàng! Chạm vào hình sếp',2600);
  if(G.tut&&G.served>=2){G.tut=false;save.taught=true;store();ring(null)}
}
function trash(){const b=G.b;if(!b.bread)return;b.items.forEach(k=>{G.stock[k]=Math.min(G.cap,G.stock[k]+1);drawStock(k)});if(!b.cut)G.bread[b.bread]++;G.b=newB();sfx.un();drawLoaves();redraw()}
const jump=c=>{const y=c.position.y;if(c.userData.j)return;c.userData.j=1;tw(.4,k=>c.position.y=y+Math.sin(k*PI)*.28,()=>{c.position.y=y;c.userData.j=0})};
const joy=(c,ms=900)=>{setMood(c,'love');setTimeout(()=>setMood(c,'happy'),ms)};
const over1=c=>V(c.position.x,c.position.y+1.75,c.position.z);
function pet(c,who){
  jump(c);joy(c);sfx.meow(who==='tom'?.8:1.25);burst(over1(c),true,4);
  if(who==='tom'&&G.bakeK&&G.tomCd<=0){G.tomCd=8;G.bake=1;toast('Tôm được cưng, bánh chín liền!')}
  if(who==='cherry'&&G.fill&&G.cherryCd<=0){G.cherryCd=8;G.fillP=1;toast('Cherry được cưng, châm topping cái vèo!')}
}
function callXoai(){
  jump(xoaiM);sfx.hi();if(G.xoaiCd>0)return word('Đợi em xíu!',over1(xoaiM),'say');if(!G.cust.some(c=>c&&c.on))return word('Chưa có khách ạ!',over1(xoaiM),'say');
  G.xoaiCd=20;word('Mời trà đá ạ!',over1(xoaiM),'say');G.cust.forEach(c=>{if(c){c.left=Math.min(c.pat,c.left+c.pat*.35);burst(V(c.x,1.7,c.m.position.z),true,3)}});
}
function callBoss(){
  if(G.boss>0)return;if(G.power<1)return no(null,`Phục vụ thêm khách để gọi sếp (${Math.floor(G.power*100)}%)`);
  G.boss=bossT();G.power=0;G.hold=1.5;sfx.boss();buzz([30,40,60]);toast('Sếp Thái An tới! Tiền nhân đôi',2600);
  // sếp nhảy từ mái xuống, camera áp sát rồi lùi ra
  boss.visible=true;boss.scale.setScalar(1.12);const x=wide?0:0,z=-1.1,from=V(x,6,z),to=V(x,.98,z);boss.position.copy(from);boss.rotation.y=0;
  const p0=camB.p.clone(),t0=camB.t.clone(),pc=V(.35,3.35,wide?2.9:3.7),tc=V(0,2.12,-1.1);
  tw(.34,k=>boss.position.lerpVectors(from,to,k*k),()=>{pop3(boss,1.12);burst(V(0,1.6,-.8),false,14);tw(.25,k=>{cam.position.y+=Math.sin(k*40)*.03*(1-k)})},.15);
  tw(1.5,k=>{const q=sm(0,.25,k)-sm(.72,1,k);cam.position.lerpVectors(p0,pc,q);vT.lerpVectors(t0,tc,q);vy.visible=q<.4;cam.lookAt(vT);cam.updateMatrixWorld();lay.style.opacity=1-q;for(const s of['#act','#undo'])$(s).style.opacity=1-q},()=>{vy.visible=true;lay.style.opacity=1;setCam(1);G&&G.cust.forEach(c=>c&&c.on&&placeBub(c));const a=boss.position.clone(),b=V(0,3.72,-1.75);arc(boss,a,b,.45,.9);tw(.45,k=>boss.scale.setScalar(1.12-.44*k))});
  G.loaves.forEach(k=>G.bread[k]=G.breadCap);G.bakeK=null;G.open.forEach(k=>{G.stock[k]=G.cap;drawStock(k)});drawLoaves();hud();
}
function bossOut(){const a=boss.position.clone();arc(boss,a,V(a.x+.3,6.5,a.z),.4,0,()=>boss.visible=false)}

/* ---- hướng dẫn ---- */
const rg=document.createElement('div');rg.id='ring';rg.hidden=true;lay.append(rg);
function ring(p,r=.45){rg.hidden=!p;if(!p)return;const[x,y]=proj(p.x,p.y,p.z),d=clamp(pxr(p,r)*2,60,150);rg.style.width=rg.style.height=d+'px';rg.style.margin=-d/2+'px';at2(rg,x,y)}
function teach(){
  const c=G.cust.filter(c=>c&&c.on)[0];if(!c)return ring(null);const b=G.b,wrong=b.items.find(k=>!c.want.includes(k)),mi=c.want.find(k=>!b.items.includes(k)),sp=(t,k)=>spots.find(s=>s.type===t&&(!k||s.k===k));let s,t;
  if(!b.bread){s=sp('loaf',c.loaf);t='Bước 1: chạm lấy bánh mì'}else if(!b.cut){s=sp('board');t='Bước 2: vuốt ngang để rạch bánh'}
  else if(b.wrap&&match(b,c)){ring(V(c.x,1.3,c.m.position.z),.6);return toast('Bước 5: chạm vào khách để đưa bánh')}
  else if(b.wrap){s=sp('board');t='Chưa đúng món, chạm để mở gói ra'}else if(wrong){s=sp('top',wrong);t=`Dư ${low(TOP[wrong].n)}, chạm lần nữa để bỏ ra`}
  else if(mi){s=sp('top',mi);t=`Bước 3: cho ${low(TOP[mi].n)} vào bánh`}else{s=sp('board');t='Bước 4: gói bánh lại'}
  ring(s.p,s.r);toast(t);
}

/* =================== VÒNG LẶP =================== */
let last=0,time=0,qual=1,slow=0,fast=0;
function loop(now){
  requestAnimationFrame(loop);if(!last)last=now;const raw=now-last,dt=Math.min(.05,raw/1000);last=now;time+=dt;
  // máy yếu: tự hạ độ nét, rồi tắt bóng đổ
  if(raw<250){if(raw>24)slow++;else slow=Math.max(0,slow-.5);if(slow>45){slow=0;if(qual>.6){qual-=.2;R.setPixelRatio(Math.min(devicePixelRatio||1,2)*qual);R.setSize(W,H,false)}else if(sun.castShadow)sun.castShadow=false}}
  if(!(G&&G.pause&&mode==='play')){
    for(let i=hops.length-1;i>=0;i--)if(hops[i](dt))hops.splice(i,1);
    if(G&&!G.pause)step(dt);
    for(const c of[vy,tom,cherry,xoaiM,boss])if(c.visible)idle(c,time);if(G)for(const c of G.cust)if(c)idle(c.m,time);
    snow(dt,time);lights.children.forEach((l,i)=>l.rotation.z=Math.sin(time*1.4+i)*.07);
  }
  R.render(sc,cam);
}
function step(dt){
  if(G.hold>0){G.hold-=dt;return}
  G.n++;const show=G.n%5===0;if(!G.tut)G.time=Math.max(0,G.time-dt);
  if(G.boss>0){G.boss-=dt;if(show)hud();if(G.boss<=0){G.boss=0;bossOut();hud()}}
  G.xoaiCd-=dt;G.tomCd-=dt;G.cherryCd-=dt;
  // Tôm nướng bánh, chín thì ném vào rổ
  if(!G.bakeK){const lo=[...G.loaves].sort((a,b)=>G.bread[a]-G.bread[b])[0];if(G.bread[lo]<G.breadCap){G.bakeK=lo;G.bake=0}}
  else if((G.bake+=dt/G.bakeT)>=1){const t=G.bakeK;G.bakeK=null;G.bread[t]++;const m=baskets[t].m[0].clone(),g=baskets[t].g;m.visible=true;sc.add(m);arc(m,over1(tom).setY(1.2),V(g.position.x,1,g.position.z),.35,.7,()=>{sc.remove(m);drawLoaves();pop3(g,wide?.8:1)})}
  // Cherry châm topping
  if(!G.fill){let lo=.67;for(const k of G.open){const r=G.stock[k]/G.cap;if(r<lo){lo=r;G.fill=k;G.fillP=0}}}
  else if((G.fillP+=dt/G.fillT)>=1){const k=G.fill,t=trays[k].g;G.fill=null;const m=trays[k].h.clone();m.visible=true;m.scale.setScalar(.6);sc.add(m);arc(m,over1(cherry).setY(1.2),V(t.position.x,1,t.position.z),.35,.8,()=>{sc.remove(m);if(!G)return;G.stock[k]=G.cap;drawStock(k);pop3(t,1.08)})}
  for(const[c,w]of[[tom,G.bakeK],[cherry,G.fill]])for(const[n,o]of[['armL',0],['armR',PI]])c.getObjectByName(n).rotation.x=w?-.9+Math.sin(time*15+o)*.4:-.5;
  G.next-=dt;if(G.next<=0&&G.time>0){const free=[0,1,2].filter(i=>!G.cust[i]);if(free.length&&!(G.tut&&free.length<3)){spawn(G.tut?1:pick(free));G.next=Math.max(1.4,4.2-G.d*.28)}else G.next=.4}
  for(const c of[...G.cust])if(c&&c.on){if(G.boss<=0&&!G.tut)c.left-=dt;const r=c.left/c.pat;
    if(show){c.bar.style.transform=`scaleX(${Math.max(0,r)})`;cls(c.bub,'mid',r<.6&&r>=.3);cls(c.bub,'low',r<.3);mood(c,r>.6?'happy':r>.3?'ok':'angry')}
    if(c.left<=0){G.lost++;G.combo=0;sfx.bad();word('Hứ!',V(c.x,1.7,c.m.position.z));leave(c,false);toast('Khách chờ lâu quá nên về rồi')}}
  if(show){const s=Math.ceil(G.time),t=G.tut?'Tập làm':`${s/60|0}:${String(s%60).padStart(2,'0')}`,ck=$('#clock');if(ck.textContent!==t)ck.textContent=t;cls(ck,'low',s<=10&&!G.tut);if(G.tut)teach();music()}
  if(G.time<=0&&!G.cust.some(Boolean))endDay();
}

/* =================== MÀN HÌNH =================== */
const over=$('#over'),home=$('#home');let snd;
const card=h=>{over.innerHTML=`<div class="card">${h}</div>`;over.hidden=false;over.scrollTop=0};
const sndRow=()=>`<div class="row"><button class="alt" data-a="mute">Tiếng: ${save.mute?'tắt':'bật'}</button><button class="alt" data-a="music">Nhạc: ${save.music?'bật':'tắt'}</button></div>`;
const NAMES=[[boss,'Sếp Thái An',.42],[vy,'Vy Thúi',-.02],[xoaiM,'Xoài',-.02],[tom,'Tôm',-.02],[cherry,'Cherry',-.02]];
function tags(on){lay.querySelectorAll('.tag').forEach(e=>e.remove());if(!on)return;for(const[c,n,h]of NAMES){const e=document.createElement('div');e.className='tag';e.textContent=n;lay.append(e);const[x,y]=proj(c.position.x,c.position.y+h,c.position.z-(h>1?0:.3));e.style.transform=`translate(${x}px,${y}px) translate(-50%,${h>1?'-100%':'20%'})`}}
function screenHome(){
  clearCust();G=null;san.clear();mode='home';hops.length=0;lanterns();lay.style.opacity=1;layout();for(const s of['#hud','#boss','#act','#undo'])$(s).hidden=true;$('#toast').classList.remove('on');over.hidden=true;homeUI();tags(true);
}
function homeUI(){snd=homeUI;home.hidden=false;home.innerHTML=`<button class="big" data-a="play">${save.day>1?'Vào quầy, ngày '+save.day:'Vào quầy'}</button><div class="row"><button class="alt" data-a="menu">Thực đơn</button><button class="alt" data-a="set">Cài đặt</button></div>`}
function screenSet(){snd=screenSet;card(`<h2>Cài đặt</h2>${sndRow()}${save.served?`<p>Đã bán ${save.served} ổ, két có ${k$(save.money)}</p><button class="alt" data-a="reset">Chơi lại từ đầu</button>`:''}<button class="big" data-a="close">Xong</button>`)}
function screenDay(){const d=save.day,nw=[...TK.filter(k=>TOP[k].d===d),...LK.filter(k=>LOAVES[k].d===d)];
  card(`<h2>Ngày ${d}</h2><img src="${IMG.xoai}" alt="Xoài" style="height:130px;margin:auto"><p style="font-size:19px">Hôm nay mình bán <b>${k$(goalOf(d))}</b> nha!</p>${d>1?nw.map(k=>`<div class="new"><img src="${IMG[k]}" alt="">Món mới: ${(TOP[k]||LOAVES[k]).n}</div>`).join(''):''}${d===2?'<p>Mẹo: chạm vào Xoài, Tôm, Cherry để được giúp.</p>':''}<button class="big" data-a="go">Bắt đầu</button>`)}
function screenPause(){snd=screenPause;card(`<h2>Nghỉ tay xíu</h2><button class="big" data-a="resume">Bán tiếp</button>${sndRow()}<div class="row"><button class="alt" data-a="go">Bán lại từ đầu ngày</button><button class="alt" data-a="home">Ra ngoài</button></div>`)}
function screenMenu(){card(`<h2>Thực đơn</h2><div class="menu">${MENU.map(m=>`<div class="${m.d>save.day?'off':''}"><b>${m.n}${m.d>save.day?`<small>Ngày ${m.d}</small>`:''}</b>${(m.l?[m.l]:[]).concat(m.w).map(k=>`<img src="${IMG[k]}" alt="${(TOP[k]||LOAVES[k]).n}">`).join('')}</div>`).join('')}</div><button class="big" data-a="close">Xong</button>`)}
let E=null;
function endDay(){
  G.pause=true;ring(null);if(boss.visible)boss.visible=false;const s=G.cash>=G.goal*1.8?3:G.cash>=G.goal*1.35?2:G.cash>=G.goal?1:0;E={d:G.d,s,cash:G.cash,goal:G.goal,served:G.served,lost:G.lost};
  save.money+=G.cash;save.stars[G.d]=Math.max(save.stars[G.d]||0,s);if(s)save.day=G.d+1;store();if(s)sfx.win();screenEnd()}
function screenEnd(){
  const y=over.hidden?0:over.scrollTop,q=['Chưa đủ chỉ tiêu. Không sao, mai mình gỡ lại.','Được đó. Mai làm tốt hơn nữa nha.','Quá ổn. Đúng chất quán của tôi.','Đỉnh. Buôn may bán đắt!'][E.s];
  card(`<h2>${E.s?`Xong ngày ${E.d}!`:'Suýt được rồi'}</h2><div class="stars">${[1,2,3].map(i=>`<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 4l6 13 14 2-10 10 2 14-12-7-12 7 2-14L4 19l14-2Z" fill="${i<=E.s?'#f5b82e':'#ecdfc3'}" stroke="${i<=E.s?'#f5b82e':'#ecdfc3'}" stroke-width="4" stroke-linejoin="round"/></svg>`).join('')}</div>
   <div class="stats"><div><b>${k$(E.cash)}</b>mục tiêu ${k$(E.goal)}</div><div><b>${E.served}</b>khách vui</div><div><b>${E.lost}</b>bỏ về</div></div><div class="boss"><img src="${IMG.boss}" alt="Sếp Thái An"><p>${q}</p></div>
   <button class="big" data-a="next">${E.s?'Qua ngày '+save.day:'Bán lại ngày '+E.d}</button><p><b>Nâng cấp quán</b>, két có ${k$(save.money)}</p>
   <div class="shop">${UPS.map(u=>{const l=lv(u.k),c=u.c[l];return`<button data-up="${u.k}" ${!c||c>save.money?'disabled':''}><b>${u.n} ${l?'cấp '+l:''}</b><small>${u.t}</small><em>${c?k$(c):'Tối đa'}</em></button>`}).join('')}</div><button class="alt" data-a="home">Ra ngoài</button>`);over.scrollTop=y}
let sure=0;
const press=e=>{const b=e.target.closest('button');if(!b)return;unlock();sfx.tap();
  if(b.dataset.up){const u=UPS.find(u=>u.k===b.dataset.up),c=u.c[lv(u.k)];if(c<=save.money){save.money-=c;save.up[u.k]=lv(u.k)+1;store();sfx.coin();screenEnd()}return}
  ({play:screenDay,next:screenDay,go:startDay,home:screenHome,menu:screenMenu,set:screenSet,close(){over.hidden=true;homeUI()},resume(){G.pause=false;over.hidden=true},
   mute(){save.mute=!save.mute;store();snd()},music(){save.music=!save.music;store();snd()},
   reset(){if(sure){sure=0;const m=[save.mute,save.music];save=fresh();[save.mute,save.music]=m;store();screenHome()}else{sure=1;b.textContent='Chắc chưa? Chạm lại để xoá';setTimeout(()=>{sure=0;if(b.isConnected)b.textContent='Chơi lại từ đầu'},3000)}}})[b.dataset.a]?.()};
over.addEventListener('click',press);home.addEventListener('click',press);
function pause(){if(!G||G.pause||mode!=='play')return;G.pause=true;musT=0;screenPause()}

/* =================== ĐIỀU KHIỂN: chạm hoặc kéo thả, nhận nhiều ngón =================== */
const ready=()=>G&&!G.pause&&!(G.hold>0)&&mode==='play';
function hit(x,y){
  let best=null,bd=1;const t=(o,p,r,min=30)=>{const[a,b]=proj(p.x,p.y,p.z),d=Math.hypot(x-a,y-b)/Math.max(min,pxr(p,r));if(d<bd){bd=d;best=o}};
  for(const s of spots)if(s.type==='board'){const[a,b]=proj(s.p.x,s.p.y+.1,s.p.z),r=pxr(s.p,1),d=Math.max(Math.abs(x-a)/r,Math.abs(y-b)/(r*.42));if(d<bd){bd=d;best=s}}else t(s,s.p,s.r);
  for(const c of G.cust)if(c&&c.on){t({type:'cust',i:c.i},V(c.x,1.25,c.m.position.z),.62);const q=c.bub.getBoundingClientRect();if(x>q.left&&x<q.right&&y>q.top&&y<q.bottom)return{type:'cust',i:c.i}}
  t({type:'tom'},V(tom.position.x,1.15,tom.position.z),.5);t({type:'cherry'},V(cherry.position.x,1.15,cherry.position.z),.5);t({type:'xoai'},V(xoaiM.position.x,1.2,xoaiM.position.z),.5);return best}
const act=s=>({loaf:()=>takeBread(s.k),top:()=>addTop(s.k),board:workBoard,cust:()=>serve(s.i),tom:()=>pet(tom,'tom'),cherry:()=>pet(cherry,'cherry'),xoai:callXoai})[s.type]();
const fingers=new Map();
cv.addEventListener('pointerdown',e=>{unlock();if(!ready()||e.button)return;const s=hit(e.clientX,e.clientY);if(!s)return;if(!['top','loaf','board'].includes(s.type))return act(s);try{cv.setPointerCapture(e.pointerId)}catch(_){}fingers.set(e.pointerId,{s,x:e.clientX,y:e.clientY})});
cv.addEventListener('pointermove',e=>{const f=fingers.get(e.pointerId);if(!f||f.done)return;const dx=e.clientX-f.x;
  if(!f.g&&Math.hypot(dx,e.clientY-f.y)>12){let src=IMG[f.s.k];
    if(f.s.type==='board'){if(!G.b.wrap){if(Math.abs(dx)>24){f.done=true;if(ready())workBoard()}return}src=IMG['w'+G.b.bread]||(IMG['w'+G.b.bread]=IMG[G.b.bread])}
    f.g=new Image();f.g.className='ghost';f.g.src=src;document.body.append(f.g)}
  if(f.g)at2(f.g,e.clientX,e.clientY)});
const lift=(e,no)=>{const f=fingers.get(e.pointerId);if(!f)return;fingers.delete(e.pointerId);f.g&&f.g.remove();if(no||f.done||!ready())return;if(!f.g)return act(f.s);const t=hit(e.clientX,e.clientY);if(!t)return;if(f.s.type==='board'){if(t.type==='cust')serve(t.i)}else if(t.type==='board')f.s.type==='top'?addTop(f.s.k,true):takeBread(f.s.k)};
cv.addEventListener('pointerup',e=>lift(e));cv.addEventListener('pointercancel',e=>lift(e,true));
const quick=(s,f)=>{const b=$(s);b.addEventListener('pointerdown',e=>{unlock();if(ready())f()});b.addEventListener('click',e=>{if(e.detail===0&&ready())f()})};
quick('#act',workBoard);quick('#undo',trash);quick('#boss',callBoss);$('#pause').addEventListener('click',pause);
addEventListener('keydown',e=>{if(!G||e.repeat||e.metaKey||e.ctrlKey||e.altKey)return;if(e.key==='Escape'||e.key==='p'){const r=over.querySelector('[data-a=resume]');if(!over.hidden&&r)r.click();else pause();return}
  if(!ready()||e.target.closest('button')&&e.key===' ')return;const i='12345678'.indexOf(e.key),a='asd'.indexOf(e.key),q='qwe'.indexOf(e.key);if(i>=0&&G.open[i])addTop(G.open[i]);else if(a>=0&&G.loaves[a])takeBread(G.loaves[a]);else if(q>=0)serve(q);else if(e.key===' '){e.preventDefault();workBoard()}else if(e.key==='x')trash()});
for(const n of['contextmenu','dblclick','gesturestart'])document.addEventListener(n,e=>e.preventDefault());
document.addEventListener('visibilitychange',()=>{last=0;if(document.hidden){pause();ac&&ac.suspend()}else ac&&ac.resume()});
let rz=0;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{if(mode==='fly')return addEventListener('fly',()=>0);layout();if(mode==='home')tags(true);else if(G){G.cust.forEach((c,i)=>{if(c){c.x=L.cust[i];if(c.on){c.m.position.x=c.x;placeBub(c)}}});redraw()}},80)});

/* =================== KHỞI ĐỘNG =================== */
function boot(d){
  try{save={...fresh(),...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch(e){}if(d&&d.save)save={...fresh(),...d.save};
  icons();$('#boss span').style.backgroundImage=`url(${IMG.boss})`;world();screenHome();
  sc.fog=new T3.Fog('#cfe0fb',16,44);sc.background=new T3.Color('#cfe0fb');
  if(document.fonts)document.fonts.load('150px Lobster','Bánh mì').then(drawSign).catch(()=>{});
  requestAnimationFrame(loop);const f=$('#fade');f.style.opacity=0;setTimeout(()=>f.remove(),450);
  // nặn sẵn khách lúc rảnh để khỏi khựng khi vào ván
  const todo=[...LOOKS.people.map((_,i)=>['people',i]),...LOOKS.cats.map((_,i)=>['cats',i]),['santa',0]];const nx=()=>{const t=todo.pop();if(t){look(...t);setTimeout(nx,40)}};setTimeout(nx,500);
}
const hot=window.claude?.hot;hot?.snapshot?.(()=>({save}));hot?.ready?hot.ready(boot):boot(hot?.data??{});
window.__game={get G(){return G},get save(){return save},match,step,spots,hops,proj,act,get mode(){return mode},cam,cast:{vy,tom,cherry,xoaiM,boss},LOOKS,sc,shoot,R};
}
