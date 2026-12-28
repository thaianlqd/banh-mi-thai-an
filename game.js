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
 pour:()=>{hiss(.45,900,.16);hiss(.4,2400,.08,.1)},clink:()=>{tone(1700,.12,'sine',.09);tone(2300,.1,'sine',.05,0,.03)},snap:()=>{hiss(.05,6000,.2);hiss(.06,3000,.16,.07)},
 drum:()=>[0,.18,.36,.45,.54,.8,.98].forEach((t,i)=>{tone(120,.25,'sine',.4,60,t);if(i%2)hiss(.12,6500,.12,t)}),rain:()=>hiss(.5,2600,.045),
 talk(p=1){const n=2+Math.random()*3|0;for(let i=0;i<n;i++)tone(rnd(330,460)*p,.07,'triangle',.07,rnd(300,520)*p,i*.085)},
 meow(p=1){if(!ac||save.mute)return;const s=ac.currentTime,o=ac.createOscillator(),b=ac.createBiquadFilter(),g=ac.createGain();o.type='sawtooth';o.frequency.setValueAtTime(420*p,s);o.frequency.linearRampToValueAtTime(760*p,s+.12);o.frequency.linearRampToValueAtTime(430*p,s+.42);b.type='bandpass';b.Q.value=3;b.frequency.setValueAtTime(900,s);b.frequency.linearRampToValueAtTime(2100,s+.15);b.frequency.linearRampToValueAtTime(800,s+.42);g.gain.setValueAtTime(.001,s);g.gain.linearRampToValueAtTime(.2,s+.07);g.gain.linearRampToValueAtTime(.001,s+.44);o.connect(b).connect(g).connect(master);o.start(s);o.stop(s+.46)}
};
const unlock=()=>{try{if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=.8;{const lim=ac.createDynamicsCompressor();lim.threshold.value=-12;lim.knee.value=8;lim.ratio.value=14;lim.attack.value=.002;lim.release.value=.12;const out=ac.createGain();out.gain.value=.8;master.connect(lim).connect(out).connect(ac.destination)}}if(ac.state!=='running')ac.resume()}catch(e){}};
// Jingle Bells rồi tới giai điệu ngũ cung, tiếng gảy kiểu đàn tranh kèm lục lạc
const TUNE=[76,0,76,0,76,0,0,0,76,0,76,0,76,0,0,0,76,0,79,0,72,0,0,74,76,0,0,0,0,0,0,0,77,0,77,0,77,0,0,77,77,0,76,0,76,0,76,76,79,0,79,0,77,0,74,0,72,0,0,0,0,0,0,0,72,0,74,77,79,0,77,74,72,0,69,72,74,0,0,0,77,0,79,81,84,0,81,79,77,79,77,74,72,0,0,0,69,0,72,74,77,0,74,72,69,67,69,72,74,0,77,0,79,81,79,77,74,0,72,74,77,0,72,0,65,0,0,0],BASS=[48,48,48,48,53,48,55,48,53,53,57,60,53,58,60,53];
const TUNE2=TUNE.slice(64).concat(TUNE.slice(64)),BASS2=BASS.slice(8).concat(BASS.slice(8));
const pluck=(m,v,at)=>{const f=440*2**((m-69)/12);tone(f*1.02,.55,'triangle',v,f,at);tone(f*2,.22,'sine',v*.5,0,at)};
/* Bộ chơi nhạc cho các nhóm. Mỗi bài: dạo 1 ô, dồn 1 ô, bùng 4 ô, nghỉ 2 ô rồi quay lại. Bài nằm trong groups.js */
let kI=0,kT=0,kS=SONGS[0],KSTEP=60/118/4;
const noteHz=m=>440*2**((m-69)/12);
const hey=at=>{tone(520,.16,'sawtooth',.035,330,at);tone(780,.13,'square',.02,520,at);hiss(.09,1300,.1,at)}; // tiếng hô “hey”
function kbeat(){
  if(!kT||kT<ac.currentTime-.3)kT=ac.currentTime+.05;KSTEP=15/kS.bpm;
  while(kT<ac.currentTime+.5){const S=kS,at=kT-ac.currentTime,i=kI<128?kI:32+(kI-128)%96,s=i%16,bar=i>>4,ro=S.r[bar],n=S.n[(i+32)%64],intro=bar===0,build=bar===1,drop=bar>1&&bar<6;
    if(intro?s%8===0:build?s%4===0:S.k.includes(s)||bar%4===3&&s===13){tone(150,.22,'sine',.46,42,at);hiss(.02,3000,.08,at)}
    if(!intro&&!build&&S.sn.includes(s)){hiss(.13,1900,.23,at);hiss(.05,4200,.12,at+.012);if(drop)hiss(.09,1100,.1,at+.02)}
    if(build&&(s<8?s%2===0:true))hiss(.05,1500+s*150,.06+s*.009,at); // trống dồn
    if(build&&s===0)tone(noteHz(S.b0-12),KSTEP*15,'sawtooth',.028,noteHz(S.b0+12),at);
    if(S.trap||s%2===0||bar%2&&s>12)hiss(.03,8800,s%4===2?.1:.05,at);
    if(S.trap&&(s===7||s===15&&bar%2))hiss(.025,9300,.06,at+KSTEP/2);
    if(!build&&S.bs.includes(s)){const f=noteHz(ro+(S.oct&&S.bs.indexOf(s)%2?12:0));tone(f,S.sub?.42:.2,S.sub?'sine':'triangle',S.sub?.34:.24,f*.985,at);if(S.sub)tone(f*2,.2,'triangle',.07,0,at);if(drop&&(S.saw||!S.sub))tone(f*2,.13,'sawtooth',S.saw?.045:.028,0,at)}
    if(!build&&S.st.includes(s))for(const q of S.q)tone(noteHz(ro+q),S.sub?.2:.13,S.sub?'sawtooth':'triangle',S.sub?.022:.045,0,at);
    if(n&&(drop||intro)){const v=(S.lw==='triangle'?.1:.04)*(intro?.55:1);tone(noteHz(n),.15,S.lw,v,0,at);if(drop)tone(noteHz(n+12),.1,'triangle',.035,0,at)}
    if(drop&&(s===4&&bar%2||s===12))hey(at);
    if(bar===2&&s===0){hiss(1.1,3200,.2,at);tone(90,.6,'sine',.36,34,at)}
    kI++;kT+=KSTEP}}
const beatNow=()=>ac&&kT&&ac.state==='running'&&!save.mute&&save.music?Math.max(0,(kI-(kT-ac.currentTime)/KSTEP)/4):time*kS.bpm/60;
const cheer=()=>{hiss(1.3,1500,.13);hiss(1.1,2600,.1,.1);[0,.12,.3].forEach((t,i)=>tone(900+i*220,.35,'sine',.03,1500+i*160,t))};
function music(){
  if(!ac||save.mute||!save.music||!G||G.pause||ac.state!=='running'){musT=kT=0;return}
  if(mvP&&mvP.on){musT=kT=0;return}
  if(G.idolOn){musT=0;return kbeat()}
  if(!musT)musT=ac.currentTime+.05;
  while(musT<ac.currentTime+.5){const at=musT-ac.currentTime,i=musI%128,xm=save.season==='noel',n=(xm?TUNE:TUNE2)[i];if(n)pluck(n,.07,at);if(i%8===0)pluck((xm?BASS:BASS2)[i>>3],.1,at);if(i%8===4)pluck((xm?BASS:BASS2)[i>>3]+7,.05,at);if(i%2===0)hiss(.05,7200,i%4?.05:.09,at);musI++;musT+=.175}
}
const buzz=n=>{try{navigator.vibrate&&navigator.vibrate(n)}catch(e){}};

/* =================== TIẾN TRÌNH =================== */
const HASH0=location.hash;const KEY='banhmi-thai-an-v1', fresh=()=>({day:1,money:0,up:{},stars:{},served:0,mute:false,music:true,taught:false,seen:{},last:{},own:[],wear:{},deco:{bang:'do',quay:'ngoc',them:[]},season:'noel',place:'hoian'});
let save=fresh();const season=()=>SEASONS[save.season]||SEASONS.noel,place=()=>PLACES[save.place]||PLACES.hoian;let chal=null;const today=()=>G?G.d:chal?chal.d:save.day;
// bản lưu nhận từ mã hoặc link: chỉ giữ dữ liệu hợp lệ
const clean=o=>{
  const f=fresh(),n=(v,hi=1e7)=>Math.max(0,Math.min(hi,Math.floor(+v)||0)),ob=v=>v&&typeof v==='object'?v:{},has=(L,k)=>Object.prototype.hasOwnProperty.call(L,k);o=ob(o);
  f.day=Math.max(1,n(o.day,9999));f.money=n(o.money)+n(o.pend);f.served=n(o.served);f.taught=!!o.taught;f.mute=!!o.mute;f.music=o.music!==false;
  for(const u of UPS)if(ob(o.up)[u.k])f.up[u.k]=n(o.up[u.k],u.c.length);for(const k in ob(o.stars))if(/^\d{1,4}$/.test(k))f.stars[k]=n(o.stars[k],3);
  for(const k in PERS){if(n(ob(o.seen)[k]))f.seen[k]=n(o.seen[k]);const l=ob(ob(o.last)[k]);if(Array.isArray(l.w)&&l.w.length&&l.w.length<6&&l.w.every(t=>has(TOP,t))&&has(LOAVES,l.l))f.last[k]={w:[...new Set(l.w)],l:l.l,d:has(DRINK,l.d)?l.d:null}}
  if(Array.isArray(o.own))f.own=[...new Set(o.own.map(String))].filter(id=>{const[a,b]=id.split(':');return has(SLOTS,a)?has(SLOTS[a][1],b):has(DECO,a)&&has(DECO[a],b)});
  for(const w in STAFF)for(const a in SLOTS){const v=ob(ob(o.wear)[w])[a];if(v===''||typeof v==='string'&&has(SLOTS[a][1],v))(f.wear[w]||(f.wear[w]={}))[a]=v}
  const d=ob(o.deco);for(const a of['bang','quay'])if(has(DECO[a],d[a]))f.deco[a]=d[a];if(Array.isArray(d.them))f.deco.them=Object.keys(DECO.them).filter(k=>d.them.includes(k));
  if(has(SEASONS,o.season))f.season=o.season;if(has(PLACES,o.place))f.place=o.place;
  if(/^[a-z0-9]{6,20}$/.test(o.id))f.id=o.id;f.at=n(o.at,Date.now());f.kept=n(o.kept,9999);return f};
const pack=()=>btoa(JSON.stringify(save)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const unpack=t=>{try{const o=JSON.parse(atob(String(t).trim().replace(/^[^]*#luu=/,'').replace(/\s/g,'').replace(/-/g,'+').replace(/_/g,'/')));return o&&typeof o==='object'&&o.day>0?clean(o):null}catch(e){return null}};
/* Lưu 2 kho trên máy: localStorage (ghi tức thì) và IndexedDB (dự phòng). Lúc mở game lấy bản mới nhất. */
const okSave=o=>o&&typeof o==='object'&&o.day>0?o:null,read=k=>{try{return okSave(JSON.parse(localStorage.getItem(k)))}catch(e){return null}};
const norm=o=>{const D=fresh(),s={...D,...o};for(const k of['wear','deco'])s[k]={...D[k],...s[k]};return s};
let idb=null,idbBusy=false,idbNext=null,badLS=false,badDB=false;
const openDB=()=>idb||(idb=new Promise((ok,no)=>{const r=indexedDB.open(KEY,1);r.onupgradeneeded=()=>r.result.createObjectStore('s');r.onsuccess=()=>ok(r.result);r.onerror=r.onblocked=()=>no(r.error)}));
const readDB=async()=>{try{const d=await openDB();return await new Promise(ok=>{const r=d.transaction('s').objectStore('s').get('save');r.onsuccess=()=>{try{ok(okSave(JSON.parse(r.result)))}catch(e){ok(null)}};r.onerror=()=>ok(null)})}catch(e){badDB=true;return null}};
const writeDB=async t=>{idbNext=t;if(idbBusy)return;idbBusy=true;
  try{const d=await openDB();while(idbNext!==null){const v=idbNext;idbNext=null;await new Promise((ok,no)=>{const x=d.transaction('s','readwrite');x.objectStore('s').put(v,'save');x.oncomplete=ok;x.onerror=x.onabort=no})}badDB=false}catch(e){badDB=true;idb=null}idbBusy=false};
const store=()=>{if(!save.id)save.id=(Math.random().toString(36).slice(2)+Date.now().toString(36)).slice(0,16);save.at=Math.max((save.at||0)+1,Date.now());
  const t=JSON.stringify(save);try{localStorage.setItem(KEY,t);badLS=localStorage.getItem(KEY)!==t}catch(e){badLS=true}writeDB(t);later()};
// game mở ở tab khác đã lưu bản mới hơn: nhận bản đó, đừng ghi đè dữ liệu cũ lên
function adopt(o){if(!o||!((o.at||0)>(save.at||0))||mode==='fly')return;
  const p=save.pend||0;save=norm(o);
  if(G){if((save.pend||0)!==p){save.money+=save.pend||0;save.pend=0;G.kept=G.cash;store()}return}
  dressWorld();dressStaff();if(over.hidden&&!fitOn)screenHome()}
const sync=()=>adopt(read(KEY));
/* =================== TÀI KHOẢN: bản lưu trên mạng (Firebase, gói miễn phí) ===================
   CLOUD là địa chỉ công khai, không phải bí mật: quyền đọc ghi do luật trong database.rules.json giữ.
   Không bao giờ ghi mật khẩu vào mã nguồn hay vào máy, chỉ giữ thẻ đăng nhập. */
const CLOUD={key:'AIzaSyB0sSrF6FLbzDS4i0mQAxc_r411mFAQ9dQ',db:'https://banh-mi-game-default-rtdb.asia-southeast1.firebasedatabase.app'};
const ACC=KEY+'-tk';let acc=null,tok=null,tokEnd=0,etag=null,dirty=false,pushT=0,pushing=false,asking=false,cloudAt=0;
try{acc=CLOUD&&JSON.parse(localStorage.getItem(ACC))}catch(e){}
const keepAcc=()=>{try{acc?localStorage.setItem(ACC,JSON.stringify(acc)):localStorage.removeItem(ACC)}catch(e){}};
const post=async(u,b)=>{const r=await fetch(u+'?key='+CLOUD.key,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)}),j=await r.json().catch(()=>({}));if(!r.ok)throw Object.assign(Error(j.error&&j.error.message||'HTTP '+r.status),{auth:r.status===400||r.status===403});return j};
async function token(){if(tok&&Date.now()<tokEnd)return tok;
  const j=await post('https://securetoken.googleapis.com/v1/token',{grant_type:'refresh_token',refresh_token:acc.rt});acc.rt=j.refresh_token;keepAcc();tokEnd=Date.now()+(j.expires_in-120)*1e3;return tok=j.id_token}
const slot=async()=>`${CLOUD.db}/saves/${acc.uid}.json?auth=${await token()}`;
// lấy bản trên mạng về; cùng một người chơi thì giữ bản đi xa hơn, khác người chơi thì hỏi
async function pull(){if(!acc||asking)return;
  const r=await fetch(await slot(),{headers:{'X-Firebase-ETag':'true'},cache:'no-store'});if(!r.ok)throw Error('HTTP '+r.status);etag=r.headers.get('ETag');settle(okSave(await r.json()))}
function settle(raw){
  if(!raw){if(save.served||save.money){dirty=true;later()}return}
  const o=clean(raw);cloudAt=Date.now();
  if(!save.served&&!save.money)return useCloud(o);
  if(o.id!==save.id){if(G){etag=null;return}asking=true;found=o;return screenFound(true)}
  if(o.served>save.served||o.served===save.served&&o.at>(save.at||0)&&!dirty)return useCloud(o);
  if((save.at||0)>o.at){dirty=true;later()}}
function useCloud(o){o.at=Math.max(o.at,(save.at||0)+1);if(G&&save.pend)o.pend=save.pend;[o.mute,o.music]=[save.mute,save.music];dirty=false;adopt(o);const t=JSON.stringify(save);try{localStorage.setItem(KEY,t)}catch(e){}writeDB(t)}
const later=()=>{if(!acc)return;dirty=true;if(!pushT&&!asking)pushT=setTimeout(push,3000)};
async function push(){clearTimeout(pushT);pushT=0;if(!acc||!dirty||asking)return;if(pushing){pushT=setTimeout(push,1000);return}pushing=true;dirty=false;let again=0;
  try{if(!etag)await pull();
    if(!asking){dirty=false;clearTimeout(pushT);pushT=0;const r=await fetch(await slot(),{method:'PUT',keepalive:true,headers:{'Content-Type':'application/json','X-Firebase-ETag':'true',...(etag?{'if-match':etag}:{})},body:JSON.stringify(save)});
      if(r.status===412){etag=r.headers.get('ETag');dirty=true;settle(okSave(await r.json()));again=dirty?500:0} // máy khác vừa lưu
      else if(!r.ok)throw Error('HTTP '+r.status);else{etag=r.headers.get('ETag');cloudAt=Date.now()}}
  }catch(e){dirty=true;if(e.auth){acc=null;tok=null;keepAcc();if(mode==='home'&&over.hidden)homeUI()}else again=15000}
  pushing=false;if(acc&&dirty&&!asking){clearTimeout(pushT);pushT=setTimeout(push,again||3000)}}
const pullSoon=()=>{if(acc&&!dirty&&!pushing)pull().catch(()=>{})};
addEventListener('online',()=>{if(dirty)push();else pullSoon()});
const UPS=[
 {k:'lo',n:'Lò đất của Tôm',t:'Bánh chín nhanh hơn',c:[100,200,340,520,760]},{k:'dao',n:'Dao xịn của Cherry',t:'Châm topping nhanh hơn',c:[100,190,320,500,720]},
 {k:'tra',n:'Trà đá của Xoài',t:'Khách kiên nhẫn hơn',c:[120,220,360,540,780]},{k:'loa',n:'Áo gấm của sếp',t:'Sếp ra tay sớm và lâu hơn',c:[180,340,560]},{k:'den',n:'Đèn lồng Hội An',t:'Quán đẹp hơn, thêm tiền boa',c:[140,280,460]}];
const lv=k=>save.up[k]||0, goalOf=d=>Math.min(480,Math.round((150+(d-1)*28)/10)*10);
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
  for(const k of DK)IMG[k]=shoot(cupMesh(k,1),[0,.35,1],.7);
  R.shadowMap.enabled=true;
}

// chụp thêm ảnh lúc đang chơi rồi trả khung hình về như cũ
function snap(f,n=160){R.setPixelRatio(1);R.setSize(n,n,false);R.setClearColor(0,0);const sh=R.shadowMap.enabled;R.shadowMap.enabled=false;let v;try{v=f()}finally{R.shadowMap.enabled=sh;R.setPixelRatio(Math.min(devicePixelRatio||1,2)*qual);R.setSize(innerWidth,innerHeight,false);R.render(sc,cam)}return v}
const pic=(k,f,...a)=>IMG[k]||(IMG[k]=snap(()=>shoot(f(),...a)));
/* ---- cảnh cố định ---- */
const front=grp('front'),back=grp('back'),lights=grp('lights'),play=grp('play'),staff=grp('staff');sc.add(front,back,lights,play,staff);
let signTex;
function signCv(st=save.deco.bang,n=1024){
  const c=document.createElement('canvas');c.width=n;c.height=n*300/1024;const x=c.getContext('2d');x.scale(n/1024,n/1024);const T={do:['#e0473f','#ffe9b8','#fff6dc'],go:['#b87b49','#7a4a2a','#fff3d6'],neon:['#33224f','#57e0ff','#ff8fd0']}[st];
  x.fillStyle=T[0];x.fillRect(0,0,1024,300);if(st==='go'){x.strokeStyle='#a56a3b';x.lineWidth=5;for(let i=1;i<5;i++){x.beginPath();x.moveTo(0,i*60);x.bezierCurveTo(300,i*60-16,700,i*60+16,1024,i*60);x.stroke()}}
  if(st==='neon'){x.shadowColor=T[1];x.shadowBlur=26}x.strokeStyle=T[1];x.lineWidth=12;x.strokeRect(20,20,984,260);if(st==='neon')x.shadowColor=T[2];x.fillStyle=T[2];x.textAlign='center';x.textBaseline='middle';x.font='150px Lobster, "Baloo 2", cursive';x.fillText('Bánh mì Thái An',512,154,930);return c}
function drawSign(){const c=signCv();if(!signTex){signTex=new T3.CanvasTexture(c);signTex.colorSpace=T3.SRGBColorSpace;signTex.anisotropy=4}else{signTex.image=c;signTex.needsUpdate=true}return signTex}
const signM=new T3.MeshStandardMaterial({roughness:.5});
const tileTex=()=>memo('tile',()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.fillStyle='#fff8ea';x.fillRect(0,0,128,128);x.fillStyle='#8db4e0';for(const[a,b]of[[0,0],[128,0],[0,128],[128,128]]){x.beginPath();x.arc(a,b,44,0,7);x.fill()}x.fillStyle='#fff8ea';for(const[a,b]of[[0,0],[128,0],[0,128],[128,128]]){x.beginPath();x.arc(a,b,28,0,7);x.fill()}x.fillStyle='#f2b36b';for(let i=0;i<4;i++){x.save();x.translate(64,64);x.rotate(i*PI/2);x.beginPath();x.ellipse(0,-20,9,19,0,0,7);x.fill();x.restore()}x.fillStyle='#e0605a';x.beginPath();x.arc(64,64,8,0,7);x.fill();
  const t=new T3.CanvasTexture(c);t.colorSpace=T3.SRGBColorSpace;t.wrapS=t.wrapT=T3.RepeatWrapping;t.anisotropy=4;return t});
const tilePlane=(w,h,s=2)=>{const g=new T3.PlaneGeometry(w,h),u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,(u.getX(i)-.5)*w*s,(u.getY(i)-.5)*h*s);const m=new T3.Mesh(g,memo('tileM',()=>new T3.MeshStandardMaterial({map:tileTex(),roughness:.6})));m.receiveShadow=true;return m};
const fS=grp('fs'),bS=grp('bs'),fP=grp('fp'),bP=grp('bp'),stallG=grp('stall'),decoG=grp('deco');
function world(){
  sc.add(stallG,decoG,...fairy(6,3.02,-2.62),...fairy(6,3.02,-.9));signM.map=drawSign();
  const sg=new T3.Mesh(new T3.PlaneGeometry(3.3,.97),signM);sg.rotation.y=PI;sg.position.set(0,3.62,-2.6);
  const bd=new Mk().add(rbox(3.42,1.08,.08,.04),'#ffffff',mt(0,3.62,-2.55)).mesh();
  const w=new Mk();w.add(rbox(7.4,4,.2,.04),'#ffe0a3',mt(0,2,3.2)).add(rbox(7.4,.8,.24,.04),'#9dd8c5',mt(0,.4,3.18));
  for(const x of[-2.1,2.1])w.add(rbox(1.2,1.5,.1,.03),'#83c9b8',mt(x,2.1,3.06)).add(rbox(1.36,.1,.14,.03),'#ffffff',mt(x,1.3,3.05));
  front.add(sg,bd,w.mesh(),fS,fP);back.add(bS,bP);
  // chậu tre hai bên quán
  for(const x of[-3.3,3.3]){const p=new Mk().add(lathe([[0,0],[.2,0],[.3,.3],[.33,.42],[.28,.42],[.25,.3],[0,.3]]),'#ef8a72',mt(x,0,-2));for(let i=0;i<11;i++){const a=i*2.4;p.add(LEAF,i%2?'#7cc68a':'#63b57a',mt(x+Math.cos(a)*.24,.72+(i%4)*.17,-2+Math.sin(a)*.22,.09,.3,.05,Math.sin(a)*.6,a,-Math.cos(a)*.6))}sc.add(p.mesh())}
  dressWorld();
}
const skyNow=new T3.Color('#cfe0fb');let wet=0;
/* thay cảnh theo mùa, địa điểm và đồ trang trí; mô hình đã dựng thì dùng lại */
function dressWorld(){
  const se=season(),pl=place(),sn=save.season==='noel',q=DECO.quay[save.deco.quay],one=(g,k,f)=>{g.clear();g.add(memo(k,()=>{const o=grp(k);f(o);return o}))};
  one(fS,'fs'+save.season,o=>se.front(o));one(bS,'bs'+save.season,o=>se.back(o));one(fP,'fp'+save.place,o=>pl.front(o));one(bP,'bp'+save.place+sn,o=>pl.back(o,sn));
  stallG.clear();
  stallG.add(memo('gr'+save.place,()=>{const m=new Mk().add(new T3.CircleGeometry(16,48),pl.ground,mt(0,0,-3,1,1,1,-PI/2)).mesh('ground');m.castShadow=false;return m}));
  stallG.add(memo('q'+save.deco.quay,()=>{const s=new Mk(),o=grp('q');s.add(rbox(5.6,.86,.6,.06),q.side2,mt(0,.43,-1.75)).add(rbox(5.9,.1,.84,.045),'#fff1da',mt(0,.9,-1.75));
    for(const x of[-2.72,2.72])s.add(cyl(.5,.5,14),'#d9705a',mt(x,1.6,-1.75,.17,3.2,.17)).add(cyl(.5,.5,14),'#ffffff',mt(x,.09,-1.75,.32,.18,.32));s.add(rbox(5.9,.13,.13,.03),'#d9705a',mt(0,3.02,-1.75));o.add(s.mesh());
    if(q.tile){const t=tilePlane(5.4,.72);t.rotation.y=PI;t.position.set(0,.43,-2.056);o.add(t)}return o}));
  stallG.add(memo('roof'+sn,()=>{const m=tileRoof(6.2,.72,.5,3.1,-1.75,undefined,undefined,sn).mesh('roof');m.castShadow=false;return m}));
  drawSign();signM.emissive.set(save.deco.bang==='neon'?'#ffffff':'#000000');signM.emissiveMap=save.deco.bang==='neon'?signTex:null;signM.emissiveIntensity=.7;signM.needsUpdate=true;
  decoG.clear();const has=k=>save.deco.them.includes(k);
  if(has('radio')){const m=memo('radio',radioMesh);m.position.set(wide?2.25:.62,.95,-1.62);decoG.add(m)}
  if(has('tai')){const m=memo('taiM',taiMesh);m.position.set(wide?-2.0:-.62,.95,-1.62);decoG.add(m)}
  if(has('cub')){const a=memo('cubA',()=>cubAdd(new Mk(),'#5cc3b0').mesh('cub')),b=memo('cubB',()=>a.clone());a.position.set(wide?-3.9:-.75,0,wide?-4.2:-7.5);a.rotation.y=.35;a.userData.in=1;b.position.set(wide?-3.4:0,0,wide?-4.35:-5.5);b.scale.setScalar(wide?1:.5);b.rotation.y=PI+.2;b.userData.out=1;decoG.add(a,b)}
  hemi.color.set(se.hemi[0]);hemi.groundColor.set(se.hemi[1]);hemi.intensity=se.hemi[2];sun.color.set(se.sun[0]);sun.intensity=se.sun[1];
  flakes.material.color.set(se.fl[0]);flakes.material.size=se.fl[1];skyNow.set(se.sky);wet=0;if(sc.fog){sc.fog.color.copy(skyNow);sc.background.copy(skyNow)}
}
/* thay đồ cho cả quán */
function dress(c,k,f){if(c.userData.fit===k)return;const m=f();c.userData.fit=k;delete c.userData.hy;c.traverse(o=>o.isMesh&&o.geometry.dispose());c.clear();for(const o of m.children.slice())c.add(o)}
function dressStaff(){for(const w in CAST){const o=wearing(w,save.wear,save.season);dress(CAST[w],w+Object.values(o).join(),()=>makeStaff(w,o))}
  const x=wearing('xoai',save.wear,save.season);IMG.xoai=pic('xoai'+Object.values(x).join(),()=>makeStaff('xoai',x),[.1,.15,1],.86);
  const b=wearing('boss',save.wear,save.season);IMG.boss=pic('boss'+Object.values(b).join(),()=>makeStaff('boss',b),[0,.12,1],.62,.36);$('#boss span').style.backgroundImage=`url(${IMG.boss})`}
const flakes=(()=>{const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d'),q=x.createRadialGradient(16,16,2,16,16,15);q.addColorStop(0,'#fff');q.addColorStop(.6,'rgba(255,255,255,.9)');q.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=q;x.fillRect(0,0,32,32);
  const N=130,p=new Float32Array(N*3);for(let i=0;i<N;i++){p[i*3]=rnd(-6,6);p[i*3+1]=rnd(0,8);p[i*3+2]=rnd(-9,-2.4)}const ge=new T3.BufferGeometry();ge.setAttribute('position',new T3.BufferAttribute(p,3));const o=new T3.Points(ge,new T3.PointsMaterial({size:.13,map:new T3.CanvasTexture(c),transparent:true,depthWrite:false}));o.frustumCulled=false;sc.add(o);return o})();
const dropM=(()=>{const N=110,p=new Float32Array(N*6);for(let i=0;i<N;i++){const x=rnd(-5,5),y=rnd(0,8),z=rnd(-9,-2.6);p.set([x,y,z,x+.04,y+.34,z],i*6)}const g=new T3.BufferGeometry();g.setAttribute('position',new T3.BufferAttribute(p,3));const o=new T3.LineSegments(g,new T3.LineBasicMaterial({color:'#dcecff',transparent:true,opacity:.75}));o.frustumCulled=false;o.visible=false;sc.add(o);return o})();
const GREY=new T3.Color('#93a3bd');
function snow(dt,t){
  const w=Math.sin(t*2.4)*.5+.5;GLOW[0].color.setScalar(.72+.28*w);GLOW[1].color.setScalar(1-.28*w);
  const on=G&&G.rain>0?1:0;if(wet!==on&&!(G&&G.show)){wet=on?Math.min(1,wet+dt*1.5):Math.max(0,wet-dt*1.2);sc.background.copy(skyNow).lerp(GREY,wet*.75);sc.fog.color.copy(sc.background);hemi.intensity=season().hemi[2]*(1-.2*wet);sun.intensity=season().sun[1]*(1-.55*wet)}
  dropM.visible=wet>.2;flakes.visible=wet<.6;
  if(dropM.visible){const a=dropM.geometry.attributes.position,p=a.array;for(let i=0;i<p.length;i+=6){const d=dt*(9+(i%5));p[i+1]-=d;p[i+4]-=d;if(p[i+1]<0){p[i+1]+=8;p[i+4]+=8}}a.needsUpdate=true}
  if(flakes.visible){const v=season().fl[2],a=flakes.geometry.attributes.position,p=a.array;for(let i=0;i<p.length;i+=3){p[i+1]-=dt*(.45+(i%7)*.06)*v;p[i]+=Math.sin(t+i)*dt*.2;if(p[i+1]<0)p[i+1]=8}a.needsUpdate=true}
}
function lanterns(){lights.clear();const n=2+lv('den')*2;for(let i=0;i<n;i++){const m=LANT(['#e5392f','#f08a24','#e5392f','#2f9f8c'][i%4]),side=i%2?1:-1,x=side*(2.35-(i>>1)*.42);m.position.set(x,3,-2.35);m.scale.setScalar(.95);lights.add(m)}}

/* ---- nhân vật quán ---- */
const vy=grp('vy'),tom=grp('tom'),cherry=grp('cherry'),xoaiM=grp('xoai'),boss=grp('boss');xoaiM.userData.joy=true;
[vy,tom,cherry,xoaiM,boss].forEach((c,i)=>{c.userData.ph=i*1.7;staff.add(c)});boss.visible=false;
const CAST={vy,tom,cherry,xoai:xoaiM,boss};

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
  L.cup=V(wide?1.62:-1.42,.8,wide?.74:.8);if(decoG.children.length)dressWorld();
  buildTable();placeStaff();if(mode!=='fly')setCam(mode==='play'?1:0);
}
function buildTable(){
  table.clear();spots.length=0;for(const o of[trays,baskets])for(const k in o)delete o[k];
  const open=TK.filter(k=>TOP[k].d<=today()),lo=LK.filter(k=>LOAVES[k].d<=today()),dk=DK.filter(k=>DRINK[k].d<=today()),q=DECO.quay[save.deco.quay],k=new Mk(),w=wide?8.4:4.3,z0=.28,z1=wide?2.12:5.2;
  k.add(rbox(w,.09,z1-z0,.04),(x)=>C(Math.floor((x+6)*2.2)%2?q.top[0]:q.top[1]),mt(0,.76,(z0+z1)/2)).add(rbox(w-.14,.7,z1-z0-.14,.04),q.side,mt(0,.38,(z0+z1)/2));
  k.add(rbox(2.0,.07,.74,.035),'#e6ae78',mt(0,.83,L.board.z)).add(rbox(1.9,.02,.64,.008),'#efbd8a',mt(0,.865,L.board.z));
  table.add(k.mesh('table'));if(q.tile){const t=tilePlane(w-.1,z1-z0-.1,1.7);t.rotation.x=-PI/2;t.position.set(0,.807,(z0+z1)/2);table.add(t)}
  const put=(arr,z,gap)=>arr.map((_,i)=>[(i-(arr.length-1)/2)*gap,z]);
  const lp=wide?lo.map((_,i)=>[[-1.75,-2.75,-3.6][i]-.05,.72]):put(lo,1.48,1.14);
  lo.forEach((t,i)=>{const g=grp('bk',lp[i][0],.8,lp[i][1],basketMesh());g.scale.setScalar(wide?.8:1);table.add(g);baskets[t]={g,m:[]};for(let j=0;j<4;j++){const m=memo('lm'+t,()=>loafAdd(new Mk(),t).mesh()).clone();m.scale.setScalar(.52);m.position.set((j%2-.5)*.04,.2+(j>>1)*.15,(j%2-.5)*.26);m.rotation.y=(j%2-.5)*.12;g.add(m);baskets[t].m.push(m)}spots.push({type:'loaf',k:t,p:V(lp[i][0],.95,lp[i][1]),r:.5})});
  const rows=wide?[open]:open.length>6?[open.slice(0,4),open.slice(4)]:open.length>4?[open.slice(0,3),open.slice(3)]:[open];
  rows.forEach((row,ri)=>{const gap=wide?.98:rows.length>1&&open.length<=6?1.02:.86;put(row,(wide?1.62:2.2)+ri*.8,gap).forEach(([x,z],i)=>{const id=row[i],g=grp('tr',x,.8,z,bowlMesh()),h=memo('hp'+id,()=>heapMesh(id)).clone();h.position.y=.1;g.scale.setScalar(1.08);g.add(h);table.add(g);trays[id]={g,h};spots.push({type:'top',k:id,p:V(x,.98,z),r:.44})})});
  dk.forEach((d,i)=>{const x=wide?2.5+i*.98:(i?1:-1)*1.1,z=wide?.74:3.74,m=stationMesh(d);m.position.set(x,.8,z);m.scale.setScalar(wide?.95:.92);table.add(m);spots.push({type:'drink',k:d,p:V(x,.98,z),r:.44})});
  if(dk.length)spots.push({type:'cup',p:L.cup.clone().setY(1),r:.36});
  spots.push({type:'board',p:L.board.clone(),r:.75});
  if(G){TK.forEach(drawStock);drawLoaves();drawCup()}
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
  cam.lookAt(vT);const inside=cam.position.z>-1;for(const w of front.children)w.visible=!inside;for(const o of decoG.children)if(o.userData.in||o.userData.out)o.visible=inside?!!o.userData.in:!!o.userData.out;back.visible=e>.45;play.visible=e>.25;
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
  if(c===tom&&G&&G.sleep>0){h.rotation.x=.25;h.rotation.z=.25+s*.05}
  if(tl)tl.rotation.z=Math.sin(t*2.1+p)*.28;
  const w=((t+p*1.9)%3.4)<.11?.08:1;for(const n of['eyeL','eyeR'])c.getObjectByName(n).scale.y=w;
}
const _p=V();const proj=(x,y,z)=>{_p.set(x,y,z).project(cam);return[(_p.x+1)/2*W,(1-_p.y)/2*H]};
const pxr=(p,r)=>r*H/(2*Math.tan(cam.fov*PI/360)*cam.position.distanceTo(p)); // bán kính thế giới -> pixel
const lay=$('#lay'),at2=(e,x,y)=>e.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
function word(t,p,c='pop'){const e=document.createElement('div');e.className=c;e.textContent=t;lay.append(e);const[x,y]=proj(p.x,p.y,p.z),q=`translate(${clamp(x,60,W-60)}px,`;e.animate(c==='pop'?[{transform:q+`${y}px) translate(-50%,-50%) scale(.4)`},{transform:q+`${y-26}px) translate(-50%,-50%) scale(1.15)`,offset:.2},{transform:q+`${y-70}px) translate(-50%,-50%)`,opacity:0}]:[{transform:q+`${y}px) translate(-50%,-100%) scale(.5)`,opacity:0},{transform:q+`${y}px) translate(-50%,-100%)`,opacity:1,offset:.12},{transform:q+`${y}px) translate(-50%,-100%)`,opacity:1,offset:.85},{transform:q+`${y}px) translate(-50%,-100%)`,opacity:0}],{duration:c==='pop'?1000:1500}).onfinish=()=>e.remove()}
/* nói chuyện: bong bóng trên đầu người trong quán, dòng chữ phía trên khung gọi món của khách */
const says=(c,t,p=1,cat)=>{word(t,over1(c),'say');cat?sfx.meow(p):sfx.talk(p)};
function custSay(c,t){if(!c||!t)return;if(c.pers.act==='idol'){if(time-(G.sayT||-9)<2.3)return;G.sayT=time} // các bạn trong nhóm nói lần lượt, không đè lên nhau
  if(c.cat)sfx.meow(rnd(.9,1.4));else sfx.talk(c.pers.kid?1.6:rnd(.8,1.2));
  if(c.on){c.bub.querySelectorAll('.tk').forEach(e=>e.remove());const e=document.createElement('div');e.className='tk'+(c.bub.getBoundingClientRect().top<96?' dn':'');e.textContent=t;c.bub.append(e);const b=e.getBoundingClientRect(),dx=b.left<4?4-b.left:b.right>W-4?W-4-b.right:0;e.style.marginLeft=dx+'px';setTimeout(()=>e.remove(),2200)}else word(t,V(c.x,1.95,c.m.position.z),'say')}
function chatter(){
  const cs=G.cust.filter(c=>c&&c.on&&!c.talked);if(cs.length&&Math.random()<.6){const c=pick(cs);c.talked=1;return custSay(c,c.left/c.pat<.35?pick(['Lâu quá à nha!','Đói lắm rồi!']):pick(c.pers.say))}
  if(!G.sleep&&!G.thief&&G.boss<=0){const[w,c,p,cat]=pick([['vy',vy,1.2],['tom',tom,.8,1],['cherry',cherry,1.25,1],['xoai',xoaiM,1.7]]);says(c,pick(CHAT[w]),p,cat)}
}
/* hạt bay: dùng chung một nhóm lưới có sẵn */
const heartG=new Mk().add(ball(12,8),'#ff5d7d',mt(-.03,.02,0,.048,.048,.03)).add(ball(12,8),'#ff5d7d',mt(.03,.02,0,.048,.048,.03)).add(cyl(0,1,4),'#ff5d7d',mt(0,-.03,0,.066,.085,.034,PI)).mesh(),coinG=new Mk().add(cyl(),GOLD,mt(0,0,0,.075,.02,.075,PI/2)).add(cyl(),'#d99412',mt(0,0,0,.045,.028,.045,PI/2)).mesh();
const bits=Array.from({length:28},(_,i)=>{const m=(i%2?heartG:coinG).clone();m.castShadow=false;m.visible=false;sc.add(m);return m});
function burst(p,heart,n=7){let c=0;for(const m of bits){if(m.visible||(m.geometry===heartG.geometry)!==heart)continue;if(c++>=n)break;const a=rnd(0,6.28),v=rnd(.4,1),x=Math.cos(a)*v,z=Math.sin(a)*v*.6,u=rnd(1.4,2.4);m.visible=true;const r=rnd(-6,6);tw(rnd(.6,.9),k=>{m.position.set(p.x+x*k,p.y+u*k-2.6*k*k,p.z+z*k);m.rotation.y=r*k;m.scale.setScalar(1.3*(1-k*k*.8))},()=>m.visible=false)}}

/* =================== VÁN CHƠI =================== */
let G=null,san=grp('san'),busy=0,toastT=0,hintP=null;play.add(san);
const toast=(t,ms=1900)=>{const e=$('#toast');if(e.textContent!==t)e.textContent=t;e.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('on'),ms)};
const newB=()=>({bread:null,cut:false,wrap:false,items:[]});
function startDay(){
  clearCust();const d=chal?chal.d:save.day,open=TK.filter(k=>TOP[k].d<=d),cap=6+lv('dao'),lo=LK.filter(k=>LOAVES[k].d<=d);
  G={d,goal:chal?chal.c+1:goalOf(d),cash:0,time:75,len:75,idolQ:[],idolOn:false,idolMet:0,show:null,grp:null,star:null,open,cap,stock:Object.fromEntries(open.map(k=>[k,cap])),loaves:lo,bread:Object.fromEntries(lo.map(k=>[k,3+(lv('lo')>2)])),breadCap:3+(lv('lo')>2),bakeK:null,bake:0,bakeT:2.3*.84**lv('lo'),tomCd:0,
    fill:null,fillP:0,fillT:1.8*.82**lv('dao'),cherryCd:0,b:newB(),cust:[null,null,null],next:.3,combo:0,best:0,served:0,lost:0,xoaiCd:0,power:0,boss:0,pause:true,vip:rnd(20,45),vipIn:false,tut:!save.taught&&!chal,spawned:0,drinks:DK.filter(k=>DRINK[k].d<=d),drink:null,rain:0,sleep:0,thief:0,school:0,luck:0,talk:5,ev:planDay(d),chal,menu:MENU.filter(m=>m.d<=d),n:0};
  $('#over').hidden=true;$('#home').hidden=true;tags(false);lanterns();
  drawCup();const go=()=>{G.pause=false;$('#hud').hidden=false;$('#boss').hidden=false;hud();redraw();toast(G.tut?'Khách tới kìa!':'Mở hàng rồi!')};
  if(mode==='home'){mode='play';layoutKeep();mode='home';flyIn(go)}else{mode='play';layout();go()}
}
const layoutKeep=()=>{const m=mode;buildTable();placeStaffHome();mode=m};
const placeStaffHome=()=>{const m=mode;mode='home';placeStaff();mode=m};
function hud(){
  const pd=G.cash-(G.kept||0);if(save.pend!==pd){save.pend=pd;store()} // ghi ngay từng đồng, lỡ thoát giữa ngày vẫn còn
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
  marks();ui();plates();
}
// dấu trên đĩa: món nào đang nằm trong bánh, chạm lại đĩa để bỏ ra. Đỏ là món không khách nào cần
const badge={};
function plates(){
  for(const k in badge)if(!trays[k]){badge[k].remove();delete badge[k]}
  for(const k in trays){const on=!!(G&&!G.over&&mode==='play'&&G.b.items.includes(k));let e=badge[k];if(!on){if(e)e.hidden=true;continue}
    if(!e){e=badge[k]=document.createElement('div');e.className='bdg';lay.append(e)}e.hidden=false;const cs=G.cust.filter(c=>c&&c.on&&!c.gone);cls(e,'x',cs.length>0&&!cs.some(c=>c.want.includes(k)));
    const t=trays[k].g.position,[x,y]=proj(t.x+.34,t.y+.28,t.z-.2);at2(e,Math.min(W-32,x-15),y-15)}}
// mỗi loại topping vào bánh một kiểu
function dropIn(k,m,y){
  const sx=m.scale.x,z=m.scale.z;
  if(k==='pate')tw(.3,t=>{m.scale.x=sx*Math.max(.05,t);m.position.x=-.5*(1-t)});           // phết từ trái sang phải
  else if(k==='trung')tw(.34,t=>{m.position.y=y+Math.sin(t*PI)*.7;m.rotation.x=-6.28*t});    // lật trứng
  else if(k==='chua'||k==='ngo'||k==='ot')tw(.28,t=>{m.position.y=y+(1-t*t)*.8;m.scale.set(sx*(.35+.65*t),1+(1-t)*5,z*(.5+.5*t));m.rotation.y=(1-t)*1.6}); // rắc
  else tw(.24,t=>{m.position.y=y+(1-t*t)*.7;m.rotation.z=(1-t)*.5},()=>pop3(san));          // xếp lát
}
const breadOk=(b,c)=>b.bread===c.loaf&&b.cut&&b.items.length===c.want.length&&c.want.every(k=>b.items.includes(k)),drinkOk=c=>!c.drink||!!(G.drink&&G.drink.k===c.drink&&G.drink.st>=3),match=(b,c)=>breadOk(b,c)&&drinkOk(c);
function marks(){if(G)plates();for(const c of G.cust)if(c){c.want.forEach((k,i)=>cls(c.ic[i],'ok',G.b.items.includes(k)));cls(c.br,'ok',G.b.bread===c.loaf);if(c.dr)cls(c.dr,'ok',drinkOk(c));cls(c.bub,'ready',match(G.b,c))}}
function ui(){
  const b=G.b,a=$('#act'),t=!b.bread||mode!=='play'?'':!b.cut?'Rạch bánh':b.wrap?'':b.items.length?'Gói bánh':'';a.hidden=!t;$('#undo').hidden=!b.bread||mode!=='play';if(t&&a.textContent!==t)a.textContent=t;
  if(t){const[x,y]=wide?proj(3.05,.45,2.15):proj(0,.85,G&&G.drinks.length?3.74:3.98);a.style.transform=`translate(${Math.min(x,W-80)}px,${Math.min(y,H-(wide?34:80))}px) translate(-50%,-50%)`}
  const[u,v]=proj(L.board.x+1.0,L.board.y+.05,L.board.z-.1);$('#undo').style.transform=`translate(${Math.min(u,W-28)}px,${v}px) translate(-50%,-50%)`;
}

/* ---- khách ---- */
const stockLook={};const look=(kind,i)=>{const id=kind+i,g=stockLook[id]||(stockLook[id]=kind==='santa'?LOOKS.santa():LOOKS[kind][i]());const c=g.clone();c.userData={ph:rnd(0,6)};return[c,id]};
function clearCust(){if(G)G.cust.forEach(c=>c&&(sc.remove(c.m),c.bub.remove()));parG.clear();[...lay.querySelectorAll('.bub,.pop,.say')].forEach(e=>e.remove());hintP=null;ring(null)}
const secrets=()=>[0,1,2].filter(i=>metN()>=PERS['secret'+i].need),metN=()=>Object.keys(save.seen).filter(k=>PERS[k]&&!k.startsWith('secret')&&PERS[k].act!=='idol').length;
function bubFill(c){
  c.bub.innerHTML=`<div class="tp"><span class="bread"><img src="${IMG[c.loaf]}" alt="${LOAVES[c.loaf].n}"></span>${c.drink?`<span class="dr"><img src="${IMG[c.drink]}" alt="${DRINK[c.drink].n}"></span>`:''}${c.qty>1?`<b class="qt">x${c.qty}</b>`:''}</div><div class="it">${c.want.map(k=>`<span><img src="${IMG[k]}" alt="${TOP[k].n}"></span>`).join('')}</div><div class="bar"><i></i></div>`;
  c.br=c.bub.querySelector('.bread');c.dr=c.bub.querySelector('.dr');c.ic=[...c.bub.querySelectorAll('.it span')];c.bar=c.bub.querySelector('.bar i');c.bar.style.transform=`scaleX(${c.left/c.pat})`}
function choose(){
  const here=G.cust.filter(Boolean).map(c=>c.id),ok=a=>a.filter(([k,n])=>!here.includes(k+n));
  if(G.idolQ.length)return[G.grp,G.idolQ.shift()];
  if(!G.vipIn&&!G.tut&&G.len-G.time>G.vip){G.vipIn=true;return['santa',0]}
  if(G.school>0){const a=ok([['people',4],['people',5],['cats',9]]);if(a.length){G.school--;return pick(a)}}
  const s=secrets();if(!G.tut&&s.length&&Math.random()<.1){const a=ok(s.map(i=>['secret',i]));if(a.length)return pick(a)}
  const kind=Math.random()<.5?'cats':'people',all=ok(LOOKS[kind].map((_,i)=>[kind,i])),nw=all.filter(([k,n])=>!save.seen[k+n]);return pick(nw.length&&Math.random()<.35?nw:all)}
function spawn(i){
  const[kind,n]=choose(),[m,id]=look(kind,n),pers=PERS[id],vip=kind==='santa',isCat=kind!=='people'&&!GROUPS[kind]&&id!=='secret1',z=L.custZ,s=(isCat?1.02:.98)*(pers.kid?.88:1);m.scale.setScalar(s);
  const old=!G.tut&&!vip&&(save.seen[id]||0)>=2&&save.last[id],same=old&&Math.random()<.55&&G.loaves.includes(old.l)&&old.w.every(k=>G.open.includes(k))&&(!old.d||G.drinks.includes(old.d));
  let mn=vip?{w:['cha','chua','ngo'],l:'gion'}:G.tut&&!G.spawned?MENU[1]:same?{w:old.w,l:old.l}:null;
  if(!mn){const hot=G.menu.filter(m=>m.d>=G.d-1);mn=pick(pers.kid?G.menu.filter(m=>m.w.length<4):hot.length&&Math.random()<.4?hot:G.menu)}
  const want=[...mn.w].sort((a,b)=>TK.indexOf(a)-TK.indexOf(b)),loaf=mn.l||pick(G.loaves.filter(k=>k!=='que'));G.spawned++;
  const qty=pers.act==='two'&&G.d>1&&!G.tut?2:1,drink=G.tut||qty>1||pers.kid?null:same?old.d||null:pers.act==='cafe'&&G.drinks.includes('cafe')?'cafe':G.drinks.length&&Math.random()<(place().cafe?.5:.32)?pick(G.drinks):null;
  const pat=(Math.max(20,35-G.d*1.1)*(1+.08*lv('tra'))+want.length*1.3+(drink?5:0))*(pers.pat||1)*(place().pat||1);
  const e=document.createElement('div');e.className='bub';e.style.visibility='hidden';lay.append(e);
  const c={id,m,pers,cat:isCat,vip,want,loaf,drink,qty,same,name:pers.n,pat,left:pat,bub:e,x:L.cust[i],i,on:false,mood:'happy',gone:false,forget:pers.act==='forget'&&!G.tut?2.6:0};
  G.cust[i]=c;bubFill(c);setMood(m,'happy');m.position.set(7,.05,z-.9);m.rotation.y=-PI/2;sc.add(m);marks();
  const fastIn=G.rain>0||pers.kid?.75:1;
  tw(fastIn,k=>{m.position.x=7+(c.x-7)*k;m.position.y=.05+Math.abs(Math.sin(k*PI*5))*.14;if(k>.8){const q=(k-.8)*5;m.position.z=z-.9*(1-q);m.rotation.y=-PI/2*(1-q)}},()=>{m.position.set(c.x,c.cat?.3:pers.kid?.18:.05,z);m.rotation.y=0;c.on=true;e.style.visibility='';placeBub(c);
    if(same){c.talked=1;custSay(c,c.cat?'Như cũ nha, meo!':'Như cũ nha Thúi!')}else if(vip||kind==='secret'||GROUPS[kind]||pers.act==='two'||!save.seen[id]&&!G.tut){c.talked=1;custSay(c,pers.say[0])}});
  if(isCat)sfx.meow(rnd(.85,1.35));else sfx.hi();
  if(!same&&Math.random()<.6)word(vip?'Khách quen tới!':isCat?pick(['Chào bạn mèo!','Meo meo!','Mèo xinh quá!']):pick(['Em chào ạ!','Mời cô chú!','Ăn gì ạ?']),V(xoaiM.position.x+.15,2.0,xoaiM.position.z),'say');
  if(vip)toast('“Thúi ơi thúi, bánh mì cs rau ko? Mih thít ăng chả”',3600);
}
function placeBub(c){const[x,y]=proj(c.m.position.x,c.cat?1.98:1.88,c.m.position.z);const w=c.bub.offsetWidth/2+3;at2(c.bub,clamp(x,w,W-w)-w+3,Math.max(4,y-c.bub.offsetHeight-6))}
const mood=(c,m)=>{if(c.mood!==m){c.mood=m;setMood(c.m,m)}};
function leave(c,happy){
  if(!G||G.cust[c.i]!==c)return;c.gone=true;G.cust[c.i]=null;c.bub.remove();G.next=Math.max(G.next,Math.max(.5,1.9-G.d*.15));const m=c.m,z=m.position.z,y=m.position.y;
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
function workBoard(btn){
  const b=G.b;if(!b.bread)return no(null,'Lấy bánh trước đã nhé');
  if(!b.cut){b.cut=true;sfx.cut();buzz(14);const kn=memo('knife',()=>new Mk().add(rbox(.62,.13,.02,.009),'#e8eef0',mt(.2,0,0)).add(rbox(.3,.09,.06,.028),'#6b3a1e',mt(-.25,.01,0)).mesh()).clone();sc.add(kn);tw(.22,k=>{kn.position.set(-.8+1.5*k,1.2-Math.sin(k*PI)*.08,L.board.z+.22);kn.rotation.set(PI/2-.3,0,Math.sin(k*12)*.08)},()=>sc.remove(kn));redraw('cut');return}
  if(!b.items.length)return no(null,'Cho topping vào đã nhé');
  if(btn!==1&&!b.wrap&&!G.cust.some(c=>c&&breadOk(b,c))){for(const k of b.items)pop3(trays[k].g,1.08);return toast('Chạm đĩa có dấu để bỏ món đó ra. Muốn gói luôn thì bấm Gói bánh',2600)}
  b.wrap=!b.wrap;b.wrap?sfx.wrap():sfx.un();buzz(12);redraw('wrap');toast(b.wrap?'Gói xong, đưa cho khách nào!':'Mở gói ra sửa lại nhé');
}
function addTop(k,drag){
  const b=G.b,t=trays[k];
  if(!b.bread||!b.cut)return no(b.bread?san:t.g,!b.bread?'Lấy bánh mì trước đã nhé':'Rạch bánh ra đã nhé');
  if(b.wrap){b.wrap=false;sfx.un()} // gói rồi vẫn đổi món được, bánh tự mở ra
  const j=b.items.indexOf(k);if(j>=0){if(drag){redraw();return toast(TOP[k].n+' có trong bánh rồi, chạm đĩa để bỏ ra')}b.items.splice(j,1);toast('Đã bỏ '+low(TOP[k].n)+' ra',900);G.stock[k]=Math.min(G.cap,G.stock[k]+1);sfx.un();drawStock(k);redraw();return}
  if(!G.stock[k]){if(G.fill!==k){G.fill=k;G.fillP=0}return no(t.g,'Cherry đang châm thêm '+low(TOP[k].n))}
  G.stock[k]--;b.items.push(k);(sfx[k]||sfx.tap)();buzz(8);drawStock(k);pop3(t.g,1.08);reach(t.g.position.x);redraw(k);
  if(!G.tut)toast(TOP[k].n,700);if(G.cust.some(c=>c&&breadOk(b,c)))sfx.ready();
}
function serve(i){
  const c=G.cust[i],b=G.b;if(!c||!c.on)return;
  if(!b.bread){if(c.pers.act==='cuddle'&&!c.pet){c.pet=1;c.left=c.pat;burst(V(c.x,1.7,c.m.position.z),true,5);return custSay(c,'Purrr... thích quá')}toast(c.name+': '+low(c.pers.t));sfx.tap();return}
  if(!breadOk(b,c)){
    if(b.bread!==c.loaf)return no(c.m,'Khách muốn '+low(LOAVES[c.loaf].n));const miss=c.want.filter(k=>!b.items.includes(k)),ex=b.items.filter(k=>!c.want.includes(k));
    return no(c.m,[miss.length?'Thiếu '+miss.map(k=>low(TOP[k].n)).join(', '):'',ex.length?'Dư '+ex.map(k=>low(TOP[k].n)).join(', '):''].filter(Boolean).join('. '))}
  if(!b.wrap)return no(san,'Gói bánh lại đã nhé');
  if(!drinkOk(c))return no(c.m,G.drink&&G.drink.k===c.drink?'Khuấy ly nước cho đều đã nhé':'Còn thiếu '+low(DRINK[c.drink].n));
  const r=c.left/c.pat,w=memo('w'+b.bread,()=>wrapMesh(b.bread)).clone(),to=V(c.x,1.05,c.m.position.z+.4);sc.add(w);
  arc(w,san.position.clone(),to,.34,.9,()=>sc.remove(w));tw(.34,k=>w.rotation.y=k*6.28);tw(.5,k=>vy.rotation.y=k*2*PI,()=>vy.rotation.y=0);
  if(c.drink){const u=cupMesh(c.drink,1);sc.add(u);arc(u,L.cup.clone(),to.clone().setX(c.x+.3),.38,.9,()=>sc.remove(u));G.drink=null;drawCup()}
  G.combo++;G.best=Math.max(G.best,G.combo);G.served++;save.served++;
  const P=c.pers,luck=G.luck>0?(G.luck--,2):1,price=LOAVES[c.loaf].p+c.want.reduce((s,k)=>s+TOP[k].p,0)+(c.drink?DRINK[c.drink].p:0),tip=price*.4*r*(1+.15*lv('den')+.04*save.deco.them.length)*(1+Math.min(G.combo-1,10)*.1)*(P.tip||1)*(place().tip||1)*(c.same?1.3:1)*luck,gain=P.act==='fish'?0:Math.round((price+tip)*(c.vip?1.3:1)*(G.boss>0?2:1));
  if(G.boss<=0)G.power=Math.min(1,G.power+(r>.5?.125:.09)*(1+.2*lv('loa')));G.b=newB();c.on=false;redraw();const at=()=>V(c.x,1.7,c.m.position.z);
  if(c.qty>1){c.qty--;tw(.34,()=>{},()=>{pay(c,gain);if(G&&G.cust[c.i]===c){c.on=true;c.left=Math.min(c.pat,c.left+c.pat*.4);bubFill(c);marks();custSay(c,'Thêm ổ nữa nha!')}});return}
  mood(c,'love');c.bub.style.visibility='hidden';
  const first=!save.seen[c.id];if(!G.tut){save.last[c.id]={w:c.want,l:c.loaf,d:c.drink}}save.seen[c.id]=(save.seen[c.id]||0)+1;
  let stay=.5;const bye=()=>{if(P.act!=='chat')custSay(c,pick(c.cat?CHAT.byeCat:CHAT.bye))};
  if(P.act==='coins'){stay=1.5;let left=gain;[.35,.7,1.05].forEach((t,i)=>tw(.01,()=>{},()=>{if(!G||G.cust[c.i]!==c)return;const n=i===2?left:Math.min(left,Math.round(gain*(.2+i*.12)));left-=n;pay(c,n,1)},t))}
  else tw(.34,()=>{},()=>{pay(c,gain);if(P.act!=='coins')bye()});
  if(P.act==='chat'&&!G.tut){stay=3.4;c.bub.style.visibility='hidden';['Biết gì chưa Thúi?','Con Tôm nó mê Mun!','Thôi tui dìa nha!'].forEach((t,i)=>tw(.01,()=>{},()=>{if(G&&G.cust[c.i]===c){sfx.talk(.9);word(t,V(c.x,1.95,c.m.position.z),'say')}},.6+i*.95))}
  if(P.act==='fish'){const f=memo('fish',fishMesh).clone();sc.add(f);arc(f,at(),over1(tom),.7,.8,()=>{sc.remove(f);if(!G)return;joy(tom);joy(cherry);jump(tom);jump(cherry);sfx.meow(.8);refill();G.power=Math.min(1,G.power+.2);hud()});toast('Trả bằng con cá! Tôm với Cherry mê tít, châm đầy quầy',2600)}
  if(P.act==='veg'){for(const k of['dua','chua','ngo'])if(k in G.stock){G.stock[k]=G.cap;drawStock(k);pop3(trays[k].g,1.08)}toast('Được tặng rau tươi, đầy khay luôn!',2200)}
  if(P.act==='luck'){G.luck=3;toast('Hên quá! Ba khách sau boa gấp đôi',2400)}
  if(P.act==='review'&&r>.45){tw(.3,k=>{$('#flash').style.opacity=.8*(1-k)});sfx.snap();G.power=Math.min(1,G.power+.25);G.next=Math.min(G.next,.4);toast(P.n+' chấm 5 sao! Khách kéo tới',2400)}
  if(P.act==='idol')idolServed(c,at);
  if(save.season==='tet'&&G.boss<=0&&!G.tut&&Math.random()<.25)tw(.01,()=>{},()=>{if(!G)return;const l=memo('lixi',lixiMesh).clone();l.scale.setScalar(1.6);sc.add(l);arc(l,at(),V(0,1.6,-.4),.6,.7,()=>{sc.remove(l);if(G){G.cash+=10;hud();sfx.coin();word('Lì xì +10k',V(0,1.7,-.4))}})},.5);
  tw(.01,()=>{},()=>leave(c,true),stay);if(c.cat)sfx.meow(1.3);buzz([10,30,14]);
  if(c.vip)toast('“Ngon xỉu thúi ơi!”');else if(first&&!G.tut&&!P.act)toast('Khách mới vào sổ: '+c.name,1800);else if(!P.act)toast(G.combo>2?G.combo+' khách vui liên tiếp!':pick(['Ngon quá trời!','Mai ghé nữa nha!','Bánh giòn rụm!']));
  if(first)for(const i of[0,1,2])if(!c.id.startsWith('secret')&&c.pers.act!=='idol'&&metN()===PERS['secret'+i].need)setTimeout(()=>G&&toast('Mở khoá khách bí mật: '+PERS['secret'+i].n+'!',3000),1500);
  if(G.power>=1&&G.boss<=0)toast('Sếp Thái An sẵn sàng! Chạm vào hình sếp',2600);
  if(G.tut&&G.served>=2){G.tut=false;save.taught=true;store();ring(null)}
}
function pay(c,n,small){if(!G)return;const p=V(c.x,1.7,c.m.position.z);if(n>0){G.cash+=n;sfx.coin();word('+'+k$(n),p)}burst(p,c.cat||c.vip,small?3:7);hud()}
function refill(){G.loaves.forEach(k=>G.bread[k]=G.breadCap);G.bakeK=null;G.open.forEach(k=>{G.stock[k]=G.cap;drawStock(k)});drawLoaves()}
/* ---- pha nước: chạm bình để rót, chạm hoặc xoay ly để khuấy ---- */
const cupG=grp('cupG');play.add(cupG);
function drawCup(){cupG.clear();if(!G||!G.drink||!L.cup)return;cupG.position.copy(L.cup);const m=cupMesh(G.drink.k,G.drink.st>=3);cupG.add(m);m.scale.setScalar(1.08)}
function pour(k){
  const d=G.drink;if(d&&d.k===k)return d.st>=3?toast(DRINK[k].n+' xong rồi, đợi gói bánh rồi đưa khách'):stir();
  G.drink={k,st:0,busy:1};sfx.pour();buzz(8);drawCup();marks();const m=cupG.children[0],q=m.getObjectByName('liq'),me=G.drink;tw(.5,t=>q.scale.y=.05+.95*t,()=>{me.busy=0});toast('Chạm hoặc xoay ly để khuấy')}
function stir(){
  const d=G.drink;if(!d)return no(null,'Chạm vào cà phê hoặc trà tắc để rót');if(d.busy)return;if(d.st>=3)return toast(DRINK[d.k].n+' xong rồi, đưa kèm với bánh nhé');
  d.st++;sfx.clink();buzz(6);const m=cupG.children[0],sp=m.getObjectByName('spoon');tw(.22,k=>sp.rotation.y=k*2*PI);if(d.st>=3){drawCup();pop3(cupG);sfx.ready();toast('Thơm quá! '+DRINK[d.k].n+' xong',1200);marks()}else toast('Khuấy '+d.st+'/3',700)}

/* ---- chuyện bất ngờ trong ngày ---- */
const parG=grp('par');sc.add(parG);
const warm=k=>{let i=0;const nx=()=>{if(i<LOOKS[k].length){look(k,i++);setTimeout(nx,160)}};setTimeout(nx,300)}; // dựng sẵn từng bạn để lúc diễn không khựng
function planDay(d){
  if(chal)return[];// nhóm chưa gặp lần lượt ghé mỗi ngày một nhóm, gặp đủ rồi thì cách ngày
  const nw=GK.find(k=>!save.seen[k+0]),gr=!save.taught?'cortis':nw||(d%2?GK[(d>>1)%GK.length]:null),star=gr?[{k:gr,t:save.taught?5:2}]:[];if(gr){warm(gr);if(mvOK())spApi().catch(()=>{})}if(!save.taught)return star;const a=(d<2?['sleep']:['sleep','thief','rain','school','parade']).sort(()=>Math.random()-.5).slice(0,d<2?1:d<4?2:3);return star.concat(a.map((k,i)=>({k,t:star.length?[rnd(48,54),rnd(62,68),rnd(80,86)][i]:[rnd(9,15),rnd(27,34),rnd(47,54)][i]})))}
function event(k){
  if(GROUPS[k])return idolShow(k);
  if(k==='rain'){G.rain=13;toast('Mưa rồi! Khách chạy vô trú, đứng chờ lâu hơn',2600);says(xoaiM,'Vô đây trú mưa ạ!',1.7);G.next=.3}
  if(k==='school'){G.school=3;G.next=.2;toast('Tan trường! Tụi nhỏ ùa tới',2400);[0,.18,.36].forEach(t=>tone(1250,.16,'square',.05,0,t))}
  if(k==='sleep'){G.sleep=14;napFace(true);toast('Tôm ngủ gật rồi, chạm để gọi dậy!',2600);word('Khò khò...',over1(tom),'say')}
  if(k==='thief'){G.thief=8;G.thiefT=.2;toast('Cherry ăn vụng chả! Chạm để bắt quả tang',2600)}
  if(k==='parade')parade();
}
/* ---- CORTIS ghé quán: diễn một đoạn rồi cả nhóm xếp hàng mua bánh ---- */
let stG=null;
/* Bài hát thật của từng nhóm, phát bằng thanh nhạc nhúng chính thức của Spotify. Không mạng hoặc bị chặn thì dùng nhạc nền tự soạn */
let spP=null,mvP=null;
const mvDo=f=>{try{mvP&&mvP.ready&&mvP.p[f]()}catch(e){}};
const mvOK=()=>!save.mute&&save.music&&navigator.onLine!==false;
const spApi=()=>spP||(spP=new Promise((ok,no)=>{window.onSpotifyIframeApiReady=ok;const s=document.createElement('script');s.src='https://open.spotify.com/embed/iframe-api/v1';s.async=true;s.onerror=()=>{spP=null;no()};document.head.append(s)}));
const songOf=(m,i)=>'spotify:track:'+m.l[i%m.l.length];
function mvStop(){const m=mvP;mvP=null;$('#mv').hidden=true;$('#mvnx').hidden=true;if(m){clearTimeout(m.w);try{m.p&&m.p.destroy()}catch(e){}}$('#mvbox').innerHTML=''}
function mvNext(){const m=mvP;if(!m||!m.ready)return;m.i++;m.z=1;mvWatch(m);try{m.p.loadUri(songOf(m,m.i));m.p.play()}catch(e){}}
const mvWatch=m=>{clearTimeout(m.w);m.w=setTimeout(()=>{m.on=false},9000)}; // bài bị kẹt thì nhạc nền chơi thay
function mvPlay(ids){
  mvStop();if(!mvOK())return;const m=mvP={l:ids.split(' '),i:0,on:false,ready:false};
  spApi().then(api=>{if(mvP!==m)return;const d=document.createElement('div');$('#mvbox').append(d);$('#mv').style.opacity=0;$('#mv').hidden=false; // khung phải có mặt thì trình duyệt mới chịu tải
    api.createController(d,{uri:songOf(m,0),width:'100%',height:80},c=>{if(mvP!==m){try{c.destroy()}catch(e){}return}m.p=c;
      c.addListener('ready',()=>{if(mvP!==m)return;if(!m.ready){m.ready=true;$('#mv').style.opacity=1;$('#mvnx').hidden=false;setTimeout(()=>{if(mvP===m&&!m.on)toast('Chạm nút phát trên thanh nhạc để nghe bài thật',3200)},2800)}try{c.play()}catch(e){}});
      c.addListener('playback_update',e=>{if(mvP!==m)return;const q=e.data||{};if(q.isPaused)clearTimeout(m.w);else if(q.position>0){m.on=true;mvWatch(m)}
        if(q.position<q.duration/2)m.z=0;else if(!m.z&&q.duration&&q.position>=q.duration-80)mvNext()})})}).catch(()=>{if(mvP===m)mvStop()})}
const skyBack=()=>{mvStop();$('#mvgo').hidden=true;cam.clearViewOffset();if(!stG)return;stG.visible=false;if(stG.userData.sky){stG.userData.sky=0;sc.background.copy(skyNow);sc.fog.color.copy(skyNow)}};
function idolShow(gk){
  const gr=GROUPS[gk],nM=gr.m.length;G.grp=gk;kS=SONGS[gr.song];
  if(!stG){stG=stageMesh();sc.add(stG)}stG.visible=true;stG.userData.sign(gr.n,gr.cl,wide?900:600,nM>5);stG.userData.rise.visible=nM>5;const ms=gr.m.map((_,i)=>{const[m]=look(gk,i);setMood(m,'happy');stG.add(m);return m}),
    u=wide?1.5:1,row=(n,z,y,g)=>Array.from({length:n},(_,i)=>[(i-(n-1)/2)*g*u,z,y]),
    at=nM===5?wide?[[0,.5],[-1.05,0],[1.05,0],[-2.1,-.55],[2.1,-.55]]:[[0,.6],[-.7,.15],[.7,.15],[-1.2,-.7],[1.2,-.7]]:nM===4?row(4,.2,0,wide?1:.76):[...row(nM-4,.45,0,.78),...row(4,-1.25,.89,.84)],hid=['#hud','#boss','#act','#undo'],D=24*60/kS.bpm+.3,sky=1;sc.background.set('#1a1433');sc.fog.color.set('#1a1433');stG.userData.sky=1;
  G.idolOn=true;G.hold=99;kI=0;kT=0;musT=0;G.len+=5*nM;G.time+=5*nM;lay.style.opacity=0;hid.forEach(s=>$(s).style.visibility='hidden');cheer();toast(gr.n+' tới quán mình kìa!',2600);buzz([30,40,30,40,60]);
  const flash=v=>$('#flash').style.opacity=v;const me=G;let t=0,said=0,end=false,fin=false,vo=0,sx=0,sy=0;G.show={skip(){if(fin)return;fin=true;t=D-.35;$('#mvgo').hidden=true;cheer();toast('Nhảy xong đói quá, vào ăn thôi!',1500)}};mvPlay(gr.mv);$('#mvgo').hidden=false;
  const done=()=>{if(end)return;end=true;ms.forEach(m=>stG.remove(m));skyBack();lay.style.opacity=1;hid.forEach(s=>$(s).style.visibility='');flash(0);if(G!==me)return;
    setCam(1);G.show=null;G.hold=0;G.idolQ=gr.m.map((_,i)=>i);G.idolMet=0;G.next=.2;for(const c of G.cust)if(c&&c.on){c.left=c.pat;placeBub(c)}toast('Cả nhóm xếp hàng mua bánh! Bán cho đủ '+nM+' bạn có quà',3400)};
  hops.push(dt=>{t+=dt;
    // nhóm nhảy thoải mái tới khi bấm Mời vào ăn bánh
    const mv=!fin;if(G!==me||fin&&t>=D){done();return true}music();vo+=((mv?1:0)-vo)*Math.min(1,dt*4);if(vo>.01){if(!wide)sy=Math.max(0,H*.03);
      cam.setViewOffset(W,H,-sx*vo,-sy*vo,W,H)}
    const b=beatNow(),th=Math.tan(cam.fov*PI/360),d=Math.max((wide?3.5:1.82)/(th*W/H),wide?7.2:8),q=mv?.5-.5*Math.cos(t*.25):Math.min(1,t/D);
    ms.forEach((m,i)=>{const e=Math.min(1,Math.max(0,(t-i*.12)/.5)),y=dance(m,b,i);m.position.set(at[i][0],(at[i][2]||0)+y+(1-e)*(1-e)*4,at[i][1]);idleFace(m,t+i)});
    cam.position.set(STX+Math.sin(q*3-1.5)*.9,1.9-q*.25,d*(1.06-q*.12)+.6);vT.set(STX,wide?1.55:1.5,-.3);cam.lookAt(vT);cam.updateMatrixWorld();
    stG.userData.beams.children.forEach((m,i)=>{m.rotation.z=Math.sin(t*1.7+i)*.42;m.rotation.x=Math.sin(t*1.1+i*2)*.2});stG.userData.fans.children.forEach((m,i)=>{m.position.y=-.35+Math.abs(Math.sin(b*PI+i*.3))*.13;m.rotation.z=Math.sin(b*PI)*.13});
    flash(t<.3?.9*(1-t/.3):!mv&&t>D-.3?.9*(t-D+.3)/.3:0);
    if(t>2.8&&said<1){said=1;toast(gr.m.map(m=>m[0]).join(', ')+'!',2600)}if(t>7&&said<2){said=2;toast('Nghe đã rồi thì mời cả nhóm vào ăn nha!',2400)}
    stG.userData.dots.position.y=Math.sin(t*.8)*.12;stG.userData.beams.children.forEach((m,i)=>m.material.opacity=.09+.15*Math.pow(1-(b+i*.5)%1,2))})}
const idleFace=(m,t)=>{const w=t%3.1<.11?.08:1;for(const n of['eyeL','eyeR'])m.getObjectByName(n).scale.y=w};
function idolServed(c,at){
  G.idolMet++;c.m.rotation.set(0,0,0);burst(at(),true,14);cheer();tw(.3,k=>{$('#flash').style.opacity=.7*(1-k)});sfx.snap();
  const gr=GROUPS[G.grp],nM=gr.m.length,pay=nM*12,gift='tay:'+gr.gift;if(G.idolMet!==nM)return G.idolMet<nM&&toast(`${c.name} mê rồi! Còn ${nM-G.idolMet} bạn`,2000);
  tw(.01,()=>{},()=>{if(!G)return;G.cash+=pay;hud();sfx.win();cheer();word('+'+pay+'k',V(0,1.9,-.4));burst(V(0,1.9,-.4),false,14);const nw=!save.own.includes(gift);if(nw){save.own.push(gift);store()}
    toast(nw?`Đủ cả ${gr.n}! Thưởng ${pay}k và tặng ${TAY[gr.gift].n}, coi trong Tủ đồ`:`Đủ cả ${gr.n}! Cả nhóm thưởng thêm ${pay}k`,3800)},1.2)}
const napFace=on=>{setMood(tom,on?'love':'happy');for(const n of['joyL','joyR'])tom.getObjectByName(n).scale.y=on?-1:1;if(on){tom.getObjectByName('open').visible=false;tom.getObjectByName('smile').visible=true}};
function wake(by){if(!G.sleep)return;G.sleep=0;napFace(false);jump(tom);if(by){sfx.meow(.7);if(G.bakeK)G.bake=1;word('Meo?! Tôm dậy rồi!',over1(tom),'say');burst(over1(tom),true,5)}}
function caught(by){if(!G.thief)return;G.thief=0;jump(cherry);if(by){sfx.meow(1.3);G.stock.cha=G.cap;drawStock('cha');pop3(trays.cha.g,1.08);word('Hông phải em, meo!',over1(cherry),'say');toast('Bắt quả tang! Cherry châm chả đền',2000)}}
function parade(){
  parG.clear();const S=save.season,a=S==='tet'?[['secret',0],['cats',0],['cats',2]]:S==='trungthu'?[['people',4],['cats',9],['people',5]]:[['santa',0],['cats',6],['cats',4]];
  a.forEach(([k,n],i)=>{const g=grp('pa'),[m]=look(k,n);m.scale.setScalar(.95);setMood(m,'love');g.add(m);
    if(S==='trungthu'){const l=memo('pl'+i,()=>starLamp(new Mk(),.42,1.75,.1,.62,['#f0483f','#2fa87a','#f29b2e'][i]).mesh());g.add(l)}
    if(S==='noel'){const l=memo('pg'+i,()=>{const q=new Mk();gift(q,0,0,0,.36,['#f0483f','#8ecdb9','#ffd76a'][i],'#ffffff');return q.mesh()});l.position.set(0,1.42,0);g.add(l)}
    if(S==='tet'&&i){const l=memo('px',lixiMesh).clone();l.position.set(.4,.95,.2);l.scale.setScalar(1.3);g.add(l)}
    parG.add(g);const x0=4.6+i*1.15;g.position.set(x0,0,-4.25);tw(6.5,q=>{g.position.x=x0-q*11;g.position.y=Math.abs(Math.sin(q*26+i))*.2;g.rotation.y=-.55;m.rotation.z=Math.sin(q*26+i)*.08},()=>parG.remove(g))});
  sfx.drum();setTimeout(()=>G&&!G.pause&&sfx.drum(),1300);toast({tet:'Múa lân tới! Khách coi vui, quên cả chờ',trungthu:'Rước đèn ông sao! Khách coi vui, quên cả chờ'}[S]||'Đoàn mèo Noel phát quà! Khách vui, quên cả chờ',3000);
  tw(2.2,()=>{},()=>{if(G)G.cust.forEach(c=>{if(c&&c.on){c.left=c.pat;burst(V(c.x,1.7,c.m.position.z),true,4)}})});
}
function events(dt){
  if(G.tut)return;const el=G.len-G.time;while(G.ev.length&&el>=G.ev[0].t)event(G.ev.shift().k);
  if(G.rain>0){G.rain-=dt;if(G.n%24===0)sfx.rain()}
  if(G.sleep>0){const a=G.sleep;G.sleep-=dt;if((a/2.4|0)!==(G.sleep/2.4|0))word('Khò khò...',over1(tom),'say');if(G.sleep<=0){G.sleep=.01;wake()}}
  if(G.thief>0){G.thief-=dt;G.thiefT-=dt;if(G.thiefT<=0){G.thiefT=1.25;if(G.stock.cha>0){G.stock.cha--;drawStock('cha');const m=new Mk();TOP.cha.f(m,0,0,0,0,.7);const q=m.mesh(),t=trays.cha.g.position;sc.add(q);arc(q,V(t.x,1,t.z),over1(cherry).setY(1.25),.4,.8,()=>{sc.remove(q);q.geometry.dispose()})}word('Nhăm nhăm...',over1(cherry),'say')}if(G.thief<=0){G.thief=.01;caught()}}
  G.talk-=dt;if(G.talk<=0){G.talk=rnd(4,7);chatter()}
  for(const c of G.cust)if(c&&c.on&&c.forget>0&&(c.forget-=dt)<=0){const nw=G.open.filter(k=>!c.want.includes(k));if(!nw.length)continue;const k=pick(nw),o=c.want.length>3?c.want.splice(0,1)[0]:0;c.want=[...c.want,k].sort((a,b)=>TK.indexOf(a)-TK.indexOf(b));c.left=c.pat;bubFill(c);marks();placeBub(c);custSay(c,o?`Đổi ${low(TOP[o].n)} ra ${low(TOP[k].n)}`:`À nhầm, thêm ${low(TOP[k].n)}`)}
}
function trash(){const b=G.b;if(!b.bread)return;b.items.forEach(k=>{G.stock[k]=Math.min(G.cap,G.stock[k]+1);drawStock(k)});if(!b.cut)G.bread[b.bread]++;G.b=newB();sfx.un();drawLoaves();redraw()}
const jump=c=>{const y=c.position.y;if(c.userData.j)return;c.userData.j=1;tw(.4,k=>c.position.y=y+Math.sin(k*PI)*.28,()=>{c.position.y=y;c.userData.j=0})};
const joy=(c,ms=900)=>{setMood(c,'love');setTimeout(()=>setMood(c,'happy'),ms)};
const over1=c=>V(c.position.x,c.position.y+1.75,c.position.z);
function pet(c,who){
  if(who==='tom'&&G.sleep>0)return wake(1);if(who==='cherry'&&G.thief>0)return caught(1);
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
  refill();wake();caught();hud();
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
    for(const c of[vy,tom,cherry,xoaiM,boss])if(c.visible)idle(c,time);if(G){for(const c of G.cust)if(c){idle(c.m,time);if(c.pers.act==='idol'&&c.on)c.m.position.y=.05+dance(c.m,beatNow(),c.i,.55)}
      if(G.idolOn&&!G.show&&!G.idolQ.length&&!G.cust.some(c=>c&&c.pers.act==='idol'))G.idolOn=false}
    snow(dt,time);lights.children.forEach((l,i)=>l.rotation.z=Math.sin(time*1.4+i)*.07);
  }
  R.render(sc,cam);
}
function step(dt){
  if(G.show)return;if(G.hold>0){G.hold-=dt;return}
  G.n++;const show=G.n%5===0;if(!G.tut)G.time=Math.max(0,G.time-dt);
  if(G.boss>0){G.boss-=dt;if(show)hud();if(G.boss<=0){G.boss=0;bossOut();hud()}}
  events(dt);G.xoaiCd-=dt;G.tomCd-=dt;G.cherryCd-=dt;
  // Tôm nướng bánh, chín thì ném vào rổ
  if(G.sleep>0);else if(!G.bakeK){const lo=[...G.loaves].sort((a,b)=>G.bread[a]-G.bread[b])[0];if(G.bread[lo]<G.breadCap){G.bakeK=lo;G.bake=0}}
  else if((G.bake+=dt/G.bakeT)>=1){const t=G.bakeK;G.bakeK=null;G.bread[t]++;const m=baskets[t].m[0].clone(),g=baskets[t].g;m.visible=true;sc.add(m);arc(m,over1(tom).setY(1.2),V(g.position.x,1,g.position.z),.35,.7,()=>{sc.remove(m);drawLoaves();pop3(g,wide?.8:1)})}
  // Cherry châm topping
  if(G.thief>0);else if(!G.fill){let lo=.67;for(const k of G.open){const r=G.stock[k]/G.cap;if(r<lo){lo=r;G.fill=k;G.fillP=0}}}
  else if((G.fillP+=dt/G.fillT)>=1){const k=G.fill,t=trays[k].g;G.fill=null;const m=trays[k].h.clone();m.visible=true;m.scale.setScalar(.6);sc.add(m);arc(m,over1(cherry).setY(1.2),V(t.position.x,1,t.position.z),.35,.8,()=>{sc.remove(m);if(!G)return;G.stock[k]=G.cap;drawStock(k);pop3(t,1.08)})}
  for(const[c,w]of[[tom,G.bakeK],[cherry,G.fill]])for(const[n,o]of[['armL',0],['armR',PI]])c.getObjectByName(n).rotation.x=w&&!(c===tom&&G.sleep>0)||c===cherry&&G.thief>0?-.9+Math.sin(time*15+o)*.4:-.5;
  G.next-=dt;if(G.next<=0&&G.time>0){const free=[0,1,2].filter(i=>!G.cust[i]);if(free.length&&!(G.tut&&free.length<3)){spawn(G.tut?1:pick(free));G.next=G.school>0||G.idolQ.length?.5:Math.max(1.4,4.2-G.d*.28)*(place().fast||1)*(G.rain>0?.6:1)}else G.next=.4}
  for(const c of[...G.cust])if(c&&c.on){if(G.boss<=0&&!G.tut)c.left-=dt*(G.rain>0?.55:1);const r=c.left/c.pat;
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
function tags(on){lay.querySelectorAll('.tag').forEach(e=>e.remove());if(!on)return;for(const[c,n,h]of NAMES){const e=document.createElement('div');e.className='tag';e.textContent=n;lay.append(e);const[x,y]=proj(c.position.x,c.position.y+h,c.position.z-(h>1?0:.3));e.style.transform=`translate(${x}px,${Math.min(y,H-38)}px) translate(-50%,${h>1?'-100%':'20%'})`}}
let base=null; // vật cố định của cảnh, mọi thứ khác là đồ bay tạm
const bank=()=>{if(save.pend>0)save.money+=save.pend;if(save.pend){save.pend=0;store()}};
function screenHome(){
  bank();  clearCust();G=null;chal=null;san.clear();cupG.clear();napFace(false);for(const b of bits)b.visible=false;for(const o of sc.children.slice())if(base&&!base.has(o))sc.remove(o);mode='home';hops.length=0;skyBack();for(const s of['#hud','#boss','#act','#undo'])$(s).style.visibility='';$('#flash').style.opacity=0;lanterns();lay.style.opacity=1;layout();for(const s of['#hud','#boss','#act','#undo'])$(s).hidden=true;$('#toast').classList.remove('on');over.hidden=true;fitOn=false;$('#fit').hidden=true;cam.clearViewOffset();homeUI();tags(true);
}
const kbtn=(a,t,ic)=>`<button class="ico" data-a="${a}"><svg viewBox="0 0 32 32" aria-hidden="true">${ic}</svg>${t}</button>`;
const GEAR='<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#4a2a1f" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.6"/><circle cx="8" cy="17" r="2.6"/></svg>';
function homeUI(){noHash();snd=homeUI;home.hidden=false;const ch=invite,rk=CLOUD||save.served>0||inApp?risk():'';home.innerHTML=`${rk?`<button class="rk" data-a="${CLOUD?'signin':'keep'}">${rk}</button>`:''}${ch?`<button class="big gold" data-a="duel">Nhận kèo: vượt ${k$(ch.c)}</button>`:''}<button class="big" data-a="play">${save.day>1?'Vào quầy, ngày '+save.day:'Vào quầy'}</button><div class="row">
  ${kbtn('fit','Tủ đồ','<path d="M11 5l-7 4 3 6 3-1v13h12V14l3 1 3-6-7-4c-1 3-9 3-10 0Z" fill="#ff8fb0"/>')}${kbtn('shop','Quán','<path d="M5 6h22l2 8H3Z" fill="#e5392f"/><path d="M6 15h20v12H6Z" fill="#fff"/><path d="M18 18h5v9h-5Z" fill="#a8703f"/><path d="M9 18h6v5H9Z" fill="#8ecdb9"/>')}${kbtn('go2','Đi bán','<path d="M16 3c-6 0-10 4-10 10 0 7 10 16 10 16s10-9 10-16c0-6-4-10-10-10Z" fill="#e5392f"/><circle cx="16" cy="13" r="4" fill="#fff"/>')}${kbtn('book','Sổ tay','<path d="M6 4h17a3 3 0 0 1 3 3v21H9a3 3 0 0 1-3-3Z" fill="#8ecdb9"/><path d="M11 11h10M11 16h7" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>')}</div><button id="gear" data-a="set" aria-label="Cài đặt">${GEAR}</button>`}
/* ---- sửa soạn: quán và trang phục ---- */
const tabs=(cur,a,l)=>`<div class="tabs" role="tablist">${l.map(([k,n])=>`<button role="tab" aria-selected="${k===cur}" data-a="${a}" data-t="${k}">${n}</button>`).join('')}</div>`;
let bookT='khach';
const tileBg=()=>IMG.tile||(IMG.tile=tileTex().image.toDataURL());
function decoPic(sl,k){
  return pic('d'+k,{radio:radioMesh,tai:taiMesh,cub:()=>cubAdd(new Mk(),'#5cc3b0').mesh()}[k],[.25,.3,1],.8)}
function itemBtn(id,o,on,img){const own=!o.c||save.own.includes(id),poor=!own&&o.c>save.money;return`<button class="itm${on?' on':''}" data-buy="${id}" ${poor?'disabled':''}>${img}<b>${o.n}</b><em>${on?'Đang dùng':own?'Dùng':k$(o.c)}</em></button>`}
function screenShop(){
  const y=over.hidden?0:over.scrollTop;let h='';
  {const sw=q=>`<i class="sw" style="${q.tile?`background:url(${tileBg()}) center/46px`:`background:linear-gradient(${q.top[0]} 55%,${q.side} 55%)`}"></i>`;
    for(const sl of['bang','quay','them'])for(const k in DECO[sl]){const o=DECO[sl][k],on=sl==='them'?save.deco.them.includes(k):save.deco[sl]===k;h+=itemBtn(sl+':'+k,o,on,sl==='quay'?sw(o):`<img src="${sl==='bang'?signCv(k,256).toDataURL():decoPic(sl,k)}" alt="">`)}}
  card(`<h2>Trang trí quán</h2><p>Két có <b>${k$(save.money)}</b></p><button class="alt" data-a="fit">Qua tủ đồ của cả nhà</button><div class="grid">${h}</div><button class="big" data-a="close">Xong</button>`);over.scrollTop=y}
function buy(id){
  const[sl,k]=id.split(':'),o=DECO[sl][k];if(o.c&&!save.own.includes(id)){if(o.c>save.money)return;save.money-=o.c;save.own.push(id);sfx.coin()}
  else if(sl==='them'&&save.deco.them.includes(k)){save.deco.them=save.deco.them.filter(x=>x!==k);store();dressWorld();setCam(0);return screenShop()}
  if(sl==='them')save.deco.them.push(k);else save.deco[sl]=k;store();dressWorld();setCam(0);screenShop()}
/* ---- tủ đồ: phòng thử 3D, chọn ai rồi phối từng món ---- */
let fitW='tom',fitS='mu',fitSpin=0,fitOn=false,fitTop=0,fitDrag=null;
function openFit(){fitOn=true;over.hidden=true;home.hidden=true;tags(false);fitSpin=0;showFit()}
function closeFit(){fitOn=false;$('#fit').hidden=true;cam.clearViewOffset();placeStaff();setCam(0);homeUI();tags(true)}
function mixFit(){if(!save.own.length)return toast('Mua vài món rồi mình phối cho nhé');for(const s in SLOTS){const a=Object.keys(SLOTS[s][1]).filter(k=>owned(s,k)&&!(fitW==='boss'&&s==='mat'&&k!=='rau'&&k!=='lem'));if(s!=='ao')a.push('');(save.wear[fitW]||(save.wear[fitW]={}))[s]=pick(a)}store();dressStaff();showFit();sfx.hi();jump(CAST[fitW])}
function stageFit(){
  const c=CAST[fitW];for(const w in CAST)CAST[w].visible=w===fitW;const s={tom:1.05,cherry:1.05,vy:.98,xoai:.95,boss:.98}[fitW];c.position.set(0,0,-4.6);c.scale.setScalar(s);c.rotation.set(0,PI+fitSpin,0);
  cam.position.set(0,1.35,-4.6-(wide?5.2:7.1));vT.set(0,.93,-4.6);cam.lookAt(vT);if(wide)cam.setViewOffset(W,H,W*.23,0,W,H);else cam.setViewOffset(W,H,0,H*.235,W,H);cam.updateMatrixWorld();for(const o of decoG.children)if(o.userData.out)o.visible=false}
const owned=(s,k)=>!k||!SLOTS[s][1][k].c||save.own.includes(s+':'+k);
function showFit(){
  const el=$('#fit'),L=SLOTS[fitS][1],cur=wearing(fitW,save.wear,save.season)[fitS],ids=Object.keys(L).filter(k=>!(fitW==='boss'&&fitS==='mat'&&k!=='rau'&&k!=='lem'));
  const old=el.querySelector('.rack');if(old&&!fitTop)fitTop=el.dataset.s===fitS?old.scrollTop:0;el.dataset.s=fitS;el.hidden=false;
  const cell=(k,n,img,c)=>{const own=owned(fitS,k),on=cur===k,poor=!own&&c>save.money;return`<button class="itm${on?' on':''}${poor?' poor':''}" data-fit="${k}">${img}<b>${n}</b><em>${on?'Đang dùng':own?'Dùng':k$(c)}</em></button>`};
  el.innerHTML=`<div class="fh"><b>Két ${k$(save.money)}</b><button class="alt" data-a="mixFit">Phối đại</button><button class="alt" data-a="fitSeason">Theo mùa</button><button class="alt done" data-a="fitDone">Xong</button></div>${tabs(fitW,'fitWho',Object.entries(STAFF))}<div class="sl">${Object.entries(SLOTS).map(([k,[n]])=>`<button data-a="fitSlot" data-t="${k}" class="${k===fitS?'on':''}">${n}</button>`).join('')}</div>
   <div class="rack">${fitS==='ao'?'':cell('','Để trống','<i class="nil"></i>',0)}${ids.map(k=>cell(k,L[k].n,k==='goc'?`<img src="${pic('goc'+fitW,()=>makeStaff(fitW,{ao:'goc'}),[.1,.12,1],.8)}" alt="">`:`<img src="${pic('i'+fitS+k,()=>itemMesh(fitS,k),fitS==='lung'?[.25,.2,1]:[.12,.22,1],.82)}" alt="">`,L[k].c)).join('')}</div><p class="fmsg" hidden></p>`;
  el.querySelector('.rack').scrollTop=fitTop;fitTop=0;stageFit()}
function putOn(k){
  const id=fitS+':'+k,c=CAST[fitW],o=k?SLOTS[fitS][1][k]:0,rack=$('#fit .rack');
  if(!owned(fitS,k)){if(o.c>save.money){sfx.bad();const m=$('#fit .fmsg');m.hidden=false;m.textContent=`Còn thiếu ${k$(o.c-save.money)}. Bán thêm bánh rồi quay lại nha!`;clearTimeout(putOn.t);putOn.t=setTimeout(()=>m.hidden=true,2200);return}save.money-=o.c;save.own.push(id);sfx.coin()}
  (save.wear[fitW]||(save.wear[fitW]={}))[fitS]=k;store();fitTop=rack.scrollTop;dressStaff();showFit();jump(c);burst(V(0,1.3,-4.9),true,6);const b=$(`#fit [data-fit="${k}"]`);b&&b.focus({preventScroll:true})}
cv.addEventListener('pointerdown',e=>{if(fitOn)fitDrag={x:e.clientX,s:fitSpin}});addEventListener('pointermove',e=>{if(fitDrag&&fitOn){fitSpin=fitDrag.s+(e.clientX-fitDrag.x)*.013;CAST[fitW].rotation.y=PI+fitSpin}});for(const n of['pointerup','pointercancel'])addEventListener(n,()=>fitDrag=null);
/* ---- đi bán ở đâu, mùa nào ---- */
const SWATCH={hoian:['#ffd98f','#e2785a'],saigon:['#bfe3f2','#ffc7b8'],dalat:['#a8d8b0','#8fa8ee'],noel:['#cfe0fb','#4fae7c'],tet:['#ffd84a','#e5392f'],trungthu:['#5b6bb0','#ffe27a']};
function screenGo(){
  const y=over.hidden?0:over.scrollTop,row=(k,o,on,a,lock)=>`<button class="opt${on?' on':''}" data-a="${a}" data-t="${k}" ${lock?'disabled':''}><i style="background:linear-gradient(135deg,${SWATCH[k][0]} 50%,${SWATCH[k][1]} 50%)"></i><span><b>${o.n}</b><small>${lock?`Mở ở ngày ${o.d}`:o.t}</small></span></button>`;
  card(`<h2>Đi bán ở đâu?</h2><div class="opts">${Object.keys(PLACES).map(k=>row(k,PLACES[k],save.place===k,'place',PLACES[k].d>save.day)).join('')}</div><h2>Mùa nào?</h2><div class="opts">${Object.keys(SEASONS).map(k=>row(k,SEASONS[k],save.season===k,'season')).join('')}</div><button class="big" data-a="close">Xong</button>`);over.scrollTop=y}
/* ---- sổ tay: khách đã gặp và thực đơn ---- */
let who=null;
const facePic=id=>pic('p'+id,()=>{const m=id.match(/^([a-z]+)(\d)$/);return look(m[1],+m[2])[0]},[.08,.12,1],.78);
function screenBook(){
  const y=over.hidden?0:over.scrollTop,ids=Object.keys(PERS),got=ids.filter(k=>save.seen[k]).length;let h;
  if(bookT==='mon')h=`<div class="menu">${MENU.map(m=>`<div class="${m.d>save.day?'off':''}"><b>${m.n}${m.d>save.day?`<small>Ngày ${m.d}</small>`:''}</b>${(m.l?[m.l]:[]).concat(m.w).map(k=>`<img src="${IMG[k]}" alt="${(TOP[k]||LOAVES[k]).n}">`).join('')}</div>`).join('')}${DK.map(k=>`<div class="${DRINK[k].d>save.day?'off':''}"><b>${DRINK[k].n}${DRINK[k].d>save.day?`<small>Ngày ${DRINK[k].d}</small>`:''}</b><img src="${IMG[k]}" alt=""></div>`).join('')}</div>`;
  else{const p=who&&PERS[who];h=`<p class="bio">${p?save.seen[who]?`<b>${p.n}</b>, đã ghé ${save.seen[who]} lần. ${p.t}.`:p.need?`<b>Khách bí mật.</b> Gặp đủ ${p.need} khách thường để mở.`:'Chưa gặp khách này. Bán thêm nha!':`Đã gặp <b>${got}/${ids.length}</b> khách. Chạm để xem.`}</p><div class="faces">${ids.map(k=>`<button data-a="who" data-t="${k}" class="${who===k?'on':''}" aria-label="${save.seen[k]?PERS[k].n:'Chưa gặp'}">${save.seen[k]?`<img src="${facePic(k)}" alt="">`:`<span class="${PERS[k].need?'sec':''}">?</span>`}</button>`).join('')}</div>`}
  card(`<h2>Sổ tay</h2>${tabs(bookT,'bookT',[['khach','Khách'],['mon','Thực đơn']])}${h}<button class="big" data-a="close">Xong</button>`);over.scrollTop=y}
/* ---- khoe điểm và thách đấu qua link ---- */
const URL0='https://thaianlqd.github.io/banh-mi-thai-an/';
let invite=(()=>{try{const q=new URLSearchParams(location.search),c=+q.get('keo'),d=+q.get('ngay');return c>0&&c<1e5&&d>0&&d<=99?{c:Math.round(c),d:Math.round(d)}:null}catch(e){return null}})();
const groupPic=()=>snap(()=>{const g=grp('all');[[tom,-.95,0,.95],[xoaiM,-.36,.05,.86],[vy,.3,0,1],[cherry,.95,0,.9],[boss,0,.62,1.05]].forEach(([c,x,y,k])=>{const m=c.clone();m.visible=true;m.rotation.set(0,0,0);m.position.set(x,y,c===boss?-.6:0);m.scale.setScalar(k);m.traverse(o=>{if(o.name==='head')o.rotation.set(0,0,0)});g.add(m)});return shoot(g,[0,.1,1],.82)},720);
let shareCv=null,shareB=null;
async function screenShare(){
  const w=1080,h=1350,c=document.createElement('canvas'),x=c.getContext('2d');c.width=w;c.height=h;shareCv=c;shareB=null;
  const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,season().sky);g.addColorStop(1,'#fff3dc');x.fillStyle=g;x.fillRect(0,0,w,h);
  x.fillStyle=season().fl[0];for(let i=0;i<46;i++){x.globalAlpha=.75;x.beginPath();x.arc(rnd(0,w),rnd(0,h*.65),rnd(4,11),0,7);x.fill()}x.globalAlpha=1;
  x.drawImage(signCv(),110,50,860,252);const im=new Image();im.src=groupPic();try{await im.decode()}catch(e){}const k=Math.min(820/im.width,560/im.height);x.drawImage(im,(w-im.width*k)/2,880-im.height*k,im.width*k,im.height*k);
  x.fillStyle='#fff';x.beginPath();x.roundRect?x.roundRect(70,850,940,430,60):x.rect(70,850,940,430);x.fill();x.textAlign='center';const T=(t,y,f,col='#4a2a1f')=>{x.font=f;x.fillStyle=col;x.fillText(t,w/2,y,880)},B='"Baloo 2",system-ui,sans-serif';
  T(`Ngày ${E.d} ở ${place().n}`,930,`600 44px ${B}`);T(k$(E.cash),1060,`800 140px ${B}`,'#d8342b');T('★'.repeat(E.s)+'☆'.repeat(3-E.s),1130,`60px ${B}`,'#f5b82e');T(`${E.served} khách vui, chuỗi dài nhất ${E.best}`,1192,`600 40px ${B}`);T('Vượt được hông?',1250,`800 46px ${B}`,'#2f9f6a');
  c.toBlob(b=>shareB=b,'image/png');
  card(`<h2>Khoe điểm</h2><img class="shot" src="${c.toDataURL('image/jpeg',.88)}" alt="Kết quả: bán được ${k$(E.cash)}, ${E.s} sao"><button class="big" data-a="send">Rủ bạn thách đấu</button><div class="row"><button class="alt" data-a="saveImg">Lưu ảnh</button><button class="alt" data-a="back">Quay lại</button></div><p id="sh">Bạn bè mở link sẽ nhận kèo vượt ${k$(E.cash)}.</p>`)}
const note=t=>{const e=$('#sh');if(e)e.textContent=t};
async function send(){
  const url=`${URL0}?keo=${E.cash}&ngay=${E.d}`,text=`Tui bán bánh mì được ${k$(E.cash)} ở ngày ${E.d}. Vượt được hông?`,d={title:'Bánh mì Thái An',text,url};
  try{const f=shareB&&new File([shareB],'banh-mi-thai-an.png',{type:'image/png'});if(f&&navigator.canShare?.({files:[f],text}))return await navigator.share({files:[f],title:d.title,text:text+' '+url});if(navigator.share)return await navigator.share(d)}catch(e){if(e.name==='AbortError')return}
  try{await navigator.clipboard.writeText(text+' '+url);note('Đã chép lời mời kèm link, dán vào tin nhắn là xong.')}catch(e){const el=$('#sh');if(el){el.textContent=url;el.style.userSelect=el.style.webkitUserSelect='text'}}}
function saveImg(){const go=b=>{const a=document.createElement('a');a.href=b?URL.createObjectURL(b):shareCv.toDataURL();a.download='banh-mi-thai-an.png';a.click();note('Nếu máy không tự tải, bạn nhấn giữ vào ảnh để lưu.')};go(shareB)}
function screenSet(){snd=screenSet;card(`<h2>Cài đặt</h2>${sndRow()}${CLOUD?`<button class="alt" data-a="signin">${acc?'Tài khoản: '+acc.u:'Đăng nhập'}</button>`:''}${save.served?`<p>Đã bán ${save.served} ổ, két có ${k$(save.money)}</p><button class="alt" data-a="keep">Sao lưu, chuyển máy</button><button class="alt" data-a="reset">Chơi lại từ đầu</button>`:'<button class="alt" data-a="keep">Khôi phục bản lưu</button>'}<button class="big" data-a="close">Xong</button>`)}
/* ---- sao lưu và chuyển máy ---- */
let found=null;
const UA=navigator.userAgent,IOS=/iPhone|iPad|iPod/.test(UA)||/Macintosh/.test(UA)&&navigator.maxTouchPoints>1,alone=navigator.standalone===true||matchMedia('(display-mode: standalone)').matches;
const inApp=(UA.match(/Zalo|Messenger|Instagram|TikTok|musical_ly|FBAN|FBAV|FB_IAB|Line\//i)||[])[0],appName=!inApp?'':/zalo/i.test(inApp)?'Zalo':/insta/i.test(inApp)?'Instagram':/tik|musi/i.test(inApp)?'TikTok':/line/i.test(inApp)?'LINE':/messenger/i.test(UA+(/FBAN\/Messenger|Orca/i.test(UA)?'messenger':''))?'Messenger':'Facebook';
let inst=null;if(!IOS){const l=document.createElement('link');l.rel='manifest';l.href='manifest.webmanifest';document.head.append(l)}
addEventListener('beforeinstallprompt',e=>{e.preventDefault();inst=e});addEventListener('appinstalled',()=>{inst=null});
const saveUrl=()=>URL0+'#luu='+pack(),noHash=()=>{if(location.hash)try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}};
// chỗ đang chơi có dễ mất dữ liệu không
const risk=()=>acc?'':CLOUD?'Đăng nhập để giữ tiền':badLS&&badDB?'Máy đang chặn lưu dữ liệu':inApp?`Mở trong ${appName} dễ mất tiền`:IOS&&!alone&&!save.kept?'Giữ tiền cho chắc nha':'';
function screenKeep(){const has=save.served>0,br=IOS?'Safari':'Chrome';
  const tip=badLS&&badDB?'Trình duyệt này không cho lưu, có thể do đang ẩn danh. Chép link lưu trước khi tắt game nhé.':inApp?`Bạn đang mở game trong ${appName}, chỗ này có thể tự xoá dữ liệu. ${has?'Chép link lưu':'Mở game'} rồi ${has?'dán vào':'chơi bằng'} ${br}${has?', tiền và đồ đi theo hết':''}.`:IOS&&!alone?'Safari có thể tự xoá dữ liệu nếu lâu không chơi. Ngay lúc này, bấm nút Chia sẻ của Safari, chọn "Thêm vào MH chính", rồi luôn chơi từ biểu tượng đó. Tiền sẽ đi theo.':'Game tự lưu trên máy này. Lâu lâu cất thêm một bản vào tin nhắn, lỡ máy bị xoá dữ liệu thì bấm vào là có lại.';
  if(has&&IOS&&!alone&&!inApp)try{history.replaceState(null,'',location.pathname+'#luu='+pack())}catch(e){} // biểu tượng màn hình chính mang theo bản lưu
  card(`<h2>Giữ đồ cày được</h2><p>${tip}</p>${inst?'<button class="big" data-a="install">Cài game vào máy</button>':''}${has?`<button class="${inst?'alt':'big'}" data-a="copySave">Chép link lưu</button>${navigator.share?'<button class="alt" data-a="sendSave">Gửi link lưu cho mình</button>':''}`:''}<p id="sh" role="status"></p><label class="lb" for="code">Có link lưu rồi? Dán vào đây</label><textarea id="code" rows="2" autocomplete="off" spellcheck="false"></textarea><button class="alt" data-a="loadSave">Khôi phục</button><button class="${has?'alt':'big'}" data-a="close">Xong</button>`)}
const keptNow=()=>{save.kept=save.day;store()};
async function copySave(){const u=saveUrl();try{await navigator.clipboard.writeText(u);keptNow();note(inApp?`Đã chép! Giờ mở ${IOS?'Safari':'Chrome'} rồi dán vào ô địa chỉ.`:'Đã chép! Dán vào tin nhắn gửi cho mình để giữ nha.')}catch(e){const t=$('#code');t.value=u;t.focus();t.select();note('Máy chưa cho chép tự động, bạn chép dòng trong ô nhé.')}}
async function sendSave(){try{await navigator.share({title:'Bản lưu Bánh mì Thái An',text:`Bản lưu ngày ${save.day}, két ${k$(save.money)}`,url:saveUrl()});keptNow();note('Xong! Cần lấy lại thì bấm vào link đó.')}catch(e){if(e.name!=='AbortError')copySave()}}
async function install(){const e=inst;if(!e)return;inst=null;e.prompt();try{await e.userChoice}catch(_){}if(!over.hidden&&$('#code'))screenKeep()}
function screenFound(net){card(`<h2>Có bản lưu nè</h2><p style="font-size:19px">${net?'Trên tài khoản':'Bản lưu'}: ngày <b>${found.day}</b>, két <b>${k$(found.money)}</b>, ${found.own.length} món đồ.</p><p>Máy này đang có: ngày <b>${save.day}</b>, két <b>${k$(save.money)}</b>. Chọn một bản, bản kia sẽ bị thay.</p><button class="big" data-a="useSave">${net?'Dùng bản trên tài khoản':'Dùng bản lưu'}</button><button class="alt" data-a="keepMine">Giữ dữ liệu máy này</button>`)}
function loadSave(){found=unpack($('#code').value);found?screenFound():note('Link này không đọc được. Bạn chép lại cho đủ nhé.')}
function useSave(){if(!found)return;const m=[save.mute,save.music];save=found;[save.mute,save.music]=m;found=null;asking=false;store();dressWorld();dressStaff();screenHome();sfx.win()}
function keepMine(){const a=asking;asking=false;found=null;over.hidden=true;homeUI();if(a)store()}
/* ---- đăng nhập ---- */
function screenLogin(){card(`<h2>Đăng nhập</h2><p>Tiền và đồ sẽ nằm trong tài khoản. Máy có bị xoá dữ liệu thì đăng nhập lại là có.</p><form class="opts"><label class="lb" for="tk">Tài khoản</label><input id="tk" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false"><label class="lb" for="mk">Mật khẩu</label><input id="mk" type="password" autocomplete="current-password"><p id="sh" role="status"></p><button class="big" data-a="login">Vào</button></form><button class="alt" data-a="close">Để sau</button>`)}
over.addEventListener('submit',e=>e.preventDefault());let logging=false;
async function login(){const u=$('#tk').value.trim().toLowerCase(),p=$('#mk').value;if(logging)return;if(!/^[a-z0-9_.]{3,20}$/.test(u)||p.length<6)return note('Tài khoản hoặc mật khẩu chưa đúng.');
  logging=true;note('Đang vào...');
  try{const j=await post('https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword',{email:u+'@banhmi.example',password:p,returnSecureToken:true});
    acc={u,uid:j.localId,rt:j.refreshToken};tok=j.idToken;tokEnd=Date.now()+(j.expiresIn-120)*1e3;etag=null;keepAcc();
    try{await pull()}catch(e){dirty=true;later()}
    if(!asking)screenAcc()}
  catch(e){note(/TOO_MANY/.test(e.message)?'Thử sai nhiều quá, đợi vài phút nhé.':e.auth?'Tài khoản hoặc mật khẩu chưa đúng.':'Mạng yếu, thử lại nhé.')}
  logging=false}
function screenAcc(){card(`<h2>Chào ${acc.u}!</h2><p style="font-size:19px">Ngày <b>${save.day}</b>, két <b>${k$(save.money)}</b></p><p>Từ giờ bán tới đâu, tài khoản lưu tới đó. Nhớ có mạng lúc chơi nha.</p><button class="big" data-a="close">Chơi thôi</button><button class="alt" data-a="logout">Đăng xuất</button>`)}
async function logout(){if(dirty){note('');await push()}clearTimeout(pushT);pushT=0;acc=tok=etag=null;dirty=false;keepAcc();over.hidden=true;homeUI()}
function screenDay(){chal=null;const d=save.day,nw=[...TK.filter(k=>TOP[k].d===d),...LK.filter(k=>LOAVES[k].d===d),...DK.filter(k=>DRINK[k].d===d)],pl=Object.keys(PLACES).filter(k=>d>1&&PLACES[k].d===d);
  card(`<h2>Ngày ${d}</h2><img src="${IMG.xoai}" alt="Xoài" style="height:130px;margin:auto"><p style="font-size:19px">Hôm nay mình bán <b>${k$(goalOf(d))}</b> nha!</p>${d>1?nw.map(k=>`<div class="new"><img src="${IMG[k]}" alt="">Món mới: ${(TOP[k]||LOAVES[k]||DRINK[k]).n}</div>`).join(''):''}${pl.map(k=>`<p>Mở thêm chỗ bán: <b>${PLACES[k].n}</b></p>`).join('')}${d===3?'<p>Pha nước: chạm bình để rót, rồi khuấy ly 3 vòng.</p>':''}${d===2?'<p>Mẹo: chạm vào Xoài, Tôm, Cherry để được giúp.</p>':''}<button class="big" data-a="go">Bắt đầu</button>`)}
function screenPause(){snd=screenPause;card(`<h2>Nghỉ tay xíu</h2><button class="big" data-a="resume">Bán tiếp</button>${sndRow()}<div class="row"><button class="alt" data-a="go">Bán lại từ đầu ngày</button><button class="alt" data-a="home">Ra ngoài</button></div>`)}
function screenDuel(){chal=invite;card(`<h2>Kèo thách đấu</h2><img src="${IMG.boss}" alt="Sếp Thái An" style="height:120px;margin:auto"><p style="font-size:19px">Bạn bè bán được <b>${k$(chal.c)}</b> ở ngày ${chal.d}. Bán hơn số đó là thắng!</p><button class="big" data-a="go">Chơi luôn</button><button class="alt" data-a="home">Để sau</button>`)}
let E=null;
function endDay(){
  G.pause=G.over=true;ring(null);napFace(false);parG.clear();if(boss.visible)boss.visible=false;const s=G.cash>=G.goal*1.8?3:G.cash>=G.goal*1.35?2:G.cash>=G.goal?1:0;E={d:G.d,s,cash:G.cash,goal:G.goal,served:G.served,lost:G.lost,best:G.best,chal:G.chal&&{...G.chal,win:G.cash>G.chal.c}};
  save.money+=G.cash-(G.kept||0);save.pend=0;if(!G.chal){save.stars[G.d]=Math.max(save.stars[G.d]||0,s);if(s)save.day=Math.max(save.day,G.d+1)}else if(E.chal.win)invite=null;store();plates();if(s)sfx.win();screenEnd()}
function screenEnd(){
  const y=over.hidden?0:over.scrollTop,q=['Chưa đủ chỉ tiêu. Không sao, mai mình gỡ lại.','Được đó. Mai làm tốt hơn nữa nha.','Quá ổn. Đúng chất quán của tôi.','Đỉnh. Buôn may bán đắt!'][E.s];
  card(`<h2>${E.chal?E.chal.win?'Thắng kèo!':'Thua xíu xiu':E.s?`Xong ngày ${E.d}!`:'Suýt được rồi'}</h2><div class="stars">${[1,2,3].map(i=>`<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 4l6 13 14 2-10 10 2 14-12-7-12 7 2-14L4 19l14-2Z" fill="${i<=E.s?'#f5b82e':'#ecdfc3'}" stroke="${i<=E.s?'#f5b82e':'#ecdfc3'}" stroke-width="4" stroke-linejoin="round"/></svg>`).join('')}</div>
   <div class="stats"><div><b>${k$(E.cash)}</b>mục tiêu ${k$(E.goal)}</div><div><b>${E.served}</b>khách vui</div><div><b>${E.lost}</b>bỏ về</div></div><div class="boss"><img src="${IMG.boss}" alt="Sếp Thái An"><p>${q}</p></div>
   <button class="big" data-a="${E.chal&&!E.chal.win?'duel':'next'}">${E.chal?E.chal.win?'Bán tiếp ngày '+save.day:'Gỡ kèo':E.s?'Qua ngày '+save.day:'Bán lại ngày '+E.d}</button><div class="row"><button class="alt" data-a="share">Khoe điểm</button><button class="alt" data-a="home">Ra ngoài</button></div>${!acc&&save.day-(save.kept||1)>=3?'<button class="rk" data-a="keep">Cất một bản lưu phòng khi mất</button>':''}<p><b>Nâng cấp quán</b>, két có ${k$(save.money)}</p>
   <div class="shop">${UPS.map(u=>{const l=lv(u.k),c=u.c[l];return`<button data-up="${u.k}" ${!c||c>save.money?'disabled':''}><b>${u.n} ${l?'cấp '+l:''}</b><small>${u.t}</small><em>${c?k$(c):'Tối đa'}</em></button>`}).join('')}</div>`);over.scrollTop=y}
let sure=0;
const press=e=>{const b=e.target.closest('button');if(!b)return;unlock();sfx.tap();
  if(b.dataset.up){const u=UPS.find(u=>u.k===b.dataset.up),c=u.c[lv(u.k)];if(c<=save.money){save.money-=c;save.up[u.k]=lv(u.k)+1;store();sfx.coin();screenEnd()}return}
  if(b.dataset.buy)return buy(b.dataset.buy);if(b.dataset.fit!==undefined)return putOn(b.dataset.fit);const t=b.dataset.t;
  ({play:screenDay,keep:screenKeep,copySave,sendSave,install,signin:()=>acc?screenAcc():screenLogin(),login,logout,keepMine,loadSave,useSave,shop:screenShop,go2:screenGo,duel:screenDuel,share:screenShare,back:screenEnd,send,saveImg,book(){who=null;screenBook()},fit:openFit,mixFit,fitDone:closeFit,fitWho(){fitW=t;fitSpin=0;showFit()},fitSlot(){fitS=t;fitTop=0;showFit()},fitSeason(){delete save.wear[fitW];store();dressStaff();showFit()},bookT(){bookT=t;screenBook()},who(){who=t;screenBook()},
   place(){save.place=t;store();dressWorld();setCam(0);screenGo()},season(){save.season=t;store();dressWorld();dressStaff();placeStaff();setCam(0);screenGo()},next:screenDay,go(){bank();startDay()},home:screenHome,set:screenSet,close(){if(mode!=='home'&&E){noHash();return screenEnd()}over.hidden=true;homeUI()},resume(){mvDo('resume');G.pause=false;over.hidden=true},
   mute(){save.mute=!save.mute;store();snd()},music(){save.music=!save.music;store();snd()},
   reset(){if(sure){sure=0;const m=[save.mute,save.music];save=fresh();[save.mute,save.music]=m;store();dressWorld();dressStaff();screenHome()}else{sure=1;b.textContent='Chắc chưa? Chạm lại để xoá';setTimeout(()=>{sure=0;if(b.isConnected)b.textContent='Chơi lại từ đầu'},3000)}}})[b.dataset.a]?.()};
over.addEventListener('click',press);$('#fit').addEventListener('click',press);home.addEventListener('click',press);
function pause(){if(!G||G.pause||mode!=='play')return;G.pause=true;musT=0;screenPause()}

/* =================== ĐIỀU KHIỂN: chạm hoặc kéo thả, nhận nhiều ngón =================== */
const ready=()=>G&&!G.pause&&!(G.hold>0)&&mode==='play';
function hit(x,y){
  let best=null,bd=1;const t=(o,p,r,min=30)=>{const[a,b]=proj(p.x,p.y,p.z),d=Math.hypot(x-a,y-b)/Math.max(min,pxr(p,r));if(d<bd){bd=d;best=o}};
  for(const s of spots)if(s.type==='board'){const[a,b]=proj(s.p.x,s.p.y+.1,s.p.z),r=pxr(s.p,1),d=Math.max(Math.abs(x-a)/r,Math.abs(y-b)/(r*.42));if(d<1&&d+.25<bd){bd=d+.25;best=s}}else t(s,s.p,s.r);
  for(const c of G.cust)if(c&&c.on){t({type:'cust',i:c.i},V(c.x,1.25,c.m.position.z),.62);const q=c.bub.getBoundingClientRect();if(x>q.left&&x<q.right&&y>q.top&&y<q.bottom)return{type:'cust',i:c.i}}
  t({type:'tom'},V(tom.position.x,1.15,tom.position.z),.5);t({type:'cherry'},V(cherry.position.x,1.15,cherry.position.z),.5);t({type:'xoai'},V(xoaiM.position.x,1.2,xoaiM.position.z),.5);return best}
const act=s=>({loaf:()=>takeBread(s.k),top:()=>addTop(s.k),board:()=>workBoard(),cust:()=>serve(s.i),drink:()=>pour(s.k),cup:stir,tom:()=>pet(tom,'tom'),cherry:()=>pet(cherry,'cherry'),xoai:callXoai})[s.type]();
const fingers=new Map();
cv.addEventListener('pointerdown',e=>{unlock();if(G&&G.show&&!G.pause)return;if(!ready()||e.button)return;const s=hit(e.clientX,e.clientY);if(!s)return;if(!['top','loaf','board','cup'].includes(s.type))return act(s);try{cv.setPointerCapture(e.pointerId)}catch(_){}fingers.set(e.pointerId,{s,x:e.clientX,y:e.clientY})});
cv.addEventListener('pointermove',e=>{const f=fingers.get(e.pointerId);if(!f||f.done)return;const dx=e.clientX-f.x;
  if(f.s.type==='cup'){f.go=(f.go||0)+Math.hypot(e.clientX-(f.lx??f.x),e.clientY-(f.ly??f.y));f.lx=e.clientX;f.ly=e.clientY;if(f.go>60){f.go=0;f.mv=1;if(ready()&&G.drink&&G.drink.st<3)stir()}return}
  if(!f.g&&Math.hypot(dx,e.clientY-f.y)>12){let src=IMG[f.s.k];
    if(f.s.type==='board'){if(!G.b.wrap){if(Math.abs(dx)>24){f.done=true;if(ready())workBoard(1)}return}src=IMG['w'+G.b.bread]||(IMG['w'+G.b.bread]=IMG[G.b.bread])}
    f.g=new Image();f.g.className='ghost';f.g.src=src;document.body.append(f.g)}
  if(f.g)at2(f.g,e.clientX,e.clientY)});
const lift=(e,no)=>{const f=fingers.get(e.pointerId);if(!f)return;fingers.delete(e.pointerId);f.g&&f.g.remove();if(no||f.done||f.mv||!ready())return;if(!f.g)return act(f.s);const t=hit(e.clientX,e.clientY);if(!t)return;if(f.s.type==='board'){if(t.type==='cust')serve(t.i)}else if(t.type==='board')f.s.type==='top'?addTop(f.s.k,true):takeBread(f.s.k)};
cv.addEventListener('pointerup',e=>lift(e));cv.addEventListener('pointercancel',e=>lift(e,true));
const quick=(s,f)=>{const b=$(s);b.addEventListener('pointerdown',e=>{unlock();if(ready())f()});b.addEventListener('click',e=>{if(e.detail===0&&ready())f()})};
$('#mvin').addEventListener('click',()=>{unlock();if(G&&G.show)G.show.skip()});$('#mvnx').addEventListener('click',()=>{unlock();mvNext()});quick('#act',()=>workBoard(1));quick('#undo',trash);quick('#boss',callBoss);$('#pause').addEventListener('click',pause);
addEventListener('keydown',e=>{if(!G||e.repeat||e.metaKey||e.ctrlKey||e.altKey)return;if(e.key==='Escape'||e.key==='p'){const r=over.querySelector('[data-a=resume]');if(!over.hidden&&r)r.click();else pause();return}
  if(!ready()||e.target.closest('button')&&e.key===' ')return;const i='12345678'.indexOf(e.key),a='asd'.indexOf(e.key),q='qwe'.indexOf(e.key);if(i>=0&&G.open[i])addTop(G.open[i]);else if(a>=0&&G.loaves[a])takeBread(G.loaves[a]);else if(q>=0)serve(q);else if(e.key===' '){e.preventDefault();workBoard(1)}else if(e.key==='x')trash();else if('ct'.includes(e.key)){const k=e.key==='c'?'cafe':'tac';if(G.drinks.includes(k))pour(k)}else if(e.key==='v')stir()});
for(const n of['contextmenu','dblclick','gesturestart'])document.addEventListener(n,e=>e.target.closest?.('textarea,input')||e.preventDefault());
addEventListener('storage',e=>{if(e.key===KEY)sync()});addEventListener('pageshow',e=>{if(e.persisted)sync()});
document.addEventListener('visibilitychange',()=>{last=0;if(!document.hidden){sync();pullSoon()}else if(dirty)push();if(document.hidden){mvDo('pause');pause();ac&&ac.suspend()}else ac&&ac.resume()});
let rz=0;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{if(mode==='fly')return addEventListener('fly',()=>0);layout();if(fitOn)showFit();else if(mode==='home'){if(over.hidden)tags(true)}else if(G){G.cust.forEach((c,i)=>{if(c){c.x=L.cust[i];if(c.on){c.m.position.x=c.x;placeBub(c)}}});redraw()}},80)});

/* =================== KHỞI ĐỘNG =================== */
async function boot(d){
  const a=read(KEY),late=readDB(),b=await Promise.race([late,new Promise(r=>setTimeout(r,900,null))]),old=read(KEY+'-bak');
  const o=[a,b].filter(Boolean).sort((x,y)=>(y.at||0)-(x.at||0))[0]||old;
  save=norm(d&&d.save||o||{});if(o){store();if(o.served>0)try{localStorage.setItem(KEY+'-bak',JSON.stringify(save))}catch(e){}}
  sc.fog=new T3.Fog('#cfe0fb',16,44);sc.background=new T3.Color('#cfe0fb');icons();world();dressStaff();base=new Set(sc.children);screenHome();
  try{navigator.storage?.persist?.().catch(()=>{})}catch(e){} // xin trình duyệt đừng tự dọn dữ liệu
  if(HASH0.startsWith('#luu=')){found=unpack(HASH0);noHash();if(found&&found.id&&found.id===save.id&&found.at<=save.at)found=null; // link cũ của chính máy này: dữ liệu đang có mới hơn
    if(found){if(alone&&!save.served)useSave();else screenFound()}}
  late.then(adopt).then(()=>{if(acc)pull().catch(()=>{})});
  if(document.fonts)document.fonts.load('150px Lobster','Bánh mì').then(drawSign).catch(()=>{});
  requestAnimationFrame(loop);const f=$('#fade');f.style.opacity=0;setTimeout(()=>f.remove(),450);
  // nặn sẵn khách lúc rảnh để khỏi khựng khi vào ván
  const todo=[...LOOKS.people.map((_,i)=>['people',i]),...LOOKS.cats.map((_,i)=>['cats',i]),['santa',0],...LOOKS.secret.map((_,i)=>['secret',i])];const nx=()=>{const t=todo.pop();if(t){look(...t);setTimeout(nx,40)}};setTimeout(nx,500);
}
const hot=window.claude?.hot;hot?.snapshot?.(()=>({save}));hot?.ready?hot.ready(boot):boot(hot?.data??{});
window.__game={planDay,get trays(){return trays},event,serve,pour,stir,spawn,screenShare,endDay,PERS,get G(){return G},get save(){return save},match,step,spots,hops,proj,act,get mode(){return mode},cam,cast:{vy,tom,cherry,xoaiM,boss},LOOKS,sc,shoot,R};
}
