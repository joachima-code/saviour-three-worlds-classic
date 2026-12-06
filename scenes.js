/* ===================== scenes: moving, layered worlds ===================== */
const SC={world:null,rt:0,restored:0,variant:'',castleWX:0,kingTop:0,kingFree:0,soldiersHappy:0,door:0,catVision:0,lids:{},spots:[],guards:1};
let cam={x:0};
function castleX(){return SC.castleWX-cam.x;}
const CS=()=>Math.min(U*(wide?.92:.78),(GY-58*U-75)/480);
function pine(x,y,s,col){c.save();c.translate(x,y);c.scale(s,s);OL=2/s;c.fillStyle='#5a3a2a';c.fillRect(-4,-10,8,12);for(let i=0;i<3;i++){S([[-34+i*7,-10-i*26],[0,-56-i*26],[34-i*7,-10-i*26]],col,{lw:.7});c.fillStyle='rgba(255,255,255,.85)';c.beginPath();c.moveTo(-22+i*6,-30-i*26);c.quadraticCurveTo(0,-46-i*26,22-i*6,-30-i*26);c.lineTo(0,-50-i*26);c.fill();}c.restore();OL=2.2;}

function castle(x,y,s){c.save();c.translate(x,y);c.scale(s,s);OL=2.2/s;const B='#8cc0f0';
  S([[-250,0],[-250,-210],[-90,-210],[-90,0]],B,{lx:.2,sharp:1});for(let i=0;i<4;i++)S([[-250+i*42,-210],[-250+i*42,-240],[-226+i*42,-240],[-226+i*42,-210]],B,{sharp:1});
  S([[-100,0],[-100,-330],[150,-330],[150,0]],B,{lx:.25,sharp:1});for(let i=0;i<6;i++)S([[-100+i*44,-330],[-100+i*44,-370],[-74+i*44,-370],[-74+i*44,-330]],B,{sharp:1});
  c.strokeStyle='rgba(40,80,140,.55)';c.lineWidth=2;for(let r=0;r<8;r++){const yy=-30-r*38;c.beginPath();c.moveTo(-100,yy);for(let xx=-100;xx<=150;xx+=25)c.lineTo(xx,yy+Math.sin(xx*.08+r)*3);c.stroke();for(let k=0;k<6;k++){const xx=-90+k*44+(r%2)*22;c.beginPath();c.moveTo(xx,yy);c.lineTo(xx+2,yy+38);c.stroke();}}
  for(let r=0;r<5;r++){const yy=-30-r*38;c.beginPath();c.moveTo(-250,yy);c.lineTo(-90,yy);c.stroke();}
  c.save();c.globalAlpha=.35;c.fillStyle='#ffffff';c.beginPath();c.moveTo(-80,-320);c.lineTo(-40,-320);c.lineTo(-90,-60);c.lineTo(-98,-60);c.fill();c.restore();
  for(let i=0;i<9;i++){const xx=-95+i*28,len=16+((i*37)%14);S([[xx,-330],[xx+12,-330],[xx+6,-330+len]],'#eaf8ff',{lw:.6,sharp:1});}
  path([[-10,0],[-10,-70],[0,-100],[25,-112],[50,-100],[60,-70],[60,0]]);fill('#7a4426',-10,-112,60,0);
  [[-50,-250],[100,-250],[-180,-150]].forEach(([wx,wy])=>{path([[wx-12,wy+22],[wx-12,wy],[wx,wy-14],[wx+12,wy],[wx+12,wy+22]]);fill('#2a3a7a',wx-12,wy-14,wx+12,wy+22);glow('#ffd86a',14,()=>{c.fillStyle='rgba(255,226,140,.95)';c.fillRect(wx-6,wy,12,16);});});
  [[-90,-370],[140,-370]].forEach(([fx,fy],i)=>{limb([[fx,fy],[fx,fy-64]],5,5,'#6a5a7a');c.beginPath();c.moveTo(fx,fy-64);for(let k=0;k<=6;k++)c.lineTo(fx+k*10,fy-64+Math.sin(T*6+k*.8+i)*5+k*.6);for(let k=6;k>=0;k--)c.lineTo(fx+k*10,fy-38+Math.sin(T*6+k*.8+i)*5-k*.6);c.closePath();fill('#bfe6ff',fx,fy-64,fx+60,fy-38);});
  c.restore();OL=2.2;}

function mountainsL(base,amp,col,par,seed,cap,rtv){const off=cam.x*par+T*4*par;const pts=[];for(let i=0;i<22;i++){const px=i*170-(off%170)-170,h=amp*(.55+.45*Math.abs(Math.sin(i*1.7+seed+Math.floor(off/170)*1.7)));pts.push([px,base-h],[px+85,base-h*.35]);}
  c.beginPath();c.moveTo(-200,H);pts.forEach(p=>c.lineTo(p[0],p[1]));c.lineTo(W+400,H);c.closePath();const g=c.createLinearGradient(0,base-amp,0,base);g.addColorStop(0,tint(col,.25));g.addColorStop(1,col);c.fillStyle=g;c.fill();
  if(cap){c.fillStyle=rtv>.5?'rgba(255,240,250,.95)':'rgba(255,255,255,.92)';for(let i=0;i<pts.length;i+=2){const [px,py]=pts[i];c.beginPath();c.moveTo(px,py);c.lineTo(px-30*U,py+40*U);c.lineTo(px-12*U,py+32*U);c.lineTo(px,py+44*U);c.lineTo(px+14*U,py+30*U);c.lineTo(px+30*U,py+40*U);c.closePath();c.fill();}}}
const snowP=Array.from({length:90},(_,i)=>({x:Math.random(),y:Math.random(),s:.5+Math.random()}));
function iceScene(dt){const r=SC.rt;
  const g=c.createLinearGradient(0,0,0,GY);g.addColorStop(0,mixc('#1c2a6e','#3a2a8a',r));g.addColorStop(.45,mixc('#5a7fd0','#ff9ec7',r));g.addColorStop(1,mixc('#d8e8ff','#ffe8c8',r));c.fillStyle=g;c.fillRect(0,0,W,H);
  c.save();c.globalCompositeOperation='lighter';for(let k=0;k<3;k++){c.beginPath();for(let x=0;x<=W;x+=20){const y=H*.1+k*34*U+Math.sin(x*.006+T*.8+k)*30*U+Math.sin(x*.017+T*1.3)*10*U;x?c.lineTo(x,y):c.moveTo(x,y);}c.lineWidth=(40-k*8)*U;c.strokeStyle=r>.5?`rgba(${k==1?'255,180,240':'255,230,150'},.2)`:`rgba(${k==1?'120,255,200':'120,200,255'},.16)`;c.stroke();}c.restore();
  for(let i=0;i<50;i++){const x=(i*173)%W,y=(i*71)%(H*.35);c.fillStyle=`rgba(255,255,255,${(.4+.5*Math.abs(Math.sin(T*2+i)))*(1-r*.6)})`;c.beginPath();c.arc(x,y,1.3*U,0,7);c.fill();}
  glow('#fff6d0',50,()=>{c.fillStyle=mixc('#fffbe8','#fff2b0',r);c.beginPath();c.arc(W*.14,H*.15,42*U,0,7);c.fill();});
  mountainsL(GY-250*U,230*U,mixc('#6a7fc8','#9a7fd8',r),.08,1,1,r);
  mountainsL(GY-170*U,170*U,mixc('#93a8e0','#c8a8e8',r),.18,4,1,r);
  const hy=x=>GY-150*U+Math.sin(x*.006/U+1-cam.x*.0004)*30*U;
  c.beginPath();c.moveTo(0,H);for(let x=0;x<=W;x+=20)c.lineTo(x,hy(x));c.lineTo(W,H);c.closePath();c.fillStyle=mixc('#dce8fa','#e8f6e0',r);c.fill();
  const sp=150*U;for(let i=-1;i<W/sp+2;i++){const wx=i*sp-((cam.x*.4)%sp),j=Math.round((wx+cam.x*.4)/sp);pine(wx,hy(wx)+10*U,U*(.75+((j*7)%3+3)%3*.15),r>.5?'#2f8a5a':'#2f6d6a');}
  // castle + guards
  const cx=castleX(),cs=CS();
  [[-1,cx-280*cs],[1,cx+190*cs]].forEach(([sg,x],i)=>{if(x<-80||x>W+80)return;c.save();c.translate(x,GY-60*U);const k=U*.55;c.scale(k,k);OL=2.2/k;soldier(T+i,SC.soldiersHappy);c.restore();OL=2.2;});
  if(cx>-400*cs&&cx<W+300*cs){castle(cx,GY-58*U,cs);
    if(r>.05){c.save();c.globalAlpha=r;for(let i=0;i<14;i++){const fx_=cx+(-240+i*28)*cs,fy=GY-58*U-((i*53)%200+20)*cs;c.fillStyle=i%2?'#ff8fc7':'#ffd23f';c.beginPath();c.arc(fx_,fy,6*cs,0,7);c.fill();c.strokeStyle='#3ddc97';c.lineWidth=3*cs;c.beginPath();c.moveTo(fx_,fy+6*cs);c.quadraticCurveTo(fx_+8*cs,fy+30*cs,fx_,fy+50*cs);c.stroke();}c.restore();}
    if(SC.door>0){c.save();c.fillStyle=`rgba(255,240,180,${SC.door*.85})`;c.beginPath();c.ellipse(cx+25*cs,GY-58*U-50*cs,30*cs,52*cs,0,0,7);c.fill();c.restore();}
    if(SC.kingTop){c.save();c.translate(cx+30*cs,GY-58*U-330*cs+4*cs);const k=cs*.62;c.scale(k,k);OL=2.2/k;icekingP(T,{free:SC.kingFree});c.restore();OL=2.2;head('iceking',cx+30*cs,GY-58*U-330*cs+4*cs-240*cs*.62);
      if(!SC.kingFree){const p={x:cx+30*cs,y:GY-58*U-330*cs-110*cs};c.save();c.globalAlpha=.5+.3*Math.sin(T*4);c.strokeStyle='#c45cff';c.lineWidth=4*U;for(let i=0;i<3;i++){c.beginPath();c.arc(p.x,p.y,(20+i*12)*U+Math.sin(T*6+i)*3*U,0,7);c.stroke();}c.restore();}}}
  // ground
  const gy=x=>GY-64*U+Math.sin((x+cam.x)*.01/U)*14*U;
  c.beginPath();c.moveTo(0,H);for(let x=0;x<=W+16;x+=16)c.lineTo(x,gy(x));c.lineTo(W,H);c.closePath();c.fillStyle='#ffffff';c.fill();
  const sg=c.createLinearGradient(0,GY-60*U,0,H);sg.addColorStop(0,'rgba(150,190,240,0)');sg.addColorStop(1,'rgba(150,190,240,.5)');c.fillStyle=sg;c.fill();
  c.strokeStyle=mixc('#c76a9e','#3ddc97',r);c.lineWidth=3.5*U;c.beginPath();for(let x=0;x<=W+16;x+=16)c.lineTo(x,gy(x));c.stroke();
  if(r>.05){for(let i=0;i<24;i++){const x=((i*83-cam.x)%(W+40)+W+40)%(W+40)-20,y=gy(x)+8*U+(i%3)*8*U;c.globalAlpha=r;c.fillStyle=['#ff8fc7','#ffd23f','#b48cff'][i%3];for(let p=0;p<5;p++){c.beginPath();c.arc(x+Math.cos(p*1.26)*5*U,y+Math.sin(p*1.26)*5*U,3.4*U,0,7);c.fill();}c.fillStyle='#fff';c.beginPath();c.arc(x,y,2.4*U,0,7);c.fill();}c.globalAlpha=1;}}

function soldier(t,happy){/*guard*/S([[-16,-90],[16,-90],[20,-30],[-20,-30]],'#6f97df');limb([[-8,-32],[-10,0]],12,11,'#6f97df');limb([[8,-32],[10,0]],12,11,'#6f97df');
  limb([[-16,-84],[-36,-52]],10,9,'#6f97df');limb([[16,-84],[34,happy?-120:-56]],10,9,'#6f97df');
  c.save();c.translate(-38,-50);c.rotate(-.7+Math.sin(t*2)*.05);S([[-3,0],[3,0],[4,-50],[0,-58],[-4,-50]],'#dfe6f0',{sharp:1});limb([[-10,0],[10,0]],4,4,'#5a3a2a');c.restore();
  if(!happy)E(40,-56,16,14,'#cfd8e6');E(0,-112,18,20,'#9cbcef');[-1,1].forEach(sg=>S([[sg*6,-128],[sg*8,-168],[sg*18,-160],[sg*16,-126]],'#9cbcef'));
  S([[-20,-118],[-18,-134],[18,-134],[20,-118],[14,-100],[-14,-100]],'#20202e');E(0,-110,10,8,'#9cbcef',{ns:1});E(-4,-112,2.5,2.5,'#fff',{ns:1});E(4,-112,2.5,2.5,'#fff',{ns:1});
  if(happy){c.strokeStyle='#2a1840';c.lineWidth=2;c.beginPath();c.moveTo(-5,-104);c.quadraticCurveTo(0,-100,5,-104);c.stroke();}}

function iceSnow(dt){const r=SC.rt;for(const f of snowP){f.y+=dt*.06*f.s;if(f.y>1)f.y=0;const x=((f.x*W+Math.sin(T+f.y*9)*20*U)%W+W)%W,y=f.y*H;c.fillStyle=r>.5?`hsla(${(f.x*360)|0},90%,78%,.9)`:'rgba(255,255,255,.9)';c.beginPath();c.arc(x,y,(1.5+f.s*1.5)*U,0,7);c.fill();}}

function treeAt(x,y,k,i,r){c.save();c.translate(x,y);c.scale(k,k);OL=2.2/k;const sw=Math.sin(T*1.1+i)*.03;
  limb([[0,0],[-6,-180],[4,-300]],34,22,'#7a3a1c');c.rotate(sw);
  const g=r>.5?['#3fae4a','#5fc85a','#2f8a3a']:['#3f7a32','#5a8a3a','#2f5a26'];
  [[-60,-300,60],[50,-310,64],[0,-360,70],[-30,-250,50],[40,-250,52]].forEach(([cx,cy,rr],j)=>E(cx,cy,rr,rr*.85,g[j%3]));
  c.strokeStyle='rgba(20,60,20,.45)';c.lineWidth=3;for(let j=0;j<5;j++){c.beginPath();c.arc(-30+j*16,-300+((j*37)%40),14,0,4);c.stroke();}
  c.restore();OL=2.2;}
function vineHang(x1,x2,y,i){const sag=60*U+Math.sin(T*1.3+i)*10*U;c.strokeStyle='#2f6b22';c.lineWidth=5*U;c.beginPath();c.moveTo(x1,y);c.quadraticCurveTo((x1+x2)/2,y+sag*2,x2,y);c.stroke();
  for(let k=1;k<8;k++){const t=k/8,px=lerp(x1,x2,t),py=y+sag*2*2*t*(1-t)*1;c.fillStyle='#4aa83a';c.beginPath();c.ellipse(px,py+4*U,7*U,4*U,.6+Math.sin(T*2+k),0,7);c.fill();}}
function jungleScene(dt){const r=SC.rt;
  const g=c.createLinearGradient(0,0,0,GY);g.addColorStop(0,mixc('#6f8a5a','#6fc8ff',r));g.addColorStop(.6,mixc('#a8b878','#c8f0ff',r));g.addColorStop(1,mixc('#c8d090','#f4ffd0',r));c.fillStyle=g;c.fillRect(0,0,W,H);
  if(r>.05){glow('#fff2a0',60,()=>{c.globalAlpha=r;c.fillStyle='#fff6c0';c.beginPath();c.arc(W*.82,H*.14,40*U,0,7);c.fill();c.globalAlpha=1;});}
  mountainsL(GY-300*U,200*U,mixc('#6a8a7a','#7fb0c8',r),.06,2,0,r);
  // waterfall cliff
  const wx=W*1.4-cam.x*.25;if(wx>-200*U&&wx<W+200*U){c.save();c.translate(wx,GY-120*U);S([[-110*U,0],[-90*U,-280*U],[-30*U,-300*U],[40*U,-290*U],[90*U,-260*U],[110*U,0]],mixc('#6a6a5a','#7a8a7a',r));
    const wg=c.createLinearGradient(0,-280*U,0,0);wg.addColorStop(0,'#bfe8ff');wg.addColorStop(1,'#e8f8ff');c.fillStyle=wg;c.fillRect(-20*U,-280*U,40*U,280*U);c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=3*U;for(let k=0;k<5;k++){const yy=((T*180+k*60)%280)*U-280*U;c.beginPath();c.moveTo(-16*U+k*8*U,yy);c.lineTo(-16*U+k*8*U,yy+40*U);c.stroke();}
    for(let k=0;k<6;k++){c.fillStyle='rgba(255,255,255,.7)';c.beginPath();c.arc((k-2.5)*12*U,Math.sin(T*6+k)*4*U,(10+k%3*4)*U,0,7);c.fill();}c.restore();}
  // far canopy
  for(let i=-1;i<W/(90*U)+2;i++){const x=i*90*U-((cam.x*.2)%(90*U));E(x,GY-230*U+Math.sin(i*2.1)*20*U,70*U,50*U,mixc('#4a6a3a','#3f9a5a',r),{ns:1});}
  // trees + vines
  const sp=230*U;const tx=[];for(let i=-1;i<W/sp+2;i++){const x=i*sp-((cam.x*.55)%sp),j=Math.round((x+cam.x*.55)/sp);tx.push([x,j]);}
  tx.forEach(([x,j])=>treeAt(x,GY-40*U,U*.9*(.9+((j%3+3)%3)*.08),j,r));
  for(let k=0;k<tx.length-1;k++)vineHang(tx[k][0]+20*U,tx[k+1][0]-20*U,GY-300*U,k);
  // ground
  c.beginPath();c.moveTo(0,H);for(let x=0;x<=W+12;x+=12)c.lineTo(x,GY-50*U+((Math.floor((x+cam.x)/12))%2?-10*U:0)+Math.sin((x+cam.x)*.01)*6*U);c.lineTo(W,H);c.closePath();const gg=c.createLinearGradient(0,GY-60*U,0,H);gg.addColorStop(0,mixc('#5a8a3a','#5ccc5a',r));gg.addColorStop(1,mixc('#3a6a2a','#3a9a3a',r));c.fillStyle=gg;c.fill();
  for(let i=0;i<20;i++){const x=((i*97-cam.x)%(W+60)+W+60)%(W+60)-30;E(x,GY-34*U+(i%3)*12*U,26*U,16*U,mixc('#4a7a32','#4ab84a',r),{lw:.8});
    if(r>.05){c.globalAlpha=r;c.fillStyle=['#ff6fa8','#ffd23f','#ff9a3c'][i%3];for(let p=0;p<5;p++){c.beginPath();c.arc(x+12*U+Math.cos(p*1.26)*5*U,GY-48*U+Math.sin(p*1.26)*5*U,3.4*U,0,7);c.fill();}c.globalAlpha=1;}}
  // fireflies / butterflies
  for(let i=0;i<14;i++){const x=(i*137+Math.sin(T*.7+i)*60*U+T*20)%W,y=H*.35+((i*61)%(H*.4))+Math.sin(T*2+i)*12*U;
    if(r>.5){c.fillStyle=['#ff8fc7','#ffd23f','#7fd0ff'][i%3];c.save();c.translate(x,y);c.scale(Math.abs(Math.sin(T*10+i)),1);c.beginPath();c.ellipse(-5*U,0,5*U,7*U,0,0,7);c.ellipse(5*U,0,5*U,7*U,0,0,7);c.fill();c.restore();}
    else{c.fillStyle=`rgba(200,255,120,${.4+.4*Math.sin(T*4+i)})`;c.beginPath();c.arc(x,y,2.5*U,0,7);c.fill();}}}
function jungleFog(){const bad=1-SC.rt;if(bad<.02)return;for(let i=0;i<8;i++){const x=((i*W*.31+T*(12+i*4))%(W+400))-200,y=H*(.3+((i*.17)%.55)),rr=(150+(i%3)*60)*U,g=c.createRadialGradient(x,y,0,x,y,rr);g.addColorStop(0,`rgba(170,120,200,${.28*bad})`);g.addColorStop(.5,`rgba(150,220,80,${.18*bad})`);g.addColorStop(1,'rgba(150,220,80,0)');c.fillStyle=g;c.fillRect(x-rr,y-rr,rr*2,rr*2);}}

function grave(x,y,k,r){c.save();c.translate(x,y);c.scale(k,k);OL=2.2/k;S([[-26,0],[-26,-50],[-14,-70],[14,-70],[26,-50],[26,0]],'#9a98a6',{sharp:0});S([[-14,-70],[14,-70],[26,-50],[10,-58],[-6,-62]],'#d02a3a',{ns:1});
  c.font="800 18px 'Baloo 2',sans-serif";c.textAlign='center';c.fillStyle='#3a3048';c.fillText('RIP',0,-30);
  if(r>.05){c.globalAlpha=r;[[-20,0],[0,4],[20,0]].forEach(([fx,fy],i)=>{c.fillStyle=['#ff8fc7','#ffd23f','#b48cff'][i];c.beginPath();c.arc(fx,fy-6,6,0,7);c.fill();});c.globalAlpha=1;}c.restore();OL=2.2;}
function coffin(x,y,k,lid){c.save();c.translate(x,y);c.scale(k,k);OL=2.2/k;S([[-30,0],[-40,-60],[-24,-130],[24,-130],[40,-60],[30,0]],'#5a3a2a',{sharp:1});
  c.save();c.translate(-30,0);c.rotate(-lid*1.1);c.translate(30,0);S([[-30,0],[-40,-60],[-24,-130],[24,-130],[40,-60],[30,0]],'#d8b080',{sharp:1});S([[-40,-60],[-24,-130],[0,-130],[-30,-50]],'#d02a3a',{ns:1,sharp:1});
  c.font="800 20px 'Baloo 2',sans-serif";c.textAlign='center';c.fillStyle='#3a2a20';c.fillText('RIP',2,-70);c.restore();c.restore();OL=2.2;}
function zombieScene(dt){const r=SC.rt,dark=1-r;
  const g=c.createLinearGradient(0,0,0,GY);g.addColorStop(0,mixc('#2a1a5a','#ff9ec7',r));g.addColorStop(.6,mixc('#3a4ab0','#ffc8a0',r));g.addColorStop(1,mixc('#5a6ac8','#ffe8b8',r));c.fillStyle=g;c.fillRect(0,0,W,H);
  for(let i=0;i<60;i++){c.fillStyle=`rgba(255,255,255,${(.3+.6*Math.abs(Math.sin(T*2+i)))*dark})`;c.beginPath();c.arc((i*173)%W,(i*71)%(H*.45),1.4*U,0,7);c.fill();}
  glow(r>.5?'#ffe8a0':'#e8e0ff',50,()=>{c.fillStyle=r>.5?'#fff0b0':'#f4f0ff';c.beginPath();c.arc(W*.18,H*.16,40*U,0,7);c.fill();});
  c.fillStyle=`rgba(30,20,50,${.8*dark})`;const cx=((T*14)%(W+300))-150;[0,40,80].forEach((d,i)=>{c.beginPath();c.ellipse(cx+d*U,H*.17+i*6*U,60*U,22*U,0,0,7);c.fill();});
  mountainsL(GY-280*U,180*U,mixc('#2a2050','#b07ab0',r),.06,3,0,r);
  // spooky far castle silhouette
  const fx=W*.7-cam.x*.06;c.fillStyle=mixc('#1e1840','#a070a0',r);c.fillRect(fx,GY-330*U,24*U,90*U);c.fillRect(fx+30*U,GY-360*U,20*U,120*U);c.beginPath();c.moveTo(fx-4*U,GY-330*U);c.lineTo(fx+12*U,GY-360*U);c.lineTo(fx+28*U,GY-330*U);c.fill();
  // brown hills
  [[-.1,.0],[1.05,.6],[2.1,.3],[3.1,.9]].forEach(([wx,s],i)=>{const x=W*wx-cam.x*.35;c.beginPath();c.ellipse(x,GY-20*U,300*U,(220+s*60)*U,0,Math.PI,0);fill(mixc('#8a4526','#9a6a3a',r),x-300*U,GY-260*U,x+300*U,GY,{});
    c.strokeStyle='rgba(60,25,10,.35)';c.lineWidth=3*U;for(let k=0;k<10;k++){c.beginPath();c.moveTo(x-200*U+k*40*U,GY-120*U+Math.sin(k)*40*U);c.lineTo(x-170*U+k*40*U,GY-60*U);c.stroke();}
    grave(x+(i%2?120:-120)*U,GY-150*U-s*40*U,U*.6,r);});
  // bats
  for(let i=0;i<4;i++){const bx=((T*60*(1+i*.3)+i*300)%(W+200))-100,by=H*(.2+i*.07)+Math.sin(T*3+i)*20*U;c.save();c.translate(bx,by);c.scale(U*.35,U*.35);OL=2.2/(U*.35);c.globalAlpha=.85*dark+.15;batP(T*1.5+i,{});c.restore();OL=2.2;}
  // obelisk (segment 3)
  const ox=W*2.86-cam.x*.85;if(ox>-100*U&&ox<W+100*U){c.save();c.translate(ox,GY-50*U);c.scale(U,U);OL=2.2/U;S([[-40,0],[-44,-280],[-22,-350],[22,-350],[44,-280],[40,0]],'#8a8896',{lx:.3});S([[-22,-350],[22,-350],[36,-300],[0,-320],[-30,-300]],'#d02a3a',{ns:1});c.font="800 30px 'Baloo 2',sans-serif";c.textAlign='center';c.fillStyle='#3a3048';c.fillText('RIP',0,-200);c.restore();OL=2.2;}
  // dead trees
  for(let i=0;i<3;i++){const x=W*(.1+i*1.1)-cam.x*.7;c.save();c.translate(x,GY-50*U);c.rotate(Math.sin(T+i)*.02);c.strokeStyle=mixc('#2a1a2a','#5a4a3a',r);c.lineCap='round';c.lineWidth=10*U;c.beginPath();c.moveTo(0,0);c.lineTo(0,-180*U);c.moveTo(0,-100*U);c.lineTo(-50*U,-150*U);c.moveTo(0,-130*U);c.lineTo(46*U,-180*U);c.moveTo(-50*U,-150*U);c.lineTo(-70*U,-140*U);c.stroke();c.restore();}
  // ground + path
  c.beginPath();c.moveTo(0,H);for(let x=0;x<=W+16;x+=16)c.lineTo(x,GY-56*U+Math.sin((x+cam.x)*.008)*10*U);c.lineTo(W,H);c.closePath();c.fillStyle=mixc('#7a3e22','#7a9a4a',r);c.fill();
  c.fillStyle=mixc('#efe6da','#fff6e0',r);c.beginPath();c.ellipse(W/2,GY-4*U,W*.55,26*U,0,0,7);c.fill();
  // graves/coffins/props at world positions
  for(const s of SC.spots){const x=s.wx-cam.x;if(x<-80*U||x>W+80*U)continue;if(s.type==='coffin')coffin(x,GY-40*U,U*.9,SC.lids[s.id]||0);else grave(x,GY-40*U,U*1.05,r);}
  const chx=W*1.15-cam.x;if(chx>-60&&chx<W+60){c.save();c.translate(chx,GY-40*U);c.scale(U,U);OL=2.2/U;S([[-30,0],[-30,-34],[30,-34],[30,0]],'#b07a3a',{sharp:1});S([[-32,-34],[-28,-52],[28,-52],[32,-34]],'#c88a4a',{sharp:1});E(0,-34,5,6,'#ffd23f',{lw:.6});c.restore();OL=2.2;}
  const cgx=W*1.92-cam.x;if(cgx>-60&&cgx<W+60){c.save();c.translate(cgx,GY-40*U);c.strokeStyle='#2a1840';c.lineWidth=4*U;c.beginPath();c.arc(0,0,40*U,Math.PI,0);c.stroke();for(let k=-3;k<=3;k++){c.beginPath();c.moveTo(k*11*U,0);c.lineTo(k*11*U,-Math.sqrt(Math.max(0,1600-(k*11)**2))*U);c.stroke();}c.restore();}
  // ground mist
  for(let i=0;i<6;i++){const x=((i*W*.3+T*20)%(W+300))-150;c.fillStyle=`rgba(180,255,200,${.12*dark})`;c.beginPath();c.ellipse(x,GY-20*U,160*U,30*U,0,0,7);c.fill();}}
function zombieDark(){const d=(1-SC.rt)*(SC.catVision?.35:1);if(d<.02)return;const g=c.createRadialGradient(W/2,H*.55,H*.15,W/2,H*.55,H*.85);g.addColorStop(0,`rgba(30,0,50,${.1*d})`);g.addColorStop(1,`rgba(15,0,30,${.6*d})`);c.fillStyle=g;c.fillRect(0,0,W,H);}

function rays(col,alpha){c.save();c.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const x=W*(.1+i*.22)+Math.sin(T*.3+i)*30*U,w=(40+i%3*30)*U;const g=c.createLinearGradient(x,0,x+W*.15,H);g.addColorStop(0,`rgba(${col},${alpha*(.6+.4*Math.sin(T*.7+i))})`);g.addColorStop(1,`rgba(${col},0)`);c.fillStyle=g;c.beginPath();c.moveTo(x,0);c.lineTo(x+w,0);c.lineTo(x+w+W*.25,H);c.lineTo(x+W*.25,H);c.closePath();c.fill();}c.restore();}
function frameFG(world){const r=SC.rt;c.save();
  if(world==='jungle'){[[0,0,1],[W,0,-1]].forEach(([x,y,sg],k)=>{for(let i=0;i<4;i++){c.save();c.translate(x,y+i*40*U);c.rotate(sg*(.5+i*.35)+Math.sin(T*1.2+i+k)*.06);c.scale(sg,1);S([[0,0],[90*U,-12*U],[170*U,10*U],[90*U,26*U]],mixc('#2f6b22','#3fae4a',r),{lw:1});ln([[0,4*U],[160*U,10*U]],'rgba(20,60,10,.5)',2*U);c.restore();}});}
  if(world==='ice'){for(let i=0;i<Math.ceil(W/(26*U));i++){const len=(16+((i*37)%30))*U*(1-r*.7);S([[i*26*U,-2],[i*26*U+16*U,-2],[i*26*U+8*U,len]],'#e6f6ff',{sharp:1,lw:.8});}}
  if(world==='zombie'||world==='crypt'){c.globalAlpha=1-r*.8;[[0,1],[W,-1]].forEach(([x,sg])=>{c.save();c.translate(x,0);c.scale(sg,1);c.strokeStyle='rgba(230,230,240,.55)';c.lineWidth=1.5*U;for(let k=0;k<6;k++){c.beginPath();c.moveTo(0,k*18*U);c.lineTo(110*U-k*10*U,0);c.stroke();}for(let k=1;k<5;k++){c.beginPath();c.moveTo(0,k*26*U);c.quadraticCurveTo(k*14*U,k*14*U,k*26*U,0);c.stroke();}c.restore();});}
  c.restore();}
function river(){const y=GY-46*U;const g=c.createLinearGradient(0,y-100*U,0,y+50*U);g.addColorStop(0,'#6fc4ec');g.addColorStop(1,'#2a6aa8');c.fillStyle=g;c.fillRect(0,y-100*U,W,170*U);
  c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=2*U;for(let i=0;i<14;i++){const x=((i*137+T*60)%(W+80))-40,yy=y-84*U+(i%6)*22*U;c.beginPath();c.moveTo(x,yy);c.quadraticCurveTo(x+14*U,yy-4*U,x+28*U,yy);c.stroke();}}
function chasm(){const y=GY-60*U;c.fillStyle='#14204a';c.beginPath();c.moveTo(W*.3,y-20*U);c.lineTo(W,y-20*U);c.lineTo(W,H);c.lineTo(W*.3,H);c.closePath();c.fill();const g=c.createLinearGradient(0,y,0,H);g.addColorStop(0,'rgba(120,180,255,.3)');g.addColorStop(1,'rgba(0,0,40,0)');c.fillStyle=g;c.fillRect(W*.3,y,W,H);
  for(let i=0;i<20;i++){c.fillStyle=`rgba(180,220,255,${.3+.3*Math.sin(T*2+i)})`;c.beginPath();c.arc(W*.3+((i*97)%(W*.7)),y+((i*53)%(H-y)),2*U,0,7);c.fill();}}
function cryptScene(){const r=SC.rt;const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,mixc('#1a1426','#5a4a6a',r));g.addColorStop(1,mixc('#2a2236','#8a7a8a',r));c.fillStyle=g;c.fillRect(0,0,W,H);
  const aw=180*U;for(let i=-1;i<W/aw+1;i++){const x=i*aw-((cam.x*.5)%aw);c.fillStyle=mixc('#2e2640','#6a5a7a',r);c.fillRect(x,0,30*U,GY);c.fillStyle=mixc('#3a3250','#7a6a8a',r);c.beginPath();c.arc(x+aw/2+15*U,GY*.35,aw/2,Math.PI,0);c.lineTo(x+aw+15*U,GY);c.lineTo(x+15*U,GY);c.fill();
    c.fillStyle=mixc('#120e1c','#3a3048',r);c.beginPath();c.arc(x+aw/2+15*U,GY*.4,aw/2-26*U,Math.PI,0);c.lineTo(x+aw-11*U,GY);c.lineTo(x+41*U,GY);c.fill();
    const tx=x+15*U,ty=GY*.45;c.fillStyle='#5a3a2a';c.fillRect(tx-4*U,ty,8*U,26*U);glow('#ffb040',30,()=>{c.fillStyle=`rgba(255,${180+Math.sin(T*20+i)*40|0},60,.95)`;c.beginPath();c.ellipse(tx,ty-6*U+Math.sin(T*15+i)*2*U,7*U,13*U,0,0,7);c.fill();});}
  c.fillStyle=mixc('#3a3048','#7a7a6a',r);c.fillRect(0,GY-40*U,W,H);c.strokeStyle='rgba(0,0,0,.3)';c.lineWidth=2*U;for(let i=0;i<12;i++){c.beginPath();c.moveTo(i*80*U-(cam.x%(80*U)),GY-40*U);c.lineTo(i*80*U-(cam.x%(80*U))-20*U,H);c.stroke();}}
const voidDust=Array.from({length:120},()=>({a:Math.random()*6.28,r:Math.random(),s:Math.random()}));
function titanScene(){const r=SC.rt;const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,mixc('#08041a','#2a1a6a',r));g.addColorStop(.6,mixc('#1a0a3a','#8a3ac8',r));g.addColorStop(1,mixc('#3a0a3a','#ff9ac8',r));c.fillStyle=g;c.fillRect(0,0,W,H);
  for(const d of voidDust){d.a+=.002*(1+d.s);const x=W/2+Math.cos(d.a)*d.r*W*.8,y=H*.45+Math.sin(d.a)*d.r*H*.5;c.fillStyle=`hsla(${(d.r*360+T*20)%360|0},80%,75%,${.3+.5*Math.sin(T*2+d.s*9)})`;c.beginPath();c.arc(x,y,(1+d.s*2)*U,0,7);c.fill();}
  c.save();c.globalCompositeOperation='lighter';[['#ff40a0',.2,.25],['#40a0ff',.8,.3],['#a040ff',.5,.15]].forEach(([col,fx,fy],i)=>{const x=W*fx+Math.sin(T*.2+i)*40*U,y=H*fy,rr=200*U,gg=c.createRadialGradient(x,y,0,x,y,rr);gg.addColorStop(0,col+'55');gg.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=gg;c.fillRect(x-rr,y-rr,rr*2,rr*2);});c.restore();
  // floating rock arena
  c.save();c.translate(W/2,GY+6*U);S([[-W*.6,-30*U],[-W*.4,-50*U],[W*.4,-50*U],[W*.6,-30*U],[W*.4,60*U],[0,140*U],[-W*.4,60*U]],mixc('#3a2a5a','#6a5a8a',r),{lw:1});c.restore();}
