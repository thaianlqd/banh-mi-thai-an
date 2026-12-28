/* Dữ liệu và mô hình cho khách, trang phục, đồ uống, mùa, địa điểm, đồ trang trí */

/* ---------- tính cách khách. pat: độ kiên nhẫn, tip: tiền boa, act: nết riêng ---------- */
const PERS={
 people0:{n:'Bà Tám',t:'Mua xong còn đứng kể chuyện',pat:1.3,act:'chat',say:['Biết gì chưa Thúi?','Để tui kể cho nghe!','Hôm qua á nha...']},
 people1:{n:'Chú Rể',t:'Đang vui nên boa đậm',tip:2,say:['Nay tui cưới vợ!','Ăn lẹ còn rước dâu!']},
 people2:{n:'Cô Dâu',t:'Đói từ sáng, boa hào phóng',pat:.9,tip:2,say:['Đói muốn xỉu!','Đừng dính son nha!']},
 people3:{n:'Chị Reviewer',t:'Phục vụ nhanh sẽ được 5 sao',act:'review',say:['Lên hình nha mấy đứa!','Góc này đẹp nè!']},
 people4:{n:'Bé Na',t:'Học sinh, đếm từng đồng lẻ',act:'coins',kid:1,say:['Con có tiền lẻ thôi','Sắp vô học rồi cô ơi']},
 people5:{n:'Cu Tí',t:'Học sinh, đập heo đi mua bánh',act:'coins',kid:1,say:['Con mới đập heo!','Nhiều chả nha cô!']},
 people6:{n:'Bà Ngoại',t:'Hay nhớ nhầm, đổi món giữa chừng',pat:1.35,act:'forget',say:['Từ từ thôi con','Bà quên mắt kính']},
 people7:{n:'Ông Bảy',t:'Sáng nào cũng cà phê sữa đá',pat:1.2,act:'cafe',say:['Cà phê đâu con?','Hồi xưa một ổ 2 ngàn']},
 people8:{n:'Anh Shipper',t:'Giục liên tục nhưng boa cao',pat:.72,tip:2.2,say:['Lẹ lẹ em ơi!','Khách gọi rồi nè!','Trễ đơn rồi!']},
 people9:{n:'Chú Bộ Đội',t:'Mua luôn hai ổ cho đồng đội',pat:1.25,act:'two',say:['Hai ổ nha đồng chí!','Rõ!']},
 cats0:{n:'Mèo Hoang',t:'Không có tiền, trả bằng con cá',act:'fish',say:['Meo... đói...','Em có con cá nè']},
 cats1:{n:'Mèo Nhà Nông',t:'Đem rau tươi tới tặng quán',act:'veg',say:['Rau mới hái nha!','Meo, trời nắng ghê']},
 cats2:{n:'Mèo Tam Thể',t:'Mang may mắn cho ba khách sau',act:'luck',say:['Meo! Hên lắm nha','Lại gần lấy hên']},
 cats3:{n:'Mun',t:'Buồn ngủ, chờ bao lâu cũng được',pat:1.6,say:['Khò... meo...','Khi nào xong kêu em']},
 cats4:{n:'Xiêm Tiểu Thư',t:'Khó chiều nhưng rất giàu',pat:.75,tip:2.4,say:['Ta không thích chờ','Bánh phải nóng nha']},
 cats5:{n:'Mèo Giáo Sư',t:'Cái gì cũng biết',say:['Theo nghiên cứu, meo','Pate giàu sắt đó']},
 cats6:{n:'Bông',t:'Nhõng nhẽo, chạm vào là hết giận',act:'cuddle',say:['Vuốt em đi mà','Meo meo meoooo']},
 cats7:{n:'Mèo Quý Tộc',t:'Lịch thiệp, boa đẹp',tip:1.8,say:['Hân hạnh, meo','Một ổ hảo hạng']},
 cats8:{n:'Mèo Ship',t:'Chạy nhanh, giục cũng nhanh',pat:.75,tip:1.8,say:['Meo! Lẹ meo!','Xe em chưa tắt máy']},
 cats9:{n:'Mèo Học Trò',t:'Nhịn quà vặt để mua bánh mì',act:'coins',kid:1,say:['Em được 10 điểm!','Meo, trống đánh rồi']},
 santa0:{n:'Khách Quen Của Thúi',t:'“Mih thít ăng chả”',tip:1.5,say:['Thúi ơi thúi!','Mih thít ăng chả']},
 cortis0:{n:'Martin (CORTIS)',t:'Trưởng nhóm, cao nhất hội, tóc vàng',pat:1.7,tip:2,act:'idol',say:['Martin nè, cho mình một ổ!','Thơm quá trời!']},
 cortis1:{n:'James (CORTIS)',t:'Nhảy đỉnh, tóc dựng gai',pat:1.7,tip:2,act:'idol',say:['James đói bụng rồi!','Nhảy xong phải ăn!']},
 cortis2:{n:'Juhoon (CORTIS)',t:'Tóc wolf cut, ít nói mà ăn khoẻ',pat:1.7,tip:2,act:'idol',say:['Juhoon chào cả nhà!','Bánh mì Việt Nam nè!']},
 cortis3:{n:'Seonghyeon (CORTIS)',t:'Giọng hát ngọt như sữa đặc',pat:1.7,tip:2,act:'idol',say:['Seonghyeon xin một ổ ạ!','La la la, bánh mì~']},
 cortis4:{n:'Keonho (CORTIS)',t:'Em út, năng lượng đầy bình',pat:1.7,tip:2,act:'idol',say:['Keonho tới rồi đây!','Út ăn nhiều nha!']},
 secret0:{n:'Mèo Lân',t:'Khách bí mật: tới đâu vui tới đó',tip:2,act:'luck',need:8,say:['Tùng tùng cheng!','Lân tới lân tới!']},
 secret1:{n:'Ông Địa',t:'Khách bí mật: cười là có lộc',tip:3,need:14,say:['Hề hề hề!','Mua may bán đắt!']},
 secret2:{n:'Thỏ Ngọc',t:'Khách bí mật từ cung trăng',tip:3,act:'review',need:21,say:['Mới xuống từ trăng!','Dưới này vui ghê']}
};
const CHAT={ // lời của người trong quán
 vy:['Bánh nóng giòn đây!','Thúi làm liền nè!','Ai ăn chả hông?','Đợi Thúi xíu nha!','Đông khách quá trời!'],
 tom:['Meo! Bánh sắp chín','Nóng nóng nóng!','Tôm thèm chả...','Lò nay cháy đượm!'],
 cherry:['Meo, rau tươi nè','Cherry xắt đẹp chưa?','Hông có ăn vụng nha','Dưa giòn lắm meo'],
 xoai:['Mời cô chú ăn bánh mì!','Dạ quán em ngon lắm!','Cô chú xếp hàng nha!','Xoài chào ạ!'],
 bye:['Ngon quá!','Mai ghé nữa!','Đỉnh nha Thúi!','Cảm ơn nha!'],byeCat:['Meo! Ngon!','Purrr...','Meo meo!']
};

/* ---------- đồ uống ---------- */
const GLASSM=new T3.MeshStandardMaterial({color:'#e8f6ff',transparent:true,opacity:.32,roughness:.1,depthWrite:false});
const DRINK={cafe:{n:'Cà phê sữa đá',d:3,p:20,raw:['#fff3dc','#4a2614'],mix:'#b57a48'},tac:{n:'Trà tắc',d:5,p:16,raw:['#ffb43d','#b5601c'],mix:'#f0952f'}};
const DK=Object.keys(DRINK);
const cupMesh=(k,mixed)=>memo('cup'+k+!!mixed,()=>cupBuild(k,mixed)).clone();
function cupBuild(k,mixed){
  const D=DRINK[k],q=new Mk(),lo=mixed?D.mix:D.raw[0],hi=mixed?D.mix:D.raw[1];
  q.add(cyl(1,.9),lo,mt(0,.085,0,.15,.13,.15)).add(cyl(1,.96),hi,mt(0,.255,0,.165,.21,.165));
  for(let i=0;i<4;i++)q.add(rbox(.1,.1,.1,.02),'#f4fbff',mt(Math.cos(i*1.7)*.07,.37+(i%2)*.03,Math.sin(i*1.7)*.07,1,1,1,i,i*2,.4));
  if(k==='tac')for(const s of[-1,1])q.add(ball(14,10),'#ff9a1f',mt(s*.07,.42,-.05*s,.055)).add(cyl(),'#fff0b8',mt(s*.07,.45,-.05*s+.03,.04,.012,.04,.5));
  const g=grp('cup',0,0,0,q.mesh('liq'));const gl=new T3.Mesh(memo('glass',()=>lathe([[0,0],[.17,0],[.205,.46],[.2,.46],[.165,.02]],28)),GLASSM);gl.castShadow=false;g.add(gl);
  const sp=new Mk().add(cap(.013,.5),mixed?'#f0483f':'#dfe6ea',mt(.06,.42,0,1,1,1,0,0,-.22)).mesh('sp');g.add(grp('spoon',0,0,0,sp));return g}
const stationMesh=k=>{const b=new Mk();b.add(cyl(),'#c98f58',mt(0,.03,0,.4,.06,.4)).add(cyl(),'#dba66e',mt(0,.062,0,.36,.01,.36));
  if(k==='cafe'){ // phin nhôm và lon sữa đặc
    b.add(cyl(),'#ffffff',mt(-.15,.2,-.02,.13,.27,.13)).add(cyl(),'#2f62b5',mt(-.15,.16,-.02,.133,.09,.133)).add(cyl(),'#f0483f',mt(-.15,.24,-.02,.133,.05,.133)).add(cyl(),'#d5dade',mt(-.15,.34,-.02,.12,.015,.12));
    b.add(cyl(1,.9),'#5a2f1a',mt(.13,.15,.03,.13,.18,.13)).add(cyl(),'#cfd6db',mt(.13,.26,.03,.2,.025,.2)).add(cyl(1,.94),'#e3e8eb',mt(.13,.36,.03,.14,.19,.14)).add(cyl(),'#cfd6db',mt(.13,.465,.03,.155,.03,.155)).add(ball(10,8),'#8b5a3a',mt(.13,.5,.03,.035))}
  else{b.add(lathe([[0,0],[.22,0],[.27,.06],[.28,.2],[.26,.32],[.19,.38],[0,.38]],28),'#f0a23c',mt(0,.06,0)).add(cyl(),'#ffe9c4',mt(0,.24,0,.285,.1,.285)).add(cyl(),'#5fa84f',mt(0,.24,0,.29,.03,.29)).add(cyl(),'#f4fbff',mt(0,.46,0,.17,.05,.17)).add(cyl(),'#e5392f',mt(0,.5,0,.2,.05,.2)).add(ball(10,8),'#e5392f',mt(0,.55,0,.05));
    b.add(ball(12,8),'#ff9a1f',mt(.3,.12,.14,.075)).add(ball(12,8),'#ff9a1f',mt(.2,.12,.28,.075)).add(LEAF,'#4fb04a',mt(.27,.2,.2,.06,.02,.04,.3))}
  return b.mesh('st')};
const fishMesh=()=>new Mk().add(ball(),'#7cc6e8',mt(0,0,0,.24,.11,.07)).add(EAR,'#5aa9d0',mt(-.33,0,0,.12,.16,.04,0,0,-PI/2)).add(ball(10,8),'#ffffff',mt(.14,.03,.055,.03)).add(ball(10,8),INKC,mt(.147,.03,.08,.016)).mesh('fish');
const lixiMesh=()=>new Mk().add(rbox(.24,.36,.03,.012),'#e5281f').add(cyl(),GOLD,mt(0,.02,.012,.065,.02,.065,PI/2)).mesh('lixi');

/* ---------- trang phục và trang trí ---------- */
const DECO={bang:{do:{n:'Bảng đỏ',c:0},go:{n:'Bảng gỗ',c:180},neon:{n:'Bảng neon',c:420}},
 quay:{ngoc:{n:'Quầy xanh ngọc',c:0,side:'#8ecdb9',side2:'#9dd8c5',top:['#f9d9b0','#f5d0a2']},sen:{n:'Quầy hồng sen',c:160,side:'#f7a8bd',side2:'#fbbccc',top:['#ffe3dc','#ffd8d2']},gach:{n:'Gạch bông',c:360,side:'#7fa8d8',side2:'#9bbde4',top:['#fff6e6','#fff6e6'],tile:1}},
 them:{radio:{n:'Radio của ngoại',c:120},tai:{n:'Mèo thần tài',c:300},cub:{n:'Xe Cub của sếp',c:480}}};
const radioMesh=()=>{const k=new Mk().add(rbox(.62,.36,.2,.05),'#b5653a',mt(0,.18,0)).add(rbox(.54,.27,.03,.012),'#ffe9c4',mt(0,.18,.1));for(const s of[-1,1])k.add(cyl(),'#5a3a2a',mt(s*.17,.17,.115,.085,.02,.085,PI/2)).add(cyl(),'#d9a55b',mt(s*.17,.17,.125,.04,.02,.04,PI/2));return k.add(cap(.01,.4),'#cfd6db',mt(.2,.55,-.04,1,1,1,0,0,-.35)).add(tor(.17,.02,PI),'#8a4a28',mt(0,.35,0)).mesh('radio')};
const taiMesh=()=>{const k=new Mk().add(ball(),'#ffcb3d',mt(0,.18,0,.2,.19,.17)).add(ball(28,20),'#ffd45a',mt(0,.45,0,.22,.18,.18)).add(tor(.14,.03),'#e5281f',mt(0,.32,.01,1,1,1,PI/2)).add(cap(.05,.13),'#ffd45a',mt(.2,.48,.05)).add(cyl(),'#fff0b0',mt(0,.18,.16,.08,.03,.1,PI/2));
  for(const s of[-1,1])k.add(EAR,'#ffd45a',mt(s*.13,.57,0,.08,.11,.05,0,0,-s*.3)).add(tor(.035,.01,PI),INKC,mt(s*.08,.45,.175,1,1,1,0,s*.35)).add(ball(10,8),'#ff8d6b',mt(s*.13,.4,.15,.035,.022,.015));return k.add(ball(10,8),'#e5281f',mt(0,.415,.185,.018)).mesh('tai')};
const cubAdd=(k,c,M=mt())=>{const q=(...a)=>new T3.Matrix4().multiplyMatrices(M,mt(...a));
  for(const x of[-.52,.52])k.add(tor(.23,.06),'#3a3344',q(x,.28,0)).add(cyl(),'#dfe6ea',q(x,.28,0,.12,.06,.12,PI/2)).add(ball(14,10),c,q(x,.42,0,.24,.1,.09));
  k.add(ball(18,12),c,q(-.25,.56,0,.38,.19,.15)).add(rbox(.5,.1,.24,.045),'#7a4e33',q(-.26,.76,0)).add(rbox(.12,.6,.32,.05),'#ffffff',q(.34,.55,0,1,1,1,0,0,.28)).add(cap(.06,.4),c,q(.42,.75,0,1,1,1,0,0,.28)).add(cap(.025,.42),'#8f98a3',q(.36,1.05,0,1,1,1,PI/2)).add(ball(14,10),'#fff3c4',q(.5,.95,0,.09)).add(rbox(.3,.22,.34,.04),'#c8924a',q(-.56,.9,0));return k};

/* ---------- mùa ---------- */
function maiTree(c1='#ffd21f',c2='#ffe57a'){const k=new Mk().add(lathe([[0,0],[.3,0],[.42,.4],[.45,.5],[.36,.5],[.33,.42],[0,.42]]),(x,y)=>C(y>.38?'#ffffff':'#4a78bd'),mt(0,0,0));k.add(cap(.06,.8),'#8a5a3c',mt(0,.85,0));
  for(let i=0;i<9;i++){const a=i*2.4,h=1.0+i*.14,l=.55-i*.035;k.add(cap(.028,l),'#8a5a3c',mt(Math.cos(a)*l*.45,h+l*.32,Math.sin(a)*l*.45,1,1,1,Math.sin(a)*.95,0,-Math.cos(a)*.95));
    for(let j=0;j<6;j++){const u=.45+j*.15,b=a+(j%3-1)*.35;k.add(LEAF,j%3?c1:c2,mt(Math.cos(b)*l*u*1.15,h+l*.7*u+(j%2)*.1,Math.sin(b)*l*u*1.15,.105,.09,.105))}}
  for(let i=0;i<5;i++){const a=i*1.3+PI;k.add(rbox(.12,.18,.02,.008),'#e5281f',mt(Math.cos(a)*.42,1.05+i*.17,Math.sin(a)*.42,1,1,1,0,-a+PI/2)).add(cyl(),GOLD,mt(Math.cos(a)*.435,1.05+i*.17,Math.sin(a)*.435,.03,.012,.03,PI/2,0,a+PI/2))}
  k.add(ball(18,12),c1,mt(0,2.35,0,.22,.18,.22));return k.mesh('mai')}
const starLamp=(k,x,y,z,s=1,c='#f0483f')=>{const m=(...a)=>new T3.Matrix4().multiplyMatrices(mt(x,y,z,s),mt(...a));return k.add(starG(.42,.17,.12),c,m(0,0,-.06)).add(starG(.24,.1,.16),'#ffe27a',m(0,0,-.08)).add(tor(.44,.022),'#ffd21f',m(0,0,0)).add(cap(.02,.8),'#a8703f',m(0,-.85,0)).add(ball(10,8),'#7ed3a5',m(0,.47,0,.05))};
const chung=(k,x,z,s,r)=>{const M=mt(x,0,z,s,s,s,0,r),q=(...a)=>new T3.Matrix4().multiplyMatrices(M,mt(...a));k.add(rbox(1,.42,1,.07),'#4f9a4c',q(0,.21,0));for(const u of[-.22,.22])k.add(rbox(1.03,.45,.05,.015),'#fff0c4',q(0,.21,u)).add(rbox(.05,.45,1.03,.015),'#fff0c4',q(u,.21,0));k.add(rbox(.34,.02,.34,.006),'#e5281f',q(0,.44,0))};
const mooncake=(k,x,y,z,s)=>{k.add(cyl(),'#d98f3a',mt(x,y+.09*s,z,.3*s,.18*s,.3*s));for(let i=0;i<10;i++)k.add(ball(10,8),'#e8a94f',mt(x+Math.cos(i*.628)*.28*s,y+.09*s,z+Math.sin(i*.628)*.28*s,.06*s,.1*s,.06*s));k.add(tor(.17,.022),'#b56a22',mt(x,y+.185*s,z,s,s,s,PI/2)).add(ball(10,8),'#b56a22',mt(x,y+.185*s,z,.07*s,.025*s,.07*s))};
const SEASONS={
 noel:{n:'Giáng sinh',t:'Tuyết rơi, cây thông',sky:'#cfe0fb',hemi:['#ffffff','#f7d3c8',2.15],sun:['#fff0dc',1.45],fl:['#ffffff',.13,1],
  front(g){for(const x of[-1.95,1.95]){const t=tree();t.position.set(x,0,-2.5);g.add(t)}const k=new Mk();gift(k,-.95,0,-3.9,.34,'#ff9fbb','#ffffff',.3);gift(k,.95,0,-3.95,.3,'#8ecdb9','#ffffff',-.2);gift(k,1.25,0,-3.75,.22,'#ffd76a','#f0584e',.4);g.add(k.mesh())},
  back(g){const t=tree();t.position.set(2.7,0,-5);t.scale.setScalar(1.15);const s=snowman();s.position.set(-.05,0,-5.3);g.add(t,s)}},
 tet:{n:'Tết',t:'Hoa mai, khách hay lì xì',sky:'#ffe6cf',hemi:['#fffaf0','#ffd0b0',2.15],sun:['#ffedc8',1.5],fl:['#ffd84a',.12,.55],
  front(g){for(const x of[-1.95,1.95]){const t=x<0?maiTree():maiTree('#ff9fbb','#ffc7d6');t.position.set(x,0,-2.5);g.add(t)}const k=new Mk();chung(k,-1,-3.9,.42,.3);chung(k,1.05,-3.9,.42,-.25);k.add(ball(28,20),(x,y,z)=>C(Math.sin(Math.atan2(z,x)*9)>.1?'#3f9a4c':'#24702f'),mt(-.45,.2,-4.0,.24,.2,.2));g.add(k.mesh())},
  back(g){const t=maiTree();t.position.set(2.6,0,-5);t.scale.setScalar(1.2);const u=maiTree('#ff9fbb','#ffc7d6');u.position.set(-.05,0,-5.3);g.add(t,u)}},
 trungthu:{n:'Trung thu',t:'Đêm trăng, rước đèn ông sao',sky:'#5b6bb0',hemi:['#e6e6ff','#b89ac0',1.75],sun:['#ffdca8',1.5],fl:['#ffe58a',.1,.3],
  front(g){const k=new Mk();starLamp(k,-1.72,1.95,-2.6,1.05);starLamp(k,1.72,1.95,-2.6,1.05,'#2fa87a');mooncake(k,-1,0,-3.95,.7);mooncake(k,1.05,0,-3.95,.7);mooncake(k,1.05,.13,-3.95,.55);g.add(k.mesh());const m=new T3.Mesh(ball(40,28),new T3.MeshBasicMaterial({color:'#fff4c9',fog:false}));m.position.set(1.0,6.0,7);m.scale.setScalar(.85);g.add(m)},
  back(g){const k=new Mk();starLamp(k,2.6,1.5,-5,1.2);starLamp(k,-.05,1.35,-5.3,1.1,'#f29b2e');starLamp(k,-2.6,1.4,-5,1.1,'#2fa87a');g.add(k.mesh())}}
};

/* ---------- địa điểm ---------- */
const pine=(k,x,z,s,c='#4f9d78')=>{k.add(cyl(),'#8a5a3c',mt(x,.3*s,z,.1*s,.7*s,.1*s));for(let i=0;i<3;i++)k.add(cyl(0,1,14),mixC(c,'#a8d8b0',i*.22),mt(x,(.95+i*.6)*s,z,(.75-i*.17)*s,.95*s,(.75-i*.17)*s))};
const bush=(k,x,z,s,c)=>{k.add(ball(16,12),'#6fb57a',mt(x,.22*s,z,.42*s,.3*s,.34*s));for(let i=0;i<9;i++)k.add(LEAF,i%3?c:'#ffffff',mt(x+Math.cos(i*2.4)*.3*s,(.32+(i%3)*.1)*s,z+.1+Math.sin(i*2.4)*.24*s,.12*s,.1*s,.12*s))};
const PLACES={
 hoian:{n:'Hội An',t:'Phố cổ tường vàng, khách boa thêm',d:1,tip:1.15,ground:'#f0f4fc',
  back(g,snow){const h=new Mk();const L=[[-6.6,'#ffd98f',3.3],[-3.9,'#ffe6b0',2.6],[-1.2,'#ffcf9a',3.4],[1.5,'#fff0d0',2.7],[4.2,'#ffd98f',3.3],[6.9,'#ffe6b0',2.6]];L.forEach(([x,c,y],i)=>house(h,x,-9.4,2.5,y,c,i%2?'#8fd0c0':'#9fc9e8'));g.add(h.mesh());L.forEach(([x,,y])=>{const m=tileRoof(2.7,1,.7,y,-9.4,'#e88f78','#df8069',snow).mesh();m.castShadow=false;g.add(m)})},front(){}},
 saigon:{n:'Sài Gòn',t:'Chợ Bến Thành, khách tới dồn dập',d:4,fast:.78,ground:'#dfe3ec',
  back(g,snow){const h=new Mk(),cs=['#ffc7b8','#bfe3f2','#fff0c9','#d7ccf2','#c4ebd3','#ffd7a8'];
    [-7.2,-5.3,-3.4,3.4,5.3,7.2].forEach((x,i)=>{const y=3.2+(i*7%4)*.45;h.add(rbox(1.8,y,1.4,.03),cs[i],mt(x,y/2,-9.4)).add(rbox(1.5,.55,.08,.02),['#e5392f','#2f62b5','#2f9f6a'][i%3],mt(x,1.55,-8.66)).add(rbox(1.3,1.15,.06,.02),'#8f98a3',mt(x,.6,-8.68));for(let j=0;j<2;j++)h.add(rbox(1.0,.5,.06,.02),'#7fb4d6',mt(x,2.3+j*.8,-8.68)).add(rbox(1.4,.07,.4,.02),'#ffffff',mt(x,1.98+j*.8,-8.5));if(snow)h.add(rbox(1.84,.12,1.44,.05),'#ffffff',mt(x,y+.04,-9.4))});
    // chợ Bến Thành
    h.add(rbox(4.6,1.7,1.5,.05),'#ffe3a8',mt(0,.85,-9.4)).add(rbox(4.8,.22,1.7,.05),snow?'#ffffff':'#d9705a',mt(0,1.78,-9.4)).add(rbox(1.5,3.1,1.6,.05),'#fff0cf',mt(0,1.55,-9.2)).add(cyl(0,1,4),'#d9705a',mt(0,3.5,-9.2,1.25,.8,1.25,0,PI/4)).add(cyl(),'#ffffff',mt(0,2.55,-8.38,.42,.05,.42,PI/2)).add(tor(.42,.05),'#b5653a',mt(0,2.55,-8.36)).add(rbox(.05,.3,.03,.01),INKC,mt(0,2.66,-8.33)).add(rbox(.22,.05,.03,.01),INKC,mt(.09,2.55,-8.33));
    h.add(ball(24,16),'#8a5a44',mt(0,.62,-8.42,.5,.75,.08));for(const s of[-1.55,1.55])h.add(ball(20,12),'#8a5a44',mt(s,.5,-8.66,.4,.65,.06));
    for(let i=-6;i<=6;i++)h.add(rbox(.6,.012,.13,.004),'#ffffff',mt(i*1.2,.012,-6.6));
    cubAdd(h,'#7ec8e3',mt(-2.5,0,-5.9,1,1,1,0,.3));cubAdd(h,'#ff9fbb',mt(1.5,0,-6.0,1,1,1,0,-.25));g.add(h.mesh())},
  front(g){const k=new Mk();[[-3.6,5.6,1.3],[-2.2,4.7,1.1],[2.4,5.2,1.2],[3.7,4.6,1.4],[5.4,5.6,1.5],[-5.2,4.8,1.4]].forEach(([x,y,w],i)=>{k.add(rbox(w,y,1,.05),['#b9cdec','#cbbfe8','#f4c9c0'][i%3],mt(x,y/2,6));for(let j=0;j<5;j++)k.add(rbox(w*.72,.14,.05,.02),'#fff3c9',mt(x,y-.4-j*.42,5.47))});
    k.add(lathe([[.5,0],[.62,1.8],[.5,4.2],[.22,6],[0,6.5]],24),'#9fbfe6',mt(-1.15,0,7)).add(cyl(),'#dfeaf8',mt(-1.55,4.6,6.7,.5,.09,.5));g.add(k.mesh())}},
 dalat:{n:'Đà Lạt',t:'Đồi thông, khách thong thả, mê cà phê',d:7,pat:1.18,cafe:1,ground:'#dcefd4',
  back(g,snow){const k=new Mk();[[-5.6,'#ffd9c2'],[-1.9,'#fff0d6'],[1.9,'#d9e8f7'],[5.6,'#ffe3b0']].forEach(([x,c],i)=>{k.add(rbox(2,1.3,1.4,.04),c,mt(x,.65,-9.4)).add(rbox(.5,.95,.07,.02),'#a8663f',mt(x-.4,.5,-8.67)).add(rbox(.6,.5,.07,.02),'#8fc7e0',mt(x+.45,.75,-8.67));for(const s of[-1,1])k.add(rbox(1.75,.12,1.8,.04),snow?'#ffffff':'#c9634a',mt(x+s*.58,1.95,-9.4,1,1,1,0,0,-s*.85));k.add(cyl(1,1,3),c,mt(x,1.65,-9.4,.95,1.3,.75,PI/2,PI,0))});
    for(const[x,z,s]of[[-7.4,-8.6,1.3],[-3.8,-9,1.45],[0,-9.2,1.55],[3.8,-9,1.4],[7.4,-8.6,1.3],[-3.3,-6.2,.8],[3.6,-6.6,.85]])pine(k,x,z,s,snow?'#7cb8a0':'#4f9d78');
    for(let i=0;i<8;i++)bush(k,-4.9+i*1.4,-7.2+(i%2)*.25,1.15,['#8fa8ee','#f59fc4','#b99bea'][i%3]);
    for(let i=-9;i<=9;i++)k.add(rbox(.13,.55,.05,.02),'#ffffff',mt(i*.52,.27,-6.75));k.add(rbox(9.8,.07,.04,.01),'#ffffff',mt(0,.38,-6.78));g.add(k.mesh())},
  front(g){const k=new Mk();k.add(ball(32,20),'#a9d9b0',mt(-3,1.2,9,5,3.4,2)).add(ball(32,20),'#8fcaa2',mt(3.4,1,8.5,4.6,3.7,2));for(const[x,s]of[[-3.2,2.1],[-2.1,1.9],[-1.2,1.75],[1.5,1.85],[2.4,2.05],[3.5,1.9]])pine(k,x,5.5,s);g.add(k.mesh())}}
};

/* ---------- nhóm CORTIS: hình hoạt hình, phân biệt bằng kiểu tóc và dáng người ---------- */
const rad=PI/180,HP=(a,e,r)=>V3(Math.sin(a*rad)*Math.cos(e*rad)*.462*r,Math.sin(e*rad)*.45*r,Math.cos(a*rad)*Math.cos(e*rad)*.445*r);
const V3=(x,y,z)=>new T3.Vector3(x,y,z);
// một lọn tóc dẹt, thuôn nhọn ở đuôi. p là các điểm [góc quanh đầu, độ cao, cách da đầu]
function lock(h,p,w,c0,c1,th=.38){
  const cv=new T3.CatmullRomCurve3(p.map(q=>HP(...q))),N=6,M=5,o=h.p.length/3,A=C(c0),B=C(c1);
  for(let i=0;i<=N;i++){const t=i/N,c=cv.getPoint(t),g=cv.getTangent(t),n=c.clone().normalize();let s=g.clone().cross(n);if(s.length()<.25)s=g.clone().cross(V3(.3,0,1));s.normalize();const u=s.clone().cross(g).normalize(),r=w*Math.min(1,.62+t*1.6)*Math.pow(1-t,.62),q=A.clone().lerp(B,t*t*.9+.05);
    for(let j=0;j<M;j++){const a=j/M*2*PI,x=Math.cos(a),y=Math.sin(a),v=c.clone().addScaledVector(s,x*r).addScaledVector(u,y*r*th),m=s.clone().multiplyScalar(x*th).addScaledVector(u,y).normalize();h.p.push(v.x,v.y,v.z);h.n.push(m.x,m.y,m.z);h.c.push(q.r,q.g,q.b)}}
  for(let i=0;i<N;i++)for(let j=0;j<M;j++){const a=o+i*M+j,b=o+i*M+(j+1)%M;h.i.push(a,b,a+M,b,b+M,a+M)}}
const J=(i,k=1)=>(Math.sin(i*12.9898)*43758.5453%1)*k; // lệch ngẫu nhiên nhưng lần nào cũng giống nhau
// đặt đồ trang trí lên mặt áo: góc quanh thân, độ cao, độ nổi
const put=(a,y,r=1,s=1)=>{const q=profR(y)*r;return mt(Math.sin(a*rad)*q,.26+y,Math.cos(a*rad)*q*.85,s,s,s,-.22*Math.cos(a*rad),a*rad,0)};
const jean=(k,c,l)=>{for(const s of[-1,1])k.add(cyl(.088,.112),(x,y,z)=>mixC(c,l,z*.7+.1),mt(s*.11,.17,.0,1,.2,1)).add(tor(.108,.012),l,mt(s*.11,.075,0,1,1,1,PI/2))};
const lapel=(k,c)=>{for(const s of[-1,1])k.add(rbox(.13,.035,.09,.014),c,mt(s*.078,.795,.105,1,1,1,.55,0,-s*.5));k.add(tor(.105,.026),c,mt(0,.805,-.02,1,1,1,PI/2))};
const IDOLS=[
 {hair:'#c99a52',c:'#e5392f',skin:'#fbe0c8',s:1.07,jaw:.15,grin:1,eye:{w:1.04,h:.98,t:.03,c0:'#5a3a24',c1:'#c99763'},brow:{c:'#8a6236',t:.06,w:7},lip:'#d9807a', // Martin: tóc vàng tỉa lởm chởm, mái rẽ, đuôi vểnh
  cut(h,d='#bb8840',l='#ffe9b0'){for(let i=0;i<30;i++){const a=62+i*8.15,k=J(i,5);lock(h,[[a*.9+18,72,1.02],[a,30,1.09],[a+k,-8,1.09],[a+k*2,-30-Math.abs(J(i+9,9)),1.13],[a+k*3+(a<180?-9:9),-37-Math.abs(J(i+9,9)),1.3]],.07,d,l)}
   for(let i=0;i<20;i++){const a=70+i*11.6;lock(h,[[a,80,1.05],[a+J(i,8),42,1.14],[a+J(i,12),6+J(i+3,9),1.15],[a+J(i,16),-10+J(i+3,9),1.24]],.065,d,l)}
   for(const s of[-1,1]){lock(h,[[s*4,62,1.06],[s*14,40,1.17],[s*31,20,1.12],[s*45,-4,1.06]],.07,d,l);lock(h,[[s*9,64,1.06],[s*27,40,1.16],[s*46,14,1.12],[s*56,-18,1.09],[s*52,-31,1.14]],.075,d,l);lock(h,[[s*16,66,1.05],[s*42,38,1.14],[s*60,6,1.12],[s*66,-24,1.12],[s*60,-38,1.2]],.075,d,l);lock(h,[[s*2,58,1.07],[s*8,34,1.15],[s*19,16,1.08],[s*24,6,1.05]],.04,d,l)}
   lock(h,[[-3,58,1.08],[-6,34,1.14],[-1,15,1.07]],.036,d,l)},
  wear(k){jean(k,'#a9c4e2','#c9dcf0');lapel(k,'#22365f');for(const s of[-1,1])k.add(rbox(.1,.085,.02,.008),'#2c4577',put(s*42,.4,1.03));for(let i=0;i<4;i++)k.add(ball(8,6),'#d9dde4',put(-21,.12+i*.11,1.03,.011))},
  topFn(x,y,z){const a=Math.atan2(x,z);if(Math.abs(a)>.36)return C('#22365f');const u=Math.abs((a*9)%1),v=(y*11)%1;return C(u<.28&&v<.3?'#5a3328':u<.28||v<.3?'#a8674c':'#eadcc8')},cuff:'#1a2b4d',top:'#22365f',leg:'#a9c4e2',boot:'#3a2c28'},
 {hair:'#2a2021',c:'#2f9f6a',skin:'#f3cba6',s:1.0,jaw:.1,smirk:.012,eye:{w:1.02,h:.84,t:.14},brow:{c:'#2a1d1a',t:.13,w:9},lip:'#c9736b', // James: gai ngắn, chân đen ngọn vàng
  cut(h,d='#2a2021',l='#edcb7c'){for(let r=0;r<5;r++){const e=[21,36,51,66,82][r],n=[15,14,12,8,4][r];for(let i=0;i<n;i++){const a=i/n*360+r*17+J(i+r*7,7),f=Math.cos(a*rad);if(e<40&&f<-.2)continue;const q=J(i*3+r,4),L=1.27+.1*r/4+Math.abs(J(i+r*5,.09));lock(h,[[a,e-3,.97],[a+q*.5,e+5,1.13],[a+q,e+9+(f>0?5:0),L]],.062,d,i%4===1?mixC(d,l,.4):l,.75)}}
   for(let i=0;i<9;i++){const a=-44+i*11;lock(h,[[a,30,1.02],[a+J(i,5),25,1.08],[a+J(i,9),15+J(i,4),1.06]],.042,d,i%2?l:mixC(d,l,.5),.6)}
   for(const s of[-1,1])for(let i=0;i<4;i++)lock(h,[[s*(66+i*8),22-i*3,1.02],[s*(68+i*8),6-i*3,1.03],[s*(70+i*8),-8-i*4,1.0]],.05,d,mixC(d,l,.1))},
  wear(k){jean(k,'#2f4f9e','#4566b5');lapel(k,'#2347a8');k.add(tor(.268,.022),'#3b4148',mt(0,.29,0,1,.86,1,PI/2)).add(tor(.262,.03),'#2347a8',mt(0,.262,0,1,.86,1,PI/2))},
  topFn(x,y,z){return mixC('#4a5159','#5d656e',(Math.sin(Math.atan2(x,z)*34)*Math.sin(y*90)+1)/2)},cuff:'#2347a8',top:'#4f565f',leg:'#2f4f9e',boot:'#7c3426'},
 {hair:'#36231d',c:'#3f6fd0',skin:'#fde4cf',s:.99,jaw:.16,eye:{w:1.05,h:1.06,t:-.04,c1:'#c08a64'},brow:{c:'#4b332a',t:.03,w:7},lip:'#d77f7c', // Juhoon: wolf cut, mái thưa, gáy dài
  cut(h,d='#3a241c',l='#9a6a4d'){for(let i=0;i<15;i++){const a=117+i*9;lock(h,[[a,60,1.03],[a+J(i,5),5,1.09],[a+J(i,6),-38,1.09],[a+J(i,8),-58-Math.abs(J(i+2,8)),1.22]],.068,d,l)}
   for(let i=0;i<24;i++){const a=62+i*10.3;lock(h,[[a,78,1.05],[a+J(i,7),44,1.15],[a+J(i,10),8,1.16],[a+J(i,14),-14+J(i+5,9),1.24]],.07,d,l)}
   for(const s of[-1,1]){lock(h,[[s*30,68,1.05],[s*50,38,1.13],[s*62,4,1.12],[s*64,-20,1.12],[s*72,-27,1.2]],.07,d,l);lock(h,[[s*26,66,1.06],[s*44,38,1.15],[s*52,12,1.11],[s*54,-9,1.08]],.055,d,l)}
   for(let i=0;i<9;i++){const a=-36+i*9;lock(h,[[a*.5,66,1.06],[a*.85,42,1.15],[a+J(i,5),20,1.12],[a*1.08+J(i,8),3+J(i+4,5),1.06]],.05,d,l)}},
  wear(k){jean(k,'#27335a','#35447a');k.add(tor(.115,.03),'#211f27',mt(0,.81,.0,1,1,1,PI/2));for(let r=0;r<5;r++)for(let i=0;i<13;i++){const a=i*27.7+r*14,y=.08+r*.095;k.add(ball(8,6),['#ffffff','#e8566b','#ffd76a'][(i+r)%3],put(a,y,1.015,.015)).add(ball(6,5),'#4f9a5c',put(a+4.5,y-.014,1.01,.009))}
   for(let i=0;i<3;i++)k.add(rbox(.042,.27-i*.03,.022,.009),i%2?'#ece8e0':'#ffffff',mt(-.115+i*.036,.165+i*.012,.235-i*.004,1,1,1,-.06,0,.05-i*.04));for(let i=0;i<5;i++)k.add(cap(.006,.03),'#ffffff',mt(-.13+i*.022,.035,.243))},cuff:'#2c2933',top:'#211f27',leg:'#27335a',boot:'#4a3029'},
 {hair:'#1d1719',c:'#c7f23c',skin:'#fbdcc0',s:.98,jaw:.13,eye:{w:1.08,h:.93,t:.06},brow:{c:'#2b2022',t:.05,w:8},lip:'#cf7771', // Seonghyeon: ngắn gọn, mái tơi trước trán
  cut(h,d='#1c1618',l='#5a474c'){for(let i=0;i<26;i++){const a=58+i*9.8,b=Math.abs(a-180)<70;lock(h,[[a,78,1.05],[a+J(i,5),40,1.12],[a+J(i,7),8,1.08],[a+J(i,8),b?-30:-9+J(i,5),1.03]],.072,d,l)}
   for(let i=0;i<11;i++){const a=-46+i*8.6;lock(h,[[a*.4+12,70,1.07],[a*.8+9,46,1.17],[a+5,26,1.13],[a-3+J(i,6),11+J(i+2,7),1.06]],.052,d,i%3?l:mixC(l,'#ffffff',.08))}
   for(let i=0;i<8;i++)lock(h,[[i*45,86,1.05],[i*45+20,66,1.17],[i*45+34,46,1.17]],.06,d,l)},
  wear(k){jean(k,'#3f5f86','#5b7fa8');k.add(tor(.12,.04),'#c9a88c',mt(0,.81,-.01,1,1,1,PI/2));for(const s of[-1,1]){k.add(cap(.009,.2),'#ffffff',mt(s*.03,.2,.262,1,1,1,-.03,0,s*.22))}k.add(tor(.03,.009),'#ffffff',mt(0,.31,.27,1.4,1,1))},
  topFn(x,y,z){const a=Math.atan2(x,z),o=.12+.42*Math.max(0,(.42-y)/.42);if(Math.abs(a)<o)return C('#fbfaf7');if(Math.abs(a)<o+.09)return C('#8d6f58');return mixC('#b8957a','#d8bba2',(Math.sin(a*46)+1)/2)},cuff:'#a98468',top:'#c9a88c',leg:'#3f5f86',boot:'#2a2426'},
 {hair:'#251b1a',c:'#ffcb3d',skin:'#f8d5b4',s:1.01,jaw:.08,grin:1,eye:{w:1.02,h:1.0,t:.05},brow:{c:'#2b1e1b',t:.09,w:10},lip:'#d07a70', // Keonho: vuốt ngược lộ trán, phồng trên đỉnh
  cut(h,d='#261a18',l='#785a4c'){for(let r=0;r<3;r++)for(let i=0;i<11-r;i++){const a=-50+i*(100/(10-r))+J(i+r*11,4),m=1-Math.abs(a)/95,e=26+r*15; // ba lớp hất ngược lên
    lock(h,[[a,e,1.0],[a*1.04+2,e+10,1.17+.1*m],[a*1.12+7,e+27,1.27+.13*m+J(i+r,.04)],[a*1.25+16+J(i,8),e+46,1.3+.12*m+J(i*2+r,.05)]],.082,i%2?d:mixC(d,l,.15),i%3?l:mixC(l,'#ffffff',.12),.5)}
   for(let i=0;i<9;i++){const a=-60+i*15;lock(h,[[a,66,1.1],[a+8,84,1.22],[a+10,108,1.17],[a+10,140,1.1]],.09,d,l)}
   for(let i=0;i<22;i++){const a=62+i*11.3,b=Math.abs(a-180)<75;lock(h,[[a,46,1.04],[a+(a<180?7:-7),20,1.07],[a+(a<180?12:-12),b?-28:-10,1.02]],.07,d,l)}
   lock(h,[[9,30,1.02],[15,34,1.15],[24,20,1.12],[26,10,1.06]],.026,d,l);lock(h,[[-12,30,1.02],[-20,33,1.13],[-28,20,1.09]],.022,d,l)},
  wear(k){jean(k,'#a98555','#c19c6a');lapel(k,'#8a6a45');for(let i=0;i<4;i++)for(const s of[-1,1])k.add(ball(10,8),i%2?'#d3e5f7':'#bcd6f0',put(s*6,.12+i*.11,1.02,.034));for(let i=0;i<4;i++)k.add(ball(8,6),'#e6d6b8',put(24,.1+i*.11,1.03,.012));k.add(rbox(.09,.075,.02,.008),'#8f6e48',put(-44,.4,1.03)).add(starG(.035),'#ffffff',put(38,.45,1.05))},
  topFn(x,y,z){const a=Math.atan2(x,z);if(Math.abs(a)<.33)return C('#c9dff4');return mixC('#8f6e48','#ab8860',(Math.sin(a*52)+1)/2)},cuff:'#7a5c3b',top:'#9d7b52',leg:'#a98555',boot:'#1f1a1c'}];

/* mặt vẽ bằng nét mềm rồi áp lên đầu: mắt có mí, chân mày, sống mũi, môi */
const taper=(y,j)=>.98*(1-j*sm(-.03,-.42,y)),skinZ=(x,y,j)=>{const u=x/taper(y,j)/.44,v=y/.42;return .41*Math.sqrt(Math.max(.02,1-u*u-v*v))};
function decal(name,x0,y0,w,h,j,off,draw){ // tấm mỏng ôm theo da mặt, có hình vẽ trong suốt
  const c=document.createElement('canvas');const S=w>.4?384:256;c.width=S;c.height=Math.round(S*h/w);const x=c.getContext('2d');x.scale(S/w,-S/w);x.translate(w/2,-h/2);x.lineCap=x.lineJoin='round';draw(x);
  const t=new T3.CanvasTexture(c);t.colorSpace=T3.SRGBColorSpace;t.anisotropy=4;const g=new T3.PlaneGeometry(w,h,w>.4?36:14,w>.4?24:12),P=g.attributes.position,z0=skinZ(x0,y0,j);
  for(let i=0;i<P.count;i++)P.setZ(i,skinZ(x0+P.getX(i),y0+P.getY(i),j)-z0+off);g.computeVertexNormals();
  const m=new T3.Mesh(g,new T3.MeshStandardMaterial({map:t,transparent:true,depthWrite:false,roughness:.7}));m.renderOrder=2;return grp(name,x0,y0,z0,m)}
const EX=.172,EY=-.07;
function drawEye(x,s,e){ // mắt chibi to, s là phía khoé mắt ngoài
  const W=.079*e.w,H=.1*e.h,T=e.t*W*2,p=(a,b)=>[s*a*W,b*H+a*T*.5],lid=()=>{x.moveTo(...p(-1,.12));x.bezierCurveTo(...p(-.82,.86),...p(-.3,1.04),...p(.1,1.02));x.bezierCurveTo(...p(.6,1.0),...p(.98,.72),...p(1.1,.2))};
  x.save();x.beginPath();lid();x.bezierCurveTo(...p(1.02,-.6),...p(.55,-1),...p(.05,-1));x.bezierCurveTo(...p(-.55,-1),...p(-.95,-.55),...p(-1,.12));x.closePath();x.fillStyle='#fffdfb';x.fill();x.clip();
  const cx=s*-.02*W,cy=-.02*H,rx=W*.8,ry=H*.93,g=x.createLinearGradient(0,cy+ry,0,cy-ry);g.addColorStop(0,'#1c100e');g.addColorStop(.45,e.c0||'#4a2c1f');g.addColorStop(1,e.c1||'#b87f56');x.fillStyle=g;x.beginPath();x.ellipse(cx,cy,rx,ry,0,0,7);x.fill();x.fillStyle='#150c0b';x.beginPath();x.ellipse(cx,cy+.006,rx*.5,ry*.5,0,0,7);x.fill();
  x.fillStyle='rgba(50,22,22,.4)';x.fillRect(-.2,H*.66,.4,.1);x.fillStyle='#fff';x.beginPath();x.ellipse(cx+.024,cy+.038,.021,.025,0,0,7);x.fill();x.beginPath();x.ellipse(cx-.026,cy-.04,.011,.012,0,0,7);x.fill();x.restore();
  x.strokeStyle='#24130f';x.lineWidth=.02;x.beginPath();lid();x.stroke();x.lineWidth=.012;x.beginPath();x.moveTo(...p(1.04,.42));x.lineTo(...p(1.18,.4));if(e.f){x.moveTo(...p(1.0,.5));x.lineTo(...p(1.36,.78));x.moveTo(...p(.8,.8));x.lineTo(...p(1.1,1.14))}x.stroke();
  x.strokeStyle='rgba(130,72,56,.55)';x.lineWidth=.006;x.beginPath();x.moveTo(...p(-.6,1.16));x.quadraticCurveTo(...p(.2,1.52),...p(.95,1.02));x.stroke()}
function drawSkin(x,o){ // chân mày, mũi nhỏ, má hồng nhẹ
  for(const s of[-1,1]){const b=o.brow,X=s*.262,Y=-.125,g=x.createRadialGradient(X,Y,0,X,Y,.075);g.addColorStop(0,'rgba(255,120,110,.5)');g.addColorStop(.5,'rgba(255,120,110,.3)');g.addColorStop(1,'rgba(255,120,110,0)');x.fillStyle=g;x.fillRect(X-.09,Y-.09,.18,.18);
    x.strokeStyle=b.c;x.lineWidth=b.w*.0026;x.beginPath();x.moveTo(s*.095,.152-b.t*.1);x.quadraticCurveTo(s*.17,.172+b.t*.16,s*.25,.15+b.t*.2);x.stroke()}
  x.strokeStyle='rgba(196,104,78,.75)';x.lineWidth=.011;x.beginPath();x.moveTo(-.012,-.082);x.quadraticCurveTo(0,-.092,.012,-.082);x.stroke();
  if(o.freck){x.fillStyle='rgba(168,100,66,.7)';for(let i=0;i<16;i++){const s=i%2?1:-1;x.beginPath();x.arc(s*(.05+(i*.37%1)*.17),-.075-(i*.61%1)*.05,.0052,0,7);x.fill()}}
  if(o.mole){x.fillStyle='#6b4030';x.beginPath();x.arc(o.mole[0],o.mole[1],.006,0,7);x.fill()}}
function drawLip(x,o){const k=o.smirk||0;x.lineWidth=.013;x.strokeStyle='#7a2e2c';x.fillStyle='#a63c3c';if(o.grin){x.beginPath();x.moveTo(-.058,.018);x.quadraticCurveTo(0,.006,.058,.018);x.quadraticCurveTo(.04,-.042,0,-.042);x.quadraticCurveTo(-.04,-.042,-.058,.018);x.closePath();x.fill();x.fillStyle='#fff';x.fillRect(-.042,.0,.084,.012);x.stroke();return}
  x.fillStyle=o.lip;x.beginPath();x.ellipse(0,-.018,.026,.011,0,0,7);x.fill();x.beginPath();x.moveTo(-.052,.012);x.quadraticCurveTo(-.02,-.012,0,-.008);x.quadraticCurveTo(.02,-.014,.052+k,.014+k*1.4);x.stroke()}
function makeIdol(o){
  const j=o.jaw,g=makeMan({top:o.top,topFn:o.topFn,leg:o.leg,skin:o.skin,hair:o.hair,style:'idol',shoe:o.boot,noface:1,blush:0,wear:o.wear,
   arm:a=>a.add(tor(.064,.02),o.cuff,mt(0,-.2,0,1,1,1,PI/2)),
   head:h=>{o.cut(h,o.d,o.l);if(o.ear)for(const s of[-1,1])h.add(ball(10,8),o.ear,mt(s*.462,-.12,.03,.018));
    for(let k=0;k<h.p.length;k+=3)h.p[k]*=taper(h.p[k+1],j)}});
  const hd=g.getObjectByName('head');for(const q of face({ex:EX,ey:EY,ez:.35,er:.07,er2:.4,my:-.24,mz:skinZ(0,-.24,j)+.002,mw:.036})){if(/^(eye|smile)/.test(q.name))continue;hd.add(q)}
  for(const s of[-1,1])hd.add(decal(s<0?'eyeL':'eyeR',s*EX,EY,.25,.27,j,.011,x=>drawEye(x,s,o.eye)));
  hd.add(decal('skin',0,EY,.7,.44,j,.007,x=>drawSkin(x,o)),decal('smile',0,-.24,.18,.1,j,.011,x=>drawLip(x,o)));
  // dáng cao hơn: thân dài ra, đầu nhỏ lại một chút
  const box=grp('idol'),k=1.04;for(const ch of g.children.slice()){box.add(ch);ch.position.y*=k;if(ch.name==='body')ch.scale.y=k;if(ch.name==='head'){ch.scale.setScalar(1.0)}ch.position.multiplyScalar(o.s);ch.scale.multiplyScalar(o.s)}
  return box}


/* sân khấu riêng, dựng ngoài khung cảnh quán, chỉ hiện lúc nhóm diễn */
const STX=60;
function stageMesh(){
  const g=grp('stage',STX,0,0),k=new Mk();
  k.add(cyl(1,1.04,48),(x,y,z)=>mixC('#2b2347','#4b3a8f',Math.hypot(x,z)),mt(0,-.12,0,3.6,.24,2.7)).add(tor(3.55,.05,2*PI,64),'#c7f23c',mt(0,-.01,0,1,.75,1,PI/2)).add(rbox(9.5,4.6,.2,.08),'#1d1830',mt(0,2.2,-3.1));
  for(let i=0;i<11;i++)k.add(rbox(.5,.1,.06,.03),['#ff5fb0','#c7f23c','#5fe0ff'][i%3],mt(-4.2+i*.84,.25,-2.95));
  for(const s of[-1,1])k.add(rbox(.8,2.2,.7,.06),'#171326',mt(s*3.7,1.0,-2.2)).add(cyl(),'#4a4f6a',mt(s*3.7,.6,-1.83,.3,.05,.3,PI/2)).add(cyl(),'#4a4f6a',mt(s*3.7,1.45,-1.83,.2,.05,.2,PI/2));
  g.add(k.mesh('st'));
  const c=document.createElement('canvas');c.width=1024;c.height=384;const x=c.getContext('2d'),tx=new T3.CanvasTexture(c);tx.colorSpace=T3.SRGBColorSpace;
  const led=new T3.Mesh(new T3.PlaneGeometry(6.4,2.4),new T3.MeshBasicMaterial({map:tx,fog:false}));led.position.set(0,3.0,-2.96);g.add(led);
  const rise=new Mk().add(rbox(4.6,.9,1.1,.06),'#392c70',mt(0,.44,-1.25)).add(rbox(4.5,.05,.05,.02),'#ffffff',mt(0,.82,-.7)).mesh('rise');g.add(rise);
  const sign=(t,cl,mw=900,hi=0)=>{const q=x.createLinearGradient(0,0,1024,384);cl.forEach((k,i)=>q.addColorStop(i/(cl.length-1),k));x.fillStyle=q;x.fillRect(0,0,1024,384);x.globalAlpha=.25;x.fillStyle='#fff';for(let i=0;i<60;i++){x.beginPath();x.arc(i*173%1024,i*97%384,2+i%5,0,7);x.fill()}x.globalAlpha=1;x.textAlign='center';let z=190;do x.font=`800 ${z}px "Baloo 2",system-ui,sans-serif`;while(x.measureText(t).width>mw&&(z-=8));x.fillStyle='#ffffff';x.fillText(t,512,(hi?95:170)+z*.3);x.font='800 58px "Baloo 2",system-ui,sans-serif';if(!hi)x.fillText('ghé Bánh mì Thái An',512,325);tx.needsUpdate=true};
  const beams=grp('beams');for(let i=0;i<6;i++){const m=new T3.Mesh(new T3.CylinderGeometry(.06,.75,6,16,1,true),new T3.MeshBasicMaterial({color:['#ff5fb0','#c7f23c','#5fe0ff'][i%3],transparent:true,opacity:.17,depthWrite:false,side:T3.DoubleSide,fog:false}));m.geometry.translate(0,-3,0);m.position.set(-3+i*1.2,5.8,-1.6);beams.add(m)}g.add(beams);
  // khán giả mèo cầm lightstick, nhìn từ phía sau
  const fans=grp('fans');for(let i=0;i<9;i++){const f=new Mk(),cl=['#e8a15a','#5a5560','#fff6ea','#b98457'][i%4];f.add(ball(18,12),cl,mt(0,.2,0,.3,.26,.26)).add(EAR,cl,mt(-.17,.38,0,.1,.15,.06,0,0,.25)).add(EAR,cl,mt(.17,.38,0,.1,.15,.06,0,0,-.25)).add(cap(.025,.24),'#ffffff',mt(.32,.42,-.05)).add(ball(12,8),['#c7f23c','#ff5fb0','#5fe0ff'][i%3],mt(.32,.65,-.05,.085));const m=f.mesh();m.castShadow=false;m.position.set((i-4)*.72,-.35,3.1+(i%2)*.35);fans.add(m)}g.add(fans);
  const dots=new Mk();for(let i=0;i<70;i++)dots.add(ball(6,5),['#ffffff','#ff9fd2','#d7ff7a','#9fe9ff'][i%4],mt((i*37%100/100-.5)*15,i*61%100/100*8.5-1.2,-4.4-i%5*.2,.018+i%3*.012));const dm=dots.mesh('dots',new T3.MeshBasicMaterial({vertexColors:true,fog:false}));dm.castShadow=dm.receiveShadow=false;g.add(dm);
  g.userData={beams,fans,dots:dm,sign,rise};return g}
// điệu nhảy tự nghĩ: b là số nhịp đã qua
function dance(m,b,i,amp=1){
  const L=m.getObjectByName('armL'),R_=m.getObjectByName('armR'),h=m.getObjectByName('head'),bar=(b/4|0)%4,f=b%1,up=Math.abs(Math.sin(b*PI)),sw=Math.sin(b*PI);
  let l=[0,-.32],r=[0,.32],ry=0,rz=0,y=up*.07;
  if(bar===0){l=[-2.7,-.35+sw*.35];r=[-2.7,.35+sw*.35];rz=sw*.09}
  else if(bar===1){const k=(b%4|0)%2;l=k?[-1.55,-.2]:[-.4,-.9];r=k?[-.4,.9]:[-1.55,.2];ry=(k?-1:1)*.38;y=up*.05}
  else if(bar===2){l=[-1.25+Math.sin(b*2*PI)*.45,.35];r=[-1.25-Math.sin(b*2*PI)*.45,-.35];rz=sw*.06;y=up*.12}
  else{const q=b%4;ry=q>2?sm(2,3.4,q)*2*PI:0;l=[-.6-up*1.4,-1.1];r=[-.6-up*1.4,1.1];y=q>2&&q<3?Math.sin((q-2)*PI)*.32:up*.06}
  L.rotation.x=l[0]*amp;L.rotation.z=l[1];R_.rotation.x=r[0]*amp;R_.rotation.z=r[1];h.rotation.x=(f<.3?.1:0)*amp;h.rotation.z=-rz*1.2;m.rotation.y=ry*amp;m.rotation.z=rz*amp;return y*amp}
