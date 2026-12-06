/* ===================== mechanics ===================== */
/* Each mechanic returns an object G with: label|boss, goal, update(dt), draw(), down/move/up, hint(), bot(dt), blast() (Akita special) */
const LANES=[.24,.5,.76];
function laneX(i){return W*LANES[i];}
function moveLane(x){const i=x<W/2?Math.max(0,HA.lane-1):Math.min(2,HA.lane+1);if(i!==HA.lane){HA.lane=i;sfx('whoosh');}}
function heroLaneUpdate(dt){HA.x=lerp(HA.x,LANES[HA.lane],Math.min(1,dt*14));}
function txt(t,x,y,size,col){c.font=`800 ${Math.round(size*U)}px 'Baloo 2',sans-serif`;c.textAlign='center';c.lineWidth=5*U;c.strokeStyle='#2a1840';c.strokeText(t,x,y);c.fillStyle=col||'#fff';c.fillText(t,x,y);}
function warnLane(i,a){c.save();c.globalAlpha=a;const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(255,40,60,0)');g.addColorStop(1,'rgba(255,40,60,.5)');c.fillStyle=g;c.fillRect(laneX(i)-W*.13,0,W*.26,H);c.restore();}

/* ---------- 1. tap threats ---------- */
function mTap(p){const skin=p.skin;return {label:p.label,goal:p.goal,fumble:1,
  update(dt){if(!G.done){G.next=(G.next??.5)-dt;if(G.next<=0&&G.objs.filter(o=>!o.dead).length<p.max){G.next=rand(.75,1.25)*p.every;spawn();}}
    const hp=heroPos();for(const o of G.objs){if(o.dead)continue;o.p+=dt*o.sp;const t=Math.min(1,o.p);o.x=lerp(o.sx,hp.x,t)+(o.zig?Math.sin(T*7+o.seed)*60*U*(1-t):Math.sin(T*3+o.seed)*10*U);o.y=lerp(o.sy,hp.y,t);if(o.p>=1){o.dead=true;damage(o.x,o.y);}}
    G.objs=G.objs.filter(o=>!o.dead);},
  down(x,y){const o=tapObjs(x,y);if(!o){miss(x,y);return;}zap(o.x,o.y);o.hp--;if(o.hp>0){o.sp*=.6;o.p=Math.max(0,o.p-.12);burst(o.x,o.y,8,['#fff'],140,.4);sfx('hit');return;}o.dead=true;burst(o.x,o.y,16,skin.cols,200,.6,150,true);score(o.x,o.y);},
  draw(){for(const o of G.objs)skin.draw(o);},
  blast(){for(const o of G.objs){if(o.dead)continue;o.dead=true;burst(o.x,o.y,14,skin.cols,200,.6,150,true);score(o.x,o.y);if(G.done)break;}},
  hint(){const o=G.objs.find(o=>onScr(o));return o&&{x:o.x,y:o.y};},
  bot(dt){G.bt=(G.bt||0)-dt;if(G.bt<=0){const o=G.objs.filter(o=>onScr(o)).sort((a,b)=>b.p-a.p)[0];if(o){G.down(o.x,o.y);G.bt=.22;}}}};
  function spawn(){const side=Math.random();const sx=side<.35?-30:side<.7?W+30:rand(W*.25,W*.95),sy=side<.7?rand(H*.2,H*.65):-30;const big=Math.random()<p.big;
    G.objs.push({sx,sy,x:sx,y:sy,p:0,sp:rand(.85,1.15)*p.speed*(big?.75:1),tap:1,r:(big?60:46)*U,hp:big?2:1,big,zig:Math.random()<p.zig,seed:Math.random()*9});}}
const onScr=o=>o.x>10&&o.x<W-10&&o.y>10&&o.y<H-10;
const SKIN_TAP={
  vine:{cols:['#3f8a3a','#7dc96b','#c9f59a'],draw(o){c.save();c.lineCap='round';c.beginPath();c.moveTo(o.sx,o.sy);for(let i=1;i<=14;i++){const t=i/14;c.lineTo(lerp(o.sx,o.x,t)+Math.sin(t*9+T*4+o.seed)*14*U*(1-t*.3),lerp(o.sy,o.y,t)+Math.cos(t*7+T*3)*10*U);}
    c.strokeStyle='#1e4a16';c.lineWidth=(o.big?15:11)*U;c.stroke();c.strokeStyle='#3f8a2a';c.lineWidth=(o.big?10:7)*U;c.stroke();c.translate(o.x,o.y);const k=U*(o.big?1.4:1);c.scale(k,k);OL=2.2/k;S([[-16,0],[-8,-18],[0,-10],[8,-18],[16,0],[0,14]],o.hp>1?'#c02a6a':'#8b2fb0');glow('#ffe040',8,()=>{E(-6,-2,3,3,'#ffe066',{ns:1});E(6,-2,3,3,'#ffe066',{ns:1});});c.restore();OL=2.2;}},
  snow:{cols:['#ffffff','#bfe6ff','#7dff9a'],draw(o){c.save();c.translate(o.x,o.y);c.rotate(T*3+o.seed);const r=(o.big?30:20)*U;OL=2;E(0,0,r,r,o.hp>1?'#dfefff':'#ffffff',{ao:1});c.strokeStyle='#9fc8ec';c.lineWidth=2*U;c.beginPath();c.arc(0,0,r*.6,.4,2);c.stroke();if(o.hp>1){c.strokeStyle='#6a9ad0';c.beginPath();c.moveTo(-r*.5,-r*.2);c.lineTo(r*.3,r*.4);c.stroke();}c.restore();}},
  bat:{cols:['#5e4a5e','#ff4060','#fff'],draw(o){c.save();c.translate(o.x,o.y);const k=U*(o.big?.55:.4);c.scale(k,k);OL=2.2/k;batP(T*1.6+o.seed,{});c.fillStyle='#ff3050';c.beginPath();c.arc(-9,-6,3,0,7);c.arc(9,-6,3,0,7);c.fill();c.restore();OL=2.2;}}};

/* ---------- 2. reveal (swipe + tap, hazards) ---------- */
function mReveal(p){const skin=p.skin,items=[];
  return {label:p.label,goal:p.goal,
    init(){const n=p.goal+p.haz;const cols=wide?4:3,rows=Math.ceil(n/cols);let k=0;const slots=[];for(let r=0;r<rows;r++)for(let q=0;q<cols;q++)slots.push([q,r]);slots.sort(()=>Math.random()-.5);
      for(let i=0;i<n;i++){const [q,r]=slots[i];const x=W*(.3+.62*(q+.5)/cols)+rand(-16,16)*U,y=H*(.22+.56*(r+.5)/rows)+rand(-12,12)*U;items.push({x,y,hp:1,got:0,haz:i>=p.goal,blobs:Array.from({length:6},()=>[rand(-44,44)*U,rand(-32,32)*U,rand(36,56)*U])});}G.lx=null;},
    update(dt){for(const s of items)if(!s.got&&s.hp<1)s.hp=Math.min(1,s.hp+dt*p.regrow);},
    move(x,y){if(!P.down)return;if(G.lx!=null){const d=Math.hypot(x-G.lx,y-G.ly);for(const s of items){if(s.got)continue;if(Math.hypot(x-s.x,y-s.y)<85*U){s.hp=Math.max(0,s.hp-d/(p.tough*U));if(Math.random()<.25)fx.push({x,y,vx:rand(-60,60),vy:rand(-60,60),l:.5,L:.5,col:skin.dust,r:5*U,g:0});}}}G.lx=x;G.ly=y;},
    down(x,y){G.lx=x;G.ly=y;for(const s of items){if(s.got||s.hp>=.35||Math.hypot(x-s.x,y-s.y)>48*U)continue;
      if(s.haz){s.got=1;damage(s.x,s.y);burst(s.x,s.y,14,['#a040c0','#ff4060'],180,.6);return;}
      s.got=1;zap(s.x,s.y);sfx('good');burst(s.x,s.y,20,skin.cols,220,.8,120,true);if(skin.got)skin.got(s);score(s.x,s.y);return;}},
    up(){G.lx=null;},
    draw(){for(const s of items){if(s.got&&!s.haz)continue;if(s.got&&s.haz)continue;const rv=s.hp<.35;skin.item(s,rv);skin.cover(s);}},
    blast(){for(const s of items){if(!s.got)s.hp=0;}word(W/2,H*.4,'Whoosh!','#bff4ff');},
    hint(){const s=items.find(s=>!s.got&&!s.haz);if(!s)return null;return s.hp<.35?{x:s.x,y:s.y}:{x:s.x+Math.sin(T*3)*50*U,y:s.y,swipe:1};},
    bot(dt){const s=items.find(s=>!s.got&&!s.haz);if(!s)return;if(s.hp>=.35){P.down=true;G.move(s.x+Math.sin(T*25)*60*U,s.y+Math.cos(T*19)*20*U);}else{P.down=false;G.up();G.down(s.x,s.y);}}};}
const SKIN_REVEAL={
  fog:{cols:['#fff2a8','#ffd23f','#7dff9a'],dust:'rgba(220,255,180,.8)',item(s,rv){if(s.haz){c.save();c.translate(s.x,s.y);c.scale(U,U);OL=2.2/U;limb([[0,14],[0,-2]],12,10,'#f4ead0');E(0,-8,22,14,'#b02aa0',{ao:1});[[-8,-12],[6,-10],[0,-16]].forEach(([a,b])=>E(a,b,3,3,'#ffe0ff',{ns:1}));c.restore();OL=2.2;}
      else{c.save();c.translate(s.x,s.y);glow('#ffe066',rv?30:6,()=>star(0,0,(rv?18:12)*U,rv?'#fff2a0':'rgba(255,240,160,.5)'));c.restore();}},
    cover(s){for(const [bx,by,br] of s.blobs){const x=s.x+bx+Math.sin(T+bx)*6*U,y=s.y+by;c.fillStyle=`rgba(160,110,190,${.82*s.hp})`;c.beginPath();c.arc(x,y,br,0,7);c.fill();c.fillStyle=`rgba(190,230,120,${.35*s.hp})`;c.beginPath();c.arc(x-8*U,y-8*U,br*.6,0,7);c.fill();}},
    got(s){}},
  ice:{cols:['#ffffff','#7dff9a','#bfe6ff'],dust:'rgba(230,245,255,.9)',item(s,rv){c.save();c.translate(s.x,s.y+50*U);if(s.haz){c.scale(U,U);OL=2.2/U;S([[-26,0],[-30,-60],[0,-80],[30,-60],[26,0]],'#4a8ad8',{sharp:1});txt('!',0,-28,28,'#ff4060');}else{pup('vil',0,0,U*.6,{col:s.col||(s.col=pick(['#e07a3a','#3aa0e0','#c050c0','#40b070'])),nohead:1});}c.restore();OL=2.2;},
    cover(s){c.save();c.globalAlpha=.9*s.hp;c.fillStyle='#cfe8ff';c.strokeStyle='#ffffff';c.lineWidth=3*U;c.beginPath();c.moveTo(s.x-50*U,s.y+54*U);c.lineTo(s.x-44*U,s.y-40*U);c.lineTo(s.x,s.y-60*U);c.lineTo(s.x+44*U,s.y-40*U);c.lineTo(s.x+50*U,s.y+54*U);c.closePath();c.fill();c.stroke();c.strokeStyle='rgba(255,255,255,.8)';c.beginPath();c.moveTo(s.x-30*U,s.y-30*U);c.lineTo(s.x-10*U,s.y+20*U);c.stroke();c.restore();},
    got(s){people.push({x:s.x,y:s.y+50*U,l:1.8,col:s.col});}},
  web:{cols:['#ffd23f','#fff2a8','#ffffff'],dust:'rgba(240,240,250,.8)',item(s,rv){c.save();c.translate(s.x,s.y);if(s.haz){c.scale(U*1.1,U*1.1);OL=2.2/U;spiderP(T,{});}else{glow('#ffd23f',rv?24:4,()=>{c.scale(U,U);OL=2.2/U;E(-10,0,10,10,'#ffd23f');limb([[0,0],[26,0]],6,6,'#ffd23f');limb([[18,0],[18,8]],5,5,'#ffd23f');});}c.restore();OL=2.2;},
    cover(s){c.save();c.globalAlpha=.85*s.hp;c.strokeStyle='#f0f0f8';c.lineWidth=1.6*U;for(let k=0;k<8;k++){const a=k/8*6.283;c.beginPath();c.moveTo(s.x,s.y);c.lineTo(s.x+Math.cos(a)*60*U,s.y+Math.sin(a)*50*U);c.stroke();}for(let r=1;r<5;r++){c.beginPath();for(let k=0;k<=8;k++){const a=k/8*6.283;c.lineTo(s.x+Math.cos(a)*r*14*U,s.y+Math.sin(a)*r*12*U);}c.stroke();}c.fillStyle='rgba(220,220,235,.35)';c.beginPath();c.ellipse(s.x,s.y,58*U,48*U,0,0,7);c.fill();c.restore();}}};

/* ---------- 3. order (numbered, timed) ---------- */
function mOrder(p){const n=p.n,pos=[];let nxt=0,tm=p.time;const wolves=[];
  return {label:p.label,goal:n,
    init(){const cols=wide?4:3;for(let i=0;i<n;i++){let x,y,ok=false,tries=0;while(!ok&&tries<80){tries++;x=W*rand(.36,.92);y=p.river?GY-46*U+rand(-24,30)*U-(i%2)*0:H*rand(.32,.78);ok=pos.every(q=>Math.hypot(q.x-x,q.y-y)>78*U);}
      if(p.river){const h=n/2,col=Math.floor(i/2);x=W*(wide?.36:.44)+W*(wide?.56:.48)*(col/(h-1))+(i%2?16:-16)*U*(wide?2:1);y=GY-28*U-(i%2)*78*U;}pos.push({x,y,n:i+1,lit:0,sh:0,sink:0});}
      if(p.river){const ns=pos.map(q=>q.n).sort(()=>Math.random()-.5);pos.forEach((q,i)=>q.n=ns[i]);pos.sort((a,b)=>a.n-b.n);}},
    update(dt){for(const s of pos)s.sh=Math.max(0,s.sh-dt*3);if(!G.done){tm-=dt;if(tm<=0){tm=p.time;damage(pos[nxt].x,pos[nxt].y);pos[nxt].sh=1;}}
      if(p.wolves&&!G.done){G.wt=(G.wt??2)-dt;if(G.wt<=0){G.wt=rand(2.6,3.8);wolves.push({x:W+60*U,dir:-1,sp:p.wolfSp*U,sc:0});}}
      const hx=W*HA.x;for(const w of wolves){w.x+=w.dir*w.sp*dt*(w.sc?1.8:1);if(!w.sc&&w.x<hx+60*U){w.sc=1;w.dir=1;damage(hx,GY-120*U);}}for(let i=wolves.length-1;i>=0;i--)if(wolves[i].dir>0&&wolves[i].x>W+120*U)wolves.splice(i,1);},
    down(x,y){for(const w of wolves)if(!w.sc&&Math.hypot(x-w.x,y-(GY-60*U))<70*U){w.sc=1;w.dir=1;zap(w.x,GY-60*U);sfx('poof');word(w.x,GY-120*U,'Shoo!','#fff');return;}
      for(const s of pos){if(s.lit)continue;if(Math.hypot(x-s.x,y-s.y)<42*U){if(s.n===nxt+1){s.lit=1;nxt++;tm=p.time;zap(s.x,s.y);sfx('gem',70+nxt*2);burst(s.x,s.y,14,['#ffd23f','#fff'],180,.7,120,true);score(s.x,s.y,nxt===n);}else{s.sh=1;damage(s.x,s.y,1);}return;}}miss(x,y);},
    draw(){c.strokeStyle='rgba(255,230,140,.7)';c.lineWidth=5*U;c.setLineDash([8*U,10*U]);c.beginPath();for(let i=0;i<nxt;i++){const s=pos[i];i?c.lineTo(s.x,s.y):c.moveTo(s.x,s.y);}c.stroke();c.setLineDash([]);
      for(const s of pos){const isN=s.n===nxt+1;c.save();c.translate(s.x+Math.sin(T*40)*4*U*s.sh,s.y);c.scale(U,U);OL=2.2/U;glow(s.lit?'#ffd23f':isN?'#9ff0ff':'#000',s.lit?24:isN?16:0,()=>S([[-32,8],[-28,-14],[0,-24],[28,-14],[32,8],[0,18]],s.lit?'#ffe27a':p.river?'#d8d2c4':'#d8d4e4',{ao:1}));
        txt(s.n,0,9,30/U,s.lit?'#ffe27a':'#ffffff');c.restore();OL=2.2;}
      const s=pos[nxt];if(s&&!G.done){c.save();c.strokeStyle=tm<1.5?'#ff4060':'#9ff0ff';c.lineWidth=5*U;c.beginPath();c.arc(s.x,s.y,40*U,-Math.PI/2,-Math.PI/2+6.283*(tm/p.time));c.stroke();c.restore();}
      for(const w of wolves){c.save();c.translate(w.x,GY-6*U);c.scale(-w.dir*U*.85,U*.85);OL=2.2/(U*.85);wolfP(T,{});c.restore();OL=2.2;}},
    blast(){for(const w of wolves){w.sc=1;w.dir=1;}tm=p.time;word(W/2,H*.4,'Time +!','#9ff0ff');},
    hint(){const w=wolves.find(w=>!w.sc&&w.x<W);if(w)return {x:w.x,y:GY-60*U};const s=pos[nxt];return s&&{x:s.x,y:s.y};},
    bot(dt){G.bt=(G.bt||0)-dt;if(G.bt>0)return;const w=wolves.find(w=>!w.sc&&w.x<W-10);if(w){G.down(w.x,GY-60*U);G.bt=.3;return;}const s=pos[nxt];if(s){G.down(s.x,s.y);G.bt=.45;}}};}

/* ---------- 4. runner ---------- */
function mRun(p){let dist=0,spawned=0;const total=p.len;
  return {label:p.label,goal:100,pct:1,
    init(){HA.run=1;},
    update(dt){const v=p.speed*U*(1+dist/total*.35);dist+=dt;G.count=Math.min(100,Math.round(dist/total*100));setBanner();cam.x+=v*dt*.6;
      if(!G.done){G.next=(G.next??1.2)-dt;if(G.next<=0&&dist<total-2){G.next=rand(p.gap[0],p.gap[1]);const r=Math.random();G.objs.push({x:W+60*U,type:r<p.tall?'tall':r<p.tall+p.roll?'roll':'low',hit:0,passed:0});if(Math.random()<.6)G.objs.push({x:W+(160+rand(0,80))*U,type:'gem',y:GY-rand(140,240)*U});}}
      const hx=W*HA.x;for(const o of G.objs){o.x-=v*dt*(o.type==='roll'?1.35:1);if(o.type==='gem'){if(!o.got&&Math.abs(o.x-hx)<50*U&&Math.abs((GY-HA.jy-110*U)-o.y)<90*U){o.got=1;stars++;sfx('good');burst(o.x,o.y,10,['#ffd23f','#fff'],150,.5,100,true);}continue;}
        const hgt=o.type==='tall'?150*U:o.type==='roll'?60*U:58*U;if(!o.passed&&Math.abs(o.x-hx)<32*U){if(HA.jy<hgt-24*U&&!o.hit){o.hit=1;damage(hx,GY-100*U);}}if(!o.passed&&o.x<hx-40*U){o.passed=1;}}
      G.objs=G.objs.filter(o=>o.x>-140*U&&!(o.type==='gem'&&o.got));if(dist>=total&&!G.done){win();}},
    down(){if(HA.jumps<2){HA.jv=(HA.jumps?880:1000)*U;HA.jumps++;sfx('jump');dust(W*HA.x,GY,6);}},
    draw(){for(const o of G.objs){c.save();c.translate(o.x,o.type==='gem'?o.y:GY-30*U);c.scale(U,U);OL=2.2/U;p.skin(o);c.restore();OL=2.2;}},
    blast(){for(const o of G.objs)if(o.type!=='gem'&&o.x>W*HA.x){o.x=-999;burst(W*.6,GY-60*U,20,['#fff','#9ff4ff'],240,.6);}},
    hint(){const o=G.objs.find(o=>o.type!=='gem'&&!o.passed&&o.x-W*HA.x<220*U&&o.x>W*HA.x);return o&&{x:W*.55,y:H*.5};},
    bot(){const o=G.objs.filter(o=>o.type!=='gem'&&!o.passed&&o.x>W*HA.x-20*U).sort((a,b)=>a.x-b.x)[0];if(!o)return;const d=o.x-W*HA.x,sp=o.type==='roll'?1.35:1;if(d<115*U*sp&&HA.jy===0)G.down();else if(d<90*U*sp&&HA.jumps<2&&HA.jv<0&&HA.jy<(o.type==='tall'?160:70)*U)G.down();},
    finish(){HA.run=0;}};}
const SKIN_RUN={
  jungle(o){if(o.type==='gem')return glow('#ffe066',16,()=>star(0,0,16,'#fff2a0'));if(o.type==='low')limb([[-46,10],[46,10]],34,30,'#7a4a2a',{ao:1});else if(o.type==='tall'){limb([[-10,30],[-6,-120]],26,20,'#5a3a1a');for(let i=0;i<5;i++)S([[-18,-100+i*24],[-40,-108+i*24],[-18,-92+i*24]],'#c0e080',{sharp:1,lw:.6});}else{c.rotate(T*8);E(0,0,30,30,'#8a5a2a',{ao:1});ln([[-20,0],[20,0]],'#5a3a1a',4);}},
  ice(o){if(o.type==='gem')return glow('#bfe6ff',16,()=>star(0,0,16,'#e6f6ff'));if(o.type==='low'){c.fillStyle='#1c2a5a';c.strokeStyle='#4a7ac8';c.lineWidth=3;c.beginPath();c.moveTo(-50,30);c.lineTo(-30,0);c.lineTo(-10,24);c.lineTo(8,-6);c.lineTo(26,22);c.lineTo(50,30);c.closePath();c.fill();c.stroke();[[-22,52],[0,70],[22,56]].forEach(([dx,h])=>S([[dx-12,30],[dx,30-h],[dx+12,30]],'#bfe6ff',{sharp:1}));}
    else if(o.type==='tall'){[[-24,120],[0,160],[24,130]].forEach(([dx,h])=>S([[dx-16,30],[dx,30-h],[dx+16,30]],'#9fd4ff',{sharp:1,ao:1}));}else{c.rotate(T*6);E(0,0,32,32,'#ffffff',{ao:1});}},
  zombie(o){if(o.type==='gem')return glow('#ffd23f',16,()=>star(0,0,16,'#fff2a0'));if(o.type==='low'){S([[-26,30],[-26,-20],[-14,-40],[14,-40],[26,-20],[26,30]],'#9a98a6',{ao:1});txt('RIP',0,-4,15,'#3a3048');}
    else if(o.type==='tall'){c.save();c.translate(0,30);S([[-30,0],[-40,-60],[-24,-150],[24,-150],[40,-60],[30,0]],'#d8b080',{sharp:1,ao:1});S([[-40,-60],[-24,-150],[0,-150],[-30,-50]],'#d02a3a',{ns:1,sharp:1});txt('RIP',2,-80,18,'#3a2a20');c.restore();}else{c.rotate(T*8);limb([[-30,0],[30,0]],12,12,'#efe8d6');E(-30,0,10,10,'#efe8d6');E(30,0,10,10,'#efe8d6');}}};

/* ---------- 5. lanes: dodge bad, catch good ---------- */
function mLanes(p){let prevSafe=[0,1,2];const fallT=700/p.speed;
  /* rows: every object in a row falls at the same speed, so rows never overlap; a 2-lane block is only allowed if its free lane can be reached from every free lane of the previous row */
  function row(){const gap=G.lastGap||1;const reach=gap>.75?2:1;let blocked=null;
    for(let tries=0;tries<12&&!blocked;tries++){const two=Math.random()<p.double;let b=two?[0,1,2].sort(()=>Math.random()-.5).slice(0,2):[Math.floor(Math.random()*3)];
      const safe=[0,1,2].filter(l=>!b.includes(l));if(prevSafe.every(s=>safe.some(f=>Math.abs(f-s)<=reach)))blocked=b;}
    if(!blocked)blocked=[prevSafe.includes(1)?(Math.random()<.5?0:2):1];
    const safe=[0,1,2].filter(l=>!blocked.includes(l));prevSafe=safe;const dist=GY-85*U+60*U,sp=dist/fallT;
    for(const l of blocked)G.objs.push({lane:l,y:-60*U,good:false,sp,rot:Math.random()*6});
    if(Math.random()<p.good)G.objs.push({lane:pick(safe),y:-60*U,good:true,sp,rot:0});}
  return {label:p.label,goal:p.goal,
  init(){HA.lane=1;},
  update(dt){heroLaneUpdate(dt);if(!G.done){G.next=(G.next??.8)-dt;if(G.next<=0){G.lastGap=rand(.95,1.2)*p.every;G.next=G.lastGap;row();}}
    for(const o of G.objs){o.y+=o.sp*dt;o.rot+=dt*3;o.x=laneX(o.lane);if(!o.done&&o.y>GY-130*U&&o.y<GY-40*U&&o.lane===HA.lane){o.done=1;if(o.good){sfx('good');burst(o.x,o.y,14,['#ffd23f','#fff'],160,.6,100,true);score(o.x,o.y);}else{damage(o.x,o.y);}}}
    G.objs=G.objs.filter(o=>o.y<H+60*U&&!(o.done&&o.good));},
  down(x){moveLane(x);},
  draw(){for(let i=0;i<3;i++){c.fillStyle='rgba(255,255,255,.07)';c.fillRect(laneX(i)-W*.12,0,W*.24,H);}
    for(const o of G.objs){if(o.done||o.good||o.y<0)continue;const k=Math.min(1,o.y/(GY-90*U));c.fillStyle=`rgba(255,40,60,${.15+.35*k})`;c.beginPath();c.ellipse(laneX(o.lane),GY-8*U,(18+26*k)*U,(5+7*k)*U,0,0,7);c.fill();}
    for(const o of G.objs){if(o.done&&!o.good)continue;c.save();c.translate(o.x,o.y);c.rotate(o.rot*.3);c.scale(U,U);OL=2.2/U;p.skin(o);c.restore();OL=2.2;}
    c.globalAlpha=.6;txt('◀',W*.06,H*.55,40);txt('▶',W*.94,H*.55,40);c.globalAlpha=1;},
  blast(){for(const o of G.objs)if(!o.good){o.done=1;burst(o.x,o.y,10,['#fff','#9ff4ff'],200,.5);}},
  hint(){const bad=G.objs.find(o=>!o.good&&!o.done&&o.lane===HA.lane&&o.y>GY-420*U);if(bad)return {x:HA.lane===0?W*.8:W*.2,y:H*.6};const g=G.objs.find(o=>o.good&&o.lane!==HA.lane&&o.y>H*.25);return g&&{x:g.lane<HA.lane?W*.2:W*.8,y:H*.6};},
  bot(dt){G.bt=(G.bt||0)-dt;if(G.bt>0)return;const up=G.objs.filter(o=>!o.done&&o.y<GY-40*U).sort((a,b)=>b.y-a.y);if(!up.length)return;
    const rows=[];for(const o of up){let r=rows.find(r=>Math.abs(r.y-o.y)<25*U);if(!r){r={y:o.y,bad:[],good:[]};rows.push(r);}(o.good?r.good:r.bad).push(o.lane);}
    const r0=rows[0],r1=rows[1];let target=HA.lane;
    if(r0.bad.includes(HA.lane)){const free=[0,1,2].filter(l=>!r0.bad.includes(l));const nb=r1?free.filter(l=>!r1.bad.includes(l)):free;target=(nb.length?nb:free).sort((a,b)=>Math.abs(a-HA.lane)-Math.abs(b-HA.lane))[0];}
    else if(r0.good.length&&!r0.bad.includes(r0.good[0])&&Math.abs(r0.good[0]-HA.lane)<=1)target=r0.good[0];
    if(target!==HA.lane){G.down(target<HA.lane?W*.1:W*.9);G.bt=.12;}}};}
const SKIN_LANE={
  jungle(o){if(o.good)glow('#ffe066',18,()=>star(0,0,18,'#fff2a0'));else{E(0,0,24,26,'#8a2ab0',{ao:1});S([[-6,-24],[0,-40],[6,-24]],'#3f8a2a',{sharp:1});E(-8,-6,4,4,'#ff70ff',{ns:1});E(8,4,3,3,'#ff70ff',{ns:1});}},
  ice(o){if(o.good)glow('#9ff4ff',18,()=>star(0,0,18,'#e6f6ff'));else if(o.rot%2>1)E(0,0,30,30,'#ffffff',{ao:1});else S([[-30,10],[-20,-24],[10,-30],[30,0],[18,26],[-14,28]],'#8a94a8',{ao:1});},
  zombie(o){if(o.good)glow('#ffd23f',18,()=>E(0,0,16,16,'#fff2a0'));else{limb([[-26,0],[26,0]],12,12,'#efe8d6');E(-26,-6,9,9,'#efe8d6');E(-26,6,9,9,'#efe8d6');E(26,-6,9,9,'#efe8d6');E(26,6,9,9,'#efe8d6');}},
  titan(o){if(o.good)glow('#ffffff',20,()=>star(0,0,20,'#fff2fa'));else{glow('#ff4060',20,()=>E(0,0,30,30,'#5a1a3a',{ao:1}));for(let i=0;i<5;i++){c.strokeStyle='rgba(255,120,60,.8)';c.lineWidth=4;c.beginPath();c.moveTo(0,-30);c.lineTo(rand(-16,16),-60-i*8);c.stroke();}}}};

/* ---------- 6. memory sequence ---------- */
function mMemory(p){const n=p.items.length;let seq=[],idx=0,mode='wait',st=0,si=0;const lit=new Array(n).fill(0);
  const pos=i=>p.pos(i);
  function next(){while(seq.length<p.rounds[G.count])seq.push(Math.floor(Math.random()*n));idx=0;mode='show';st=.8;si=0;}
  return {label:p.label,goal:p.rounds.length,
    init(){seq=[];next();},
    update(dt){for(let i=0;i<n;i++)lit[i]=Math.max(0,lit[i]-dt*2.4);if(mode==='show'){st-=dt;if(st<=0){if(si<seq.length){const k=seq[si++];lit[k]=1;sfx('gem',p.notes[k]);st=p.speed;}else{mode='input';G.idle=0;}}}},
    down(x,y){if(mode!=='input')return;for(let i=0;i<n;i++){const q=pos(i);if(Math.hypot(x-q.x,y-q.y)<46*U){lit[i]=1;sfx('gem',p.notes[i]);zap(q.x,q.y);
      if(i===seq[idx]){idx++;if(idx>=seq.length){mode='wait';burst(q.x,q.y,24,[p.items[i],'#fff'],220,.8,100,true);score(W/2,H*.4,true);if(G.count<p.rounds.length){setTimeout(()=>{if(G&&!G.done)next();},900);}}}
      else{mode='wait';damage(q.x,q.y);toast(STR().watch,1000);setTimeout(()=>{if(G&&!G.done){idx=0;mode='show';st=.6;si=0;}},1100);}return;}}},
    draw(){for(let i=0;i<n;i++){const q=pos(i);c.save();c.translate(q.x,q.y+Math.sin(T*2+i)*4*U);const k=U*(1+lit[i]*.25);c.scale(k,k);OL=2.2/k;p.draw(i,lit[i]);c.restore();}OL=2.2;if(mode==='show')txt(STR().watch,W/2,pos(0).y-90*U,24);},
    blast(){if(mode==='input'){const q=pos(seq[idx]);lit[seq[idx]]=1;word(q.x,q.y-50*U,'!','#fff');}},
    hint(){if(mode!=='input'||G.idle<7)return null;return pos(seq[idx]);},
    bot(dt){if(mode!=='input')return;G.bt=(G.bt||0)-dt;if(G.bt<=0){const q=pos(seq[idx]);G.down(q.x,q.y);G.bt=.35;}}};}
const MEM={
  flowers:{items:['#ff5d8f','#ffd23f','#5fd0ff','#b48cff','#ff9a3c'],notes:[60,64,67,71,74],draw(i,l){const col=MEM.flowers.items[i];for(let k=0;k<6;k++){const a=k/6*6.283+T*.4;E(Math.cos(a)*18,Math.sin(a)*18,13,13,l>.1?tint(col,.4):col,{lw:.8});}glow(col,l?40:4,()=>E(0,0,12,12,'#ffe27a'));}},
  crystals:{items:['#ff5d8f','#4aa3ff','#3ddc97','#ffd23f','#b48cff'],notes:[64,67,71,76,79],draw(i,l){const col=MEM.crystals.items[i];glow(col,l?50:8,()=>S([[0,-34],[18,-8],[12,22],[-12,22],[-18,-8]],l>.1?tint(col,.35):col,{sharp:1,lw:.8}));}},
  graves:{items:['#9ff0ff','#ffd23f','#ff8fd8','#9fff9a','#ffb070'],notes:[57,60,64,67,69],draw(i,l){S([[-26,30],[-26,-20],[-14,-40],[14,-40],[26,-20],[26,30]],'#9a98a6',{ao:1});glow(MEM.graves.items[i],l?40:0,()=>{c.fillStyle=l>.1?MEM.graves.items[i]:'#5a5068';c.font="800 15px 'Baloo 2',sans-serif";c.textAlign='center';c.fillText('RIP',0,0);});if(l>.1){c.globalAlpha=l;E(0,-50,14,14,MEM.graves.items[i],{ns:1});c.globalAlpha=1;}}}};

/* ---------- 7. grid path (bridge) ---------- */
function mGrid(p){const C=3,R=4;let path=[],idx=0,mode='wait',st=0,si=0,lit=[];
  const tile=(q,r)=>({x:W*(wide?.42:.38)+(q-1)*Math.min(96*U,W*.2),y:GY-60*U-r*Math.min(78*U,H*.13)});
  function make(len){path=[];let q=Math.floor(Math.random()*3),r=0;path.push([q,r]);while(path.length<len){const opts=[[q-1,r],[q+1,r],[q,r+1]].filter(([a,b])=>a>=0&&a<C&&b<R&&!path.some(([x,y])=>x===a&&y===b));if(!opts.length)break;[q,r]=pick(opts);path.push([q,r]);}
    if(path.length<len)return make(len);idx=0;mode='show';st=.7;si=0;lit=[];}
  return {label:p.label,goal:p.rounds.length,init(){make(p.rounds[0]);},
    update(dt){if(mode==='show'){st-=dt;if(st<=0){if(si<path.length){lit.push(path[si++]);sfx('gem',72+si);st=p.speed;}else{mode='hide';st=.6;}}}else if(mode==='hide'){st-=dt;if(st<=0){lit=[];mode='input';G.idle=0;}}},
    down(x,y){if(mode!=='input')return;for(let q=0;q<C;q++)for(let r=0;r<R;r++){const t=tile(q,r);if(Math.abs(x-t.x)<44*U&&Math.abs(y-t.y)<34*U){const [a,b]=path[idx];if(a===q&&b===r){lit.push([q,r]);idx++;sfx('gem',72+idx);zap(t.x,t.y);if(idx>=path.length){mode='wait';score(t.x,t.y,true);if(G.count<p.rounds.length)setTimeout(()=>{if(G&&!G.done)make(p.rounds[G.count]);},900);}}
      else{mode='wait';damage(t.x,t.y);burst(t.x,t.y,14,['#bfe6ff','#fff'],200,.6);setTimeout(()=>{if(G&&!G.done){lit=[];idx=0;mode='show';st=.5;si=0;}},1000);}return;}}},
    draw(){for(let q=0;q<C;q++)for(let r=0;r<R;r++){const t=tile(q,r),on=lit.some(([a,b])=>a===q&&b===r);c.save();c.translate(t.x,t.y);c.scale(U,U);OL=2.2/U;glow('#9ff4ff',on?30:0,()=>S([[-40,-26],[40,-26],[44,26],[-44,26]],on?'#bff4ff':'#5a7ab0',{sharp:1,ao:1}));c.restore();}OL=2.2;
      if(mode==='show'||mode==='hide')txt(STR().watch,W/2,tile(1,3).y-60*U,24);},
    hint(){if(mode!=='input'||G.idle<7)return null;const [a,b]=path[idx];return tile(a,b);},
    bot(dt){if(mode!=='input')return;G.bt=(G.bt||0)-dt;if(G.bt<=0){const [a,b]=path[idx];const t=tile(a,b);G.down(t.x,t.y);G.bt=.35;}}};}

/* ---------- 8. whack with decoys ---------- */
function mWhack(p){const Z=[];
  return {label:p.label,goal:p.goal,fumble:1,
    update(dt){if(!G.done){G.next=(G.next??.6)-dt;if(G.next<=0&&Z.filter(z=>!z.dead).length<p.max){G.next=rand(.5,.9)*p.every;const spots=p.spots();const free=spots.filter(s=>!Z.some(z=>!z.dead&&z.s.id===s.id));if(free.length){const s=pick(free);Z.push({s,t:0,up:0,life:p.life*rand(.85,1.15),bad:Math.random()<p.decoy,v:Math.floor(Math.random()*3)});}}}
      for(const z of Z){if(z.dead)continue;z.t+=dt;z.up=z.t<.25?z.t/.25:z.t>z.life?Math.max(0,1-(z.t-z.life)/.25):1;if(p.onUp)p.onUp(z);if(z.t>z.life+.25){z.dead=true;if(p.onUp)p.onUp(z,1);}z.x=z.s.x();z.y=z.s.y()-p.rise*U*z.up;}},
    down(x,y){let best=null,bd=1e9;for(const z of Z){if(z.dead||z.up<.5)continue;const d=Math.hypot(x-z.x,y-z.y);if(d<62*U&&d<bd){bd=d;best=z;}}if(!best){miss(x,y);return;}best.dead=true;if(p.onUp)p.onUp(best,1);
      if(best.bad){damage(best.x,best.y);word(best.x,best.y-60*U,STR().oops,'#ff8090');}else{zap(best.x,best.y);if(p.onGood)p.onGood(best);score(best.x,best.y);}},
    draw(){for(const z of Z){if(z.dead)continue;p.draw(z);}},
    blast(){for(const z of Z){if(!z.dead&&!z.bad&&z.up>.3){z.dead=true;if(p.onUp)p.onUp(z,1);if(p.onGood)p.onGood(z);score(z.x,z.y);if(G.done)break;}}},
    hint(){const z=Z.find(z=>!z.dead&&!z.bad&&z.up>.6);return z&&{x:z.x,y:z.y};},
    bot(dt){G.bt=(G.bt||0)-dt;if(G.bt>0)return;const z=Z.find(z=>!z.dead&&!z.bad&&z.up>.6);if(z){G.down(z.x,z.y);G.bt=.3;}}};}

/* ---------- 9. slingshot ---------- */
function mSling(p){let ammo=p.ammo,aim=null;const shots=[],tg=[];
  const origin=()=>{const h=heroPos();return {x:h.x+30*U,y:h.y-30*U};};
  return {label:p.label,goal:p.goal,ammo:1,
    init(){for(let i=0;i<p.targets;i++)tg.push(mk(false));for(let i=0;i<p.decoys;i++)tg.push(mk(true));G.sub=()=>`● ${ammo}`;},
    update(dt){for(const t of tg){if(t.dead)continue;t.ph+=dt*t.sp;t.x=W*t.cx+Math.sin(t.ph)*W*t.ax;t.y=H*t.cy+Math.cos(t.ph*1.3)*H*t.ay;}
      for(const s of shots){if(s.dead)continue;s.vy+=900*U*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;if(s.y>H+40||s.x>W+40||s.x<-40){s.dead=1;checkAmmo();continue;}
        for(const t of tg){if(t.dead)continue;if(Math.hypot(s.x-t.x,s.y-t.y)<(t.bad?34:38)*U){s.dead=1;if(t.bad){damage(t.x,t.y);word(t.x,t.y-50*U,STR().oops,'#ff8090');}else{t.dead=1;sfx('hit');burst(t.x,t.y,20,p.cols,240,.7,150,true);if(p.onGood)p.onGood(t);score(t.x,t.y);if(p.respawn&&!G.done)setTimeout(()=>{if(G&&!G.done)tg.push(mk(false));},1200);}checkAmmo();break;}}}},
    down(x,y){aim={sx:x,sy:y,x,y};},move(x,y){if(aim){aim.x=x;aim.y=y;}},
    up(){if(!aim)return;const dx=aim.sx-aim.x,dy=aim.sy-aim.y,l=Math.hypot(dx,dy);if(l>20*U&&ammo>0){const f=Math.min(1,l/(160*U)),o=origin();shots.push({x:o.x,y:o.y,vx:dx/l*f*1500*U,vy:dy/l*f*1500*U});ammo--;sfx('whoosh');}aim=null;},
    draw(){for(const t of tg){if(t.dead)continue;c.save();c.translate(t.x,t.y);c.scale(U,U);OL=2.2/U;p.target(t);c.restore();}OL=2.2;
      for(const s of shots){if(s.dead)continue;glow(p.cols[0],16,()=>star(s.x,s.y,12*U,p.cols[0]));}
      if(aim){const o=origin(),dx=aim.sx-aim.x,dy=aim.sy-aim.y,l=Math.hypot(dx,dy)||1,f=Math.min(1,l/(160*U));let vx=dx/l*f*1500*U,vy=dy/l*f*1500*U,x=o.x,y=o.y;c.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<14;i++){for(let k=0;k<3;k++){vy+=900*U*.016;x+=vx*.016;y+=vy*.016;}c.beginPath();c.arc(x,y,(4-i*.2)*U,0,7);c.fill();}
        c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=3*U;c.beginPath();c.moveTo(aim.sx,aim.sy);c.lineTo(aim.x,aim.y);c.stroke();}},
    blast(){for(const t of tg){if(!t.dead&&!t.bad){t.dead=1;burst(t.x,t.y,16,p.cols,220,.6,150,true);if(p.onGood)p.onGood(t);score(t.x,t.y);break;}}},
    hint(){const t=tg.find(t=>!t.dead&&!t.bad);if(!t)return null;const o=origin();return {x:o.x-(t.x-o.x)*.25,y:o.y+40*U,drag:1};},
    bot(dt){G.bt=(G.bt||0)-dt;if(G.bt>0||shots.some(s=>!s.dead))return;const o=origin();let best=null;for(const t of tg.filter(t=>!t.dead&&!t.bad)){if(best)break;for(let a=-1.5;a<=-.05;a+=.04)for(let f=.3;f<=1;f+=.05){let vx=Math.cos(a)*f*1500*U,vy=Math.sin(a)*f*1500*U,x=o.x,y=o.y,ok=false;const tt=Math.hypot(t.x-o.x,t.y-o.y)/Math.max(1,Math.hypot(vx,vy));
        for(let k=0;k<120;k++){vy+=900*U*.01;x+=vx*.01;y+=vy*.01;const ph=t.ph+t.sp*k*.01,txx=W*t.cx+Math.sin(ph)*W*t.ax,tyy=H*t.cy+Math.cos(ph*1.3)*H*t.ay;if(tg.some(b=>b.bad&&!b.dead&&Math.hypot(x-(W*b.cx+Math.sin(b.ph+b.sp*k*.01)*W*b.ax),y-(H*b.cy+Math.cos((b.ph+b.sp*k*.01)*1.3)*H*b.ay))<46*U))break;if(Math.hypot(x-txx,y-tyy)<26*U){ok=true;break;}}if(ok){best=[a,f];break;}}}
      if(!best)return;const [a,f]=best;const l=160*U*f;G.down(o.x,o.y);G.move(o.x-Math.cos(a)*l,o.y-Math.sin(a)*l);G.up();G.bt=.8;}};
  function mk(bad){return {bad,dead:0,cx:rand(.5,.88),cy:rand(.2,.5),ax:rand(.02,.08)*(p.move||1),ay:rand(.02,.05)*(p.move||1),sp:rand(.6,1.2),ph:Math.random()*6,x:0,y:0};}
  function checkAmmo(){if(ammo<=0&&!shots.some(s=>!s.dead)&&!G.done){damage(W/2,H/2);ammo=p.ammo;toast(STR().refill,1200);}}}

/* ===================== bosses ===================== */
function atkRing(){const h=heroPos();if(ATK.cd>0){const f=1-ATK.cd/ATK.max;c.save();c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=7*U;c.beginPath();c.arc(h.x,h.y-120*U,20*U,0,7);c.stroke();c.strokeStyle=ATK.flash>0?'#ff4060':'#ffd23f';c.lineWidth=5*U;c.beginPath();c.arc(h.x,h.y-120*U,20*U,-Math.PI/2,-Math.PI/2+6.283*f);c.stroke();c.restore();}
  else{c.save();glow('#ffd23f',12,()=>{c.fillStyle='#ffd23f';c.beginPath();c.arc(h.x,h.y-120*U,8*U+Math.sin(T*6)*2*U,0,7);c.fill();});c.restore();}}
/* timing boss: Vile Plant */
function bPlant(p){const B={open:0,st:'closed',tm:2,flash:0,stun:0};const k=()=>U*(wide?.75:.7);const goo=[],vines=[];
  const core=()=>({x:W*.74+Math.sin(T*1.3)*20*k(),y:GY-30*U-262*k()});
  return {boss:STR().names.vile,goal:p.hp,
    update(dt){B.tm-=dt;B.stun=Math.max(0,B.stun-dt);if(B.stun>0){B.st='open';}else if(B.st==='closed'&&B.tm<=0){B.st='open';B.tm=p.open;}else if(B.st==='open'&&B.tm<=0){B.st='closed';B.tm=rand(1.2,1.8);for(let i=0;i<p.goo;i++)setTimeout(()=>spit(),i*350);}
      B.open=lerp(B.open,B.st==='open'?1:0,dt*7);B.flash=Math.max(0,B.flash-dt*3);const hp=heroPos();
      for(const o of goo){o.p+=dt*p.gooSp;o.x=lerp(o.sx,hp.x,o.p);o.y=lerp(o.sy,hp.y,o.p)-Math.sin(o.p*Math.PI)*90*U;if(o.p>=1){o.dead=true;damage(hp.x,hp.y);}}
      if(G.count>=p.hp/2&&!G.done){G.vt=(G.vt??1.5)-dt;if(G.vt<=0){G.vt=rand(2.2,3.2);vines.push({sx:-20,sy:rand(H*.3,H*.6),p:0,x:0,y:0,seed:Math.random()*9});}}
      for(const v of vines){v.p+=dt*.16;v.x=lerp(v.sx,hp.x,v.p);v.y=lerp(v.sy,hp.y,v.p);if(v.p>=1){v.dead=1;damage(hp.x,hp.y);}}
      for(const a of [goo,vines])for(let i=a.length-1;i>=0;i--)if(a[i].dead)a.splice(i,1);
      if(p.tara&&!G.taraDone&&G.count>=Math.floor(p.hp/2)+1){G.taraDone=1;G.onTara&&G.onTara();B.stun=3.5;B.tm=3.5;}},
    down(x,y){for(const o of goo)if(Math.hypot(x-o.x,y-o.y)<42*U){o.dead=1;zap(o.x,o.y);sfx('poof');burst(o.x,o.y,12,['#b6ff5a','#6a1f7a'],150,.5);return;}
      for(const v of vines)if(Math.hypot(x-v.x,y-v.y)<46*U){v.dead=1;zap(v.x,v.y);burst(v.x,v.y,12,['#3f8a3a','#7dc96b'],150,.5);return;}
      const cp=core();if(Math.hypot(x-cp.x,y-cp.y)<75*U){attack(()=>{if(B.open>.6){zap(cp.x,cp.y);B.flash=1;shake=.3;sfx('hit');burst(cp.x,cp.y,24,['#ffe066','#b6ff5a','#fff'],260,.7,150,true);B.st='closed';B.tm=1.1;B.stun=0;score(cp.x,cp.y);}else{word(cp.x,cp.y-60*U,STR().closed,'#c8ff5a');}});}},
    draw(){c.save();c.translate(W*.74,GY-30*U);c.scale(k(),k());OL=2.2/k();plantP(T,B);c.restore();OL=2.2;head('vile',core().x,core().y-90*k());
      for(const o of goo)glow('#b6ff5a',12,()=>E(o.x,o.y,15*U,13*U,'#9be03c'));
      for(const v of vines){SKIN_TAP.vine.draw({sx:v.sx,sy:v.sy,x:v.x,y:v.y,seed:v.seed,hp:1});}
      atkRing();},
    blast(){for(const o of goo)o.dead=1;for(const v of vines)v.dead=1;B.stun=2.5;B.tm=2.5;word(W*.7,H*.3,STR().stunned,'#fff');},
    hint(){const g=goo[0]||vines[0];if(g)return {x:g.x,y:g.y};if(B.open>.6&&ATK.cd<=0)return core();return null;},
    bot(dt){G.bt=(G.bt||0)-dt;if(G.bt>0)return;const g=goo.find(o=>o.p>.15)||vines.find(v=>v.p>.1);if(g){G.down(g.x,g.y);G.bt=.2;return;}if(B.open>.6&&ATK.cd<=0){const cp=core();G.down(cp.x,cp.y);G.bt=.3;}}};
  function spit(){if(!G||G.done)return;const cp=core();goo.push({sx:cp.x,sy:cp.y,x:cp.x,y:cp.y,p:0});}}
/* dodge boss: Vine Serpent / Alpha Wolf */
function bDodge(p){const B={st:'idle',tm:1.5,lane:1,flash:0,x:.8,strike:0};
  return {boss:p.name,goal:p.hp,init(){HA.lane=1;},
    update(dt){heroLaneUpdate(dt);B.tm-=dt;B.flash=Math.max(0,B.flash-dt*3);
      if(B.st==='idle'&&B.tm<=0){B.st='warn';B.tm=p.warn;B.lane=Math.random()<.5?HA.lane:Math.floor(Math.random()*3);B.lane2=p.double&&G.count>=p.hp/2?(B.lane+1+Math.floor(Math.random()*2))%3:-1;}
      else if(B.st==='warn'&&B.tm<=0){B.st='strike';B.tm=.35;sfx('roar');shake=.3;}
      else if(B.st==='strike'){B.strike=Math.min(1,B.strike+dt*6);if(B.tm<=0){if(HA.lane===B.lane||HA.lane===B.lane2)damage(heroPos().x,heroPos().y);B.st='dizzy';B.tm=p.dizzy;}}
      else if(B.st==='dizzy'&&B.tm<=0){B.st='idle';B.tm=rand(.8,1.4);}
      if(B.st!=='strike')B.strike=Math.max(0,B.strike-dt*3);},
    down(x,y){const hp_=bossHead();if(B.st==='dizzy'&&Math.hypot(x-hp_.x,y-hp_.y)<90*U){attack(()=>{zap(hp_.x,hp_.y);B.flash=1;shake=.3;sfx('hit');burst(hp_.x,hp_.y,22,['#ffd23f','#fff'],240,.7,150,true);score(hp_.x,hp_.y);B.tm=Math.min(B.tm,.5);});return;}
      if(Math.hypot(x-hp_.x,y-hp_.y)<90*U&&B.st!=='dizzy'&&B.st!=='warn')word(hp_.x,hp_.y-50*U,STR().notNow,'#fff');moveLane(x);},
    draw(){if(B.st==='warn'){warnLane(B.lane,.5+.3*Math.sin(T*20));if(B.lane2>=0)warnLane(B.lane2,.5+.3*Math.sin(T*20));}
      const hx=B.st==='strike'||B.strike>.05?laneX(B.lane):W*.8;const bx=lerp(W*.82,hx,B.strike);
      if(p.kind==='serp'){c.save();c.translate(bx+30*U*(1-B.strike),GY-10*U);const k=U*.9;c.scale(-k,k);OL=2.2/k;serpP(T,{dizzy:B.st==='dizzy',open:B.st==='warn'||B.st==='strike',strike:B.strike});c.restore();OL=2.2;}
      else{c.save();c.translate(bx,GY-6*U);const k=U*(wide?1.6:1.15);c.scale(-k,k);OL=2.2/k;wolfP(T,{dizzy:B.st==='dizzy',crown:1,still:B.st==='dizzy'});c.restore();OL=2.2;}
      const h=bossHead();head(p.kind==='serp'?'serp':'wolf',h.x,h.y-40*U);if(B.flash>0){c.save();c.globalAlpha=B.flash*.6;c.fillStyle='#fff';c.beginPath();c.arc(h.x,h.y,70*U,0,7);c.fill();c.restore();}
      c.globalAlpha=.55;txt('◀',W*.06,H*.55,40);txt('▶',W*.94,H*.55,40);c.globalAlpha=1;atkRing();},
    blast(){B.st='dizzy';B.tm=p.dizzy+1;word(W*.7,H*.3,STR().stunned,'#fff');},
    hint(){if(B.st==='warn'&&(B.lane===HA.lane||B.lane2===HA.lane))return {x:HA.lane===0?W*.85:W*.15,y:H*.6};if(B.st==='dizzy'&&ATK.cd<=0)return bossHead();return null;},
    bot(dt){G.bt=(G.bt||0)-dt;if(G.bt>0)return;if(B.st==='warn'&&(B.lane===HA.lane||B.lane2===HA.lane)){const safe=[0,1,2].filter(l=>l!==B.lane&&l!==B.lane2).sort((a,b)=>Math.abs(a-HA.lane)-Math.abs(b-HA.lane))[0];G.down(safe<HA.lane?W*.1:W*.9,H*.6);G.bt=.12;return;}
      if(B.st==='dizzy'&&ATK.cd<=0){const h=bossHead();G.down(h.x,h.y);G.bt=.3;}}};
  function bossHead(){const hx=B.strike>.05?lerp(W*.82,laneX(B.lane),B.strike):W*.82;return p.kind==='serp'?{x:hx+30*U*(1-B.strike),y:GY-10*U-(160-40*B.strike)*.9*U}:{x:hx-110*U*(wide?1:.72),y:GY-130*U*(wide?1:.72)};}}
/* shield boss: Captain Frostbite / Dragon (with lane phase) / Titan phase */
function bShield(p){const B={st:'idle',tm:2,flash:0,x:0,y:0,blocked:0};let shieldOn=false,phase=0,ph2t=0;const icicles=[];
  const sh=()=>({x:Math.min(W*.5,W*HA.x+190*U),y:GY-70*U,r:42*U});
  return {boss:p.name,goal:p.hp,
    update(dt){B.flash=Math.max(0,B.flash-dt*3);
      if(p.lanePhase&&phase===0&&G.count>=Math.ceil(p.hp/2)){phase=1;ph2t=p.laneTime;HA.lane=0;HA.x=LANES[0];toast(STR().dodge,1400);}
      if(phase===1){heroLaneUpdate(dt);ph2t-=dt;G.it=(G.it??.4)-dt;if(G.it<=0){G.it=rand(.45,.7);icicles.push({lane:Math.floor(Math.random()*3),y:-40*U,sp:rand(520,640)*U});}
        for(const o of icicles){o.y+=o.sp*dt;if(!o.d&&o.y>GY-130*U&&o.lane===HA.lane){o.d=1;damage(laneX(o.lane),o.y);}}for(let i=icicles.length-1;i>=0;i--)if(icicles[i].y>H+40)icicles.splice(i,1);
        if(ph2t<=0){phase=2;HA.x=wide?.22:.28;icicles.length=0;}}
      B.tm-=dt;if(phase!==1){if(B.st==='idle'&&B.tm<=0){B.st='charge';B.tm=p.charge;}else if(B.st==='charge'&&B.tm<=0){B.st='fire';B.tm=p.fire;B.blocked=0;sfx('ice');sfx('wind');}
        else if(B.st==='fire'){const hp=heroPos();if(Math.random()<.7)fx.push({x:B.x-80*U,y:B.y-20*U,vx:(hp.x-B.x)*1.5+rand(-40,40),vy:(hp.y-B.y)*1.5+rand(-40,40),l:.6,L:.6,col:pick(p.fxCols),r:rand(4,9)*U,g:0});
          if(!B.blocked&&B.tm<p.fire*.5){B.blocked=1;if(shieldOn){word(sh().x,sh().y-60*U,STR().blocked,'#7dff9a');sfx('shield');}else{damage(hp.x,hp.y);HA.frozen=1;}}if(B.tm<=0){B.st='open';B.tm=p.open;}}
        else if(B.st==='open'&&B.tm<=0){B.st='idle';B.tm=rand(.6,1.1);}}
      const pos=p.pos();B.x=pos.x;B.y=pos.y;},
    down(x,y){const s=sh();if(phase===1){moveLane(x);return;}if(Math.hypot(x-s.x,y-s.y)<s.r*1.4){shieldOn=true;sfx('shield');return;}
      if(Math.hypot(x-B.x,y-B.y)<p.hitR*U){if(B.st==='open'||B.st==='idle'){attack(()=>{zap(B.x,B.y);B.flash=1;shake=.35;sfx('hit');burst(B.x,B.y,22,p.fxCols.concat(['#ffd23f']),260,.7,150,true);score(B.x,B.y);if(B.st==='open')B.tm=Math.min(B.tm,.4);});}else word(B.x,B.y-80*U,STR().notNow,'#fff');}},
    up(){shieldOn=false;},
    draw(){p.draw(B,phase);if(phase===1){for(const o of icicles){c.save();c.translate(laneX(o.lane),o.y);c.scale(U,U);OL=2.2/U;p.laneSkin(o);c.restore();}OL=2.2;c.globalAlpha=.55;txt('◀',W*.06,H*.55,40);txt('▶',W*.94,H*.55,40);c.globalAlpha=1;return;}
      const s=sh();shieldBtn(s.x,s.y,s.r,shieldOn);if(shieldOn){const hp=heroPos();c.save();c.globalAlpha=.3+.1*Math.sin(T*10);c.fillStyle='#7dff9a';c.beginPath();c.arc(hp.x,hp.y,115*U,0,7);c.fill();c.globalAlpha=.9;c.strokeStyle='#3ddc97';c.lineWidth=4*U;c.stroke();c.restore();}
      if(B.st==='charge')txt(STR().holdShield,s.x,s.y-62*U,22,'#7dff9a');atkRing();},
    blast(){B.st='open';B.tm=p.open+1.5;word(B.x,B.y-80*U,STR().stunned,'#fff');},
    hint(){if(phase===1)return null;if(B.st==='charge'||B.st==='fire')return sh();if(ATK.cd<=0)return {x:B.x,y:B.y};return null;},
    bot(dt){if(phase===1){G.bt=(G.bt||0)-dt;if(G.bt>0)return;const danger=l=>icicles.some(o=>o.lane===l&&o.y>GY-460*U&&o.y<GY-60*U);if(danger(HA.lane)){const t=[0,1,2].filter(l=>!danger(l)).sort((a,b)=>Math.abs(a-HA.lane)-Math.abs(b-HA.lane))[0];if(t!==undefined){G.down(t<HA.lane?W*.1:W*.9,H*.6);G.bt=.1;}}return;}
      if(B.st==='charge'||B.st==='fire'){if(!shieldOn){const s=sh();G.down(s.x,s.y);}}else{if(shieldOn)G.up();G.bt=(G.bt||0)-dt;if(G.bt<=0&&ATK.cd<=0){G.down(B.x,B.y);G.bt=.3;}}}};}
function shieldBtn(x,y,r,on){c.save();c.translate(x,y);OL=2.2;glow(on?'#7dff9a':'#3ddc97',on?30:10,()=>S([[-r,-r*.8],[0,-r*1.1],[r,-r*.8],[r*.8,r*.3],[0,r*1.1],[-r*.8,r*.3]],on?'#7dff9a':'#3ddc97'));S([[0,-r*.6],[r*.35,0],[0,r*.6],[-r*.35,0]],'#e8ffe8',{lw:.6});txt(STR().hold,0,r*1.6,r*.4/U,'#c8ffd8');c.restore();}
function dragonP(t,st,flash){const f=Math.sin(t*7),col=flash?'#ffffff':'#8fd0f5';
  const wing=(x,ph,back)=>{S([[x,-14],[x+30,-110-ph*40],[x+80,-90-ph*30],[x+100,-50-ph*10],[x+60,-34],[x+40,-6]],back?'#4f8fc8':'#6fb4e8',{sharp:1,ao:1});ln([[x+30,-110-ph*40],[x+30,-14]],'rgba(30,70,120,.5)',2);ln([[x+80,-90-ph*30],[x+44,-12]],'rgba(30,70,120,.5)',2);};
  wing(10,-f,1);limb([[60,4],[110,0],[140,26+f*8],[160,30]],30,6,col);
  E(20,8,62,30,col,{ao:1});E(14,22,42,12,'#e8f6ff',{ns:1});limb([[-20,10],[-20,40]],18,14,col);limb([[44,12],[48,42]],18,14,col);
  limb([[-30,-2],[-60,-26],[-80,-34]],30,22,col);E(-98,-38,30,19,col,{r:-.15,ao:1});E(-124,-30,16,11,col);
  S([[-90,-54],[-76,-92],[-80,-52]],'#ffffff',{sharp:1});S([[-104,-54],[-100,-90],[-96,-54]],'#ffffff',{sharp:1});
  for(let i=0;i<5;i++)S([[-10+i*20,-20],[-2+i*20,-40],[6+i*20,-20]],'#d8f2ff',{sharp:1,lw:.6});
  eye(-102,-42,7,6,st==='charge'?'#ffffff':'#ff3d6e',{skin:col,slit:1,r:-.2});brow(-102,-50,16,.35,'#1f5f8e',3);
  wing(-6,f,0);if(st==='charge'){glow('#e6f6ff',30,()=>E(-140,-28,12+Math.sin(t*30)*3,12,'#ffffff',{ns:1}));}}
/* beam boss: Zombie King / Titan final */
function bBeam(p){let hp=1,flash=0,energy=1,shieldT=0,shieldCD=4,refl=0;const walkers=[];const summon=[.7,.4];
  const kc=()=>p.pos();
  return {boss:p.name,goal:100,
    update(dt){flash=Math.max(0,flash-dt*4);const k=kc();shieldCD-=dt;if(shieldCD<=0&&shieldT<=0){shieldT=p.shield;shieldCD=rand(4.5,6.5);toast(STR().shieldUp,900);}shieldT=Math.max(0,shieldT-dt);
      G.beam=0;if(P.down&&energy>0&&!G.fromWalker){energy=Math.max(0,energy-dt*p.drain);const on=Math.hypot(P.x-k.x,P.y-k.y)<p.r*U;if(on){if(shieldT>0){refl+=dt;if(refl>.7){refl=0;damage(heroPos().x,heroPos().y);}}else{hp=Math.max(0,hp-dt/p.time);G.beam=1;flash=.6;if(Math.random()<.5)burst(k.x+rand(-30,30)*U,k.y+rand(-60,60)*U,1,['#fff6a8','#ff8fd8'],120,.5,0,true);}}}
      else energy=Math.min(1,energy+dt*p.recharge);if(!P.down)G.fromWalker=0;
      const c2=Math.round((1-hp)*100);if(c2!==G.count){G.count=c2;setBanner();}
      if(p.summon&&summon.length&&hp<summon[0]){summon.shift();sfx('roar');shake=.4;for(let i=0;i<p.summon;i++)walkers.push({x:W+40*U+i*110*U,sp:70*U*rand(.9,1.1),col:pick(['#9fcf7a','#8fc46a'])});toast(STR().saveThem,1300);}
      const hx=W*HA.x;for(const w of walkers){if(w.dead)continue;w.x-=w.sp*dt;if(w.x<hx+60*U){w.dead=1;damage(hx,GY-100*U);}}
      if(hp<=0&&!G.done){G.count=100;setBanner();G.objs.push({x:k.x,y:k.y,big:1});win();}},
    down(x,y){for(const w of walkers){if(!w.dead&&Math.hypot(x-w.x,y-(GY-80*U))<60*U){w.dead=1;zap(w.x,GY-80*U);cure(w.x,GY-80*U);stars++;G.fromWalker=1;return;}}},
    draw(){p.draw(flash>0,shieldT>0);const k=kc();
      for(const w of walkers){if(w.dead)continue;c.save();c.translate(w.x,GY-10*U);const kk=U*.62;c.scale(kk,kk);OL=2.2/kk;zombieP(T,{col:w.col,walk:1});c.restore();OL=2.2;}
      if(P.down&&energy>0&&!G.fromWalker){const h=heroPos();const cols={akita:['#4fe0ff','#e8ffff'],catman:['#ffb020','#fff2a0'],krejty:['#ff6fd0','#fff2fa']}[hero];const g=c.createLinearGradient(h.x,h.y,P.x,P.y);g.addColorStop(0,cols[0]);g.addColorStop(1,cols[1]);
        c.save();c.lineCap='round';c.globalAlpha=.35;c.strokeStyle=cols[0];c.lineWidth=34*U;c.beginPath();c.moveTo(h.x,h.y);c.lineTo(P.x,P.y);c.stroke();c.globalAlpha=1;c.strokeStyle=g;c.lineWidth=12*U;c.stroke();c.restore();glow(cols[0],30,()=>star(P.x,P.y,22*U,'#ffffff'));}
      const h=heroPos(),bw=120*U;c.fillStyle='rgba(0,0,0,.45)';c.fillRect(h.x-bw/2,h.y-150*U,bw,12*U);c.fillStyle=energy<.25?'#ff4060':'#9ff4ff';c.fillRect(h.x-bw/2,h.y-150*U,bw*energy,12*U);c.strokeStyle='#fff';c.lineWidth=2*U;c.strokeRect(h.x-bw/2,h.y-150*U,bw,12*U);
      if(shieldT>0)txt(STR().letGo,k.x,k.y-p.r*1.6*U,22,'#e0a0ff');},
    blast(){for(const w of walkers)if(!w.dead){w.dead=1;cure(w.x,GY-80*U);}shieldT=0;shieldCD=6;hp=Math.max(0,hp-.08);word(W*.7,H*.3,STR().stunned,'#fff');},
    hint(){const w=walkers.find(w=>!w.dead&&w.x<W);if(w)return {x:w.x,y:GY-80*U};return {...kc(),drag:1};},
    bot(dt){const w=walkers.find(w=>!w.dead&&w.x<W-20);if(w&&w.x<W*.75){P.down=false;G.down(w.x,GY-80*U);return;}const k=kc();if(shieldT>0||energy<.05){P.down=false;return;}if(energy<.3&&!P.down)return;P.down=true;P.x=k.x;P.y=k.y;},
    finish(){P.down=false;}};}
