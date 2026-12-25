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
