/* ---------- các nhóm nhạc ghé quán: chibi hoạt hình, đồ và bài nhạc đều tự nghĩ ---------- */
const rowUp=(h,d,l,e0=-9)=>{for(let i=0;i<26;i++){const a=58+i*9.8,b=Math.abs(a-180)<70;lock(h,[[a,78,1.05],[a+J(i,5),40,1.12],[a+J(i,7),8,1.08],[a+J(i,8),b?-30:e0+J(i,5),1.03]],.072,d,l)}
  for(let i=0;i<8;i++)lock(h,[[i*45,86,1.05],[i*45+20,66,1.17],[i*45+34,46,1.17]],.06,d,l)};
const CUT={shag:IDOLS[0].cut,spike:IDOLS[1].cut,wolf:IDOLS[2].cut,crop:IDOLS[3].cut,quiff:IDOLS[4].cut,
 // rẽ ngôi lộ trán, đuôi mái cong vào
 part(h,d,l){rowUp(h,d,l,-12);for(const s of[-1,1])for(let i=0;i<7;i++){const e=33+i*7.5;lock(h,[[9+s*1,e,1.03],[9+s*(14+i),e+2,1.13],[9+s*(36+i*2),e*.72,1.14],[9+s*(56+i),e*.3-4,1.11]],.06,d,i%2?l:mixC(d,l,.5))}
  for(const s of[-1,1])for(let i=0;i<6;i++){const q=i/5;lock(h,[[10+s*3,74,1.06],[10+s*(10+q*22),50,1.19],[8+s*(24+q*30),27,1.17],[6+s*(29+q*27),8+J(i,4)-q*8,1.07]],.062,d,i%2?l:mixC(d,l,.6))}},
 // tóc xoăn bồng
 perm(h,d,l){const n=210;for(let i=0;i<n;i++){const e=88-122*Math.sqrt(i/n)*.97,a=i*137.5,f=Math.cos(a*rad);if(f>.3&&e<20||f>-.1&&e<-6)continue;const t=i%2?1:-1,c=Math.max(.35,Math.cos(e*rad)),q=mixC(d,l,.15+Math.abs(J(i+3,.75))); // mỗi lọn là một vòng xoắn nhỏ
   lock(h,[[a,e,1.02],[a+t*9/c,e-3,1.17],[a+t*13/c,e-13,1.2],[a+t*5/c,e-19,1.15],[a+t*1/c,e-14,1.1]],.052,d,q,.6)}
  for(let i=0;i<11;i++){const a=-44+i*9,t=i%2?1:-1;lock(h,[[a*.8,52,1.1],[a+t*7,34,1.2],[a+t*8,20,1.15],[a-t*3,11+J(i,5),1.09],[a-t*7,17,1.08]],.05,d,i%3?l:mixC(d,l,.5),.6)}},
 // tóc dài: o.bang là mái, o.wave là uốn sóng, o.len là độ dài
 long(h,d,l,o={}){const L=o.len??1,W=o.wave||0;if(!o.bang)for(const s of[-1,1])for(let i=0;i<7;i++){const e=33+i*7.5;lock(h,[[0+s*1,e,1.03],[0+s*(14+i),e+2,1.13],[0+s*(36+i*2),e*.72,1.14],[0+s*(56+i),e*.3-4,1.11]],.06,d,i%2?l:mixC(d,l,.5))}
  for(let i=0;i<30;i++){const a=66+i*7.86,v=J(i,4);lock(h,[[a,78,1.05],[a,36,1.13],[a+v,-10,1.13],[a+v+W*9,-36,1.2+W*.08],[a+v-W*8,-52-L*3,1.25+L*.3],[a+v+W*8,-56-L*7+J(i+4,3),1.3+L*.62]],.086,d,l)}
  for(const s of[-1,1]){for(let i=0;i<4;i++)lock(h,[[s*(o.bang?26:2),76,1.06],[s*(30+i*7),50,1.16],[s*(50+i*7),14,1.13],[s*(58+i*6),-22,1.13+W*.05],[s*(56+i*6),-46,1.27],[s*(50+i*7)+W*s*9,-54-L*6,1.28+L*.5]],.066,o.streak&&i<2?o.streak:d,o.streak&&i<2?mixC(o.streak,'#ffffff',.3):l)}
  if(o.bang)for(let i=0;i<12;i++){const a=-41+i*7.4;lock(h,[[a*.4,74,1.06],[a*.85,46,1.17],[a,24,1.13],[a,7+J(i,o.bang),1.07]],.058,d,l)}
  if(o.bow)for(const s of[-1,1]){const p=HP(s*62,46,1.18);h.add(ball(),o.bow,mt(p.x,p.y,p.z,.085,.06,.04,0,s*.8,s*.5)).add(ball(),o.bow,mt(p.x+s*.02,p.y-.1,p.z,.035,.1,.03,0,s*.8,s*.2))}},
 bob(h,d,l,o={}){for(let i=0;i<28;i++){const a=62+i*8.7;lock(h,[[a,78,1.05],[a,38,1.13],[a,-4,1.15],[a+J(i,4),-28,1.16],[a*.97+5,-41+J(i,3),1.06]],.086,d,l)}
  for(let i=0;i<11;i++){const a=-46+i*9.2;lock(h,[[a*.4+(o.side||0),74,1.06],[a*.85,46,1.17],[a+3,26,1.13],[a+J(i,5),9+J(i+2,6)-Math.abs(a)*.1,1.07]],.058,d,l)}for(const s of[-1,1])lock(h,[[s*48,60,1.08],[s*60,24,1.14],[s*62,-12,1.14],[s*54,-34,1.08]],.075,d,l)},
 pony(h,d,l){for(let i=0;i<34;i++){const a=i*10.6,f=Math.cos(a*rad);lock(h,[[a,f>.3?21:f>-.3?4:-24,1.0],[a+(a<180?6:-6),46,1.08],[a+(a<180?14:-14),74,1.1],[180,70,1.1]],.075,d,l)}
  for(let i=0;i<12;i++)lock(h,[[180+J(i,16),66,1.08],[180+J(i,22),60,1.52+J(i,.06)],[180+J(i,26),20,1.82],[180+J(i,20),-24,1.72],[180+J(i+3,16),-48+J(i,6),1.66]],.085,d,l);
  for(const s of[-1,1])lock(h,[[s*46,34,1.05],[s*56,14,1.12],[s*55,-16,1.09],[s*50,-34,1.06]],.034,d,l)}};
const withO=(f,o)=>(h,d,l)=>f(h,d,l,o);

/* trang phục: ghép từ vài kiểu cơ bản */
const hash=(x,y)=>{const q=Math.sin(Math.round(x)*127.1+Math.round(y)*311.7)*43758.5;return q-Math.floor(q)};
const OUT={
 jacket:(out,inn,trim,leg,boot,x={})=>({top:out,leg,boot,cuff:trim,topFn(a,y,z){const t=Math.atan2(a,z),o=x.open||.33;if(Math.abs(t)<o)return C(inn);if(Math.abs(t)<o+.07)return C(trim);return x.glit?mixC(out,trim,hash(t*22,y*60)**4):x.rib?mixC(out,trim,(Math.sin(t*46)+1)*.12):C(out)},
  wear(k){jean(k,leg,mixC(leg,'#ffffff',.18));lapel(k,x.lap||out);k.add(tor(.272,.02),trim,mt(0,.29,0,1,.86,1,PI/2));for(let i=0;i<3;i++)k.add(ball(8,6),x.btn||'#f1d38a',put(26,.1+i*.12,1.03,.012));if(x.tie)k.add(rbox(.045,.2,.018,.008),x.tie,put(0,.36,1.04)).add(rbox(.05,.04,.03,.01),x.tie,put(0,.49,1.12));if(x.neck)k.add(tor(.115,.012),x.neck,mt(0,.77,.06,1,1.1,1,1.05)).add(ball(10,8),x.neck,put(0,.45,1.1,.02));if(x.badge)k.add(starG(.045),x.badge,put(-38,.4,1.05))}}),
 knit:(c,c2,pat,leg,boot,x={})=>({top:x.arm||c,leg,boot,cuff:c2,topFn(a,y,z){const t=Math.atan2(a,z);if(pat==='stripe')return C(y*13%1<.42?c2:c);if(pat==='argyle'){const u=t*4.2,v=y*9;return C(Math.abs((u+v)%1-.0)<.5===Math.abs((u-v+40)%1)<.5?c:c2)}if(pat==='two')return C(a>0?c:c2);return mixC(c,c2,(Math.sin(t*40)*Math.sin(y*90)+1)*.09)},
  wear(k){jean(k,leg,mixC(leg,'#ffffff',.18));k.add(tor(.118,.036),x.col||c2,mt(0,.805,0,1,1,1,PI/2)).add(tor(.272,.026),c2,mt(0,.29,0,1,.86,1,PI/2));if(x.logo)k.add(starG(.07),x.logo,put(0,.33,1.04));if(x.chain)k.add(tor(.13,.011),x.chain,mt(0,.76,.07,1,1.15,1,1.05))}}),
 // váy xoè hoặc chân váy xếp ly
 skirt:(c,c2,sk,boot,skin,x={})=>({top:x.arm||c,leg:x.tight||skin,boot,cuff:c2,topFn(a,y,z){const t=Math.atan2(a,z);if(x.glit)return mixC(c,c2,hash(t*22,y*60)**3);if(x.in&&Math.abs(t)<.3)return C(x.in);if(x.tweed)return mixC(c,c2,((Math.round(t*20)+Math.round(y*50))%2?.0:.4));return C(c)},
  wear(k){k.add(cyl(.64,1,48),(a,y,z)=>{const t=Math.atan2(a,z);return x.plaid?C(Math.abs(t*7%1)<.25||Math.abs((y+1)*4%1)<.25?x.plaid:sk):mixC(sk,'#ffffff',.14+.14*Math.sin(t*22))},mt(0,.335,0,.375,.2,.34)).add(tor(.262,.022),c2,mt(0,.435,0,1,.86,1,PI/2));for(const s of[-1,1])k.add(cyl(.098,.09),boot,mt(s*.11,.13,0,1,.14,1)).add(tor(.098,.013),c2,mt(s*.11,.2,0,1,1,1,PI/2));
   if(x.bow)for(const s of[-1,1])k.add(ball(),x.bow,put(s*9,.45,1.1,.045)).add(cap(.012,.09),x.bow,put(s*5,.36,1.06));if(x.neck)k.add(tor(.11,.014),x.neck,mt(0,.79,.03,1,1.05,1,PI/2-.35));if(x.btn)for(let i=0;i<3;i++)k.add(ball(8,6),x.btn,put(0,.26+i*.09,1.03,.013));k.add(ball(10,8),x.gem||'#fff3c4',put(0,.18,1.05,.024))}})};
const B0='#1f1a1c',W0='#f6f3ee',SKIN='#fbe0c8';
const guy=(cut,d,l,fit,o={})=>({cut:CUT[cut]||cut,d,l,hair:mixC(d,l,.15),skin:o.skin||SKIN,s:o.s||1,jaw:.12,lip:'#cf7771',brow:{c:mixC(d,'#3a261f',.75).getStyle(),t:o.bt??.06,w:o.bw||8},...o,...fit,eye:{w:1.04,h:.95,t:.05,...o.eye}});
const girl=(cut,d,l,fit,o={})=>({...guy(cut,d,l,fit,{s:.95,bw:5,bt:.04,lip:'#e0566f',ear:GOLD,...o}),jaw:.17,eye:{w:1.08,h:1.04,t:.05,f:1,...o.eye}});
const long=o=>withO(CUT.long,o);

/* mv: mã các bài hát trên Spotify, phát lần lượt, phát bằng trình phát nhúng chính thức. song: nhạc nền tự soạn khi không mở được bài thật */
/* mỗi nhóm: màu, bài nhạc, quà, thành viên [tên, câu tả, mẫu 3D] */
const MIN=[0,3,5,7,10,12,15,17,19,22],MAJ=[0,2,4,7,9,12,14,16,19,21],PHR=[0,1,5,7,8,12,13,17,19,20];
const GROUPS={
 cortis:{mv:'2fCwv2ppU5nTRTckomIGsd 4ecdsGz3Hg6TKPwQ0ZOdJz 6OWWZtNQORY1McaZmOrwhc 3rAcN3CLeSrkhIZN8PHbwb 6T17ZI0glfM2IGLdUwtnLK 4VkPbGQ93cQv05Pq1ytaU6',n:'CORTIS',cl:['#5a2f9c','#d83a8f','#ff8a3c'],gift:'micro',song:0,m:[['Martin','Trưởng nhóm, cao nhất hội',IDOLS[0]],['James','Nhảy đỉnh, tóc dựng gai',IDOLS[1]],['Juhoon','Tóc wolf cut, ăn khoẻ',IDOLS[2]],['Seonghyeon','Giọng ngọt như sữa đặc',IDOLS[3]],['Keonho','Em út đầy năng lượng',IDOLS[4]]]},
 bts:{mv:'0v1x6rN6JHRapa03JElljE 68lbSrXDORS51pmyjZv712 20dAJsyno9ZoBLJtqgQnUI 2rKkfc4VZ74FQDc1FF1Zo6 3bmpXHVie1GTy37OkXJ7Vc 4B4Q7zfd0aHcuhQBfCRnH5',n:'BTS',cl:['#3b1d7a','#8a4bd8','#d7a6ff'],gift:'gaybts',song:1,m:[
  ['RM','Trưởng nhóm, nói gì cũng hay',guy('crop','#a9a6ad','#eeeaf0',OUT.jacket('#2b2338','#f6f3ee','#8a4bd8','#2b2338',B0,{tie:'#8a4bd8'}),{s:1.04,skin:'#f3cfae',grin:1})],
  ['Jin','Anh cả, đẹp trai mà thích ăn',guy('part','#3a251d','#7a5340',OUT.jacket('#f3eefc','#cdb7f2','#b99be8','#efe9f8',W0,{tie:'#6c3fb8',btn:'#8a4bd8'}),{s:1.02})],
  ['SUGA','Ngầu ngầu, thích ngủ',guy('crop','#5fbfae','#c4f5e6',OUT.jacket('#1f1b29','#1f1b29','#dfe6ea','#1f1b29',B0,{neck:'#dfe6ea',glit:1}),{s:.98,skin:'#fde6d6',smirk:.01,eye:{h:.85,t:.03}})],
  ['j-hope','Mặt trời của quán hôm nay',guy('perm','#a3421f','#f08a3c',OUT.knit('#ffcf3d','#e5392f','argyle','#8a4bd8',W0),{s:1.01,grin:1})],
  ['Jimin','Dịu dàng, cười tít mắt',guy('part','#e58aa8','#ffd3e0',OUT.jacket('#cdb7f2','#ffffff','#8a4bd8','#33294d',B0,{neck:GOLD}),{s:.98,ear:'#dfe6ea',eye:{h:.88,t:.09}})],
  ['V','Khách nghệ sĩ, tóc xoăn bồng',guy('perm','#1f1719','#4a3a3a',OUT.jacket('#5a3a7e','#e9dcc3','#caa24a','#3a2a52','#4a3029',{rib:1,open:.42}),{s:1.01,skin:'#f6d3b2',ear:GOLD,mole:[.03,-.1]})],
  ['Jung Kook','Em út vàng, món nào cũng thử',guy('part','#1b161c','#4d4058',OUT.knit('#2a2433','#8a4bd8','plain','#232030',B0,{chain:'#dfe6ea',logo:'#ffffff'}),{s:1.0,ear:'#dfe6ea',grin:1,eye:{w:1.1,h:1.06}})]]},
 blackpink:{mv:'4SFknyjLcyTLJFPKD2m96o 5H1sKFMzDeMtXwND3V6hRY 5P3o95Jf0YBQRQ4j2XPpfC 69BIczdH6QMnFx7dsSssN8 6tCd8bPvYnceDG7W9M1RMk 6gzR5GdZTevJT8OWW0NeGa',n:'BLACKPINK',cl:['#140d14','#c42a72','#ff8cc0'],gift:'gaybp',song:2,m:[
  ['Jisoo','Chị cả, dễ thương mà hài',girl(long({bow:'#ff7fb4'}),'#1b1517','#453638',OUT.skirt('#ff9cc6','#ffffff','#1f1a22','#1f1a22',SKIN,{bow:'#ffffff'}))],
  ['Jennie','Thần thái, có hai lọn vàng',girl(long({streak:'#f1d59a'}),'#3a2620','#7a5340',OUT.skirt('#1f1a22','#f3eef0','#2a242e','#1f1a22',SKIN,{tweed:1,btn:GOLD,neck:'#ffffff'}),{eye:{t:.11,h:.96},smirk:.01})],
  ['Rosé','Tóc vàng, giọng hát mê ly',girl(long({wave:.7}),'#d9ad66','#fff0c2',OUT.skirt('#f7d5e4','#c42a72','#ff8cc0','#ffffff',SKIN,{glit:1}),{s:.97,brow:{c:'#a87c4c',t:.04,w:5}})],
  ['Lisa','Nhảy bốc lửa, mái bằng',girl(long({bang:2,len:.75}),'#e08a3c','#ffd08a',OUT.skirt('#1f1a22','#ff5fa2','#c42a72','#1f1a22',SKIN,{glit:1,neck:'#ff5fa2'}),{s:.97,grin:1,skin:'#fad9bb',eye:{w:1.12,h:1.1}})]]},
 txt:{mv:'0rhI6gvOeCKA502RdJAbfs 3aAnwyBJY9OLNLqSgd4fZU 7IxaMPg9lL86fszI8oHZgr 1ttNlwhsAwCvSKWGxA6fDk 03PZTReHi6IPJBGyVKHVEz 4iqVnkjtiH2OUGWqOSxiQs',n:'TXT',full:'TOMORROW X TOGETHER',cl:['#2a7fd0','#7ad8f0','#ffd3ec'],gift:'gaytxt',song:3,m:[
  ['Yeonjun','Anh cả, dân chơi thời trang',guy('wolf','#3b86d6','#a4dcff',OUT.jacket('#f08ab8','#ffffff','#ffd76a','#4f78b8',W0,{badge:'#ffffff',open:.4}),{s:1.01,ear:'#dfe6ea',smirk:.01,eye:{t:.1}})],
  ['Soobin','Trưởng nhóm, cao mà hiền',guy('crop','#231b1f','#5a4a52',OUT.knit('#bfe3ff','#5fa8e0','stripe','#f3ead9',W0),{s:1.07,skin:'#fde6d6',grin:1,eye:{w:1.08,h:1.02,t:-.02}})],
  ['Beomgyu','Tóc dài lãng tử, hay chọc',guy('wolf','#4a2f22','#a87850',OUT.jacket('#6a8f5c','#fff6df','#e8d9a8','#7a5c40','#4a3029',{rib:1,open:.42}),{s:1.01,eye:{w:1.1,h:1.08,t:-.03}})],
  ['Taehyun','Mắt to, nói câu nào chắc câu đó',guy('part','#8c1f33','#e0566f',OUT.jacket('#31405e','#dff0ff','#8fc4f0','#31405e',B0,{tie:'#e0566f'}),{s:.99,eye:{w:1.12,h:1.1}})],
  ['HUENINGKAI','Em út, mê thú bông',guy('perm','#c08f4c','#ffe6a6',OUT.knit('#ffe27a','#ffffff','plain','#5f8fd0',W0,{logo:'#ff8fb0',col:'#ffffff'}),{s:1.06,skin:'#fde6d6',grin:1,brow:{c:'#8f6b40',t:.04,w:7}})]]},
 aespa:{mv:'18nZWRpJIHzgb1SQr4ncwb 6uPnrBgweGOcwjFL4ItAvV 5eWcGfUCrVFMoYskyfkEPE 0SE1qlvZVknGGKTwuXBPKz 1Hv8KIKhK6Dz02ROKT63lV 2lzb0dgTFAfrHfzlZA9Hxw',n:'aespa',cl:['#1b1f5c','#7a5cff','#8df0ff'],gift:'gayaespa',song:4,m:[
  ['KARINA','Trưởng nhóm, đẹp như tranh',girl(long({}),'#17131a','#3f3646',OUT.skirt('#23202e','#b8c4ff','#7a5cff','#23202e',SKIN,{glit:1,neck:'#dfe6ea'}),{s:.98,mole:[.035,-.155]})],
  ['GISELLE','Rap ngầu, tóc ngắn tím',girl('bob','#4b2a5e','#a878d8',OUT.skirt('#dfe3f2','#7a5cff','#3a3560','#ffffff',SKIN,{in:'#7a5cff',btn:'#ffffff'}),{smirk:.01,eye:{t:.09}})],
  ['WINTER','Nhỏ nhắn mà hát to',girl(withO(CUT.bob,{side:14}),'#d3cdd6','#ffffff',OUT.skirt('#8df0ff','#ffffff','#e9f7ff','#ffffff',SKIN,{glit:1,bow:'#7a5cff'}),{s:.93,brow:{c:'#a89a9e',t:.02,w:5}})],
  ['NINGNING','Em út, ăn món gì cũng khen',girl(long({wave:1,bang:3}),'#6e2a2a','#c86a52',OUT.skirt('#ff8fd0','#23202e','#23202e','#23202e',SKIN,{plaid:'#ff8fd0',neck:'#23202e'}),{s:.93,grin:1})]]},
 skz:{mv:'6YzryBp8wThePL10D953hg 09keT5ocFhEd5W5HidiUNq 1OG1NoKpZZLrMqMYCk9m84 63irPUP3xB74fHdw1Aw9zR 7AN7dJCtHqbL7f76QGyraa 1KuNhOubescxn3xD6WNI7Q',n:'Stray Kids',cl:['#1a0d10','#b5202a','#ff7a3c'],gift:'gayskz',song:5,m:[
  ['Bang Chan','Trưởng nhóm, lo cho cả hội',guy('perm','#c79f62','#f8e6b8',OUT.jacket('#1d1a20','#1d1a20','#c9ced6','#1d1a20',B0,{neck:'#dfe6ea',open:.4}),{s:1.0,grin:1,ear:'#dfe6ea',brow:{c:'#7a5a38',t:.05,w:8}})],
  ['Lee Know','Thương mèo nhất nhóm',guy('part','#4b2c22','#a8674c',OUT.jacket('#8c1f2a','#f6f3ee','#1d1a20','#26222a',B0,{badge:GOLD}),{s:1.0,smirk:.012,eye:{w:1.1,h:1.0,t:.07}})],
  ['Changbin','Rap như súng liên thanh, ăn khoẻ',guy('spike','#1a1517','#3e3337',OUT.knit('#26222a','#e5392f','two','#26222a',B0,{arm:'#26222a',chain:GOLD}),{s:.97,bt:.12,bw:9,skin:'#f6d3b2'})],
  ['Hyunjin','Tóc dài, nhảy như múa',guy('wolf','#7e1a22','#e2574c',OUT.jacket('#f3ead9','#1d1a20','#caa24a','#1d1a20',B0,{rib:1,neck:GOLD}),{s:1.03,ear:GOLD,mole:[.17,-.13],eye:{t:.1,h:.92}})],
  ['HAN','Má phúng phính, hay đói',guy('crop','#5a3524','#b98058',OUT.knit('#e07a3c','#1d1a20','stripe','#4f6b96',W0),{s:.97,grin:1,eye:{w:1.1,h:1.1}})],
  ['Felix','Tàn nhang xinh, giọng trầm',guy('shag','#d3ab62','#fff0c0',OUT.jacket('#c9ced6','#ffffff','#e5392f','#2f3a52',B0,{glit:1}),{s:.98,freck:1,ear:'#dfe6ea',brow:{c:'#a87c4c',t:.05,w:7},eye:{w:1.1,h:1.02,t:.07}})],
  ['Seungmin','Ngoan hiền, chọc phát nào trúng phát đó',guy('crop','#3d2a22','#8a6248',OUT.jacket('#33507e','#ffffff','#f6f3ee','#cdb98e','#4a3029',{tie:'#e5392f'}),{s:1.01,eye:{w:1.08,h:1.04,t:-.05}})],
  ['I.N','Em út, cười là hết giận',guy('quiff','#1a1618','#55464e',OUT.jacket('#e5392f','#1d1a20','#ffffff','#26222a',W0,{open:.36,badge:'#ffffff'}),{s:1.0,grin:1,eye:{h:.86,t:.08}})]]}};
Object.assign(IDOLS[0],{ear:GOLD});Object.assign(IDOLS[1],{ear:'#dfe6ea'});Object.assign(IDOLS[3],{ear:GOLD});
const GK=Object.keys(GROUPS),SAYS=['Cho mình một ổ nha!','Thơm quá trời ơi!','Nhảy xong đói quá!','Bánh mì Việt Nam nè!','Nghe đồn quán này ngon lắm!','Cho mình nhiều nhiều nha!','Mình thèm từ sáng rồi!','Ổ này đẹp ghê!'];
GK.forEach((g,gi)=>{LOOKS[g]=GROUPS[g].m.map(m=>()=>makeIdol(m[2]));GROUPS[g].m.forEach((m,i)=>PERS[g+i]={n:`${m[0]} (${GROUPS[g].n})`,t:m[1],pat:1.7,tip:2,act:'idol',say:[`${m[0]} nè! ${SAYS[(i+gi*2)%8]}`,SAYS[(i+gi+3)%8]]})});

/* sáu bài tự soạn, mỗi nhóm một chất nhạc. l là giai điệu 4 ô, mỗi ký tự là một nốt móc kép: số là bậc trong âm giai */
const SONGS=[
 {bpm:118,r:[42,42,38,40,42,42,45,40],sc:MIN,b0:66,k:[0,6,10],sn:[4,12],bs:[0,3,6,10,14],st:[2,8],q:[24,27,31],lw:'square',l:'0..0.1..2.1.0.4.0..0.5.2.1.2....0..0.1..2.5.6.5.7.6.5.2.1.2.0...'}, // hip hop đường phố
 {bpm:114,r:[45,45,42,42,38,38,40,40],sc:MAJ,b0:69,k:[0,4,8,12],sn:[4,12],bs:[0,3,4,7,8,11,12,14],oct:1,st:[2,6,10,14],q:[24,31,36],lw:'triangle',lv:2,l:'3..4..5...4.3.2.3..4..5.6...5...7..6..5...4.5.3.2..3..4.5.....'}, // disco vui tươi
 {bpm:132,r:[40,40,40,43,40,40,45,41],sc:PHR,b0:64,k:[0,3,10],sn:[8],bs:[0,3,10],sub:1,trap:1,st:[0,11],q:[24,31,36],lw:'sawtooth',l:'0.0...1.0...3...0.0...1.0.4.3...5.5...4.3...1...0...1...0.......'}, // trap, kèn đồng
 {bpm:142,r:[43,43,50,50,52,52,48,48],sc:MAJ,b0:67,k:[0,6,8],sn:[4,12],bs:[0,2,4,6,8,10,12,14],saw:1,st:[0,6,12],q:[12,19,24],lw:'square',l:'5...4.3.4...3...5...7.6.5.......8...7.6.5...3...4.3.4.5.3.......'}, // pop rock
 {bpm:126,r:[41,41,41,42,41,41,46,44],sc:PHR,b0:65,k:[0,4,8,12],sn:[4,12],bs:[2,3,6,7,10,11,14],saw:1,st:[0,3,6,9,12],q:[24,25,31],lw:'sawtooth',l:'5.5.0.5.6.5.3...5.5.0.5.7.6.5...8...6.5.3.1.0...0.1.3.5.6...5...'}, // điện tử kim loại
 {bpm:146,r:[38,38,38,41,38,38,43,37],sc:MIN,b0:62,k:[0,3,8,11],sn:[4,12],bs:[0,3,6,8,11,14],sub:1,trap:1,st:[0,3,6,12],q:[24,31,36],lw:'sawtooth',l:'5...5.4.3...1...5...5.6.7.......0.0.1...0.0.3...4.3.1.0.........'}]; // trống dồn, kèn mạnh
SONGS.forEach(s=>{s.n=[...s.l.padEnd(64,'.')].slice(0,64).map(c=>c==='.'?0:s.b0+s.sc[+c])});
