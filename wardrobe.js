/* Tủ đồ: món nào cũng tính theo dáng người mặc (mèo hoặc người) nên ai mặc cũng vừa */
const PROF=[[.27,0],[.29,.06],[.24,.3],[.17,.5],[.1,.56],[.02,.58]];
const profR=y=>{for(let i=1;i<PROF.length;i++)if(y<=PROF[i][1]){const[a,b]=PROF[i-1],[c,d]=PROF[i];return a+(c-a)*Math.max(0,(y-b)/(d-b))}return .02};
const shape=(cat,w=1)=>cat?{cat,w,Y:v=>.76*v,Rx:v=>.33*w*Math.sqrt(Math.max(.02,1-(2*v-1)**2)),Rz:v=>.3*w*Math.sqrt(Math.max(.02,1-(2*v-1)**2)),ny:.715,nr:.215*w,hy:.33,hr:.36,ex:.225*w,ey:-.02,ez:.425,er:.15,bz:-.3*w,mv:.5,my:-.15,mz:.49}
 :{cat:0,w:1,Y:v=>.26+.58*v,Rx:v=>profR(.58*v),Rz:v=>profR(.58*v)*.85,ny:.8,nr:.145,hy:.36,hr:.4,ex:.168,ey:-.04,ez:.4,er:.105,bz:-.24,mv:.42,my:-.165,mz:.42};
// gắn vật lên mặt thân: v độ cao 0..1, a góc quanh người (0 là chính diện)
const on=(k,A,geo,col,v,a,sx,sy=sx,sz=sx,rz=0,out=.0)=>{const n=.02,sl=Math.atan2(A.Rz(Math.max(0,v-n))-A.Rz(Math.min(1,v+n)),A.Y(v+n)-A.Y(v-n));k.add(geo,col,new T3.Matrix4().compose(new T3.Vector3(Math.sin(a)*(A.Rx(v)+out),A.Y(v),Math.cos(a)*(A.Rz(v)+out)),new T3.Quaternion().setFromEuler(new T3.Euler(-sl,a,rz,'YXZ')),new T3.Vector3(sx,sy,sz)))};
const scat=(k,A,geo,cols,s,sz=.012,n=26,lo=.12,hi=.86)=>{for(let i=0;i<n;i++)on(k,A,geo,cols[i%cols.length],lo+(hi-lo)*((i*.7549+.1)%1),i*3.58,s,s,sz,i)};
// vòng sọc ngang ôm sát thân
const hoop=(k,A,v,c,h=.05)=>{const a=v-h/2,b=v+h/2,q=.007;k.add(lathe([[A.Rx(a)+q,A.Y(a)],[A.Rx(v)+q,A.Y(v)],[A.Rx(b)+q,A.Y(b)]],40),c,mt(0,0,0,1,1,A.cat?.3/.33:.85))};
const heart=(()=>{const s=new T3.Shape();s.moveTo(0,-.9);s.bezierCurveTo(-1.5,.1,-.9,1.1,0,.45);s.bezierCurveTo(.9,1.1,1.5,.1,0,-.9);return new T3.ExtrudeGeometry(s,{depth:.3,bevelEnabled:false})})();
const flower=(k,M,s,c,m='#ffd21f')=>{for(let i=0;i<5;i++)k.add(ball(10,8),c,M(Math.cos(i*1.257)*s,Math.sin(i*1.257)*s,0,s*.72,s*.72,s*.36));k.add(ball(10,8),m,M(0,0,s*.2,s*.5))};
const skirt=(k,A,c1,c2,v=.42,len=.2,flare=1.5)=>{const y=A.Y(v),r=A.Rx(v)*1.02,n=48,pts=[[r*.98,0],[r*(1+(flare-1)*.35),-len*.4],[r*flare,-len],[r*flare*.97,-len-.012]],g=new T3.LatheGeometry(pts.map(p=>new T3.Vector2(...p)).reverse(),n),p=g.attributes.position;
  for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),q=1+Math.cos(Math.atan2(z,x)*12)*.05*Math.min(1,-p.getY(i)/len);p.setX(i,x*q);p.setZ(i,z*q)}g.computeVertexNormals();k.add(g,(x,yy)=>mixC(c1,c2,sm(.55,.95,-yy/len)),mt(0,y,0,1,1,A.cat?.92:.88))};
const btn=(k,A,c,vs,a=0,s=.024)=>vs.forEach(v=>on(k,A,ball(10,8),c,v,a,s,s,.014));
const collar=(k,A,c,t=.035)=>k.add(tor(A.nr*.95,t),c,mt(0,A.ny-.01,0,1,1,.95,PI/2));

/* ---- áo ---- */
const AO={
 goc:{n:'Đồ quen thuộc',c:0},
 bongtuyet:{n:'Áo len bông tuyết',c:90,col:'#5f93d6',d:(k,A)=>{hoop(k,A,.5,'#ffffff');hoop(k,A,.8,'#ffffff',.04);for(let i=0;i<9;i++)for(const r of[0,1.05,2.1])on(k,A,rbox(.075,.012,.012,.004),'#ffffff',.66,i*.7,1,1,1,r,.004);scat(k,A,ball(8,6),['#ffffff'],.013,.01,16,.1,.42)}},
 ke:{n:'Áo kẻ thuỷ thủ',c:70,col:'#ffffff',leg:'#2f4f86',d:(k,A)=>{for(let i=0;i<5;i++)hoop(k,A,.16+i*.145,'#2f5fa8',.06);collar(k,A,'#2f5fa8',.04);on(k,A,ball(),'#e5392f',.86,-.16,.06,.04,.03,.4);on(k,A,ball(),'#e5392f',.86,.16,.06,.04,.03,-.4)}},
 baba:{n:'Bà ba nâu',c:80,col:'#a9764f',leg:'#3b2b2b',d:(k,A)=>{on(k,A,rbox(.02,.42,.02,.006),'#8a5a38',.5,0,1);btn(k,A,'#f3dcb0',[.3,.45,.6,.75])}},
 aodaido:{n:'Áo dài gấm đỏ',c:220,col:'#d8342b',leg:'#ffffff',d:(k,A)=>{collar(k,A,GOLD);for(const[v,a]of[[.7,.55],[.7,-.55],[.5,0],[.32,.7],[.32,-.7],[.45,1.5],[.45,-1.5],[.6,2.6],[.3,3.3]]){on(k,A,tor(.036,.009),GOLD,v,a,1,1,1,0,.004);on(k,A,ball(8,6),GOLD,v,a,.012,.012,.01)}}},
 aodaixanh:{n:'Áo dài thiên thanh',c:220,col:'#6db5e0',leg:'#ffffff',d:(k,A)=>{collar(k,A,'#ffffff');for(const[v,a]of[[.62,.45],[.36,-.4],[.4,1.4],[.66,-1.3],[.45,2.8]])for(let i=0;i<5;i++)on(k,A,ball(8,6),i?'#ffffff':'#ffffff',v+Math.sin(i*1.257)*.045,a+Math.cos(i*1.257)*.12,.024,.024,.01)}},
 cosao:{n:'Áo cờ đỏ sao vàng',c:60,col:'#e02b26',leg:'#2b4c8c',d:(k,A)=>on(k,A,starG(.13,.054,.02),'#ffd21f',A.cat?.55:.42,0,1,1,1,0,-.002)},
 bongda:{n:'Áo tuyển số 10',c:110,col:'#e5392f',leg:'#e5392f',fn:v=>v<.1||v>.9?'#ffd21f':0,d:(k,A)=>{collar(k,A,'#ffd21f',.025);on(k,A,rbox(.03,.15,.02,.006),'#ffd21f',.5,-.2,1);on(k,A,tor(.05,.015),'#ffd21f',.5,.2,1,1.5,1)}},
 yem:{n:'Yếm jean',c:130,col:'#ffe27a',leg:'#4d7fc0',fn:(v,a)=>v<.45||(v<.72&&Math.abs(a)<.75)?'#4d7fc0':0,d:(k,A)=>{on(k,A,rbox(.15,.1,.02,.01),'#3d6cab',.5,0,1);btn(k,A,GOLD,[.7],.55,.028);btn(k,A,GOLD,[.7],-.55,.028);for(const s of[-1,1])on(k,A,rbox(.045,.16,.02,.008),'#4d7fc0',.82,s*.6,1,1,1,-s*.2)}},
 hawaii:{n:'Áo đi biển',c:100,col:'#35b8a8',leg:'#fff0c9',d:(k,A)=>{for(const[v,a,c]of[[.65,.5,'#ff8fb0'],[.4,-.45,'#ffd76a'],[.7,-.6,'#ffffff'],[.3,.55,'#ff8a5c'],[.5,1.6,'#ff8fb0'],[.4,-1.7,'#ffffff'],[.55,2.7,'#ffd76a'],[.35,3.6,'#ff8fb0']]){for(let i=0;i<5;i++)on(k,A,ball(8,6),c,v+Math.sin(i*1.257)*.05,a+Math.cos(i*1.257)*.13,.028,.028,.01);on(k,A,ball(8,6),'#fff6c9',v,a,.018,.018,.016)}}},
 dau:{n:'Áo dâu tây',c:120,col:'#ff5f6d',leg:'#ffffff',d:(k,A)=>{scat(k,A,ball(8,6),['#ffe9a8'],.015,.01,30,.12,.8);for(let i=0;i<9;i++)k.add(LEAF,i%2?'#4fb04a':'#6cc065',mt(Math.sin(i*.7)*A.nr*1.12,A.ny-.05,Math.cos(i*.7)*A.nr*1.08,.05,.025,.1,.55,i*.7,0,))}},
 ong:{n:'Áo chú ong',c:140,col:'#ffcb3d',leg:'#4a3a34',fn:v=>Math.sin(v*21+1)>.25?'#4a3a34':0,d:(k,A)=>collar(k,A,'#ffffff',.05)},
 hoodie:{n:'Hoodie tím',c:110,col:'#a98be0',leg:'#4a4f6a',d:(k,A)=>{k.add(tor(A.nr*1.15,.065),'#9676d2',mt(0,A.ny-.02,-.03,1,1,1,PI/2));on(k,A,rbox(.24,.11,.03,.02),'#9676d2',.3,0,1);for(const s of[-1,1])on(k,A,cap(.009,.1),'#ffffff',.72,s*.2,1);on(k,A,heart,'#ffd6e6',.55,0,.045,.045,.06)}},
 mua:{n:'Áo mưa vàng',c:130,col:'#ffd23f',leg:'#ffd23f',d:(k,A)=>{on(k,A,rbox(.018,.44,.02,.006),'#e0ab1f',.5,0,1);btn(k,A,'#ffffff',[.28,.46,.64],.13,.026);collar(k,A,'#ffdf6e',.05);skirt(k,A,'#ffd23f','#f3bd28',.34,.14,1.2)}},
 vest:{n:'Vest quý ông',c:240,col:'#34405e',leg:'#2a324a',fn:(v,a)=>Math.abs(a)<(v-.38)*.95?'#ffffff':0,d:(k,A)=>{btn(k,A,GOLD,[.2,.32],0,.026);on(k,A,ball(),'#e5392f',.85,-.2,.07,.045,.03,.25);on(k,A,ball(),'#e5392f',.85,.2,.07,.045,.03,-.25);on(k,A,ball(10,8),'#a81f1c',.85,0,.03);on(k,A,rbox(.07,.03,.015,.005),'#ffffff',.62,.8,1)}},
 vay:{n:'Váy công chúa',c:260,col:'#ff9fc4',leg:'#ffffff',d:(k,A)=>{skirt(k,A,'#ffb7d3','#ffffff',.5,.17,1.45);skirt(k,A,'#ff9fc4','#ffe3ee',.52,.11,1.38);k.add(tor(A.Rx(.53)*.99,.022),GOLD,mt(0,A.Y(.53),0,1,1,A.cat?.92:.87,PI/2));on(k,A,heart,GOLD,.55,0,.04,.04,.1,0,.012);btn(k,A,'#ffffff',[.68,.78],0,.018)}},
 dambi:{n:'Đầm chấm bi',c:180,col:'#e5392f',leg:'#ffffff',d:(k,A)=>{skirt(k,A,'#e5392f','#c42a22',.48,.19,1.42);scat(k,A,ball(8,6),['#ffffff'],.022,.01,18,.55,.85);collar(k,A,'#ffffff',.04);k.add(tor(A.Rx(.5)*.99,.02),'#ffffff',mt(0,A.Y(.5),0,1,1,A.cat?.92:.87,PI/2))}},
 dauBep:{n:'Áo bếp trưởng',c:150,col:'#ffffff',leg:'#4a4f5c',d:(k,A)=>{btn(k,A,'#34405e',[.32,.47,.62],.28);btn(k,A,'#34405e',[.32,.47,.62],-.28);collar(k,A,'#e5392f',.032)}},
 sieunhan:{n:'Siêu nhân bánh mì',c:280,col:'#3f6fd0',leg:'#e5392f',fn:v=>v<.24?'#e5392f':0,d:(k,A)=>{k.add(tor(A.Rx(.25)*.99,.022),GOLD,mt(0,A.Y(.25),0,1,1,A.cat?.92:.87,PI/2));on(k,A,cyl(1,1,4),GOLD,.58,0,.13,.02,.11,0);on(k,A,ball(),'#e5a044',.6,0,.09,.045,.035,.35,.012);for(let i=-1;i<2;i++)on(k,A,rbox(.012,.045,.02,.004),'#fff0c9',.6+i*.012,i*.13,1,1,1,-.4,.04)}},
 khunglong:{n:'Đồ khủng long',c:300,col:'#6cc08b',leg:'#6cc08b',fn:(v,a)=>Math.abs(a)<.75&&v<.8?'#fff0c4':0,d:(k,A)=>{for(let i=0;i<5;i++){const v=.18+i*.17;k.add(EAR,'#ff9a5c',mt(0,A.Y(v),-A.Rz(v)*.98,.05,.13,.09,-PI/2))}for(let i=0;i<4;i++)on(k,A,rbox(.16-Math.abs(i-1.5)*.02,.01,.012,.004),'#e8cf90',.2+i*.14,0,1)}},
 gau:{n:'Đồ gấu bông',c:260,col:'#b98457',leg:'#b98457',fn:(v,a)=>Math.hypot(a*.75,(v-.42)*2.4)<.62?'#ffe6c4':0,d:(k,A)=>{collar(k,A,'#ffe6c4',.055);on(k,A,heart,'#ff6f7d',.5,0,.05,.05,.07)}}
};
/* ---- mũ và đồ cài đầu: y chân mũ, r bán kính, c là mèo ---- */
const band=(k,c)=>k.add(tor(.44,.026,PI),c,mt(0,.03,.0,1.03,.93,1));
const MU={
 noel:{n:'Mũ Noel',c:60,f:(k,A)=>A.cat?SANTA(k,.13,.34,.02,.72,-.28):SANTA(k,-.1,.36,.0,.85,.22)},
 tuanloc:{n:'Sừng tuần lộc',c:80,f:k=>{ANTLER(k,.5,.13);band(k,'#f0483f');k.add(ball(10,8),'#ff8fae',mt(0,.42,.12,.05))}},
 nonla:{n:'Nón lá',c:60,f:(k,A)=>{NONLA(k,A.hy+.01,A.cat?.92:.97);k.add(tor(A.cat?.4:.42,.01,PI),'#ff8fae',mt(0,.02,.05,1,-1.08,1))}},
 khandong:{n:'Khăn đóng vàng',c:120,f:(k,A)=>k.add(tor(A.hr,.082),'#f5b82e',mt(0,.24,-.03,1.02,.95,1,PI/2-.22)).add(tor(A.hr*.92,.06),'#ffd76a',mt(0,.318,-.045,1,.93,1,PI/2-.22)).add(ball(),'#e5392f',mt(0,.29,A.hr*.98,.045,.045,.02))},
 bep:{n:'Mũ đầu bếp',c:80,f:(k,A)=>CHEF(k,A.hy,1)},
 bomsao:{n:'Bờm ngôi sao',c:60,f:k=>STARS(k,.4)},
 taitho:{n:'Tai thỏ',c:90,f:k=>{band(k,'#ffffff');for(const s of[-1,1])k.add(ball(),'#ffffff',mt(s*.16,.66,-.02,.095,.3,.065,0,0,-s*.16)).add(ball(),'#ffb7cb',mt(s*.16,.65,.035,.055,.22,.035,0,0,-s*.16))}},
 luoitrai:{n:'Nón lưỡi trai',c:70,f:(k,A)=>{k.add(new T3.SphereGeometry(1,32,14,0,2*PI,0,PI*.5),(x,y,z)=>C(z>.1?'#ffffff':'#e5392f'),mt(0,A.hy-.13,-.03,A.hr*1.0,.3,A.hr*1.02)).add(ball(),'#e5392f',mt(0,A.hy-.1,A.hr*1.02,.25,.028,.2,.12)).add(ball(8,6),'#e5392f',mt(0,A.hy+.17,-.03,.035)).add(starG(.08),'#ffd21f',mt(0,A.hy+.02,A.hr*.9,1,1,1,-.35))}},
 muirom:{n:'Mũ rơm đi biển',c:90,f:(k,A)=>k.add(lathe([[.62,0],[.6,.02],[.3,.03],[.29,.17],[.2,.24],[0,.25]].reverse(),40),(x,y,z)=>mixC('#fff0bd','#f0cf7f',Math.sin(Math.hypot(x,z)*70+y*60)*.5+.4),mt(0,A.hy-.04,-.04,1.02,1.15,1.02,-.16)).add(tor(.3,.035),'#ff6b8f',mt(0,A.hy+.03,-.04,1.03,1.03,1,PI/2-.16)).add(ball(),'#ff6b8f',mt(.2,A.hy+.06,.22,.09,.06,.04,0,.7,.4)).add(ball(),'#ff6b8f',mt(.3,A.hy+.05,.12,.09,.06,.04,0,1,-.4))},
 noi:{n:'Mũ nồi hoạ sĩ',c:80,f:(k,A)=>k.add(ball(28,18),'#b4475a',mt(-.05,A.hy+.05,-.02,.36,.12,.34,0,0,.16)).add(tor(.27,.035),'#8f3546',mt(0,A.hy-.0,.0,1,1,1,PI/2,.12)).add(cap(.018,.06),'#8f3546',mt(-.07,A.hy+.19,-.02))},
 mulen:{n:'Mũ len quả bông',c:90,f:(k,A)=>k.add(new T3.SphereGeometry(1,32,18,0,2*PI,0,PI*.5),(x,y)=>C(Math.sin(y*22)>.2?'#ffffff':'#5fb7a6'),mt(0,A.hy-.12,-.03,A.hr*1.02,.36,A.hr*1.05)).add(tor(A.hr*1.0,.06),'#ffffff',mt(0,A.hy-.11,-.03,1,1.03,1,PI/2-.08)).add(ball(),'#ff8fae',mt(0,A.hy+.28,-.03,.1))},
 vuongmien:{n:'Vương miện',c:350,f:(k,A)=>{const M=(...a)=>new T3.Matrix4().multiplyMatrices(mt(0,A.hy+.03,-.0,1,1,1,-.1),mt(...a));k.add(cyl(1,.94),GOLD,M(0,.03,0,.22,.1,.22));for(let i=0;i<7;i++){const a=i*.8976,x=Math.sin(a)*.21,z=Math.cos(a)*.21;k.add(EAR,GOLD,M(x,.09,z,.06,.13,.03,0,a)).add(ball(10,8),['#e5392f','#57b8ff','#7ed3a5'][i%3],M(x*1.04,.03,z*1.04,.028)).add(ball(8,6),'#fff6d0',M(x,.225,z,.024))}}},
 vonghoa:{n:'Vòng hoa',c:120,f:(k,A)=>{for(let i=0;i<14;i++){const a=i*.4488,x=Math.sin(a)*A.hr*1.02,z=Math.cos(a)*A.hr*1.0,y=.25-Math.cos(a)*-.03;if(i%2)k.add(LEAF,'#6cc065',mt(x,y,z,.075,.03,.05,0,a));else flower(k,(...q)=>new T3.Matrix4().multiplyMatrices(mt(x,y+.02,z,1,1,1,-.4,a),mt(...q)),.05,['#ff9fbb','#ffffff','#ffd76a','#b99bea'][i/2%4],i%4?'#ffd21f':'#ff8a24')}}},
 no:{n:'Nơ bự xinh xinh',c:60,f:(k,A)=>{for(const s of[-1,1])k.add(ball(20,14),'#ff6b9a',mt(s*.14,A.hy+.12,.08,.14,.1,.06,0,0,s*.35)).add(cap(.03,.1),'#ff6b9a',mt(s*.07,A.hy+.02,.12,1,1,.6,0,0,s*.5));k.add(ball(),'#d63b70',mt(0,A.hy+.11,.11,.055))}},
 hoasen:{n:'Hoa sen cài đầu',c:100,f:(k,A)=>{for(let r=0;r<2;r++)for(let i=0;i<8-r*2;i++){const a=i*6.283/(8-r*2)+r*.4;k.add(EAR,(x,y)=>mixC('#fff0f5','#ff7fae',y),mt(Math.sin(a)*(.1-r*.05),A.hy+.06,Math.cos(a)*(.1-r*.05),.07,.18,.04,(.75-r*.4)*Math.cos(a),0,-(.75-r*.4)*Math.sin(a)))}k.add(ball(10,8),'#ffd21f',mt(0,A.hy+.12,0,.045))}},
 echxanh:{n:'Mũ ếch xanh',c:130,f:(k,A)=>{k.add(new T3.SphereGeometry(1,32,18,0,2*PI,0,PI*.5),'#6cc065',mt(0,A.hy-.15,-.03,A.hr*1.08,.36,A.hr*1.1)).add(tor(A.hr*1.07,.03),'#57a951',mt(0,A.hy-.14,-.03,1,1.02,1,PI/2));for(const s of[-1,1])k.add(ball(),'#6cc065',mt(s*.18,A.hy+.18,.1,.11)).add(ball(),'#ffffff',mt(s*.18,A.hy+.19,.17,.075,.08,.05)).add(ball(10,8),INKC,mt(s*.18,A.hy+.19,.215,.035,.045,.02)).add(ball(8,6),'#ff9fae',mt(s*.27,A.hy+.0,A.hr*.8,.04,.025,.02))}},
 sinhnhat:{n:'Mũ sinh nhật',c:50,f:(k,A)=>{k.add(lathe([...Array.from({length:25},(_,i)=>[.2*i/24,.42*(1-i/24)]),[0,0]],24),(x,y)=>C(Math.sin(y*52)>0?'#ffd76a':'#7ec8e3'),mt(.04,A.hy+.03,0,1,1,1,0,0,-.12)).add(ball(),'#ff6b9a',mt(.09,A.hy+.46,0,.065))}},
 phuthuy:{n:'Mũ phù thuỷ',c:160,f:(k,A)=>k.add(lathe([[0,.56],[.05,.44],[.12,.28],[.22,.08],[.3,.02],[.55,-.02],[.53,-.05],[0,-.03]],36),'#5a3f8f',mt(0,A.hy+.0,-.02,1,1,1,-.08,0,-.1)).add(tor(.235,.03),'#ff9a3d',mt(0,A.hy+.07,-.02,1,1,1,PI/2)).add(starG(.07),'#ffd21f',mt(.02,A.hy+.12,.19,1,1,1,-.4))},
 caoboi:{n:'Mũ cao bồi',c:140,f:(k,A)=>{const g=lathe([[0,.24],[.12,.26],[.22,.22],[.26,.03],[.58,.0],[.56,-.03],[0,-.02]],40).clone(),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);if(Math.abs(x)>.26&&y<.05)p.setY(i,y+(Math.abs(x)-.26)**1.5*1.0);if(y>.2)p.setY(i,y-(.06*(1-Math.min(1,Math.abs(x)/.12))))}g.computeVertexNormals();k.add(g,'#b5723f',mt(0,A.hy+.0,-.0,1,1,.9)).add(tor(.255,.025),'#6b3a1e',mt(0,A.hy+.05,0,1,.9,1,PI/2)).add(starG(.06),GOLD,mt(0,A.hy+.07,.235))}},
 haitac:{n:'Mũ hải tặc',c:180,f:(k,A)=>{k.add(ball(32,18),'#2f2a3a',mt(0,A.hy+.12,0,.47,.25,.1)).add(new T3.SphereGeometry(1,28,14,0,2*PI,0,PI*.5),'#2f2a3a',mt(0,A.hy-.05,-.04,.32,.26,.3)).add(tor(.35,.02,PI),GOLD,mt(0,A.hy+.1,.06,1.3,.72,1)).add(ball(),'#ffffff',mt(0,A.hy+.17,.1,.075,.07,.03)).add(rbox(.07,.05,.03,.01),'#ffffff',mt(0,A.hy+.1,.105));for(const s of[-1,1])k.add(ball(8,6),'#2f2a3a',mt(s*.028,A.hy+.17,.13,.018,.022,.01))}},
 coi:{n:'Nón cối bộ đội',c:100,f:(k,A)=>k.add(new T3.SphereGeometry(1,32,16,0,2*PI,0,PI*.5),'#6d8850',mt(0,A.hy-.08,-.03,.38,.3,.37)).add(cyl(1,1,36),'#5f7a45',mt(0,A.hy-.07,.0,.55,.035,.56)).add(cyl(),GOLD,mt(0,A.hy+.07,.32,.05,.02,.05,PI/2-.4)).add(starG(.03),'#e5392f',mt(0,A.hy+.07,.33,1,1,1,-.4))}
};
/* ---- kính và đồ trên mặt ---- */
const rim=(k,A,geo,c,s,z=0)=>{for(const q of[-1,1])k.add(geo,c,mt(q*A.ex,A.ey,A.ez+z,s,s,s,0,q*.32));k.add(cap(.011,.06),c,mt(0,A.ey+.01,A.ez+.035,1,1,1,0,0,PI/2))};
const lens=(k,A,geo,c,s)=>{for(const q of[-1,1])k.add(geo,c,mt(q*A.ex,A.ey,A.ez+.01,s,s,.12,0,q*.32)).add(rbox(.02,.075,.012,.004),'#ffffff',mt(q*A.ex-.04,A.ey+.02,A.ez+.055,1,1,1,0,q*.32,-.5));k.add(cap(.014,.08),c,mt(0,A.ey+.02,A.ez+.04,1,1,1,0,0,PI/2))};
const MAT_={
 tron:{n:'Kính tròn',c:50,f:(k,A)=>rim(k,A,tor(1,.12,2*PI,28),'#6b4a3a',A.er)},
 den:{n:'Kính đen ngầu',c:90,f:(k,A)=>lens(k,A,rbox(2,1.35,2,.42),'#15121a',A.er)},
 tim:{n:'Kính trái tim',c:90,f:(k,A)=>lens(k,A,heart,'#ff4f7f',A.er*1.02)},
 sao:{n:'Kính ngôi sao',c:90,f:(k,A)=>lens(k,A,starG(1.35,.68,.5),'#ffb81f',A.er)},
 matkinh:{n:'Kính một mắt',c:110,f:(k,A)=>k.add(tor(A.er,.014),GOLD,mt(A.ex,A.ey,A.ez,1,1,1,0,.32)).add(tor(.09,.006,PI),GOLD,mt(A.ex+A.er*.8,A.ey-.12,A.ez-.06,1,1,1,0,.8,PI))},
 hai:{n:'Bịt mắt hải tặc',c:70,f:(k,A)=>k.add(ball(),'#2a2430',mt(A.ex,A.ey,A.ez+.01,A.er*1.05,A.er*1.05,.05,0,.32)).add(tor(A.cat?.47:.44,.012),'#2a2430',mt(0,.07,-.0,A.cat?1.08:1,.95,1,PI/2+.05,.18))},
 rau:{n:'Râu ông trùm',c:60,f:(k,A)=>{for(const s of[-1,1])k.add(ball(),'#4a2f28',mt(s*.065,A.my+.03,A.mz,.08,.036,.03,0,s*.2,-s*.2)).add(ball(10,8),'#4a2f28',mt(s*.145,A.my+.055,A.mz-.03,.035,.03,.022,0,s*.4,s*.7))}},
 lem:{n:'Má dán hình tim',c:40,f:(k,A)=>{for(const s of[-1,1])k.add(heart,'#ff5d7d',mt(s*(A.cat?.38:.28),A.my+.03,A.cat?.31:.315,.045,.045,.04,0,s*.85))}}
};
/* ---- cổ ---- */
const bowtie=(k,A,c,d)=>{const z=A.nr*.95+.055;for(const s of[-1,1])k.add(ball(),c,mt(s*.09,A.ny-.03,z,.1,.068,.045,0,0,-s*.25));k.add(ball(10,8),d,mt(0,A.ny-.03,z+.02,.038))};
const CO={
 chuong:{n:'Lục lạc vàng',c:40,f:(k,A)=>BELL(k,A.ny-.01,A.nr,'#2f9f6a')},
 khanlen:{n:'Khăn len đỏ',c:70,f:(k,A)=>k.add(tor(A.nr*1.1,.08),'#e5392f',mt(0,A.ny,0,1,1,1,PI/2)).add(rbox(.13,.26,.06,.025),(x,y)=>C(y<-.08?'#ffffff':'#e5392f'),mt(.12,A.ny-.16,A.nr*1.1+.05,1,1,1,-.15,.1,.15))},
 khanran:{n:'Khăn rằn',c:70,f:(k,A)=>scarf(k,A.ny,A.nr*1.1,'#ffffff','#3a3344')},
 khanrando:{n:'Khăn rằn đỏ',c:70,f:(k,A)=>scarf(k,A.ny,A.nr*1.1,'#ffffff','#e5392f')},
 khandoi:{n:'Khăn quàng đỏ',c:40,f:(k,A)=>{k.add(tor(A.nr,.04),'#e5281f',mt(0,A.ny,.01,1,1,1,PI/2));for(const s of[-1,1])k.add(rbox(.075,.2,.03,.012),'#e5281f',mt(s*.045,A.ny-.12,A.nr+.075,1,1,1,-.22,0,-s*.25))}},
 nodo:{n:'Nơ đỏ',c:40,f:(k,A)=>bowtie(k,A,'#e5392f','#a81f1c')},
 notim:{n:'Nơ chấm tím',c:50,f:(k,A)=>{bowtie(k,A,'#a98be0','#7a5cc0');for(const s of[-1,1])k.add(ball(8,6),'#ffffff',mt(s*.1,A.ny-.02,A.nr*.95+.097,.016,.016,.008))}},
 ngoctrai:{n:'Vòng ngọc trai',c:160,f:(k,A)=>{for(let i=0;i<16;i++)k.add(ball(10,8),'#fff6ee',mt(Math.sin(i*.3927)*A.nr*1.12,A.ny-.03-Math.max(0,Math.cos(i*.3927))*.04,Math.cos(i*.3927)*A.nr*1.16,.036))}},
 dayvang:{n:'Dây chuyền vàng',c:300,f:(k,A)=>k.add(tor(A.nr*1.15,.02),GOLD,mt(0,A.ny-.05,.02,1,1.05,1,PI/2-.28)).add(cyl(),GOLD,mt(0,A.ny-.16,A.nr*1.15+.08,.065,.025,.065,PI/2-.2)).add(starG(.035),'#fff3c4',mt(0,A.ny-.16,A.nr*1.15+.09))},
 hoaleis:{n:'Vòng hoa đi biển',c:110,f:(k,A)=>{for(let i=0;i<13;i++){const a=i*.4833;flower(k,(...q)=>new T3.Matrix4().multiplyMatrices(mt(Math.sin(a)*A.nr*1.2,A.ny-.05-Math.max(0,Math.cos(a))*.07,Math.cos(a)*A.nr*1.28,1,1,1,-.35,a),mt(...q)),.042,['#ff9fbb','#ffd76a','#ffffff'][i%3],'#ff8a24')}}},
 caravat:{n:'Cà vạt',c:60,f:(k,A)=>k.add(tor(A.nr*.95,.03),'#ffffff',mt(0,A.ny,0,1,1,1,PI/2)).add(rbox(.07,.06,.04,.015),'#2f5fa8',mt(0,A.ny-.03,A.nr+.05)).add(rbox(.095,.24,.035,.015),(x,y)=>C(Math.sin(y*60)>.3?'#ffd76a':'#2f5fa8'),mt(0,A.ny-.18,A.nr+.09,1,1,1,-.18))}
};
/* ---- đeo lưng ---- */
const LUNG={
 canhtien:{n:'Cánh thiên thần',c:320,f:(k,A)=>{for(const s of[-1,1])for(let i=0;i<5;i++)k.add(ball(16,12),'#ffffff',mt(s*(.3+i*.075)*(A.cat?A.w*1.12:1),A.ny-.08+.16-i*.085,A.bz-.05-i*.01,.17-i*.018,.065,.04,0,0,s*(.65-i*.28)))}},
 buom:{n:'Cánh bướm',c:280,f:(k,A)=>{for(const s of[-1,1]){k.add(ball(20,14),(x,y)=>C(Math.hypot(x,y)>.78?'#5a4a8f':'#ff9fd0'),mt(s*.42,A.ny+.06,A.bz-.04,.25,.2,.025,0,0,s*.55)).add(ball(20,14),(x,y)=>C(Math.hypot(x,y)>.74?'#5a4a8f':'#8fd0ff'),mt(s*.38,A.ny-.28,A.bz-.04,.17,.15,.025,0,0,-s*.5));k.add(ball(10,8),'#fff3a8',mt(s*.46,A.ny+.09,A.bz-.01,.05,.05,.02))}}},
 choang:{n:'Áo choàng siêu nhân',c:200,f:(k,A)=>{const g=new T3.CylinderGeometry(A.nr*1.05,A.cat?.5*A.w:.42,A.ny-.06,28,8,true,PI*.62,PI*.76);k.add(g,'#e5392f',mt(0,(A.ny+.04)/2,-.03));const h=g.clone();h.scale(.985,1,.985);const ix=h.index.array;for(let i=0;i<ix.length;i+=3){const t=ix[i];ix[i]=ix[i+1];ix[i+1]=t}h.computeVertexNormals();k.add(h,'#ffb22e',mt(0,(A.ny+.04)/2,-.03)).add(tor(A.nr,.03),'#e5392f',mt(0,A.ny,0,1,1,1,PI/2)).add(ball(10,8),GOLD,mt(0,A.ny-.02,A.nr+.03,.04))}},
 baloech:{n:'Balo ếch con',c:130,f:(k,A)=>{k.add(ball(20,14),'#7ccf78',mt(0,A.ny-.25,A.bz-.12,.24,.25,.15));for(const s of[-1,1])k.add(ball(12,8),'#7ccf78',mt(s*.13,A.ny+.0,A.bz-.12,.075)).add(cap(.026,.3),'#57a951',mt(s*A.nr*.95,A.ny-.16,A.Rz(.7)+.0,1,1,.6,-.3,0,s*.12))}},
 baloduahau:{n:'Balo dưa hấu',c:130,f:(k,A)=>{k.add(ball(28,18),(x)=>C(Math.sin(x*16)>.1?'#3f9a4c':'#24702f'),mt(0,A.ny-.22,A.bz-.14,.32,.28,.17));for(const s of[-1,1])k.add(cap(.026,.3),'#e5392f',mt(s*A.nr*.95,A.ny-.16,A.Rz(.7),1,1,.6,-.3,0,s*.12))}},
 bongbay:{n:'Chùm bong bóng',c:150,f:(k,A)=>{[['#ff6b7d',.52,1.62,0],['#ffd04a',.78,1.45,.05],['#7ec8e3',.6,1.28,.12]].forEach(([c,x,y,z])=>{k.add(ball(20,14),c,mt(x,y,A.bz+z,.15,.18,.15)).add(ball(8,6),'#ffffff',mt(x-.05,y+.07,A.bz+z+.12,.03,.045,.015,0,0,.4));const a=new T3.Vector3(.18,A.ny-.3,A.bz),b=new T3.Vector3(x,y-.18,A.bz+z),m=a.clone().add(b).multiplyScalar(.5),L=a.distanceTo(b);k.add(cyl(.5,.5,6),'#ffffff',new T3.Matrix4().compose(m,new T3.Quaternion().setFromUnitVectors(new T3.Vector3(0,1,0),b.sub(a).normalize()),new T3.Vector3(.014,L,.014)))})}},
 dan:{n:'Đàn guitar',c:170,f:(k,A)=>k.add(ball(20,14),'#d98f3a',mt(-.12,A.ny-.36,A.bz-.08,.2,.2,.06)).add(ball(20,14),'#d98f3a',mt(.0,A.ny-.16,A.bz-.08,.155,.155,.06)).add(rbox(.06,.62,.05,.015),'#7a4a2a',mt(.21,A.ny+.17,A.bz-.06,1,1,1,0,0,-.55)).add(rbox(.1,.15,.05,.02),'#5a3322',mt(.41,A.ny+.49,A.bz-.06,1,1,1,0,0,-.55)).add(tor(A.nr*1.35,.018),'#e5392f',mt(0,A.ny-.2,0,1,1.25,1,PI/2-.0,.75))}
};
/* ---- cầm tay ---- */
const TAY={
 kem:{n:'Kem ốc quế',c:40,f:k=>k.add(cyl(1,.05),'#e0a55a',mt(0,-.3,.16,.06,.17,.06,.5)).add(ball(),'#ff9fbb',mt(0,-.2,.21,.08)).add(ball(),'#fff3dc',mt(0,-.1,.25,.065)).add(ball(10,8),'#e5392f',mt(0,-.03,.28,.028))},
 banhmi:{n:'Ổ bánh mì',c:50,f:k=>k.add(ball(20,14),(x,y,z)=>mixC('#e5a044','#ffe0a0',Math.sin(y*14)*.6),mt(0,-.22,.17,.08,.24,.08,.55)).add(cyl(1,.9),'#ffffff',mt(0,-.3,.12,.095,.18,.095,.55))},
 trasua:{n:'Trà sữa trân châu',c:60,f:k=>{k.add(cyl(1,.8),'#e3b98c',mt(0,-.22,.17,.085,.2,.085,.45)).add(cyl(),'#ffffff',mt(0,-.125,.215,.092,.025,.092,.45)).add(cap(.014,.18),'#ff6b9a',mt(.02,-.05,.25,1,1,1,.45));for(let i=0;i<7;i++)k.add(ball(8,6),'#3a2420',mt(Math.sin(i*.9)*.065,-.29+(i%2)*.03,.135+Math.cos(i*.9)*.065,.02))}},
 hoahong:{n:'Bó hoa',c:80,f:k=>{k.add(cyl(1,.25),'#fff0d6',mt(0,-.22,.17,.12,.22,.12,.5));for(let i=0;i<7;i++)k.add(ball(10,8),['#ff6b7d','#ffd76a','#ff9fbb'][i%3],mt(Math.sin(i)*(i?.08:0),-.1+(i?0:.04),.24+Math.cos(i)*(i?.08:0),.055));for(let i=0;i<5;i++)k.add(LEAF,'#5fae5a',mt(Math.sin(i*1.3)*.12,-.13,.22+Math.cos(i*1.3)*.11,.05,.02,.04))}},
 longden:{n:'Đèn ông sao',c:100,f:k=>k.add(cap(.012,.5),'#a8703f',mt(0,-.12,.3,1,1,1,1.0)).add(starG(.2,.085,.06),'#f0483f',mt(0,.03,.52,1,1,1,.5)).add(tor(.21,.012),'#ffd21f',mt(0,.03,.55,1,1,1,.5)).add(ball(10,8),'#ffe27a',mt(0,.035,.575,.04))},
 quat:{n:'Quạt giấy',c:60,f:k=>{for(let i=0;i<9;i++){const a=(i-4)*.24;k.add(rbox(.055,.26,.012,.004),i%2?'#ff9fbb':'#ffffff',mt(Math.sin(a)*.15,-.24+Math.cos(a)*.15,.17+i*.001,1,1,1,0,0,-a))}k.add(ball(10,8),GOLD,mt(0,-.24,.18,.025))}},
 co:{n:'Cờ đỏ sao vàng',c:50,f:k=>k.add(cap(.012,.6),'#c99556',mt(0,-.08,.18,1,1,1,.35)).add(rbox(.34,.23,.015,.005),'#e02b26',mt(.18,.12,.26,1,1,1,.3)).add(starG(.07),'#ffd21f',mt(.18,.12,.262,1,1,1,.3))},
 vot:{n:'Đũa thần',c:90,f:k=>k.add(cap(.013,.3),'#ffffff',mt(0,-.18,.2,1,1,1,.6)).add(starG(.1),'#ffd21f',mt(0,-.02,.3,1,1,1,.4))}
};
const SLOTS={mu:['Mũ',MU],ao:['Áo',AO],mat:['Kính',MAT_],co:['Cổ',CO],lung:['Lưng',LUNG],tay:['Tay',TAY]};

/* ---- người trong quán, dáng gốc và đồ theo mùa ---- */
const STAFF={vy:'Vy Thúi',tom:'Tôm',cherry:'Cherry',xoai:'Xoài',boss:'Sếp'};
const SEAFIT={
 noel:{vy:{mu:'noel',co:'khanrando'},tom:{mu:'noel',co:'chuong'},cherry:{mu:'tuanloc',co:'chuong'},xoai:{},boss:{mu:'noel'}},
 tet:{vy:{mu:'khandong',ao:'aodaido'},tom:{mu:'khandong',ao:'aodaido'},cherry:{mu:'khandong',ao:'aodaido'},xoai:{},boss:{mu:'khandong'}},
 trungthu:{vy:{mu:'bomsao',co:'khanrando'},tom:{mu:'bomsao',co:'chuong'},cherry:{mu:'bomsao',co:'chuong'},xoai:{},boss:{}}};
// món đang mặc: '' là cố ý để trống, không có khoá là theo mùa
const wearing=(who,wear,season)=>{const w=(wear||{})[who]||{},d=(SEAFIT[season]||SEAFIT.noel)[who],o={};for(const s in SLOTS)o[s]=s in w?w[s]:d[s]||(s==='ao'?'goc':'');return o};
const wrapTop=(T,cat)=>T.fn?(x,y,z)=>C(T.fn(cat?(y+1)/2:y/.58,Math.atan2(x,z))||T.col):null;
function makeStaff(who,o){
  const cat=who==='tom'||who==='cherry',A=shape(cat,who==='tom'?1.12:who==='cherry'?.96:1),goc=!o.ao||o.ao==='goc'||!AO[o.ao],T=goc?null:AO[o.ao],get=(L,k)=>L[k]?.f;
  const body=k=>{T&&T.d&&T.d(k,A);get(CO,o.co)?.(k,A);get(LUNG,o.lung)?.(k,A)},head=h=>{get(MU,o.mu)?.(h,A);get(MAT_,o.mat)?.(h,A)},hold=(a,s)=>s>0&&get(TAY,o.tay)?.(a,A);
  const X={goc,top:T&&T.col,topFn:T&&wrapTop(T,cat),leg:T&&T.leg,wear:body,head,arm:hold,hasNeck:!!get(CO,o.co)};
  return({vy:makeVy,tom:makeTom,cherry:makeCherry,xoai:makeXoai,boss:makeBoss})[who](X)}
// ảnh minh hoạ từng món
function itemMesh(slot,id){const A=shape(1,1),k=new Mk(),L=SLOTS[slot][1][id];
  if(slot==='ao'){const T=L,f=wrapTop(T,1);k.add(ball(32,22),f||T.col,mt(0,.38,0,.33,.38,.3));for(const s of[-1,1])k.add(cap(.085,.16),T.col,mt(s*.33,.5,.08,1,1,1,-.3,0,s*.5));T.d&&T.d(k,A)}else L.f(k,A);return k.mesh()}
