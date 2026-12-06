/* ===================== art kit: soft painted clay look ===================== */
let OL=2.2;const _cc={};
function rgb(h){if(_cc[h])return _cc[h];if(h[0]!=='#'){const m=h.match(/[\d.]+/g).map(Number);return _cc[h]=[m[0],m[1],m[2]];}const n=parseInt(h.slice(1),16);return _cc[h]=[n>>16&255,n>>8&255,n&255];}
function tint(h,f){const [r,g,b]=rgb(h);return f>0?`rgb(${r+(255-r)*f|0},${g+(255-g)*f|0},${b+(255-b)*f|0})`:`rgb(${r*(1+f)|0},${g*(1+f)|0},${b*(1+f)|0})`;}
function mixc(a,b,t){const A=rgb(a),B=rgb(b);return `rgb(${lerp(A[0],B[0],t)|0},${lerp(A[1],B[1],t)|0},${lerp(A[2],B[2],t)|0})`;}
function fill(col,x0,y0,x1,y1,o={}){const w=x1-x0,h=y1-y0,r=Math.max(w,h)*.9,g=c.createRadialGradient(x0+w*(o.lx??.3),y0+h*(o.ly??.25),r*.04,x0+w*.5,y0+h*.5,r);
  g.addColorStop(0,tint(col,.55));g.addColorStop(.28,tint(col,.18));g.addColorStop(.7,col);g.addColorStop(1,tint(col,-.38));c.fillStyle=g;c.fill();
  if(o.ao){c.save();c.clip();c.lineWidth=OL*6;c.strokeStyle='rgba(30,10,60,.16)';c.stroke();c.restore();}
  if(o.ns)return;c.lineWidth=OL*(o.lw||1);c.strokeStyle=o.line||tint(col,-.62);c.lineJoin='round';c.lineCap='round';c.stroke();}
function path(p,closed=1,sharp=0){c.beginPath();if(sharp){p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();return;}const n=p.length,m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
  if(closed){const s=m(p[n-1],p[0]);c.moveTo(s[0],s[1]);for(let i=0;i<n;i++){const q=m(p[i],p[(i+1)%n]);c.quadraticCurveTo(p[i][0],p[i][1],q[0],q[1]);}c.closePath();}
  else{c.moveTo(p[0][0],p[0][1]);for(let i=1;i<n-1;i++){const q=m(p[i],p[i+1]);c.quadraticCurveTo(p[i][0],p[i][1],q[0],q[1]);}c.lineTo(p[n-1][0],p[n-1][1]);}}
function bb(p){let a=1e9,b=1e9,d=-1e9,e=-1e9;for(const [x,y] of p){a=Math.min(a,x);b=Math.min(b,y);d=Math.max(d,x);e=Math.max(e,y);}return [a,b,d,e];}
function S(p,col,o={}){path(p,1,o.sharp);const [a,b,d,e]=bb(p);fill(col,a,b,d,e,o);}
function E(x,y,rx,ry,col,o={}){c.beginPath();c.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),o.r||0,0,7);fill(col,x-rx,y-ry,x+rx,y+ry,o);}
function glint(x,y,r){c.fillStyle='rgba(255,255,255,.95)';c.beginPath();c.arc(x,y,r,0,7);c.fill();}
function limb(pts,w0,w1,col,o={}){const n=pts.length,L=[],R=[];for(let i=0;i<n;i++){const p=pts[i],q=pts[Math.min(n-1,i+1)],pr=pts[Math.max(0,i-1)];const dx=q[0]-pr[0],dy=q[1]-pr[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,w=(w0+(w1-w0)*i/(n-1))/2;L.push([p[0]+nx*w,p[1]+ny*w]);R.unshift([p[0]-nx*w,p[1]-ny*w]);}
  const e=pts[n-1],s=pts[0];S([...L,[e[0]+(e[0]-pts[n-2][0])*.15,e[1]+(e[1]-pts[n-2][1])*.15],...R,[s[0]-(pts[1][0]-s[0])*.1,s[1]-(pts[1][1]-s[1])*.1]],col,o);}
const rot=(x,y,a)=>[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)];
function glow(col,b,fn){c.save();c.shadowColor=col;c.shadowBlur=b;fn();c.restore();}
function ln(pts,col,w){c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();}
function blinkAmt(t,seed){const p=(t*.9+seed*1.37)%4.1;return p<.08?p/.08:p<.16?1-(p-.08)/.08:0;}
/* Disney-style eye: white, gradient iris, pupil, two glints, lid that closes on blink, optional lashes */
function eye(x,y,rx,ry,iris,o={}){const bl=o.blink||0,skin=o.skin||'#f6dcc0';
  c.save();c.beginPath();c.ellipse(x,y,rx,ry,o.r||0,0,7);c.fillStyle='#ffffff';c.fill();c.clip();
  c.fillStyle='rgba(80,60,120,.18)';c.beginPath();c.ellipse(x,y-ry*.9,rx*1.2,ry*.6,0,0,7);c.fill();
  const lx=x+(o.look||0)*rx*.25,ly=y+ry*.08,ir=Math.min(rx,ry)*(o.ir||.72);const g=c.createRadialGradient(lx,ly+ir*.4,ir*.1,lx,ly,ir);g.addColorStop(0,tint(iris,.45));g.addColorStop(.6,iris);g.addColorStop(1,tint(iris,-.55));
  c.fillStyle=g;c.beginPath();c.arc(lx,ly,ir,0,7);c.fill();c.fillStyle=o.slit?'#120c08':'#0c0c1a';c.beginPath();if(o.slit)c.ellipse(lx,ly,ir*.22,ir*.85,0,0,7);else c.arc(lx,ly,ir*.48,0,7);c.fill();
  glint(lx-ir*.35,ly-ir*.4,ir*.28);glint(lx+ir*.3,ly+ir*.3,ir*.13);
  if(bl>0){c.fillStyle=skin;c.fillRect(x-rx-2,y-ry-2,rx*2+4,(ry*2+4)*bl);}
  c.restore();c.lineWidth=OL*.9;c.strokeStyle=o.line||'#2a1830';c.beginPath();c.ellipse(x,y,rx,ry,o.r||0,Math.PI*1.05,Math.PI*1.95);c.stroke();
  if(bl>.6){c.beginPath();c.moveTo(x-rx,y);c.quadraticCurveTo(x,y+ry*.4,x+rx,y);c.stroke();}
  if(o.lash){c.lineWidth=OL*.8;[[-.9,-.4],[-.55,-.85],[0,-1]].forEach(([a,b])=>{c.beginPath();c.moveTo(x+(o.lash>0?rx*.9:-rx*.9),y-ry*.4);c.lineTo(x+(o.lash>0?rx*1.25:-rx*1.25),y-ry*.8);c.stroke();});}}
function brow(x,y,w,ang,col,th){c.save();c.translate(x,y);c.rotate(ang);c.strokeStyle=col||'#2a1830';c.lineWidth=th||3.2;c.lineCap='round';c.beginPath();c.moveTo(-w/2,2);c.quadraticCurveTo(0,-3,w/2,1);c.stroke();c.restore();}
function mouth(x,y,w,open,col){col=col||'#7a1a2a';if(open>.15){c.fillStyle=col;c.strokeStyle='#2a1830';c.lineWidth=OL*.8;c.beginPath();c.ellipse(x,y+open*w*.25,w*.45,open*w*.38+1,0,0,7);c.fill();c.stroke();c.fillStyle='#ff8fa0';c.beginPath();c.ellipse(x,y+open*w*.45,w*.25,open*w*.14,0,0,7);c.fill();}
  else{c.strokeStyle='#2a1830';c.lineWidth=OL*.9;c.beginPath();c.moveTo(x-w/2,y);c.quadraticCurveTo(x,y+w*.35,x+w/2,y);c.stroke();}}
function talkAmt(key){return talker===key?Math.max(0,(Math.sin(T*17)+Math.sin(T*11.3))*.5):0;}

/* ===================== HEROES ===================== */
function akitaP(t,o){const run=o.run,ph=t*10,b=run?Math.abs(Math.sin(ph))*9:Math.sin(t*2)*1.5;c.translate(0,-b);
  const WHITE='#f8f7ff',SH='#d6cff2',RED='#e0142f';
  for(let i=2;i>=0;i--){const a=-.5+i*.32+Math.sin(t*5+i*1.4)*.18;c.save();c.translate(-92,-118);c.rotate(a);const wv=Math.sin(t*6+i)*8;
    S([[0,-16],[-40,-32+wv*.3],[-92,-28+wv],[-132,-8+wv],[-142,10+wv*.6],[-120,20],[-72,18],[-30,16],[4,14]],i===1?WHITE:SH,{ao:1});
    c.strokeStyle='rgba(150,140,200,.5)';c.lineWidth=2;for(let k=0;k<3;k++){c.beginPath();c.moveTo(-30-k*30,-6+wv*.4);c.quadraticCurveTo(-45-k*30,-2+wv*.5,-60-k*30,-4+wv*.6);c.stroke();}
    glow('#ff3050',18,()=>S([[-104,-20+wv],[-130,-8+wv],[-150,6+wv*.6],[-134,20],[-108,16]],RED,{line:'#7a0014'}));c.restore();}
  const leg=(hx,hy,a,front,col)=>{const k=front?.5:-.6;const [x1,y1]=rot(0,48,a),[x2,y2]=rot(0,46,a+k*Math.max(0,Math.sin(ph+(front?0:3))+.3));
    limb([[hx,hy],[hx+x1,hy+y1],[hx+x1+x2,hy+y1+y2]],34,16,col,{ao:1});E(hx+x1+x2+7,hy+y1+y2+3,17,8,col);ln([[hx+x1+x2+12,hy+y1+y2-1],[hx+x1+x2+13,hy+y1+y2+6]],'rgba(80,70,120,.5)',2);};
  const s=run?Math.sin(ph)*.75:0;
  leg(-62,-92,-s+.1,0,SH);leg(56,-96,s,1,SH);
  S([[-106,-112],[-72,-150],[-10,-152],[48,-158],[94,-172],[118,-132],[102,-90],[60,-78],[10,-84],[-40,-78],[-86,-80],[-112,-96]],WHITE,{ao:1});
  c.strokeStyle='rgba(160,150,210,.55)';c.lineWidth=2.4;for(let i=0;i<7;i++){c.beginPath();c.moveTo(-70+i*22,-92);c.quadraticCurveTo(-64+i*22,-100,-58+i*22,-92);c.stroke();}
  leg(-80,-94,s,0,WHITE);leg(40,-98,-s,1,WHITE);
  S([[62,-180],[48,-150],[58,-116],[86,-98],[100,-104],[96,-92],[112,-100],[126,-120],[134,-150],[118,-188],[96,-198]],WHITE,{ao:1});
  c.save();c.translate(112,-192);c.rotate(-.08+Math.sin(t*1.7)*.03-(o.howl||0)*.6);
  S([[-20,-18],[-34,-80],[-4,-30]],WHITE);S([[-18,-24],[-28,-64],[-8,-30]],'#ffb3c6',{ns:1});
  S([[4,-24],[2,-88],[26,-28]],WHITE);S([[7,-30],[6,-72],[20,-32]],'#ffb3c6',{ns:1});
  const tk=Math.max(talkAmt('akita'),o.act?1:0);
  c.save();c.translate(60,8);c.rotate(tk*.28);S([[-30,0],[30,4],[34,10],[0,16],[-28,10]],'#ecE8f6'.toLowerCase());c.restore();
  S([[-36,-8],[-26,-34],[10,-42],[44,-28],[90,-12],[100,2],[88,12],[44,16],[0,24],[-32,16]],WHITE,{ao:1});
  glow('#ff2040',10,()=>S([[-36,-6],[-28,-36],[-8,-46],[-2,-20],[6,0],[-6,18],[-28,18]],RED,{line:'#7a0014'}));
  eye(30,-22,11,8.5,'#3fb0ff',{blink:blinkAmt(t,1),skin:WHITE,r:-.12});
  brow(30,-36,24,-.18+(o.mood||0)*.1,'#4a4060',3.4);
  glow('#4fe0ff',12,()=>{c.strokeStyle='#9ff4ff';c.lineWidth=3.2;[[20,-4],[28,0],[36,4]].forEach(([x,y])=>{c.beginPath();c.moveTo(x,y);c.lineTo(x+7,y-6);c.lineTo(x+12,y-1);c.stroke();});});
  E(96,-2,9,7,'#1a1420',{lw:.6});glint(93,-4,2);
  ln([[90,10],[72,17],[52,13]],'#3a3050',2.4);
  c.restore();
  if(run){c.save();c.globalAlpha=.5;c.strokeStyle='#ffffff';c.lineWidth=3;for(let i=0;i<5;i++){const y=-60-i*26,oo=(t*600+i*90)%260;c.beginPath();c.moveTo(-170-oo,y);c.lineTo(-100-oo,y);c.stroke();}c.restore();}}
function catmanP(t,o){const sw=Math.sin(t*2.2),run=o.run,ph=t*9;c.translate(0,-(run?Math.abs(Math.sin(ph))*8:Math.abs(sw)*2));
  const HAIR='#1d1626',COAT='#7a3a1a',SASH='#e8822c',FUR='#f2d3a6';
  c.save();c.translate(-10,-110);c.rotate(Math.sin(t*2.5)*.18);limb([[0,0],[-40,-10],[-62,-46],[-50,-80],[-36,-84]],16,9,'#3a2418',{ao:1});c.restore();
  S([[-40,-246],[0,-262],[40,-246],[52,-190],[48,-128+sw*4],[30,-108],[-30,-108],[-48,-128-sw*4],[-52,-190]],HAIR,{lx:.6});
  c.strokeStyle='rgba(120,140,220,.45)';c.lineWidth=2.5;for(let k=0;k<5;k++){c.beginPath();c.moveTo(-36+k*4,-236);c.quadraticCurveTo(-46+k*3,-190,-40+k*2,-140+sw*3);c.stroke();c.beginPath();c.moveTo(36-k*4,-236);c.quadraticCurveTo(46-k*3,-190,40-k*2,-140-sw*3);c.stroke();}
  const ls=run?Math.sin(ph)*.6:0;
  [[-14,ls],[14,-ls]].forEach(([x,a])=>{const [fx,fy]=rot(0,80,a);limb([[x,-92],[x+fx*.5,-92+fy*.5],[x+fx,-92+fy]],22,17,'#5a2a14',{ao:1});E(x+fx-4,-92+fy+3,20,10,'#2e8a3e');});
  S([[-36,-178],[36,-178],[44,-120],[54,-60+sw*3],[18,-54],[0,-88],[-18,-54],[-54,-60-sw*3],[-44,-120]],COAT,{ao:1});
  S([[-12,-178],[12,-178],[4,-110],[-4,-110]],'#a85a2c',{lw:.8});[[0,-150],[0,-130]].forEach(([x,y])=>E(x,y,3,3,'#ffd56a',{lw:.5}));
  S([[-32,-172],[-16,-172],[36,-104],[24,-96]],SASH);E(4,-134,8,8,'#ffd56a',{lw:.8});
  E(0,-102,38,6,'#3a1a0c',{ns:1});
  const as=run?Math.sin(ph)*.5:Math.sin(t*1.5)*.05;
  [[-36,-170,as],[36,-170,-as]].forEach(([x,y,a])=>{const sg=Math.sign(x),[hx,hy]=rot(sg*12,74,a);limb([[x,y],[x+hx*.5,y+hy*.5],[x+hx,y+hy]],19,15,COAT,{ao:1});E(x+hx,y+hy+4,10,10,FUR);c.strokeStyle='#ffffff';c.lineWidth=2.6;for(let k=-1;k<=1;k++){c.beginPath();c.moveTo(x+hx+k*5,y+hy+12);c.lineTo(x+hx+k*6,y+hy+22);c.stroke();}});
  S([[-30,-232],[-40,-286],[-12,-246]],FUR);S([[-28,-238],[-34,-272],[-16,-246]],'#ff9fb6',{ns:1});
  S([[30,-232],[40,-286],[12,-246]],FUR);S([[28,-238],[34,-272],[16,-246]],'#ff9fb6',{ns:1});
  S([[-30,-236],[0,-252],[30,-236],[34,-206],[18,-184],[0,-178],[-18,-184],[-34,-206]],FUR,{ao:1});
  E(0,-195,15,11,'#fff0dc',{ns:1});
  S([[-30,-244],[-8,-254],[-4,-236],[-26,-222],[-40,-180],[-46,-128+sw*3],[-52,-176]],HAIR,{lx:.7});
  S([[30,-244],[8,-254],[4,-236],[26,-222],[40,-180],[46,-128-sw*3],[52,-176]],HAIR,{lx:.2});
  const bl=blinkAmt(t,2);[-11,11].forEach(x=>glow('#ffd23f',o.dark?18:8,()=>eye(x,-214,8.5,6.5,'#ffc21e',{blink:bl,skin:FUR,slit:1,ir:.78})));
  brow(-12,-226,16,.12,'#2a1810',3);brow(12,-226,16,-.12,'#2a1810',3);
  S([[-4,-201],[4,-201],[0,-196]],'#ff7fa0',{lw:.7,sharp:1});
  const tk=talkAmt('catman');if(tk>.15)mouth(0,-192,12,tk);else{c.strokeStyle='#2a1810';c.lineWidth=2;c.beginPath();c.moveTo(0,-196);c.quadraticCurveTo(-5,-190,-10,-193);c.moveTo(0,-196);c.quadraticCurveTo(6,-189,12,-194);c.stroke();}
  c.strokeStyle='rgba(60,40,30,.7)';c.lineWidth=1.4;c.beginPath();[-1,1].forEach(sg=>{for(let k=0;k<3;k++){c.moveTo(sg*15,-197+k*3);c.lineTo(sg*36,-201+k*6);}});c.stroke();}
function krejtyP(t,o){const f=Math.sin(t*2)*10;c.translate(0,-24-f);const SKIN='#f8dcc4',RED='#e0283c',HAIR='#ecebf8';
  const wv=k=>Math.sin(t*3+k)*12*(o.run?1.6:1);
  S([[-26,-178],[26,-178],[98,-30+wv(0)],[72,-12+wv(1)],[30,-24+wv(2)],[0,-8+wv(3)],[-30,-24+wv(4)],[-72,-12+wv(5)],[-98,-30+wv(6)]],'#b0122a',{lx:.5,ly:.2});
  S([[-24,-180],[24,-180],[88,-40+wv(0)],[50,-30+wv(2)],[0,-20+wv(3)],[-50,-30+wv(4)],[-88,-40+wv(6)]],'#5c5e72',{lx:.4,ao:1});
  S([[-42,-252],[0,-274],[42,-252],[52,-200],[46,-140+wv(1)*.4],[20,-150],[-20,-150],[-46,-140+wv(2)*.4],[-52,-200]],HAIR,{ao:1});
  c.strokeStyle='rgba(170,160,220,.6)';c.lineWidth=2;for(let k=0;k<6;k++){c.beginPath();c.moveTo(-40+k*16,-250);c.quadraticCurveTo(-46+k*18,-200,-40+k*16,-150+wv(k)*.3);c.stroke();}
  limb([[-8,-96],[-10,-50],[-12,-22]],13,10,SKIN);limb([[8,-96],[12,-50],[14,-22]],13,10,SKIN);
  S([[-22,-28],[-2,-28],[0,0],[-26,2]],RED);S([[4,-28],[24,-28],[28,2],[2,0]],RED);
  c.strokeStyle='#1a1020';c.lineWidth=2;[[-12,-14],[14,-14]].forEach(([x,y])=>{c.strokeRect(x-5,y-5,10,10);c.beginPath();c.moveTo(x-5,y-5);c.lineTo(x+5,y+5);c.moveTo(x+5,y-5);c.lineTo(x-5,y+5);c.stroke();});
  S([[-18,-104],[18,-104],[26,-74],[-26,-74]],RED,{ao:1});E(0,-104,18,5,'#1a1020',{ns:1});
  limb([[0,-150],[0,-106]],18,14,SKIN);
  S([[-16,-156],[16,-156],[14,-132],[-14,-132]],RED);glow('#ffd23f',6,()=>{c.fillStyle='#1a1020';c.font='bold 12px sans-serif';c.textAlign='center';c.fillText('★',0,-138);});
  limb([[-16,-150],[-34,-122],[-44,-100]],10,9,SKIN);E(-44,-98,6,6,SKIN);
  const wa=-.5+Math.sin(t*1.5)*.15-(o.act?1:0)*.6;c.save();c.translate(18,-148);c.rotate(wa);limb([[0,0],[18,26],[30,48]],10,9,SKIN);
  c.translate(30,50);c.rotate(-2.4);limb([[0,10],[0,-80]],5,5,'#2a2030');
  c.translate(0,-84);glow('#ff6fd0',o.act?40:22,()=>{S([[-16,-6],[-12,-22],[0,-30],[12,-22],[16,-6],[8,-14],[0,-18],[-8,-14]],'#e8ecff');E(0,-8,6,6,'#ff7fd8',{ns:1});});c.restore();
  S([[-36,-216],[-30,-246],[0,-256],[30,-246],[36,-216],[28,-186],[0,-172],[-28,-186]],SKIN,{ao:1});
  const bl=blinkAmt(t,3);[-13,13].forEach((x,i)=>eye(x,-211,10,12,'#3c7fe0',{blink:bl,skin:SKIN,lash:i?1:-1}));
  brow(-13,-228,15,.1,'#9a96b0',2.6);brow(13,-228,15,-.1,'#9a96b0',2.6);
  c.fillStyle='rgba(255,110,140,.45)';c.beginPath();c.ellipse(-23,-195,6,3.5,0,0,7);c.ellipse(23,-195,6,3.5,0,0,7);c.fill();
  const tk=talkAmt('krejty');if(tk>.15)mouth(0,-188,13,tk);else{c.fillStyle='#7a1020';c.beginPath();c.moveTo(-8,-190);c.quadraticCurveTo(0,-182,8,-190);c.closePath();c.fill();}
  c.fillStyle='#fff';[-4,4].forEach(x=>{c.beginPath();c.moveTo(x-2,-190);c.lineTo(x,-185);c.lineTo(x+2,-190);c.fill();});
  S([[-38,-226],[-34,-252],[0,-264],[34,-252],[38,-226],[22,-238],[10,-226],[0,-242],[-12,-226],[-24,-238]],HAIR);}
/* ===================== GUIDES & SIDE CHARACTERS ===================== */
function lojtP(t,o){const tr=o.calm?0:Math.sin(t*28)*1;c.translate(tr,o.run?-Math.abs(Math.sin(t*9))*6:0);const SK='#f6d9b4',G='#2e9a46',Y='#dfe86a';
  const ls=o.run?Math.sin(t*9)*.5:0;[[-10,ls],[10,-ls]].forEach(([x,a])=>{const [fx,fy]=rot(0,80,a);limb([[x,-92],[x+fx,-92+fy]],18,15,Y);ln([[x+fx*.55-8,-92+fy*.55],[x+fx*.55+8,-92+fy*.55]],G,4);E(x+fx+(x<0?-3:3),-92+fy+4,15,8,G);});
  S([[-24,-166],[24,-166],[22,-92],[-22,-92]],Y,{ao:1});S([[-22,-160],[24,-118],[20,-106],[-24,-148]],G,{lw:.8});E(0,-94,25,6,'#5a3218',{ns:1});S([[-6,-166],[6,-166],[22,-130],[14,-126]],'#5a3218',{lw:.6});
  limb([[-24,-160],[-36,-124],[-40,-96]],16,14,G);limb([[24,-160],[36,-124],[40,-96]],16,14,G);
  [[-40,-92],[40,-92]].forEach(([x,y])=>{E(x,y,8,8,SK);glow('#7dff6a',16,()=>{c.strokeStyle='#b8ff9a';c.lineWidth=2;for(let i=0;i<5;i++){const a=t*4+i*1.25;c.beginPath();c.arc(x+Math.cos(a)*14,y+Math.sin(a)*14,3,0,7);c.stroke();}});});
  limb([[0,-166],[0,-178]],12,12,SK);
  S([[-27,-202],[0,-218],[27,-202],[27,-176],[0,-160],[-27,-176]],SK,{ao:1});
  S([[-32,-196],[-34,-228],[-20,-218],[-14,-242],[-2,-224],[10,-246],[16,-224],[32,-236],[28,-206],[34,-192],[18,-212],[-16,-212]],'#f6d24a');
  const bl=blinkAmt(t,4);[-10,10].forEach(x=>eye(x,-190,6.5,7.5,'#2e9a46',{blink:bl,skin:SK}));
  brow(-11,-202,12,o.calm?0:-.25,'#7a5a10',2.4);brow(11,-202,12,o.calm?0:.25,'#7a5a10',2.4);
  const tk=talkAmt('lojt');if(tk>.15)mouth(0,-173,11,tk);else{c.strokeStyle='#3a2a20';c.lineWidth=2.2;c.beginPath();if(o.calm){c.moveTo(-7,-174);c.quadraticCurveTo(0,-168,7,-174);}else{c.moveTo(-7,-174);c.quadraticCurveTo(-3,-177,0,-174);c.quadraticCurveTo(3,-171,7,-174);}c.stroke();}
  c.fillStyle='rgba(255,140,140,.35)';c.beginPath();c.ellipse(-17,-180,5,3,0,0,7);c.ellipse(17,-180,5,3,0,0,7);c.fill();
  if(o.crown){S([[-20,-240],[-20,-262],[-10,-250],[0,-270],[10,-250],[20,-262],[20,-240]],'#ffd23f',{sharp:1});E(0,-248,4,4,'#3ddc97',{ns:1});}}
function catP(t,o){const hop=o.run?Math.abs(Math.sin(t*10))*12:0;c.translate(0,-hop);
  c.save();c.translate(36,-24);c.rotate(Math.sin(t*4)*.35);limb([[0,0],[26,-10],[36,-36],[30,-58]],13,8,'#dcae7c');c.restore();
  S([[-44,0],[-48,-60],[-42,-110],[-22,-86],[22,-86],[42,-110],[48,-60],[44,0]],'#f2d8b0',{ao:1});
  S([[-38,-98],[-34,-84],[-26,-88]],'#ffa8bc',{ns:1,sharp:1});S([[38,-98],[34,-84],[26,-88]],'#ffa8bc',{ns:1,sharp:1});
  c.strokeStyle='#9a5a2e';c.lineWidth=4;c.lineCap='round';[-12,0,12].forEach(x=>{c.beginPath();c.moveTo(x-4,-84);c.quadraticCurveTo(x,-74,x+4,-84);c.stroke();});
  const bl=blinkAmt(t,5);[-17,17].forEach(x=>eye(x,-52,12,13,'#c8e040',{blink:bl,skin:'#f2d8b0',slit:1,ir:.8}));
  S([[-5,-35],[5,-35],[0,-29]],'#ff8fa8',{lw:.7,sharp:1});
  const tk=talkAmt('cat');if(tk>.15)mouth(0,-24,12,tk);else{c.strokeStyle='#3a2a20';c.lineWidth=2.2;c.beginPath();c.moveTo(0,-29);c.quadraticCurveTo(-6,-22,-12,-26);c.moveTo(0,-29);c.quadraticCurveTo(6,-22,12,-26);c.stroke();}
  c.strokeStyle='rgba(80,50,30,.6)';c.lineWidth=1.4;c.beginPath();[-1,1].forEach(sg=>{for(let k=0;k<2;k++){c.moveTo(sg*16,-32+k*4);c.lineTo(sg*38,-36+k*8);}});c.stroke();
  E(-22,-3,13,7,'#f8e6c8');E(22,-3,13,7,'#f8e6c8');}
function batP(t,o){const f=Math.sin(t*10);
  [-1,1].forEach(sg=>{c.save();c.translate(sg*20,-6);c.rotate(sg*f*.45);c.scale(sg,1);S([[0,-6],[40,-40],[86,-30],[96,-4],[78,6],[66,-2],[56,10],[42,2],[30,14],[14,4],[0,10]],'#4c3a4c',{ao:1});
    c.strokeStyle='rgba(30,20,40,.5)';c.lineWidth=2;c.beginPath();c.moveTo(4,-2);c.lineTo(40,-36);c.moveTo(4,0);c.lineTo(62,0);c.moveTo(4,2);c.lineTo(40,6);c.stroke();c.restore();});
  E(0,0,26,28,'#5e4a5e',{ao:1});E(0,10,16,14,'#8a7086',{ns:1});
  S([[-18,-20],[-22,-46],[-6,-26]],'#5e4a5e',{sharp:1});S([[18,-20],[22,-46],[6,-26]],'#5e4a5e',{sharp:1});
  const bl=blinkAmt(t,6);[-9,9].forEach(x=>{eye(x,-6,7,8,'#8a5ad0',{blink:bl,skin:'#5e4a5e'});c.strokeStyle='#e0b040';c.lineWidth=2;c.beginPath();c.arc(x,-6,9.5,0,7);c.stroke();});
  c.beginPath();c.moveTo(-1,-6);c.lineTo(1,-6);c.stroke();
  const tk=talkAmt('netopirek');if(tk>.15)mouth(0,10,10,tk);else{c.strokeStyle='#2a1020';c.lineWidth=2;c.beginPath();c.moveTo(-6,8);c.quadraticCurveTo(0,13,6,8);c.stroke();}
  c.fillStyle='#fff';[-3,3].forEach(x=>{c.beginPath();c.moveTo(x-1.5,9);c.lineTo(x,13);c.lineTo(x+1.5,9);c.fill();});
  glow('#ffd23f',10,()=>E(0,22,5,5,'#ffd23f',{lw:.6}));}
function pipP(t,o){const f=Math.sin(t*14);c.translate(0,Math.sin(t*3)*6);
  [-1,1].forEach(sg=>{c.save();c.translate(sg*10,-30);c.rotate(sg*(-.4+f*.6));c.scale(sg,1);S([[0,0],[30,-20],[56,-10],[60,4],[34,10]],'#2f7ae0',{ao:1});S([[26,-10],[56,-10],[60,4],[34,6]],'#ffd23f',{ns:1});c.restore();});
  S([[-8,10],[0,40],[8,10]],'#2fae4a',{sharp:1});S([[-14,8],[-4,48],[4,10]],'#2f7ae0',{sharp:1});
  E(0,-24,18,26,'#e8283c',{ao:1});E(4,-14,10,16,'#ffb02a',{ns:1});E(2,-52,15,15,'#e8283c',{ao:1});
  S([[14,-58],[30,-50],[16,-42]],'#2a2a30',{sharp:1});S([[14,-58],[26,-54],[16,-50]],'#f4f0e0',{sharp:1,lw:.6});
  eye(6,-56,5,5.5,'#1a1a20',{blink:blinkAmt(t,7),skin:'#e8283c',ir:.6});
  S([[-6,-66],[-2,-80],[4,-66]],'#ffd23f',{sharp:1,lw:.6});E(-10,4,6,3,'#3a3a3a',{ns:1});E(6,4,6,3,'#3a3a3a',{ns:1});
  if(talkAmt('pip')>.2){c.save();c.translate(22,-48);c.rotate(.4);S([[0,0],[10,6],[0,8]],'#2a2a30',{sharp:1});c.restore();}}
function taraP(t,o){const ORANGE='#f08a24',DARK='#2a1a10';
  c.save();c.translate(-80,-70);c.rotate(Math.sin(t*2)*.2);limb([[0,0],[-30,-10],[-50,-40],[-44,-70]],16,10,ORANGE);c.restore();
  [[-50,1],[50,-1],[-30,-1],[34,1]].forEach(([x,s],i)=>{limb([[x,-60],[x+s*3,-20],[x,0]],24,20,ORANGE);E(x+4,-2,16,8,'#fff2e0');});
  S([[-90,-70],[-60,-110],[20,-118],[70,-108],[90,-80],[70,-50],[-60,-48]],ORANGE,{ao:1});E(10,-56,60,12,'#fff2e0',{ns:1});
  ln([[-50,-110],[-44,-80]],DARK,6);ln([[-20,-116],[-16,-84]],DARK,6);ln([[10,-118],[8,-88]],DARK,6);ln([[40,-112],[38,-84]],DARK,6);
  c.save();c.translate(84,-120);S([[-30,-20],[-34,-52],[-12,-36]],ORANGE);S([[18,-36],[34,-52],[30,-20]],ORANGE);E(0,0,40,36,ORANGE,{ao:1});E(14,14,22,16,'#fff2e0',{ns:1});
  ln([[-10,-30],[-6,-16]],DARK,4);ln([[6,-34],[6,-20]],DARK,4);
  const bl=blinkAmt(t,8);eye(-6,-6,8,7,'#ffb020',{blink:bl,skin:ORANGE,ir:.7});eye(20,-6,8,7,'#ffb020',{blink:bl,skin:ORANGE,ir:.7});
  E(24,8,6,4,'#e05a7a',{lw:.6});const tk=Math.max(talkAmt('tara'),o.roar?1:0);if(tk>.15)mouth(22,18,16,tk);
  c.restore();
  if(o.cubs){[[-30,0],[30,4]].forEach(([x,y],i)=>{c.save();c.translate(x-140,y);c.scale(.4,.4);E(0,-40,40,30,ORANGE);E(20,-70,26,24,ORANGE);eye(14,-74,6,6,'#ffb020',{blink:blinkAmt(t,9+i),skin:ORANGE});eye(28,-74,6,6,'#ffb020',{skin:ORANGE});c.restore();});}}
function icekingP(t,o){const free=o.free;S([[-28,-150],[28,-150],[42,0],[-42,0]],'#3e63c9',{ao:1});S([[-6,-150],[6,-150],[10,0],[-10,0]],'#b9d4ff',{ns:1});
  [-1,1].forEach(sg=>{c.save();c.translate(0,-200);c.rotate(sg*(.18+Math.sin(t*2+sg)*.05));S([[sg*6,0],[sg*4,-70],[sg*16,-86],[sg*22,-60],[sg*18,0]],'#9cbcef');S([[sg*9,-8],[sg*10,-62],[sg*16,-66],[sg*15,-10]],'#d8e6ff',{ns:1});c.restore();});
  limb([[-26,-140],[-50,-96]],16,14,'#3e63c9');limb([[26,-140],[52,-108]],16,14,'#3e63c9');limb([[54,-160],[54,-40]],6,6,'#cfe8ff');S([[54,-186],[64,-162],[54,-152],[44,-162]],'#9fe0ff',{sharp:1});
  E(0,-178,28,30,'#a7c4f0',{ao:1});S([[-34,-196],[-26,-214],[0,-220],[26,-214],[34,-196],[38,-160],[28,-170],[22,-198],[-22,-198],[-28,-170],[-38,-160]],'#14101c');
  S([[-20,-208],[-20,-228],[-10,-216],[0,-234],[10,-216],[20,-228],[20,-208]],'#dff4ff',{sharp:1});
  [-11,11].forEach(x=>{if(free)eye(x,-180,7,7,'#2a4aa0',{blink:blinkAmt(t,10),skin:'#a7c4f0'});else{glow('#b070ff',12,()=>E(x,-180,7,7,'#d9b3ff',{ns:1}));c.strokeStyle='#6a1fb0';c.lineWidth=2;c.beginPath();for(let a=0;a<12;a+=.3){const r=a*.5;c.lineTo(x+Math.cos(a+t*6)*r,-180+Math.sin(a+t*6)*r);}c.stroke();}});
  brow(-11,-192,14,free?0:.3,'#14101c',3);brow(11,-192,14,free?0:-.3,'#14101c',3);
  const tk=talkAmt('iceking');if(tk>.15)mouth(0,-160,14,tk);else if(free){ln([[-10,-162],[0,-156],[10,-162]],'#2a1840',2.4);}else{c.fillStyle='#fff';c.strokeStyle='#2a1840';c.lineWidth=1.6;c.beginPath();c.moveTo(-12,-163);c.quadraticCurveTo(0,-156,12,-163);c.lineTo(6,-156);c.lineTo(3,-162);c.lineTo(-3,-162);c.lineTo(-6,-156);c.closePath();c.fill();c.stroke();}}
function advisorP(t,o){if(o.down){c.rotate(.25);c.translate(0,10);}
  S([[-36,0],[-18,-110],[0,-140],[18,-110],[36,0]],'#3b1f5c',{ao:1});S([[-24,-118],[0,-150],[24,-118],[22,-92],[-22,-92]],'#24113a');
  [-8,8].forEach(x=>glow(o.down?'#999':'#d070ff',12,()=>E(x,-108,3.8,3.8,o.down?'#ccc':'#e8b0ff',{ns:1})));
  const tk=talkAmt('advisor');c.strokeStyle='#d070ff';c.lineWidth=2;c.beginPath();c.moveTo(-6,-98);c.quadraticCurveTo(0,o.down?-102:-94+tk*4,6,-98);c.stroke();
  if(!o.down){limb([[30,0],[30,-150]],6,6,'#8a6a3a');glow('#d070ff',20,()=>E(30,-156,9,9,'#c45cff'));}}
function capP(t,o){const B='#6f97df';limb([[-12,-50],[-14,0]],18,16,B);limb([[12,-50],[14,0]],18,16,B);E(-16,-2,14,7,'#20202e');E(16,-2,14,7,'#20202e');
  S([[-30,-140],[30,-140],[34,-46],[-34,-46]],B,{ao:1});S([[-30,-110],[30,-110],[30,-96],[-30,-96]],'#20202e',{ns:1});E(0,-103,6,6,'#ffd23f',{lw:.6});
  const atk=o.atk||0;limb([[30,-130],[54,-100-atk*40],[70,-90-atk*60]],16,14,B);
  c.save();c.translate(-50,-90);E(0,0,30,40,'#cfd8e6',{ao:1});E(0,0,12,16,'#9fb6d8',{ns:1});c.restore();
  E(0,-164,26,28,'#9cbcef',{ao:1});[-1,1].forEach(sg=>S([[sg*8,-186],[sg*10,-246],[sg*26,-236],[sg*22,-184]],'#9cbcef'));
  S([[-30,-170],[-28,-196],[28,-196],[30,-170],[22,-150],[-22,-150]],'#20202e');E(0,-160,16,12,'#9cbcef',{ns:1});
  [-6,6].forEach(x=>E(x,-162,3.4,3.4,o.hurt?'#fff':'#ff4d6d',{ns:1}));
  S([[-14,-150],[14,-150],[0,-138]],'#ffffff',{sharp:1,lw:.6});
  if(o.atk>0){glow('#bfe6ff',20,()=>E(74,-96-atk*60,16,16,'#e6f6ff'));}}
function villagerP(t,o){const col=o.col||'#e07a3a';limb([[-8,-40],[-10,0]],10,9,'#4a3a6a');limb([[8,-40],[10,0]],10,9,'#4a3a6a');
  S([[-18,-84],[18,-84],[20,-38],[-20,-38]],col,{ao:1});limb([[-18,-80],[-30,-56]],8,7,'#f6d0a8');limb([[18,-80],[32,o.free?-110+Math.sin(t*12)*8:-56]],8,7,'#f6d0a8');
  E(0,-102,17,18,'#f6d0a8');S([[-17,-108],[0,-126],[17,-108],[10,-116],[-10,-116]],o.hair||'#6a3a1a');
  eye(-6,-102,3.6,4,'#4a3a2a',{blink:blinkAmt(t,11),skin:'#f6d0a8',ir:.7});eye(6,-102,3.6,4,'#4a3a2a',{skin:'#f6d0a8',ir:.7});
  const tk=talkAmt('vil');if(tk>.15)mouth(0,-92,8,tk);else ln([[-5,-93],[0,-89],[5,-93]],'#2a1840',2);}
function personP(t,o){villagerP(t,{col:o.col,free:1,hair:o.hair});}
function serpP(t,o){const n=14,pts=[];for(let i=0;i<n;i++){const k=i/(n-1);pts.push([-200+k*180+Math.sin(t*3+i*.6)*12,-20-Math.sin(k*Math.PI)*40-k*140+(o.strike||0)*k*40]);}
  limb(pts,30,46,'#3f7a2a',{ao:1});for(let i=1;i<n-1;i+=2){const [x,y]=pts[i];E(x,y-10,10,6,'#6fc04a',{r:.5});}
  const [hx,hy]=pts[n-1];c.save();c.translate(hx+20,hy);c.rotate(-.2+(o.strike||0)*.4);
  E(0,0,46,32,'#3f7a2a',{ao:1});S([[30,-10],[70,0],[30,16]],'#3f7a2a');
  [-10,12].forEach(x=>glow(o.dizzy?'#ffd23f':'#ff3030',14,()=>eye(x,-14,8,7,o.dizzy?'#ffd23f':'#ff3030',{skin:'#3f7a2a',slit:1})));
  if(o.dizzy){c.fillStyle='#ffd23f';for(let i=0;i<3;i++){const a=t*6+i*2.1;star(Math.cos(a)*30,-40+Math.sin(a)*8,6,'#ffd23f');}}
  if(o.open){c.fillStyle='#7a1020';c.beginPath();c.ellipse(36,10,26,12,0,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.moveTo(20,0);c.lineTo(24,14);c.lineTo(28,0);c.moveTo(40,0);c.lineTo(44,14);c.lineTo(48,0);c.fill();}
  c.restore();}
function plantP(t,B){const o=B.open,s=Math.sin(t*1.3);
  for(let i=0;i<4;i++){c.save();c.translate(i%2?40:-40,0);c.rotate((i%2?1:-1)*(.6+i*.12)+Math.sin(t*1.4+i)*.12);S([[0,0],[-14,-60],[0,-124],[14,-60]],'#3c8a2a',{ao:1});ln([[0,-6],[0,-116]],'rgba(20,60,10,.5)',2);c.restore();}
  for(let i=0;i<3;i++){c.save();c.rotate(-1.2+i*1.2);limb([[0,-20],[Math.sin(t*2+i)*30,-90],[Math.sin(t*1.5+i)*60+(i-1)*60,-150]],14,5,'#2f6b22');c.restore();}
  limb([[0,0],[-30+s*10,-120],[s*20,-250]],46,30,'#2c5a1a',{ao:1});
  for(let k=0;k<5;k++){const y=-40-k*40,x=-20+s*6*k/5+(k%2?14:-14);S([[x,y],[x+(k%2?16:-16),y-6],[x,y-12]],'#c0e080',{sharp:1,lw:.6});}
  c.save();c.translate(s*20,-260);const n=8;for(let i=0;i<n;i++){const a=i/n*6.283+t*.3;c.save();c.rotate(a);S([[0,-20],[-22,-60-o*30],[0,-90-o*40],[22,-60-o*30]],B.flash>0?'#ffffff':(i%2?'#7a2a9a':'#9a3aba'),{ao:1});c.restore();}
  if(o>.5){glow('#c8ff5a',30,()=>E(0,0,40,40,'#e8ff9a'));E(0,0,20,20,'#fffbe0',{ns:1});}
  else{E(0,0,44,44,'#4a1a5a',{ao:1});[-14,14].forEach(x=>{glow('#ff3a3a',10,()=>E(x,-12,7,5,'#ffe040',{ns:1}));S([[x-8,-22],[x+8,-18]],'#2a0a2a');});
    c.fillStyle='#fff';for(let i=-3;i<=3;i++){c.beginPath();c.moveTo(i*9-4,8);c.lineTo(i*9,20);c.lineTo(i*9+4,8);c.fill();}}
  c.restore();}
function zombieP(t,o){const w=o.walk?Math.sin(t*5):0,col=o.col||'#9fcf7a';c.translate(0,-Math.abs(w)*3);
  limb([[-10,-50],[-12-w*8,0]],14,12,'#6a4a3a');limb([[10,-50],[12+w*8,0]],14,12,'#6a4a3a');E(-14-w*8,-2,11,6,'#3a2a2a');E(14+w*8,-2,11,6,'#3a2a2a');
  S([[-22,-96],[22,-96],[26,-46],[-26,-46]],o.shirt||'#8a7a9a',{ao:1});ln([[-20,-50],[-14,-58],[-8,-48]],'rgba(40,20,40,.5)',2);ln([[8,-48],[14,-58],[20,-48]],'rgba(40,20,40,.5)',2);
  limb([[-20,-90],[-46,-80+Math.sin(t*3)*4],[-66,-82]],12,10,col);limb([[20,-90],[-6,-74+Math.cos(t*3)*4],[-30,-74]],12,10,col);
  limb([[0,-96],[0,-106]],12,12,col);
  S([[-34,-112],[-26,-136],[0,-142],[26,-136],[34,-112],[24,-100],[-24,-100]],col,{ao:1});
  E(-6,-108,22,9,'#ff8fb6',{lw:.8});E(-6,-108,14,5,'#a0285a',{ns:1});
  [-12,6].forEach(x=>{E(x,-124,5.5,5.5,'#fff6c0',{lw:.6});E(x+Math.sin(t*2)*1.5,-124,2.2,2.2,'#2a1020',{ns:1});});
  if(o.hp){c.font="800 18px 'Baloo 2',sans-serif";c.textAlign='center';c.fillStyle='#fff';c.strokeStyle='#2a1840';c.lineWidth=4;c.strokeText(o.hp,-8,-156);c.fillText(o.hp,-8,-156);c.fillStyle='#ff3a5a';c.fillText('♥',14,-156);}}
function kingP(t,o){const s=Math.sin(t*1.5);S([[-40,-200],[40,-200],[70,0+s*6],[-70,0-s*6]],'#7a1020',{lx:.5,ao:1});
  c.save();c.scale(1.7,1.7);zombieP(t,{col:'#8fc46a',shirt:'#3a2a4a',walk:0});c.restore();
  c.save();c.translate(-10,-250);glow('#ffd23f',o.flash?40:16,()=>S([[-30,0],[-30,-30],[-15,-16],[0,-40],[15,-16],[30,-30],[30,0]],o.flash?'#ffffff':'#ffd23f',{sharp:1}));E(0,-12,6,6,'#ff2d55',{lw:.6});c.restore();
  if(o.shield){c.save();c.globalAlpha=.35+.15*Math.sin(t*8);c.fillStyle='#b040ff';c.beginPath();c.ellipse(-10,-140,110,170,0,0,7);c.fill();c.globalAlpha=1;c.strokeStyle='#e0a0ff';c.lineWidth=4;c.stroke();c.restore();}
  const tk=talkAmt('zombieking');if(tk>.15){c.save();c.scale(1.7,1.7);mouth(-6,-104,16,tk,'#5a1030');c.restore();}}
function wolfP(t,o){const ph=t*12,b=Math.abs(Math.sin(ph))*6*(o.still?0:1);c.translate(0,-b);const BONE='#efe8d6';
  const leg=(x,a)=>{const [x1,y1]=rot(0,30,a),[x2,y2]=rot(0,30,a*.5);limb([[x,-52],[x+x1,-52+y1],[x+x1+x2,-52+y1+y2]],7,6,BONE);};
  const s=o.still?0:Math.sin(ph)*.6;leg(30,s);leg(-34,-s);limb([[-50,-58],[-70,-70],[-84,-90]],8,4,BONE);
  limb([[-40,-58],[40,-60]],10,8,BONE);for(let i=0;i<5;i++){c.strokeStyle='#2a1840';c.lineWidth=2.2;c.beginPath();c.moveTo(-26+i*12,-60);c.quadraticCurveTo(-30+i*12,-42,-22+i*12,-36);c.stroke();}
  leg(22,-s);leg(-26,s);
  c.save();c.translate(48,-70);S([[-10,0],[14,-16],[44,-8],[56,2],[44,10],[14,12]],BONE,{ao:1});S([[2,-10],[6,-30],[14,-12]],BONE,{sharp:1});
  if(o.crown)S([[0,-20],[4,-36],[10,-24],[16,-38],[22,-22]],'#ffd23f',{sharp:1,lw:.6});
  glow(o.dizzy?'#ffd23f':'#ff2020',10,()=>E(20,-4,4.5,4,o.dizzy?'#ffd23f':'#ff3030',{ns:1}));c.strokeStyle='#2a1840';c.lineWidth=2;for(let i=0;i<4;i++){c.beginPath();c.moveTo(30+i*6,6);c.lineTo(32+i*6,11);c.stroke();}
  if(o.dizzy){for(let i=0;i<3;i++){const a=t*6+i*2.1;star(20+Math.cos(a)*24,-34+Math.sin(a)*6,5,'#ffd23f');}}c.restore();}
function ghostP(t,o){c.translate(0,Math.sin(t*3)*6);c.globalAlpha*=.85;S([[-30,0],[-34,-60],[0,-90],[34,-60],[30,0],[18,-10],[8,4],[-4,-10],[-16,4]],'#eef4ff',{ao:1});
  eye(-10,-56,6,8,'#5a7ac8',{skin:'#eef4ff',ir:.6,blink:blinkAmt(t,12)});eye(10,-56,6,8,'#5a7ac8',{skin:'#eef4ff',ir:.6});ln([[-6,-38],[0,-34],[6,-38]],'#5a7ac8',2);
  c.fillStyle='rgba(255,140,170,.5)';c.beginPath();c.ellipse(-18,-44,5,3,0,0,7);c.ellipse(18,-44,5,3,0,0,7);c.fill();}
function spiderP(t,o){for(let i=0;i<4;i++)[-1,1].forEach(sg=>{const a=Math.sin(t*10+i)*.2;ln([[sg*8,-10],[sg*26,-24+i*6+a*20],[sg*40,-4+i*4]],'#2a1830',3.5);});E(0,-10,16,13,'#3a2a48',{ao:1});E(0,-22,10,9,'#3a2a48');
  [-4,4].forEach(x=>glow('#ff3030',6,()=>E(x,-24,2.5,2.5,'#ff4040',{ns:1})));}
function kikiP(t,o){const a=Math.sin(t*6);for(let i=0;i<6;i++)ln([[0,-30],[(i-2.5)*14+a*4,10],[(i-2.5)*18,24]],'#2a3aa0',4);
  E(0,-34,22,26,'#3a4ac8',{ao:1});S([[-14,-56],[-26,-80],[-6,-60]],'#3a4ac8');S([[14,-56],[26,-80],[6,-60]],'#3a4ac8');
  eye(-8,-38,5,6,'#ff4040',{skin:'#3a4ac8',ir:.7});eye(8,-38,5,6,'#ff4040',{skin:'#3a4ac8',ir:.7});ln([[-8,-24],[0,-20],[8,-24]],'#1a1030',2);}
function titanP(t,o){const s=Math.sin(t*.9),hb=o.flash?1:0;
  c.save();c.globalAlpha=.9;for(let i=0;i<6;i++){const a=t*.2+i;const g=c.createRadialGradient(Math.cos(a)*120,-300+Math.sin(a)*90,0,Math.cos(a)*120,-300+Math.sin(a)*90,220);g.addColorStop(0,['rgba(120,40,200,.35)','rgba(40,20,90,.35)','rgba(200,40,120,.25)'][i%3]);g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(-400,-700,800,800);}c.restore();
  [[-1],[1]].forEach(([sg])=>{const a=o.slam&&sg>0?-1.2*o.slam:.3*sg+s*.08*sg;c.save();c.translate(sg*120,-380);c.rotate(a*sg);limb([[0,0],[sg*90,120],[sg*110,250]],80,60,'#2a1850',{ao:1});
    S([[sg*80,240],[sg*150,260],[sg*150,310],[sg*90,320],[sg*70,290]],'#3a2068',{ao:1});c.restore();});
  S([[-170,-420],[-90,-520],[90,-520],[170,-420],[140,-120],[60,0],[-60,0],[-140,-120]],'#1e1240',{ao:1,lx:.4});
  c.save();c.globalAlpha=.6;for(let i=0;i<30;i++){const x=Math.sin(i*7.3)*140,y=-60-Math.abs(Math.cos(i*3.1))*440;c.fillStyle=`rgba(255,255,255,${.4+.5*Math.sin(t*3+i)})`;c.beginPath();c.arc(x,y,2,0,7);c.fill();}c.restore();
  const hg=c.createRadialGradient(0,-300,0,0,-300,70);hg.addColorStop(0,hb?'#ffffff':'#ffe8ff');hg.addColorStop(.4,o.weak?'#ff40c0':'#8a2ac8');hg.addColorStop(1,'rgba(80,20,140,0)');c.fillStyle=hg;c.beginPath();c.arc(0,-300,70+Math.sin(t*5)*6,0,7);c.fill();
  if(o.shield){c.save();c.globalAlpha=.3+.15*Math.sin(t*9);c.strokeStyle='#ff5050';c.lineWidth=10;c.beginPath();c.arc(0,-300,90,0,7);c.stroke();c.restore();}
  c.save();c.translate(0,-560);E(0,0,90,80,'#24164a',{ao:1});for(let i=0;i<7;i++){const a=-1.4+i*.47;S([[Math.cos(a)*70,Math.sin(a)*60],[Math.cos(a)*130,Math.sin(a)*120-20],[Math.cos(a+.15)*76,Math.sin(a+.15)*64]],i%2?'#ff40a0':'#8a40ff',{sharp:1});}
  [-30,30].forEach(x=>glow('#ff2060',24,()=>E(x,-6,18,10,'#ff3070',{ns:1,r:x>0?-.25:.25})));
  const tk=talkAmt('titan');c.fillStyle='#0a0418';c.beginPath();c.ellipse(0,40,40,10+tk*20,0,0,7);c.fill();c.restore();}
/* registry: function, head offset (units), base height units */
const PUP={akita:{fn:akitaP,hx:130,hy:-260},catman:{fn:catmanP,hx:0,hy:-290},krejty:{fn:krejtyP,hx:0,hy:-300},lojt:{fn:lojtP,hx:0,hy:-250},cat:{fn:catP,hx:0,hy:-118},
  netopirek:{fn:batP,hx:0,hy:-48},pip:{fn:pipP,hx:4,hy:-86},tara:{fn:taraP,hx:84,hy:-170},iceking:{fn:icekingP,hx:0,hy:-240},advisor:{fn:advisorP,hx:0,hy:-160},cap:{fn:capP,hx:0,hy:-250},
  vil:{fn:villagerP,hx:0,hy:-130},serp:{fn:serpP,hx:-20,hy:-230},vile:{fn:(t,o)=>plantP(t,o.B||{open:0,flash:0}),hx:0,hy:-360},zombieking:{fn:kingP,hx:-10,hy:-320},wolf:{fn:wolfP,hx:60,hy:-110},titan:{fn:titanP,hx:0,hy:-660}};
function pup(key,x,y,k,o={}){const P=PUP[key];c.save();c.translate(x,y);c.scale(k*(o.flip?-1:1),k);OL=2.2/k;if(talker===key)c.scale(1,1+talkAmt(key)*.012);P.fn(T+(o.seed||0),o);c.restore();OL=2.2;if(!o.nohead)head(key,x+P.hx*k*(o.flip?-1:1),y+P.hy*k);}
function shadowAt(x,y,w){c.fillStyle='rgba(20,20,60,.22)';c.beginPath();c.ellipse(x,y,w,w*.16,0,0,7);c.fill();}
function thumb(key,k,ox,oy,o){const oc=document.createElement('canvas');oc.width=oc.height=140;const old=c;c=oc.getContext('2d');c.translate(ox,oy);c.scale(k,k);OL=2.2/k;PUP[key].fn(1.3,o||{});c=old;OL=2.2;return oc.toDataURL();}
