/* Toàn bộ mô hình 3D: nặn bằng khối cơ bản, tô màu theo đỉnh rồi gộp lại,
   nên mỗi nhân vật chỉ tốn vài lượt vẽ và chạy nhẹ trên điện thoại. */
const T3=THREE, PI=Math.PI;
const C=h=>new T3.Color(h), mixC=(a,b,t)=>C(a).lerp(C(b),Math.max(0,Math.min(1,t)));
const sm=(a,b,v)=>{v=Math.max(0,Math.min(1,(v-a)/(b-a)));return v*v*(3-2*v)};
const MAT=new T3.MeshStandardMaterial({vertexColors:true,roughness:.78,metalness:0});
const GOLD='#f5b82e', INKC='#2a1714';
const mt=(x=0,y=0,z=0,sx=1,sy=sx,sz=sx,rx=0,ry=0,rz=0)=>new T3.Matrix4().compose(new T3.Vector3(x,y,z),new T3.Quaternion().setFromEuler(new T3.Euler(rx,ry,rz)),new T3.Vector3(sx,sy,sz));

const cache={}, memo=(k,f)=>cache[k]||(cache[k]=f());
const ball=(w=24,h=16)=>memo('b'+w+h,()=>new T3.SphereGeometry(1,w,h));
const cyl=(a=1,b=1,n=24)=>memo('c'+a+b+n,()=>new T3.CylinderGeometry(a,b,1,n));
const cap=(r,l)=>memo('p'+r+l,()=>new T3.CapsuleGeometry(r,l,6,14));
const tor=(r,t,arc=2*PI,n=28)=>memo('t'+r+t+arc+n,()=>new T3.TorusGeometry(r,t,8,n,arc));
const lathe=(pts,n=32)=>new T3.LatheGeometry(pts.map(p=>new T3.Vector2(p[0],p[1])),n);
const rbox=(w,h,d,r=.05)=>memo('r'+[w,h,d,r],()=>{ // hộp bo góc
  const g=new T3.BoxGeometry(w,h,d,6,6,6),p=g.attributes.position,n=g.attributes.normal,v=new T3.Vector3(),c=new T3.Vector3();
  const lim=(x,s)=>{const m=s/2-r;return Math.max(-m,Math.min(m,x))};
  const snap=(x,s)=>{const t=x/s*6;return Math.abs(t)>2.5?Math.sign(x)*s/2:Math.abs(t)>1.5?Math.sign(x)*(s/2-r*.35):Math.abs(t)>.5?Math.sign(x)*(s/2-r):0};
  for(let i=0;i<p.count;i++){v.set(snap(p.getX(i),w),snap(p.getY(i),h),snap(p.getZ(i),d));c.set(lim(v.x,w),lim(v.y,h),lim(v.z,d));v.sub(c);if(v.lengthSq()<1e-9)v.set(n.getX(i),n.getY(i),n.getZ(i));v.normalize();n.setXYZ(i,v.x,v.y,v.z);p.setXYZ(i,c.x+v.x*r,c.y+v.y*r,c.z+v.z*r)}
  return g});
const EAR=lathe([[0,1],[.12,.97],[.25,.85],[.5,.5],[.75,.18],[.85,0],[.8,-.15],[0,-.2]],20);
const LEAF=ball(8,6);
// mũ Noel, sừng tuần lộc, vòng cổ chuông
const SANTA=(k,x,y,z,s,tilt=0)=>{const M=mt(x,y,z,s,s,s,-.12,0,tilt),q=(...a)=>new T3.Matrix4().multiplyMatrices(M,mt(...a));
  k.add(lathe([[.33,0],[.31,.12],[.24,.27],[.14,.38],[.05,.42],[0,.42]],28),'#f0483f',q(0,0,0)).add(ball(),'#f0483f',q(.13,.36,0,.17,.1,.13,0,0,-.5)).add(ball(),'#f0483f',q(.26,.25,0,.1,.12,.09,0,0,.3));
  k.add(tor(.32,.075),'#ffffff',q(0,.01,0,1,1,1,PI/2)).add(ball(),'#ffffff',q(.32,.12,0,.095))};
const ANTLER=(k,y,x=.2)=>{for(const s of[-1,1])k.add(cap(.028,.2),'#a8703f',mt(s*x,y,0,1,1,1,0,0,-s*.35)).add(cap(.024,.1),'#a8703f',mt(s*(x+.1),y+.05,0,1,1,1,0,0,-s*1.15)).add(cap(.022,.07),'#a8703f',mt(s*(x-.005),y+.12,0,1,1,1,0,0,s*.5))};
const BELL=(k,y,r,c)=>k.add(tor(r,.05,2*PI,36),c,mt(0,y,0,1,1,.95,PI/2)).add(ball(),'#ffcb3d',mt(0,y-.06,r+.035,.07)).add(rbox(.07,.012,.02,.005),'#a86d10',mt(0,y-.075,r+.1));

// mũ đầu bếp, bờm sao Trung thu
const CHEF=(k,y,s)=>{k.add(cyl(),'#ffffff',mt(0,y+.06*s,-.02,.27*s,.2*s,.27*s));for(let i=0;i<6;i++)k.add(ball(14,10),'#ffffff',mt(Math.cos(i*1.047)*.17*s,y+.23*s,-.02+Math.sin(i*1.047)*.17*s,.17*s,.15*s,.17*s));k.add(ball(14,10),'#ffffff',mt(0,y+.29*s,-.02,.2*s,.14*s,.2*s))};
const starG=(R,r=R*.42,d=.05)=>memo('st'+R+r+d,()=>{const s=new T3.Shape();for(let i=0;i<10;i++){const q=i%2?r:R,a=i*PI/5;s[i?'lineTo':'moveTo'](Math.sin(a)*q,Math.cos(a)*q)}return new T3.ExtrudeGeometry(s,{depth:d,bevelEnabled:false})});
const STARS=(k,y)=>{k.add(tor(.43,.026,PI),'#f0483f',mt(0,.03,.0,1.02,.95,1));for(const s of[-1,1])k.add(cap(.012,.14),'#f0483f',mt(s*.17,y+.1,0,1,1,1,0,0,-s*.3)).add(starG(.13),'#ffd21f',mt(s*.22,y+.25,-.02,1,1,1,0,0,-s*.25))};

class Mk{ // gom nhiều khối thành một lưới
  constructor(){this.p=[];this.n=[];this.c=[];this.i=[]}
  add(g,col,m=mt()){
    const P=g.attributes.position,N=g.attributes.normal,o=this.p.length/3,v=new T3.Vector3(),nm=new T3.Matrix3().getNormalMatrix(m),f=typeof col==='function'?col:null,k=f?null:C(col);
    for(let i=0;i<P.count;i++){
      v.fromBufferAttribute(P,i);const q=f?f(v.x,v.y,v.z):k;this.c.push(q.r,q.g,q.b);v.applyMatrix4(m);this.p.push(v.x,v.y,v.z);
      v.fromBufferAttribute(N,i).applyMatrix3(nm).normalize();this.n.push(v.x,v.y,v.z)}
    const I=g.index;if(I)for(let i=0;i<I.count;i++)this.i.push(o+I.getX(i));else for(let i=0;i<P.count;i++)this.i.push(o+i);
    return this}
  mesh(name,mat=MAT){const g=new T3.BufferGeometry(),F=(a)=>new T3.Float32BufferAttribute(a,3);g.setAttribute('position',F(this.p));g.setAttribute('normal',F(this.n));g.setAttribute('color',F(this.c));g.setIndex(this.i);
    const m=new T3.Mesh(g,mat);m.name=name||'';m.castShadow=true;m.receiveShadow=true;return m}
}
const grp=(name,x=0,y=0,z=0,...kids)=>{const g=new T3.Group();g.name=name;g.position.set(x,y,z);kids.forEach(k=>k&&g.add(k));return g};

/* ---------- mặt: mắt chớp được, miệng đổi theo tâm trạng ---------- */
function face(o){
  const {ex,ey,ez,er,iris,my,mz,lash}=o, out=[];
  for(const s of[-1,1]){
    const e=new Mk();
    if(iris)e.add(ball(),iris,mt(0,0,-.012,er*1.16,er*1.22,er*.5));
    e.add(ball(),INKC,mt(0,-er*.02,iris?.012:0,er*(iris?.94:1),er*(iris?1.06:1.2),er*.5));
    e.add(ball(12,8),'#ffffff',mt(er*.28,er*.44,er*.42,er*.4,er*.44,er*.16)).add(ball(10,8),'#ffffff',mt(-er*.34,-er*.42,er*.42,er*.22,er*.22,er*.12));
    if(lash)e.add(cap(.012,.07),INKC,mt(s*er*1.0,er*.85,.0,1,1,1,0,0,-s*.95));
    const m=e.mesh();m.castShadow=false;const g=grp(s<0?'eyeL':'eyeR',s*ex,ey,ez,m);g.rotation.y=s*(o.er2||.34);out.push(g);
    const j=new Mk().add(tor(er*.95,er*.24,PI),INKC).mesh();j.castShadow=false;const h=grp(s<0?'joyL':'joyR',s*ex,ey-er*.3,ez+.02,j);h.rotation.y=s*(o.er2||.34);h.visible=false;out.push(h);
  }
  const w=o.mw||.055,t=.014,mk={};
  mk.smile=o.cat?new Mk().add(tor(w,t,PI),INKC,mt(-w,0,0,1,1,1,0,0,PI)).add(tor(w,t,PI),INKC,mt(w,0,0,1,1,1,0,0,PI)):new Mk().add(tor(w*1.25,t,PI*.8),INKC,mt(0,.03,0,1,1,1,0,0,PI*1.1));
  mk.sad=new Mk().add(tor(w*1.2,t,PI*.8),INKC,mt(0,-w*1.1,0,1,1,1,0,0,PI*.1));
  mk.open=new Mk().add(ball(),'#8f2323',mt(0,-.03,-.01,w*1.5,w*1.35,.035)).add(ball(),'#ff8d8d',mt(0,-.065,.008,w*.95,w*.6,.03));
  if(!o.cat)mk.open.add(rbox(w*2,.028,.03,.012),'#ffffff',mt(0,.012,.014));
  for(const k in mk){const m=mk[k].mesh(k);m.position.set(0,my,mz);m.visible=k==='smile';m.castShadow=false;out.push(m)}
  const br=new Mk();for(const s of[-1,1])br.add(cap(.016,.1),INKC,mt(s*ex,ey+er*1.75,ez+.01,1,1,1,0,0,PI/2+s*.42));
  const b=br.mesh('brow');b.visible=false;b.castShadow=false;out.push(b);
  return out;
}
function scarf(k,y,r,a='#ffffff',b='#d8342b'){ // khăn rằn: ô vuông theo góc
  const g=tor(r,.075,2*PI,48);
  k.add(g,(x,yy,z)=>{return C(Math.floor((Math.atan2(yy,x)+PI+.03)/(PI/8))%2?a:b)},mt(0,y,0,1,1,1.05,PI/2));
  k.add(rbox(.15,.26,.06,.025),(x,yy)=>C(yy<-.1?a:b),mt(.13,y-.15,r+.02,1,1,1,-.22,.1,.16));
}
const NONLA=(k,y,s=1)=>k.add(lathe([[0,.36],[.05,.34],[.35,.1],[.62,-.1],[.6,-.12],[.3,.05],[0,.24]],40),(x,yy)=>mixC('#f7e2a6','#d9b060',Math.sin(yy*70)*.5+.2),mt(0,y,-.02,s,s,s));

/* ---------- mèo ---------- */
function furFn(o){
  const {fur,dark,wh='#fffaf2',pat='tabby',blaze=1}=o;
  return (x,y,z)=>{
    const ax=Math.abs(x);let c=mixC(fur,dark,sm(.35,1,y)*.2+sm(.1,-1,z)*.15);
    if(pat==='tabby'){
      if(z>-.2&&y>.3)for(const s of o.stripes||[0,.2]){const d=Math.abs(ax-s-(y-.4)*.1);c.lerp(C(dark),(1-sm(.03,.1,d))*sm(.5,.66,y)*(1-sm(.93,1,y))*.62)}
      for(const yy of[-.02,-.26]){const d=Math.abs(y-yy-(ax-.8)*.3);c.lerp(C(dark),(1-sm(.03,.09,d))*sm(.84,.94,ax)*.4)}
    }
    if(pat==='calico'){if(x<-.12&&y>.02&&z>-.7)c=C('#ee9a3f');else if(x>.18&&y>.08)c=C('#4a3a34')}
    if(pat==='siam')c.lerp(C('#6b4a3a'),1-sm(.5,.72,Math.hypot(x*.9,y+.2)+(z<0?1:0)));
    if(pat==='tux'||pat==='tabby'){ // sọc trắng giữa mặt loe xuống má
      if(z>0){const w=y>.3?0:y>0?.03+(.3-y)*.22:.1+Math.min(1,-y*2.8)*.62;c.lerp(C(wh),blaze*(1-sm(w,w+.1,ax))*(y>.3?0:1))}
    }
    return c}}
function makeCat(o){
  const g=grp('cat'),{fur,dark,wh='#fffaf2',w=1,ear='#f3a9a0',nose='#ef8f8b'}=o, siam=o.pat==='siam', ec=siam?'#6b4a3a':fur;
  const bd=new Mk(), top=o.top;
  bd.add(ball(32,22),(x,y,z)=>o.topFn?o.topFn(x,y,z):top?C(o.knit&&Math.abs(y+.35)<.07?'#ffffff':o.knit&&Math.abs(y+.02)<.05?'#ffffff':top):mixC(fur,wh,(1-sm(.42,.62,Math.abs(x)))*sm(.1,.4,z)),mt(0,.38,0,.33*w,.38,.3*w));
  for(const s of[-1,1])bd.add(ball(),o.sock===0?fur:wh,mt(s*.17*w,.07,.15,.13,.085,.17));
  if(o.bell)BELL(bd,.7,.215*w,o.bell);
  if(o.scarf)scarf(bd,.72,.25*w,'#ffffff',o.scarf);
  if(o.tie)bd.add(ball(),o.tie,mt(-.08,.68,.29,.09,.065,.04,0,0,.3)).add(ball(),o.tie,mt(.08,.68,.29,.09,.065,.04,0,0,-.3)).add(ball(),'#8d1210',mt(0,.68,.31,.035));
  o.wear&&o.wear(bd);
  g.add(grp('body',0,0,0,bd.mesh()));
  for(const s of[-1,1]){const a=new Mk().add(cap(.085,.16),top||fur,mt(0,-.1,0)).add(ball(),o.sock===0?fur:wh,mt(0,-.23,.015,.1,.09,.1));o.arm&&o.arm(a,s);const q=grp(s<0?'armL':'armR',s*.3*w,.6,.09,a.mesh());q.rotation.set(-.5,0,s*.35);g.add(q)}
  const tl=new T3.TubeGeometry(new T3.CatmullRomCurve3([[0,0,0],[.1,.02,-.22],[.34,.14,-.34],[.44,.42,-.3],[.4,.6,-.24]].map(p=>new T3.Vector3(...p))),24,.065,10);
  g.add(grp('tail',0,.2,-.2,new Mk().add(tl,(x,y)=>siam?C('#6b4a3a'):Math.sin(y*32)>.45?C(dark):C(fur)).add(ball(),siam?'#6b4a3a':dark,mt(.4,.6,-.24,.066)).mesh()));
  const h=new Mk(), hx=.545*w;
  h.add(ball(88,64),furFn(o),mt(0,0,0,hx,.415,.44));
  for(const s of[-1,1]){
    h.add(EAR,ec,mt(s*.33*w,.25,-.02,.19,.23*(o.earH||1),.1,-.06,s*-.12,-s*.38));
    h.add(EAR,ear,mt(s*.33*w,.25,.035,.125,.165*(o.earH||1),.075,-.06,s*-.12,-s*.38));
    h.add(ball(),siam?'#6b4a3a':wh,mt(s*.075,-.165,.39,.115,.085,.08));
    h.add(ball(),'#ff9c93',mt(s*.37*w,-.13,.29,.085,.052,.03,0,s*.85));
    for(const q of[-.06,.14])h.add(cap(.0045,.13),'#fff6e6',mt(s*.47*w,-.15-q*.45,.27,1,1,1,0,s*-.5,PI/2+s*q));
  }
  h.add(ball(),nose,mt(0,-.098,.462,.04,.028,.025)); if(o.smudge)h.add(ball(8,6),'#5a2f28',mt(.022,-.092,.48,.014,.012,.012));
  if(o.acc==='nonla')NONLA(h,.33,.92);
  if(o.acc==='noel')SANTA(h,.13,.34,.02,.72,-.28);
  if(o.acc==='deer'){ANTLER(h,.5,.13);h.add(tor(.44,.028,PI),'#f0483f',mt(0,.03,.02,1.04,.9,1)).add(ball(10,8),'#ff8fae',mt(0,.42,.12,.05))}
  if(o.acc==='bow')h.add(ball(),'#ff6b9a',mt(.2,.41,.12,.1,.075,.05,0,0,.5)).add(ball(),'#ff6b9a',mt(.38,.34,.12,.1,.075,.05,0,0,-.9)).add(ball(),'#d63b70',mt(.29,.38,.14,.045));
  if(o.acc==='glasses')for(const s of[-1,1])h.add(tor(.13,.014),INKC,mt(s*.225,-.02,.44,1.15,1.15,1,0,s*.35));
  if(o.acc==='helmet')h.add(new T3.SphereGeometry(1,32,16,0,2*PI,0,PI*.5),'#2fa866',mt(0,.12,-.03,.5,.42,.48)).add(tor(.48,.03),'#1c5a38',mt(0,.13,-.03,1.03,1,1,PI/2));
  if(o.acc==='bep')CHEF(h,.33,1);
  if(o.acc==='trang')STARS(h,.4);
  if(o.acc==='santa')SANTA(h,0,.27,.0,1.12,-.1);
  o.head&&o.head(h);
  const hd=grp('head',0,.98,.03,h.mesh(),...face({cat:1,ex:.225*w,ey:-.02,ez:.372,er:o.er||.118,iris:o.iris,my:-.142,mz:.468,mw:.03}));
  g.add(hd);return g;
}

/* ---------- người ---------- */
function makeMan(o){
  const g=grp('man'),{skin='#f8d0ac',hair='#2d1d1b',top='#4d8fd6',leg='#3a3344'}=o, bd=new Mk();
  for(const s of[-1,1])bd.add(cap(.085,.14),leg,mt(s*.11,.17,0)).add(ball(),o.shoe||'#5a3a2a',mt(s*.11,.05,.04,.1,.06,.14));
  bd.add(o.topFn?memo('bodyfine',()=>lathe([[0,0],...Array.from({length:30},(_,i)=>[profR(i/29*.58),i/29*.58])],40)):lathe([[0,0],[.27,.0],[.29,.06],[.24,.3],[.17,.5],[.1,.56],[0,.58]],32),o.topFn||top,mt(0,.26,0,1,1,.85));
  bd.add(cyl(.075,.08),skin,mt(0,.83,0,1,.1,1)); o.wear&&o.wear(bd);
  g.add(grp('body',0,0,0,bd.mesh()));
  for(const s of[-1,1]){const a=new Mk().add(cap(.068,.2),top,mt(0,-.1,0)).add(ball(),skin,mt(0,-.27,.01,.072));o.arm&&o.arm(a,s);const q=grp(s<0?'armL':'armR',s*.2,.74,0,a.mesh());q.rotation.z=s*.32;if(o.pose)o.pose(q,s);g.add(q)}
  const h=new Mk();
  h.add(ball(40,28),skin,mt(0,0,0,.44,.42,.41));
  for(const s of[-1,1])h.add(ball(),skin,mt(s*.43,-.05,0,.06,.08,.05));
  if(o.blush!==0)for(const s of[-1,1])h.add(ball(),'#ff9c8d',mt(s*.285,-.165,.285,.075,.045,.025,0,s*.75));
  h.add(ball(10,8),mixC(skin,'#d98a68',.45),mt(0,-.11,.395,.022,.016,.016));
  if(o.style!=='bald'){h.add(new T3.SphereGeometry(1,40,24,0,2*PI,0,PI*.57),hair,mt(0,.015,-.02,.468,.455,.45,-.62));}
  else for(const s of[-1,1])h.add(ball(),hair,mt(s*.4,.03,-.1,.08,.16,.2));
  const st=o.style;
  if(st==='bang'||st==='pony'||st==='long'||st==='bob')for(const[i,x]of[-.27,-.1,.08,.26].entries())h.add(ball(),hair,mt(x,.2,.325-Math.abs(x)*.42,.12,.115,.06,.3,x*1.6,-x*.8));
  if(st==='short')for(const x of[-.22,-.05,.13,.28])h.add(ball(),hair,mt(x,.29,.27-Math.abs(x)*.3,.13,.08,.09,.2,x,-.35));
  if(st==='long')h.add(ball(32,20),hair,mt(0,-.25,-.18,.4,.52,.22));
  if(st==='bob')h.add(ball(32,20),hair,mt(0,-.1,-.12,.47,.36,.34));
  if(st==='bun')h.add(ball(),hair,mt(0,.42,-.2,.17));
  if(st==='pony')h.add(ball(),hair,mt(0,.3,-.42,.13)).add(ball(),hair,mt(.03,.02,-.55,.13,.32,.12,.25));
  o.head&&o.head(h);
  const f=grp('head',0,1.22,.02,h.mesh(),...(o.noface?[]:face({ex:.175,ey:-.05,ez:.356,er:.082,er2:.42,lash:o.lash,my:-.2,mz:.375,mw:.042})));
  g.add(f);return g;
}
const apronW=(c)=>k=>{k.add(lathe([[0,.02],[.285,.02],[.3,.07],[.25,.28],[.2,.4]],32),(x,y,z)=>C(c),mt(0,.27,.022,1,1,.85))};
const brocade=k=>{for(const[x,y]of[[-.13,.42],[.13,.42],[0,.6],[-.02,.33]])k.add(tor(.034,.008),GOLD,mt(x,y,.262-(y-.33)*.24,1,1,1,-.25))};
const redScarf=k=>k.add(tor(.13,.04),'#e5281f',mt(0,.8,.01,1,1,1,PI/2)).add(rbox(.07,.2,.03,.012),'#e5281f',mt(-.03,.68,.18,1,1,1,-.3,0,.2)).add(rbox(.07,.2,.03,.012),'#e5281f',mt(.04,.68,.18,1,1,1,-.3,0,-.25));
const specs=h=>{for(const s of[-1,1])h.add(tor(.1,.012),INKC,mt(s*.165,-.03,.405,1,1,1,0,s*.35));h.add(cap(.01,.05),INKC,mt(0,-.02,.43,1,1,1,0,0,PI/2))};

// Vy Thúi: nhân viên bán chính - tóc đuôi ngựa cài hoa, áo bà ba hồng, khăn rằn, tạp dề
const makeVy=(X={goc:1})=>makeMan({top:X.top||'#ff8fb0',topFn:X.topFn,leg:X.leg||'#5a4a60',style:'pony',hair:'#5a382e',skin:'#fbd8b9',lash:1,arm:X.arm,
  wear:k=>{if(X.goc){apronW('#fff3dc')(k);k.add(ball(),'#f0483f',mt(-.028,.5,.262,.04,.04,.02)).add(ball(),'#f0483f',mt(.028,.5,.262,.04,.04,.02)).add(ball(),'#f0483f',mt(0,.47,.266,.042,.042,.02))}X.wear&&X.wear(k)},
  head:h=>{for(let i=0;i<5;i++)h.add(ball(10,8),'#ffffff',mt(.36+Math.cos(i*1.257)*.055,.2+Math.sin(i*1.257)*.055,.2,.042,.042,.022,0,.9));h.add(ball(10,8),GOLD,mt(.375,.2,.215,.03));h.add(tor(.1,.035),'#d8342b',mt(0,.3,-.38,1,1,1,.4));X.head&&X.head(h)}});

// Sếp Thái An: kính đen, tóc vuốt, áo dài gấm đen chỉ vàng, dây chuyền, khoanh tay
const makeBoss=(X={goc:1})=>{const g=makeMan({top:X.top||'#211b26',topFn:X.topFn,leg:X.leg||'#15121a',shoe:'#111111',style:'boss',hair:'#17110f',skin:'#f0c39a',noface:0,
  wear:k=>{X.wear&&X.wear(k);if(X.goc){brocade(k);k.add(tor(.1,.032),'#2f2735',mt(0,.82,.01,1,1,1,PI/2)).add(tor(.105,.01),GOLD,mt(0,.85,.01,1,1,1,PI/2))}if(!X.hasNeck)k.add(tor(.15,.018),GOLD,mt(0,.73,.08,1,1.1,1,.95)).add(cyl(),GOLD,mt(0,.6,.215,.055,.025,.055,PI/2-.25))},
  arm:(a,s)=>{a.add(tor(.066,.014),GOLD,mt(0,-.2,0,1,1,1,PI/2));X.arm&&X.arm(a,s)},pose:(q,s)=>{q.position.set(s*.21,.7,.08);q.rotation.set(-1.12,0,-s*1.02)},
  head:h=>{h.add(ball(28,18),'#17110f',mt(.03,.3,.13,.36,.13,.24,-.35,0,-.12)).add(ball(),'#17110f',mt(.16,.31,.24,.2,.09,.12,-.3,.3,-.35)).add(ball(),'#4b3a40',mt(.1,.385,.3,.12,.014,.02,0,0,-.2));
    h.add(rbox(.74,.035,.05,.015),'#0c0a0d',mt(0,.035,.375));for(const s of[-1,1])h.add(rbox(.27,.17,.06,.05),'#0c0a0d',mt(s*.165,-.03,.385,1,1,1,0,s*.3)).add(rbox(.035,.1,.01,.004),'#ffffff',mt(s*.165-.05,-.02,.424,1,1,1,0,s*.3,-.5)).add(rbox(.02,.03,.4,.008),'#0c0a0d',mt(s*.41,.02,.2));X.head&&X.head(h);
    h.add(cap(.009,.16),'#d9a55b',mt(.12,-.2,.44,1,1,1,.7,0,-1.1))}});
  for(const n of['eyeL','eyeR'])g.getObjectByName(n).visible=false;g.scale.setScalar(1.16);return g};

// Em Xoài: hai chùm tóc chổng ngược, mái lưa thưa, má phính, cười toe, áo trắng chữ màu + sao vàng, cầm đồ chơi trắng
const makeXoai=(X={goc:1})=>{
  const star=new T3.Shape();for(let i=0;i<10;i++){const r=i%2?.022:.052,a=i*PI/5;star[i?'lineTo':'moveTo'](Math.sin(a)*r,Math.cos(a)*r)}
  const SG=new T3.ExtrudeGeometry(star,{depth:.012,bevelEnabled:false});
  const g=makeMan({top:X.top||'#fffdf6',topFn:X.topFn,leg:X.leg||'#ffb648',style:'bald',hair:'#fbd9ba',skin:'#fbd9ba',shoe:'#e5392f',
   wear:k=>{X.wear&&X.wear(k);if(X.goc){k.add(rbox(.15,.13,.03,.03),'#e02b26',mt(.1,.42,.225,1,1,1,-.12,.3)).add(SG,'#ffd21f',mt(.108,.42,.262,1,1,1,-.12,.3));for(const[x,y,c]of[[-.13,.5,'#ef7f1a'],[-.05,.56,'#3b78c9'],[.05,.57,'#2f9f5a'],[-.15,.4,'#e5392f']])k.add(tor(.026,.009,PI*1.4),c,mt(x,y,.225-(y-.4)*.2,1,1,1,-.2,x*1.2))}},
   arm:(a,s)=>{if(s<0)a.add(rbox(.1,.24,.07,.035),'#ffffff',mt(0,-.32,.07,1,1,1,1.3)).add(cyl(),'#ef7f1a',mt(0,-.28,.115,.025,.02,.025)).add(rbox(.05,.07,.02,.008),'#b9c8d2',mt(0,-.37,.11,1,1,1,1.3));X.arm&&X.arm(a,s)},
   pose:(q,s)=>{if(s<0)q.rotation.set(-1.25,0,.25);else q.rotation.set(-.2,0,.6)},
   head:h=>{const H='#4a2f28';h.add(new T3.SphereGeometry(1,40,24,0,2*PI,0,PI*.5),H,mt(0,.03,-.05,.455,.44,.43,-.78));
     for(const[x,r]of[[-.2,.5],[-.09,.2],[.0,-.1],[.1,-.3],[.21,-.6]])h.add(cap(.017,.13),H,mt(x,.29,.29-Math.abs(x)*.3,1,1,1,.75,0,r));
     for(const s of[-1,1]){h.add(tor(.05,.025),GOLD,mt(s*.43,.17,-.06,1,1,1,0,PI/2,s*.3));for(const[a,l]of[[.15,.3],[.6,.34],[1.0,.28],[-.3,.22]])h.add(EAR,H,mt(s*(.45+Math.cos(a)*.02),.18,-.06,.06,l,.06,0,0,s*(-PI/2+a)))}
     for(const x of[-.02,.05])h.add(cap(.009,.16),H,mt(x,.5,0,1,1,1,0,0,x*-7));
     for(const s of[-1,1])h.add(ball(),'#ffab9c',mt(s*.26,-.13,.33,.1,.075,.045,0,s*.65));X.head&&X.head(h)}});
  const hd=g.getObjectByName('head');for(const n of['smile','eyeL','eyeR']){hd.getObjectByName(n).visible=false}
  for(const n of['joyL','joyR','open'])hd.getObjectByName(n).visible=true; hd.getObjectByName('open').scale.set(1.35,1.2,1);
  hd.scale.setScalar(1.06);g.scale.setScalar(.84);g.userData.joy=true;return g};

/* Tôm và Cherry: lông nâu vàng, trán vằn nâu đen, ngực và chân trắng */
const makeTom=(X={goc:1})=>makeCat({fur:'#dcae74',dark:'#7a4f33',w:1.12,er:.132,iris:'#a08a4a',stripes:[0,.2],smudge:1,top:X.top||'#f0584e',topFn:X.topFn,knit:X.goc,wear:X.wear,head:X.head,arm:X.arm});
const makeCherry=(X={goc:1})=>makeCat({fur:'#cf9c66',dark:'#6b432c',w:.96,er:.12,iris:'#c3cf7a',stripes:[.1,.27],blaze:.7,earH:1.12,nose:'#e58d86',top:X.top||'#ff9fbb',topFn:X.topFn,knit:X.goc,wear:X.wear,head:X.head,arm:X.arm});

const LOOKS={
 people:[()=>makeMan({top:'#8a4fa3',style:'bob',lash:1,head:h=>NONLA(h,.34,1)}),
  ()=>makeMan({top:'#2f5d9c',leg:'#f4efe2',style:'short',wear:brocade,head:h=>h.add(tor(.4,.075),'#1c3560',mt(0,.2,-.04,1,1,1,PI/2-.25)).add(tor(.37,.06),'#274a80',mt(0,.28,-.06,1,1,1,PI/2-.25))}),
  ()=>makeMan({top:'#e8475a',leg:'#fff',style:'long',lash:1,wear:brocade,head:h=>h.add(tor(.43,.075),GOLD,mt(0,.2,-.05,1,1,1,PI/2-.4))}),
  ()=>makeMan({top:'#f28fb1',style:'long',hair:'#7a4a30',lash:1,head:h=>h.add(ball(),'#fff',mt(-.3,.28,.2,.06))}),
  ()=>makeMan({top:'#ffffff',leg:'#2b4c8c',style:'pony',lash:1,wear:redScarf}),
  ()=>makeMan({top:'#ffffff',leg:'#2b4c8c',style:'short',skin:'#eebb8d',wear:redScarf}),
  ()=>makeMan({top:'#b4475a',style:'bun',hair:'#d5cfcb',skin:'#f0c39b',head:specs}),
  ()=>makeMan({top:'#f6f1e4',style:'bald',hair:'#8b7f79',skin:'#e0a77a',head:h=>{for(const s of[-1,1])h.add(ball(),'#6a5b55',mt(s*.065,-.125,.4,.07,.03,.025,0,0,-s*.25))}}),
  ()=>makeMan({top:'#2fa866',style:'short',head:h=>h.add(new T3.SphereGeometry(1,32,16,0,2*PI,0,PI*.5),'#2fa866',mt(0,.1,-.03,.5,.45,.48)).add(tor(.48,.028),'#1c5a38',mt(0,.11,-.03,1,1,1,PI/2))}),
  ()=>makeMan({top:'#6d8850',leg:'#56703d',style:'short',head:h=>h.add(new T3.SphereGeometry(1,32,16,0,2*PI,0,PI*.5),'#6d8850',mt(0,.16,-.03,.44,.38,.43)).add(cyl(1,1,36),'#5f7a45',mt(0,.17,0,.62,.035,.64)).add(cyl(),GOLD,mt(0,.34,.39,.05,.02,.05,PI/2-.4))})],
 cats:[()=>makeCat({fur:'#f4a24c',dark:'#c96f1c'}),()=>makeCat({fur:'#f4a24c',dark:'#c96f1c',acc:'nonla'}),()=>makeCat({fur:'#fffaf0',dark:'#eadfca',pat:'calico'}),
  ()=>makeCat({fur:'#4a4048',dark:'#2b242a',pat:'plain',wh:'#5d525a',iris:'#ffd23d',ear:'#a07a84',er:.108}),()=>makeCat({fur:'#f3e2c8',dark:'#dcc4a0',pat:'siam',iris:'#7cc6f2',nose:'#3d2820',acc:'bow'}),
  ()=>makeCat({fur:'#a5aebb',dark:'#6c7685',iris:'#e2d35a',acc:'glasses'}),()=>makeCat({fur:'#fffaf2',dark:'#eee3d2',pat:'plain',iris:'#7cc6f2',acc:'bow'}),
  ()=>makeCat({fur:'#45404b',dark:'#2a262e',pat:'tux',iris:'#b9e36a',tie:'#e02b26'}),()=>makeCat({fur:'#c9a27a',dark:'#8a6440',acc:'helmet',top:'#2fa866'}),
  ()=>makeCat({fur:'#f0c48c',dark:'#c98f4e',top:'#ffffff',wear:k=>k.add(tor(.2,.045),'#e5281f',mt(0,.72,.01,1,1,1,PI/2)).add(rbox(.08,.2,.03,.012),'#e5281f',mt(-.04,.6,.29,1,1,1,-.2,0,.25)).add(rbox(.08,.2,.03,.012),'#e5281f',mt(.05,.6,.29,1,1,1,-.2,0,-.25))})],
 secret:[()=>makeCat({fur:'#e5392f',dark:'#a81f1c',pat:'plain',wh:'#ffd76a',top:'#ffb22e',iris:'#ffe27a',earH:.8,wear:k=>{for(let i=0;i<9;i++)k.add(ball(12,8),i%2?'#ffffff':'#e5392f',mt(Math.cos(i*.7)*.27,.66,Math.sin(i*.7)*.25,.09,.08,.09))},
    head:h=>{for(let i=0;i<13;i++){const a=PI*(i/12);h.add(ball(12,8),i%2?'#ffffff':'#ffd21f',mt(Math.cos(a)*.52,Math.sin(a)*.4+.02,-.04,.1,.09,.1))}h.add(cap(.05,.14),'#ffd21f',mt(0,.48,.1,1,1,1,-.2)).add(ball(),'#36b37e',mt(0,.26,.37,.07,.07,.04))}}),
  ()=>makeMan({top:'#ffcf3f',leg:'#d8342b',style:'bald',hair:'#f8d0ac',wear:k=>k.add(ball(),'#f8d0ac',mt(0,.44,.13,.22,.18,.17)).add(ball(),'#d98a68',mt(0,.43,.3,.02)),head:h=>h.add(tor(.4,.08),'#e5281f',mt(0,.22,-.03,1,1,1,PI/2-.3)).add(ball(),'#e5281f',mt(.1,.42,.12,.09)),arm:(a,s)=>s>0&&a.add(cyl(),'#e9c98a',mt(0,-.36,.1,.2,.02,.17,PI/2))}),
  ()=>makeCat({fur:'#ffffff',dark:'#eee6f2',pat:'plain',iris:'#ff9fbb',ear:'#ffc2d4',top:'#ffe27a',earH:.3,head:h=>{for(const s of[-1,1])h.add(ball(),'#ffffff',mt(s*.17,.62,-.02,.1,.34,.07,0,0,-s*.14)).add(ball(),'#ffb7cb',mt(s*.17,.62,.035,.06,.26,.04,0,0,-s*.14));h.add(starG(.1),'#ffd21f',mt(.34,.34,.2))}})],
 santa:()=>makeCat({fur:'#fbf8f3',dark:'#a7a29c',iris:'#cfd98a',acc:'santa',scarf:'#e02b26'})
};
function setMood(c,m){ // happy · ok · angry · love
  const joy=c.userData.joy,g=n=>c.getObjectByName(n),lo=m==='love'||joy;
  for(const n of['eyeL','eyeR'])g(n).visible=!lo;for(const n of['joyL','joyR'])g(n).visible=lo;
  g('open').visible=lo;g('smile').visible=!lo&&m==='happy';g('sad').visible=!lo&&(m==='angry'||m==='ok');g('brow').visible=m==='angry';
}

/* ---------- bánh và topping ---------- */
const TOP={
 pate:{n:'Pate',p:4,d:1,f:(k,x,y,z,r,s)=>k.add(ball(14,10),r>3?'#b3694a':'#a45a3d',mt(x,y+.015,z,.15*s,.05*s,.12*s,0,r))},
 cha:{n:'Chả lụa',p:6,d:1,f:(k,x,y,z,r,s)=>k.add(cyl(),'#7fa650',mt(x,y+.02,z,.17*s,.036*s,.17*s,.12,r,.1)).add(cyl(),'#fbdccb',mt(x,y+.024,z,.15*s,.046*s,.15*s,.12,r,.1))},
 dua:{n:'Dưa leo',p:3,d:1,f:(k,x,y,z,r,s)=>k.add(cyl(),'#3f8f3a',mt(x,y+.02,z,.13*s,.034*s,.13*s,-.1,r,.14)).add(cyl(),'#dcf2ae',mt(x,y+.023,z,.108*s,.042*s,.108*s,-.1,r,.14)).add(cyl(),'#b9dc86',mt(x,y+.025,z,.05*s,.046*s,.05*s,-.1,r,.14))},
 chua:{n:'Đồ chua',p:3,d:1,f:(k,x,y,z,r,s)=>{for(let i=0;i<4;i++)k.add(rbox(.3,.036,.036,.014),i%2?'#fff3d6':'#ff8a24',mt(x+(i-1.5)*.02,y+.02+i*.018*s,z+(i%3-1)*.05*s,s,s,s,0,r+i*.9,(i%2-.5)*.25))}},
 ngo:{n:'Rau ngò',p:2,d:1,f:(k,x,y,z,r,s)=>{k.add(cap(.009,.2),'#6bb35a',mt(x,y+.03,z,s,s,s,PI/2,0,r));for(let i=0;i<4;i++)k.add(LEAF,i%2?'#4fb04a':'#3b9640',mt(x+Math.cos(r+i*1.6)*.075*s,y+.04+i*.008,z+Math.sin(r+i*1.6)*.065*s,.062*s,.018*s,.05*s,.3,r+i,.2))}},
 thit:{n:'Thịt nướng',p:8,d:2,f:(k,x,y,z,r,s)=>k.add(rbox(.27,.06,.19,.028),(a)=>C(Math.sin(a*48)>.35?'#5f2912':'#b45c2e'),mt(x,y+.03,z,s,s,s,.1,r,.08))},
 trung:{n:'Trứng',p:6,d:3,f:(k,x,y,z,r,s)=>k.add(ball(20,12),'#ffffff',mt(x,y+.015,z,.2*s,.028*s,.17*s,0,r)).add(ball(),'#ffb21c',mt(x,y+.035,z,.08*s,.05*s,.08*s))},
 ot:{n:'Ớt',p:2,d:4,f:(k,x,y,z,r,s)=>k.add(tor(.055,.02,2*PI,16),'#e5281f',mt(x,y+.035,z,s,s,s,PI/2-.25,0,r)).add(cyl(),'#ffdca6',mt(x,y+.03,z,.045*s,.016*s,.045*s,-.25))}
};
const TK=Object.keys(TOP);
const LOAVES={gion:{n:'Ổ giòn',d:1,p:10,c:'#e5a044',e:'#c9762a',h:1,l:1},que:{n:'Bánh que',d:2,p:7,c:'#dd9138',e:'#b9661f',h:.62,l:1.02},me:{n:'Ổ mè',d:4,p:13,c:'#efbb62',e:'#d18d3a',h:1,l:.94,seed:1}};
const LK=Object.keys(LOAVES);
const loafGeo=half=>memo('loaf'+half,()=>{ // thuôn hai đầu; half: 0 nguyên ổ, -1 nửa dưới, 1 nửa trên
  const g=new T3.SphereGeometry(1,40,56);g.rotateZ(PI/2);const p=g.attributes.position;
  for(let i=0;i<p.count;i++){const x=p.getX(i),r=Math.hypot(p.getY(i),p.getZ(i))||1,w=Math.pow(Math.max(0,1-Math.pow(Math.abs(x),2.8)),.5);let y=p.getY(i)/r*w,z=p.getZ(i)/r*w;if(half<0)y=Math.min(y,0);if(half>0)y=Math.max(y,0);p.setXYZ(i,x,y,z)}
  g.computeVertexNormals();return g});
function loafAdd(k,t,half=0,m=mt()){
  const o=LOAVES[t],A=new T3.Matrix4().multiplyMatrices(m,mt(0,0,0,.8*o.l,.23*(.7+.3*o.h),.27*o.h));
  k.add(loafGeo(half),(x,y,z)=>{
    if(half&&Math.abs(y)<.004)return mixC('#fff3d2','#f0cf90',sm(.7,1,Math.hypot(x*.9,z)));
    const c=mixC(o.e,o.c,sm(-.5,.45,y));c.lerp(C('#a85a1c'),sm(.72,1,Math.abs(x))*.45);
    if(y>.25){const u=(x+z*.32+2)*2.6%1;c.lerp(C('#ffe6b0'),(1-sm(.12,.2,Math.abs(u-.5)))*sm(.35,.6,y)*(1-sm(.55,.75,Math.abs(x))))}return c},A);
  if(o.seed&&half>=0)for(let i=0;i<34;i++){const x=Math.sin(i*2.4)*.62,z=Math.sin(i*5.1)*.6,w=Math.pow(1-Math.pow(Math.abs(x),2.8),.5),y=Math.sqrt(Math.max(0,w*w-z*z));k.add(LEAF,'#fffbe8',mt(0,0,0,1).multiply(m).multiply(mt(x*.8*o.l,y*.23,z*.27,.022,.01,.013,0,i,0)))}
  return k}
const layerXs=[-.48,-.24,0,.24,.48];
const layerMesh=k=>{const b=new Mk(),n=k==='trung'?3:k==='ngo'||k==='ot'?7:k==='pate'?6:5;for(let i=0;i<n;i++)TOP[k].f(b,(i/(n-1)-.5)*1.02,(i%2)*.008,(i%2-.5)*.07+.02,i*1.7,k==='trung'?.95:1);return b.mesh(k)};
function heapMesh(k){const b=new Mk(),N=k==='trung'?5:k==='ngo'?14:k==='ot'?20:k==='chua'?10:12;for(let i=0;i<N;i++){const a=i*2.4,r=k==='trung'?.13*Math.min(1,i):.21*Math.sqrt((N-i)/N);TOP[k].f(b,Math.cos(a)*r,i/N*.17,Math.sin(a)*r,i*1.3,k==='ot'?1.1:.85)}return b.mesh(k)}
function wrapMesh(t){
  const k=new Mk();loafAdd(k,t,0,mt(-.06,.2,0));const o=LOAVES[t],s=.8+.2*o.h;
  k.add(lathe([[.235,-.52],[.262,-.5],[.29,-.2],[.285,.2],[.25,.5],[.19,.6],[.1,.63],[0,.63]],20),(x,y,z)=>C(Math.abs(y-.36)<.03||Math.abs(y+.4)<.03?'#2f8f4e':Math.abs(y)<.13?'#e5392f':'#fffaf0'),mt(.2,.2,0,s,1,s,0,0,-PI/2));
  for(const x of[-.02,.42])k.add(tor(.293,.014),'#f28c1e',mt(x,.2,0,s,s,1,0,PI/2));
  return k.mesh('wrap')}

/* ---------- quán ---------- */
const BOWL=lathe([[0,0],[.16,0],[.18,.02],[.34,.14],[.37,.2],[.345,.2],[.31,.14],[.15,.05],[0,.045]],36);
const bowlMesh=()=>new Mk().add(BOWL,(x,y,z)=>{const r=Math.hypot(x,z);if(r>.335&&y>.17)return C('#2c5aa0');if(r>.2&&y<.14&&Math.sin(Math.atan2(z,x)*14)>.55&&y>.05)return C('#4a78bd');return C('#fbfaf4')}).mesh();
const basketMesh=()=>new Mk().add(rbox(1.0,.16,.56,.07),(x,y)=>C(Math.sin(x*60)*Math.sin(y*60)>0?'#c8924a':'#a87333'),mt(0,.08,0)).add(rbox(.9,.05,.46,.02),'#7a4e22',mt(0,.15,0)).mesh();
function tileRoof(w,d,h,y,z,c1='#e2785a',c2='#d5674a',snow=true){
  const k=new Mk(),n=Math.round(w/.2),L=Math.hypot(d,h),a=Math.atan2(h,d);
  for(const s of[-1,1]){k.add(rbox(w,.05,L,.01),'#b9573d',mt(0,y+h/2-.04,z+s*d/2,1,1,1,s*a));
    for(let i=0;i<n;i++)k.add(cyl(.5,.5,8),(x,yy)=>C(Math.floor((yy+.5)*L/.26)%2?c1:c2),mt((i+.5)/n*w-w/2,y+h/2,z+s*d/2,.17,L+.06,.1,s*(a+PI/2)))}
  if(!snow)k.add(cap(.09,w-.1),'#c9634a',mt(0,y+h+.03,z,1,1,1,0,0,PI/2));else{
  k.add(cap(.13,w-.1),'#ffffff',mt(0,y+h+.05,z,1,1,1,0,0,PI/2)); // tuyết đọng trên mái
  for(const s of[-1,1])for(let i=0;i<w*2.6;i++){const u=(i+.5)/(w*2.6),q=.1+(i*7%5)*.055;k.add(ball(14,8),'#ffffff',mt(u*w-w/2,y+h-q*h*.9,z+s*d*q,.24,.07,.2+(i*3%4)*.05,s*a));if(i%2)k.add(ball(12,8),'#f7fbff',mt(u*w-w/2,y+.02,z+s*d*.98,.2,.075,.1,s*a))}}
  for(const s of[-1,1])k.add(lathe([[0,.4],[.05,.32],[.1,.1],[.1,0]],12),'#c9634a',mt(s*w/2,y+h,z,1,1,1,0,0,-s*.55));
  return k}
const LANT=(c)=>new Mk().add(cyl(),'#5a3a22',mt(0,.02,0,.012,.36,.012)).add(ball(20,14),(x,y,z)=>mixC(c,'#ffd98a',Math.max(0,Math.cos(Math.atan2(z,x)*8))*.35*(1-Math.abs(y))),mt(0,-.32,0,.2,.21,.2)).add(cyl(),GOLD,mt(0,-.13,0,.09,.05,.09)).add(cyl(),GOLD,mt(0,-.51,0,.09,.05,.09)).add(cap(.02,.16),'#ffcf4a',mt(0,-.65,0)).mesh('lan');
function house(k,x,z,w,h,wall,shut){
  k.add(rbox(w,h,1.4,.04),wall,mt(x,h/2,z));const f=z+.71;
  k.add(rbox(w*.3,1.25,.06,.02),'#c58a62',mt(x,.63,f)).add(rbox(w*.02,1.2,.08,.005),'#9a6545',mt(x,.63,f));
  for(const s of[-1,1])for(const y of h>2.8?[1,2.25]:[1])k.add(rbox(w*.2,.62,.07,.02),(a,b)=>C(Math.sin(b*50)>0?shut:'#6fb3a5'),mt(x+s*w*.32,y,f));
  if(h>2.8)k.add(rbox(w*.2,.62,.07,.02),(a,b)=>C(Math.sin(b*50)>0?shut:'#6fb3a5'),mt(x,2.25,f)).add(rbox(w*.96,.05,.35,.02),'#ffffff',mt(x,1.62,f+.1));
}

/* ---------- Giáng sinh ---------- */
function tree(){const k=new Mk().add(cyl(),'#a8703f',mt(0,.18,0,.13,.4,.13));
  for(let i=0;i<4;i++){const r=.82-i*.19,y=.34+i*.44;k.add(lathe([[0,.72],[.1,.62],[.5,.24],[.96,.02],[1,-.05],[.9,-.1],[0,-.05]],28),(x,yy)=>mixC('#4fae7c','#8fd4a8',sm(.2,.8,yy)),mt(0,y,0,r,.95,r));
    for(let j=0;j<7-i;j++){const a=j*6.283/(7-i)+i*.8;k.add(ball(12,8),['#ff5d5d','#ffd04a','#ffffff','#ff9fbb'][(i+j)%4],mt(Math.cos(a)*r*.9,y+.03,Math.sin(a)*r*.9,.075))}}
  const s=new T3.Shape();for(let i=0;i<10;i++){const r=i%2?.1:.23,a=i*PI/5;s[i?'lineTo':'moveTo'](Math.sin(a)*r,Math.cos(a)*r)}k.add(new T3.ExtrudeGeometry(s,{depth:.06,bevelSize:.02,bevelThickness:.02}),'#ffcf3f',mt(0,2.5,-.03));return k.mesh('tree')}
function gift(k,x,y,z,s,c,r,ry=0){const M=mt(x,y,z,s,s,s,0,ry),q=(...a)=>new T3.Matrix4().multiplyMatrices(M,mt(...a));k.add(rbox(1,.8,1,.1),c,q(0,.4,0)).add(rbox(.18,.83,1.03,.04),r,q(0,.4,0)).add(rbox(1.03,.83,.18,.04),r,q(0,.4,0));for(const d of[-1,1])k.add(tor(.15,.055),r,q(d*.15,.92,0,1,.8,1,0,0,d*.5))}
function snowman(){const k=new Mk().add(ball(28,20),'#ffffff',mt(0,.42,0,.5,.45,.5)).add(ball(28,20),'#ffffff',mt(0,1.05,0,.38,.35,.37)).add(lathe([[0,.2],[.04,.0],[0,0]],12),'#ff9a3d',mt(0,1.03,.36,1,1,1,PI/2));
  for(const s of[-1,1])k.add(ball(12,8),INKC,mt(s*.13,1.12,.33,.04,.05,.03)).add(ball(12,8),'#ffb3ae',mt(s*.22,1.0,.29,.06,.035,.03)).add(cap(.025,.34),'#a8703f',mt(s*.56,.62,0,1,1,1,0,0,-s*1.0));
  k.add(tor(.29,.075),'#f0483f',mt(0,.8,0,1,1,1,PI/2)).add(rbox(.13,.3,.07,.03),'#f0483f',mt(.16,.62,.42,1,1,1,-.15));NONLA(k,1.36,.85);return k.mesh('snowman')}
const GLOW=[0,1].map(()=>new T3.MeshBasicMaterial({vertexColors:true}));
function fairy(w,y,z){const a=[new Mk(),new Mk()],wire=new Mk(),n=Math.round(w/.24);for(let i=0;i<=n;i++){const x=i/n*w-w/2,yy=y-Math.abs(Math.sin(i/n*PI*5))*.13;a[i%2].add(ball(10,8),['#ff6b6b','#ffe27a','#8be0b0','#ffffff'][i%4],mt(x,yy,z,.05,.065,.05))}return a.map((k,i)=>{const o=k.mesh('fairy',GLOW[i]);o.castShadow=o.receiveShadow=false;return o})}
