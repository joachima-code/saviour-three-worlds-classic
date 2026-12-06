/* ===== v5.2 Ice World: one-of-a-kind mini-games ===== */
function AR(){return wide?{x0:W*.32,x1:W*.86,y0:H*.17,y1:GY-26*U}:{x0:W*.06,x1:W*.94,y0:H*.2,y1:H*.6};}
function heroImg(){if(!heroImg.im||heroImg.k!==hero){heroImg.im=new Image();heroImg.im.src=THUMB[hero];heroImg.k=hero;}return heroImg.im;}
function panelBG(x,y,w,h,col){c.save();c.fillStyle=col||'rgba(20,40,80,.35)';c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=2*U;c.beginPath();c.roundRect(x,y,w,h,16*U);c.fill();c.stroke();c.restore();}

/* ---------- I1  Pokémon ice-cave slide puzzle ---------- */
function mSlide(p){let B=null,bi=0,tok=null,anim=null,t0=null,timer=0;const DV={U:[0,-1],D:[0,1],L:[-1,0],R:[1,0]};
  function cell(b,x,y){if(x<0||y<0||x>=b.cols||y>=b.rows)return 'out';return b.g[y][x];}
  function slide(b,x,y,d){const [dx,dy]=DV[d];let cx=x,cy=y,path=[];while(true){const n=cell(b,cx+dx,cy+dy);if(n==='out'||n==='#')break;cx+=dx;cy+=dy;path.push([cx,cy]);if(n==='o')return {x:cx,y:cy,hole:1,path};if(cx===b.ex&&cy===b.ey)break;}return {x:cx,y:cy,path};}
  function solve(b){const seen=new Map(),q=[[b.sx,b.sy,[]]];seen.set(b.sx+','+b.sy,1);while(q.length){const [x,y,ms]=q.shift();if(x===b.ex&&y===b.ey)return ms;for(const d of 'UDLR'){const r=slide(b,x,y,d);if(r.hole)continue;const k=r.x+','+r.y;if(!seen.has(k)){seen.set(k,1);q.push([r.x,r.y,ms.concat(d)]);}}}return null;}
  function gen(cols,rows,minM){for(let t=0;t<3000;t++){if(t%600===599)minM=Math.max(2,minM-1);const g=[];for(let y=0;y<rows;y++){g[y]=[];for(let x=0;x<cols;x++)g[y][x]=Math.random()<.17?'#':Math.random()<.06?'o':'.';}
      const b={cols,rows,g,sx:0,sy:Math.floor(Math.random()*rows),ex:cols-1,ey:Math.floor(Math.random()*rows)};g[b.sy][0]='.';g[b.ey][cols-1]='.';const s=solve(b);if(s&&s.length>=minM&&s.length<=minM+4){b.sol=s;return b;}}return null;}
  function L(){const a=AR(),s=Math.min((a.x1-a.x0)/B.cols,(a.y1-a.y0)/B.rows);return {s,ox:(a.x0+a.x1)/2-s*B.cols/2,oy:(a.y0+a.y1)/2-s*B.rows/2};}
  function newB(){const d=p.boards[Math.min(bi,p.boards.length-1)];B=gen(d[0],d[1],d[2]);tok={x:B.sx,y:B.sy,dx:B.sx,dy:B.sy};timer=0;anim=null;}
  function move(d){if(anim||G.done)return;const r=slide(B,tok.x,tok.y,d);if(r.x===tok.x&&r.y===tok.y){sfx('cool');return;}sfx('whoosh',.5);anim={from:[tok.x,tok.y],to:[r.x,r.y],t:0,dur:.09*r.path.length+.06,hole:r.hole};tok.x=r.x;tok.y=r.y;}
  return {label:p.label,goal:p.boards.length,init(){newB();},
    update(dt){if(anim){anim.t+=dt;if(anim.t>=anim.dur){const h=anim.hole;anim=null;const l=L();
          if(h){sfx('ice');burst(l.ox+l.s*(tok.x+.5),l.oy+l.s*(tok.y+.5),20,['#4fc3f7','#fff'],200,.6,100,false);damage(l.ox+l.s*(tok.x+.5),l.oy+l.s*(tok.y+.5));tok.x=B.sx;tok.y=B.sy;}
          else if(tok.x===B.ex&&tok.y===B.ey){score(l.ox+l.s*(tok.x+.5),l.oy+l.s*(tok.y+.5),1);sfx('up');if(!G.done){bi++;setTimeout(()=>{if(G&&!G.done)newB();},700);}}}}
      if(!anim&&!G.done){timer+=dt;if(timer>p.time){timer=0;const l=L();word(W*.6,H*.25,STR().frozen||'Brrr! Too slow!','#bfe6ff');damage(l.ox+l.s*(tok.x+.5),l.oy+l.s*(tok.y+.5));tok.x=B.sx;tok.y=B.sy;}}},
    down(x,y){t0=[x,y];},
    up(){if(!t0)return;const [x0,y0]=t0;t0=null;const dx=P.x-x0,dy=P.y-y0;let d;
      if(Math.hypot(dx,dy)>24*U)d=Math.abs(dx)>Math.abs(dy)?(dx>0?'R':'L'):(dy>0?'D':'U');else{const l=L();const tx=l.ox+l.s*(tok.x+.5),ty=l.oy+l.s*(tok.y+.5);const ex=x0-tx,ey=y0-ty;if(Math.hypot(ex,ey)<l.s*.4)return;d=Math.abs(ex)>Math.abs(ey)?(ex>0?'R':'L'):(ey>0?'D':'U');}move(d);},
    draw(){const l=L(),s=l.s;panelBG(l.ox-8*U,l.oy-8*U,s*B.cols+16*U,s*B.rows+16*U,'rgba(200,235,255,.5)');
      for(let y=0;y<B.rows;y++)for(let x=0;x<B.cols;x++){const v=B.g[y][x],cx=l.ox+s*(x+.5),cy=l.oy+s*(y+.5);
        c.fillStyle=(x+y)%2?'rgba(225,245,255,.9)':'rgba(205,235,252,.9)';c.fillRect(cx-s/2,cy-s/2,s,s);c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=1;c.beginPath();c.moveTo(cx-s*.3,cy-s*.2);c.lineTo(cx-s*.1,cy-s*.35);c.stroke();
        if(v==='#')inK(()=>{S([[-38,30],[-30,-18],[-8,-36],[22,-30],[38,-4],[34,30]],'#8a96aa',{ao:1});E(-10,-16,10,6,'#b8c4d6',{ns:1});},cx,cy+2,s/90);
        if(v==='o'){c.fillStyle='#1d4f86';c.beginPath();c.ellipse(cx,cy,s*.38,s*.3,0,0,7);c.fill();c.strokeStyle='#bfe6ff';c.lineWidth=3*U;c.stroke();c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.ellipse(cx-s*.1,cy-s*.08,s*.12,s*.05,0,0,7);c.fill();}}
      const gx=l.ox+s*(B.ex+.5),gy=l.oy+s*(B.ey+.5);glow('#7dff9a',20,()=>{c.strokeStyle='#7dff9a';c.lineWidth=4*U;c.beginPath();c.roundRect(gx-s*.42,gy-s*.42,s*.84,s*.84,s*.15);c.stroke();});star(gx,gy,s*.22,'#7dff9a');
      let px=tok.x,py=tok.y;if(anim){const k=Math.min(1,anim.t/anim.dur);px=lerp(anim.from[0],anim.to[0],k);py=lerp(anim.from[1],anim.to[1],k);}
      const tx=l.ox+s*(px+.5),ty=l.oy+s*(py+.5),im=heroImg();c.save();c.fillStyle='#fff';c.strokeStyle='#2a1840';c.lineWidth=3*U;c.beginPath();c.arc(tx,ty,s*.42,0,7);c.fill();c.stroke();c.clip();if(im.complete&&im.naturalWidth)c.drawImage(im,tx-s*.45,ty-s*.5,s*.9,s*.9);c.restore();
      const m=1-timer/p.time;c.fillStyle='rgba(0,0,0,.3)';c.fillRect(l.ox,l.oy-18*U,s*B.cols,8*U);c.fillStyle=m<.3?'#ff6080':'#7fd8ff';c.fillRect(l.ox,l.oy-18*U,s*B.cols*m,8*U);},
    hint(){if(anim)return null;const s=solve({...B,sx:tok.x,sy:tok.y});if(!s||!s.length)return null;const l=L(),[dx,dy]=DV[s[0]];return {x:l.ox+l.s*(tok.x+.5+dx*.9),y:l.oy+l.s*(tok.y+.5+dy*.9)};},
    bot(dt){G.bt=(G.bt||0)-dt;if(G.bt>0||anim)return;const s=solve({...B,sx:tok.x,sy:tok.y});if(s&&s.length){move(s[0]);G.bt=.25;}}};}

/* ---------- I2  Breakout: bounce a snowball through the ice wall ---------- */
function mBreakout(p){let br=[],pad=null,ball=null,held=true;
  return {label:p.label,goal:p.goal,
    init(){const a=AR(),cols=p.cols,rows=p.rows,bw=(a.x1-a.x0)/cols;for(let r=0;r<rows;r++)for(let i=0;i<cols;i++)br.push({x:a.x0+bw*i,y:a.y0+r*bw*.42,w:bw,h:bw*.42,hp:r===0&&i%3===1?2:1});
      pad={x:(a.x0+a.x1)/2,w:(a.x1-a.x0)*.22,y:a.y1-6*U};ball={x:pad.x,y:pad.y-14*U,vx:0,vy:0,r:10*U,sp:Math.min(a.x1-a.x0,a.y1-a.y0)*1.35};},
    update(dt){const a=AR();if(P.down)pad.x=clamp(P.x,a.x0+pad.w/2,a.x1-pad.w/2);
      if(held){ball.x=pad.x;ball.y=pad.y-14*U;return;}
      const n=Math.ceil(Math.hypot(ball.vx,ball.vy)*dt/(ball.r*.6))||1;for(let k=0;k<n;k++){ball.x+=ball.vx*dt/n;ball.y+=ball.vy*dt/n;
        if(ball.x<a.x0+ball.r){ball.x=a.x0+ball.r;ball.vx=Math.abs(ball.vx);}if(ball.x>a.x1-ball.r){ball.x=a.x1-ball.r;ball.vx=-Math.abs(ball.vx);}if(ball.y<a.y0-30*U+ball.r){ball.y=a.y0-30*U+ball.r;ball.vy=Math.abs(ball.vy);}
        if(ball.vy>0&&ball.y>pad.y-ball.r&&ball.y<pad.y+10*U&&Math.abs(ball.x-pad.x)<pad.w/2+ball.r){const off=(ball.x-pad.x)/(pad.w/2);const sp=Math.hypot(ball.vx,ball.vy)*1.015,an=-Math.PI/2+clamp(off,-1,1)*1.05;ball.vx=Math.cos(an)*sp;ball.vy=Math.sin(an)*sp;sfx('jump',.4);}
        for(const b of br){if(b.dead)continue;if(ball.x>b.x-ball.r&&ball.x<b.x+b.w+ball.r&&ball.y>b.y-ball.r&&ball.y<b.y+b.h+ball.r){const ox=Math.min(ball.x-(b.x-ball.r),b.x+b.w+ball.r-ball.x),oy=Math.min(ball.y-(b.y-ball.r),b.y+b.h+ball.r-ball.y);if(ox<oy)ball.vx*=-1;else ball.vy*=-1;
          b.hp--;sfx('ice',.6);if(b.hp<=0){b.dead=1;burst(b.x+b.w/2,b.y+b.h/2,12,['#e6f6ff','#bfe6ff','#fff'],180,.5,200,false);score(b.x+b.w/2,b.y+b.h/2);}break;}}}
      if(ball.y>a.y1+40*U&&!G.done){held=true;damage(pad.x,pad.y);}},
    down(x,y){if(held&&!G.done){held=false;const an=-Math.PI/2+rand(-.5,.5);ball.vx=Math.cos(an)*ball.sp;ball.vy=Math.sin(an)*ball.sp;sfx('whoosh');}},
    draw(){const a=AR();panelBG(a.x0-6*U,a.y0-34*U,a.x1-a.x0+12*U,a.y1-a.y0+50*U,'rgba(20,50,90,.28)');
      for(const b of br){if(b.dead)continue;c.fillStyle=b.hp>1?'#7fb8e8':'#cfeeff';c.strokeStyle='#2a5a8a';c.lineWidth=2*U;c.beginPath();c.roundRect(b.x+2*U,b.y+2*U,b.w-4*U,b.h-4*U,5*U);c.fill();c.stroke();c.fillStyle='rgba(255,255,255,.6)';c.fillRect(b.x+6*U,b.y+5*U,b.w*.4,3*U);}
      c.save();c.fillStyle='#ffc83d';c.strokeStyle='#2a1840';c.lineWidth=3*U;c.beginPath();c.roundRect(pad.x-pad.w/2,pad.y-6*U,pad.w,14*U,7*U);c.fill();c.stroke();c.restore();
      glow('#fff',12,()=>{c.fillStyle='#fff';c.beginPath();c.arc(ball.x,ball.y,ball.r,0,7);c.fill();});c.strokeStyle='#9ac8ea';c.lineWidth=2*U;c.beginPath();c.arc(ball.x,ball.y,ball.r,0,7);c.stroke();
      if(held)txt(STR().tapGo||'Tap to throw!',pad.x,pad.y-36*U,16,'#fff');},
    hint(){return held?{x:pad.x,y:pad.y-30*U}:{x:pad.x,y:pad.y,drag:1};},
    bot(dt){if(held){G.down(pad.x,pad.y);return;}const a=AR();let tx=ball.x;if(ball.vy>0){const t=(pad.y-ball.y)/ball.vy;tx=ball.x+ball.vx*t;const w=a.x1-a.x0;let r=((tx-a.x0)%(2*w)+2*w)%(2*w);tx=a.x0+(r>w?2*w-r:r);}
      pad.x=clamp(lerp(pad.x,tx+(G.ofs||(G.ofs=rand(-.3,.3)))*pad.w,Math.min(1,dt*12)),a.x0+pad.w/2,a.x1-pad.w/2);}};}

/* ---------- I3  Timing meter: warm the villagers just right ---------- */
function mMeter(p){const vs=[];let cur=0,m=0,dir=1,timer=0,lock=0;
  return {label:p.label,goal:p.n,
    init(){const a=AR();for(let i=0;i<p.n;i++)vs.push({x:a.x0+(a.x1-a.x0)*(i+.5)/p.n,col:pick(['#e07a3a','#5fd0ff','#ff8fc7','#7dff9a','#b48cff']),thaw:0});},
    zone(){const w=lerp(p.z0,p.z1,cur/(p.n-1||1));return [.68-w/2,.68+w/2];},
    speed(){return lerp(p.s0,p.s1,cur/(p.n-1||1));},
    update(dt){for(const v of vs)if(v.ok)v.thaw=Math.min(1,v.thaw+dt*1.5);if(G.done||cur>=p.n)return;if(lock>0){lock-=dt;return;}
      m+=dir*G.speed()*dt;if(m>1){m=1;dir=-1;}if(m<0){m=0;dir=1;}timer+=dt;if(timer>p.time){timer=0;word(vs[cur].x,H*.3,STR().frozen||'Brrr! Too slow!','#bfe6ff');damage(vs[cur].x,GY-80*U);}},
    down(){if(G.done||cur>=p.n||lock>0)return;const [a,b]=G.zone(),v=vs[cur];
      if(m>=a&&m<=b){v.ok=1;sfx('up');cure(v.x,GY-60*U);score(v.x,GY-120*U,1);cur++;timer=0;lock=.5;m=0;dir=1;}
      else if(m>.92){sfx('hurt');word(v.x,GY-160*U,STR().tooHot||'Too hot!','#ff8a6a');damage(v.x,GY-80*U);lock=.4;}
      else{sfx('cool');word(v.x,GY-160*U,STR().tooCold||'Too cold!','#bfe6ff');lock=.35;}},
    draw(){const a=AR();for(let i=0;i<vs.length;i++){const v=vs[i],y=GY-6*U,k=U*(wide?.62:.5);c.save();c.translate(v.x,y);c.scale(k,k);OL=2.2/k;villagerP(T,{col:v.col,free:v.ok&&v.thaw>.9});c.restore();OL=2.2;
        if(v.thaw<1){c.save();c.globalAlpha=.75*(1-v.thaw);c.fillStyle='#cfefff';c.strokeStyle='#8ac8f0';c.lineWidth=3*U;c.beginPath();c.roundRect(v.x-40*k/U*U,y-150*k,80*k,155*k,14*U);c.fill();c.stroke();c.globalAlpha*=.8;c.fillStyle='#fff';c.fillRect(v.x-28*k,y-140*k,8*k,90*k);c.restore();}}
      if(cur<vs.length&&!G.done){const v=vs[cur],bw=Math.min(240*U,W*.6),bx=clamp(v.x-bw/2,8,W-bw-8),by=a.y0+10*U,[za,zb]=G.zone();
        const g=c.createLinearGradient(bx,0,bx+bw,0);g.addColorStop(0,'#4a90e2');g.addColorStop(.55,'#9ad0ff');g.addColorStop(.9,'#ffb36b');g.addColorStop(1,'#ff4d4d');
        c.save();c.fillStyle=g;c.strokeStyle='#2a1840';c.lineWidth=3*U;c.beginPath();c.roundRect(bx,by,bw,24*U,12*U);c.fill();c.stroke();
        c.fillStyle='rgba(125,255,154,.85)';c.fillRect(bx+bw*za,by+3*U,bw*(zb-za),18*U);c.fillStyle='#2a1840';c.beginPath();c.moveTo(bx+bw*m,by-4*U);c.lineTo(bx+bw*m-9*U,by-16*U);c.lineTo(bx+bw*m+9*U,by-16*U);c.fill();c.fillRect(bx+bw*m-2*U,by-4*U,4*U,32*U);
        const tl=1-timer/p.time;c.fillStyle='rgba(0,0,0,.3)';c.fillRect(bx,by+32*U,bw,6*U);c.fillStyle='#bfe6ff';c.fillRect(bx,by+32*U,bw*tl,6*U);c.restore();
        c.strokeStyle='#ffd23f';c.lineWidth=3*U;c.beginPath();c.moveTo(v.x,by+44*U);c.lineTo(v.x,GY-170*U*(wide?.62:.5));c.setLineDash([6*U,6*U]);c.stroke();c.setLineDash([]);}},
    hint(){return cur<vs.length?{x:vs[cur].x,y:GY-100*U}:null;},
    bot(){const [a,b]=G.zone();if(m>a+(b-a)*.25&&m<b-(b-a)*.25)G.down();}};}

/* ---------- I7  Pattern-lock rune: trace the shape in one stroke ---------- */
function mTrace(p){let R=0,tgt=[],path=[],timer=0,flashBad=0,done=0;
  function nodes(){const a=AR(),s=Math.min((a.x1-a.x0),(a.y1-a.y0))*.36,cx=(a.x0+a.x1)/2,cy=(a.y0+a.y1)/2;const n=[];for(let y=0;y<3;y++)for(let x=0;x<3;x++)n.push({x:cx+(x-1)*s,y:cy+(y-1)*s});return n;}
  function between(a,b){const ax=a%3,ay=Math.floor(a/3),bx=b%3,by=Math.floor(b/3);if((ax+bx)%2===0&&(ay+by)%2===0)return ((ay+by)/2)*3+(ax+bx)/2;return -1;}
  function rune(len){for(let t=0;t<500;t++){const r=[Math.floor(Math.random()*9)];while(r.length<len){const o=[];for(let i=0;i<9;i++){if(r.includes(i))continue;const m=between(r[r.length-1],i);if(m>=0&&!r.includes(m))continue;o.push(i);}if(!o.length)break;r.push(pick(o));}if(r.length===len)return r;}return [0,1,2,5,8];}
  function next(){tgt=rune(p.lens[Math.min(R,p.lens.length-1)]);path=[];timer=0;}
  return {label:p.label,goal:p.lens.length,init(){next();},
    update(dt){flashBad=Math.max(0,flashBad-dt);done=Math.max(0,done-dt);if(G.done||done>0)return;timer+=dt;if(timer>p.time){timer=0;path=[];word(W*.6,H*.25,STR().frozen||'Brrr! Too slow!','#bfe6ff');const n=nodes();damage(n[4].x,n[4].y);next();}},
    tryAdd(x,y){const n=nodes();for(let i=0;i<9;i++){if(path.includes(i))continue;if(Math.hypot(n[i].x-x,n[i].y-y)<30*U){if(tgt[path.length]===i){path.push(i);sfx('twinkle',.5);if(path.length===tgt.length){done=.9;R++;sfx('up');burst(n[i].x,n[i].y,30,['#bfe6ff','#ff8fe8','#fff'],260,.8,100,true);score(n[i].x,n[i].y,1);if(!G.done)setTimeout(()=>{if(G&&!G.done)next();},800);}}
        else{flashBad=.4;sfx('oops');path=[];timer+=1.5;}return;}}},
    down(x,y){if(done>0)return;path=[];G.tryAdd(x,y);},move(x,y){if(P.down&&done<=0&&path.length)G.tryAdd(x,y);},up(){if(done<=0&&path.length&&path.length<tgt.length){path=[];}},
    draw(){const a=AR(),n=nodes();panelBG(a.x0+(a.x1-a.x0)*.12,a.y0-8*U,(a.x1-a.x0)*.76,a.y1-a.y0+16*U,'rgba(90,140,210,.35)');
      c.save();c.lineCap='round';c.lineJoin='round';c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=12*U;c.beginPath();tgt.forEach((i,k)=>k?c.lineTo(n[i].x,n[i].y):c.moveTo(n[i].x,n[i].y));c.stroke();
      c.setLineDash([2*U,10*U]);c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=3*U;c.stroke();c.setLineDash([]);
      if(path.length){glow('#ff8fe8',14,()=>{c.strokeStyle=flashBad>0?'#ff4060':'#ff8fe8';c.lineWidth=8*U;c.beginPath();path.forEach((i,k)=>k?c.lineTo(n[i].x,n[i].y):c.moveTo(n[i].x,n[i].y));if(P.down&&done<=0)c.lineTo(P.x,P.y);c.stroke();});}c.restore();
      for(let i=0;i<9;i++){const on=path.includes(i),start=tgt[0]===i&&!path.length;c.save();c.translate(n[i].x,n[i].y);if(start)glow('#ffd23f',22,()=>S([[0,-22],[16,0],[0,22],[-16,0]],'#ffd23f',{sharp:1}));
        S([[0,-16],[12,0],[0,16],[-12,0]],on?'#ff8fe8':flashBad>0?'#ff8a8a':'#cfeeff',{sharp:1});c.restore();}
      const tl=1-timer/p.time,bw=(a.x1-a.x0)*.6,bx=(a.x0+a.x1)/2-bw/2;c.fillStyle='rgba(0,0,0,.3)';c.fillRect(bx,a.y0-22*U,bw,8*U);c.fillStyle=tl<.3?'#ff6080':'#bfe6ff';c.fillRect(bx,a.y0-22*U,bw*tl,8*U);},
    hint(){const n=nodes(),i=tgt[path.length];return i!=null?{x:n[i].x,y:n[i].y,drag:path.length>0}:null;},
    bot(dt){G.bt=(G.bt||0)-dt;if(G.bt>0||done>0)return;const n=nodes();P.down=true;for(const i of tgt){P.x=n[i].x;P.y=n[i].y;if(i===tgt[0])G.down(n[i].x,n[i].y);else G.move(n[i].x,n[i].y);}P.down=false;G.up();G.bt=.6;}};}

/* ---------- I8  Stack: tap to drop ice blocks and build a tower ---------- */
function mStack(p){let st=[],mv=null,fall=null,bh=0,chips=[];const AR=()=>wide?{x0:W*.32,x1:W*.86,y0:H*.17,y1:GY-26*U}:{x0:W*.42,x1:W*.96,y0:H*.2,y1:GY-10*U};
  return {label:p.label,goal:p.n,
    init(){const a=AR();bh=(a.y1-a.y0)/(p.n+2.2);const w=(a.x1-a.x0)*.36;st.push({x:(a.x0+a.x1)/2-w/2,w});this.spawn();},
    spawn(){const a=AR(),top=st[st.length-1];mv={x:a.x0,w:top.w,dir:1,sp:(a.x1-a.x0)*lerp(p.s0,p.s1,(st.length-1)/p.n)};},
    update(dt){const a=AR();for(const ch of chips){ch.vy+=1600*U*dt;ch.y+=ch.vy*dt;ch.r+=ch.vr*dt;}chips=chips.filter(ch=>ch.y<H+50);
      if(fall){fall.y+=fall.vy*dt;fall.vy+=2400*U*dt;const ty=a.y1-bh*st.length;if(fall.y>=ty){this.land();}return;}
      if(mv&&!G.done){mv.x+=mv.dir*mv.sp*dt;if(mv.x+mv.w>a.x1){mv.x=a.x1-mv.w;mv.dir=-1;}if(mv.x<a.x0){mv.x=a.x0;mv.dir=1;}}},
    land(){const a=AR(),top=st[st.length-1],f=fall;fall=null;const l=Math.max(f.x,top.x),r=Math.min(f.x+f.w,top.x+top.w),y=a.y1-bh*st.length;
      if(r-l<=4*U){sfx('hurt');chips.push({x:f.x,y,w:f.w,vy:0,r:0,vr:rand(-3,3)});damage(f.x+f.w/2,y);this.spawn();return;}
      let nx=l,nw=r-l;if(Math.abs(f.x-top.x)<5*U){nx=top.x;nw=Math.min(top.w*1.06,(a.x1-a.x0)*.36);sfx('up');word(nx+nw/2,y-20*U,STR().perfect||'Perfect!','#fff8a0');}
      else{sfx('ice');if(f.x<l)chips.push({x:f.x,y,w:l-f.x,vy:0,r:0,vr:-2});if(f.x+f.w>r)chips.push({x:r,y,w:f.x+f.w-r,vy:0,r:0,vr:2});}
      st.push({x:nx,w:nw});score(nx+nw/2,y);if(!G.done)this.spawn();else{mv=null;cure((a.x0+a.x1)/2,a.y0);}},
    down(){if(!mv||fall||G.done)return;const a=AR();fall={x:mv.x,w:mv.w,y:a.y0-bh*.2,vy:0};mv=null;sfx('whoosh',.4);},
    block(x,y,w,col){c.save();c.fillStyle=col||'#cfeeff';c.strokeStyle='#3a6a9a';c.lineWidth=2.5*U;c.beginPath();c.roundRect(x,y,w,bh-2*U,6*U);c.fill();c.stroke();c.fillStyle='rgba(255,255,255,.7)';c.fillRect(x+5*U,y+4*U,w*.45,4*U);c.restore();},
    draw(){const a=AR(),cx=(a.x0+a.x1)/2;const topY=a.y1-bh*(p.n+1);
      inK(()=>{villagerP(T,{col:'#ff8fc7',free:G.done});},cx,topY-4*U,U*.42);if(!G.done){c.strokeStyle='#bfe6ff';c.lineWidth=4*U;c.beginPath();c.moveTo(cx-30*U,topY-30*U);c.lineTo(cx+30*U,topY-10*U);c.moveTo(cx+30*U,topY-30*U);c.lineTo(cx-30*U,topY-10*U);c.stroke();}
      c.strokeStyle='rgba(255,255,255,.35)';c.setLineDash([5*U,7*U]);c.lineWidth=2*U;c.beginPath();c.moveTo(a.x0,topY+bh*.9);c.lineTo(a.x1,topY+bh*.9);c.stroke();c.setLineDash([]);
      st.forEach((b,i)=>this.block(b.x,a.y1-bh*i,b.w,i?null:'#8aa6c4'));
      if(mv){c.strokeStyle='#5a6a7a';c.lineWidth=3*U;c.beginPath();c.moveTo(mv.x+mv.w/2,a.y0-40*U);c.lineTo(mv.x+mv.w/2,a.y0-bh*.2);c.stroke();this.block(mv.x,a.y0-bh*.2,mv.w,'#e6f6ff');}
      if(fall)this.block(fall.x,fall.y,fall.w,'#e6f6ff');
      for(const ch of chips){c.save();c.translate(ch.x+ch.w/2,ch.y+bh/2);c.rotate(ch.r);this.block(-ch.w/2,-bh/2,ch.w,'#a8d8f0');c.restore();}},
    hint(){return mv?{x:mv.x+mv.w/2,y:AR().y0}:null;},
    bot(){if(!mv||fall)return;const top=st[st.length-1];if(Math.abs(mv.x-top.x)<Math.max(3*U,mv.sp*.012))G.down();}};}

/* ---------- I9  Shell game: follow the mirror the advisor hid in ---------- */
function mShell(p){let ms=[],ph='show',t=0,swaps=[],sw=null,hid=0,rnd=0,res=0;
  function setup(){const a=AR(),n=p.mirrors[Math.min(rnd,p.mirrors.length-1)];ms=[];for(let i=0;i<n;i++)ms.push({slot:i,x:0,y:0});hid=Math.floor(Math.random()*n);ph='show';t=0;
    swaps=[];for(let k=0;k<p.swaps[Math.min(rnd,p.swaps.length-1)];k++){let i=Math.floor(Math.random()*n),j=Math.floor(Math.random()*(n-1));if(j>=i)j++;swaps.push([i,j]);}sw=null;}
  function slotX(i,n){const a=AR();return a.x0+(a.x1-a.x0)*(i+.5)/n;}
  return {label:p.label,goal:p.mirrors.length,init(){setup();},
    update(dt){t+=dt;const n=ms.length;
      if(ph==='show'&&t>1.6){ph='swap';t=0;}
      if(ph==='swap'){const dur=lerp(.55,.28,rnd/(p.mirrors.length-1||1));if(!sw){if(!swaps.length){ph='pick';t=0;return;}const [i,j]=swaps.shift();const a=ms.find(m=>m.slot===i),b=ms.find(m=>m.slot===j);sw={a,b,t:0,dur};sfx('whoosh',.3);}
        sw.t+=dt;if(sw.t>=sw.dur){const s=sw.a.slot;sw.a.slot=sw.b.slot;sw.b.slot=s;sw=null;}}
      if(ph==='res'&&t>1.3){if(G.done)return;rnd+=res?1:0;setup();}},
    pos(m){const n=ms.length,a=AR();let x=slotX(m.slot,n),y=(a.y0+a.y1)/2+20*U;if(sw&&(m===sw.a||m===sw.b)){const o=m===sw.a?sw.b:sw.a,k=sw.t/sw.dur,e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;x=lerp(slotX(m.slot,n),slotX(o.slot,n),e);y+=(m===sw.a?-1:1)*Math.sin(k*Math.PI)*40*U;}return {x,y};},
    down(x,y){if(ph!=='pick'||G.done)return;const n=ms.length;let best=null,bd=1e9;for(const m of ms){const q=G.pos(m),d=Math.abs(q.x-x);if(d<bd){bd=d;best=m;}}if(!best||bd>(AR().x1-AR().x0)/n*.6)return;
      ph='res';t=0;const ok=ms.indexOf(best)===hid;res=ok;best.open=1;const q=G.pos(best);if(ok){sfx('up');score(q.x,q.y-60*U,1);}else{sfx('oops');damage(q.x,q.y);}},
    draw(){const a=AR(),n=ms.length,mh=Math.min((a.y1-a.y0)*.8,170*U),mw=Math.min((a.x1-a.x0)/n*.7,90*U);
      ms.forEach((m,i)=>{const q=G.pos(m),show=(ph==='show'&&i===hid)||(ph==='res'&&(i===hid||m.open));
        c.save();c.translate(q.x,q.y);if(show){const k=U*.42;inK(()=>advisorP(T,{}),0,mh*.45,k);if(ph==='res'&&m.open&&i!==hid)inK(()=>capP(T,{}),0,mh*.45,U*.38);}
        c.globalAlpha=show?.35:.92;const g=c.createLinearGradient(-mw/2,-mh/2,mw/2,mh/2);g.addColorStop(0,'#e8f8ff');g.addColorStop(.5,'#9fd2f2');g.addColorStop(1,'#d8f0ff');c.fillStyle=g;c.strokeStyle='#ffd23f';c.lineWidth=5*U;
        c.beginPath();c.ellipse(0,0,mw/2,mh/2,0,0,7);c.fill();c.stroke();c.globalAlpha=1;c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=3*U;c.beginPath();c.moveTo(-mw*.2,-mh*.25);c.lineTo(-mw*.05,-mh*.35);c.stroke();c.restore();m.open=ph==='res'?m.open:0;});
      if(ph==='show')txt(STR().watch,(a.x0+a.x1)/2,a.y0+6*U,18,'#fff');if(ph==='pick')txt(STR().whichOne||'Which mirror?',(a.x0+a.x1)/2,a.y0+6*U,18,'#ffd23f');},
    hint(){if(ph!=='pick')return null;const q=G.pos(ms[0]);return {x:q.x,y:q.y};},
    bot(){if(ph==='pick'){const q=G.pos(ms[hid]);G.down(q.x,q.y);}}};}

/* ---------- I10  Ice Dragon: volley the frost orb back (tennis with a dragon) ---------- */
function bVolley(p){const B={x:0,y:0,flash:0,st:'idle',t:0,stun:0,rally:0};let orb=null,cd=0,hp=p.hp;
  const pos=()=>({x:W*.7+Math.sin(T*.7)*W*.08,y:H*(wide?.34:.3)+Math.sin(T*1.3)*H*.04});
  function hero(){const h=heroPos();return {x:h.x+30*U,y:h.y};}
  function shoot(back){const d=pos(),h=hero(),from=back?h:{x:d.x-60*U,y:d.y+20*U},to=back?d:h;const sp=(p.speed+orb_r*60)*U*(back?1.25:1);orb={x:from.x,y:from.y,fx:from.x,fy:from.y,tx:to.x,ty:to.y,t:0,dur:Math.hypot(to.x-from.x,to.y-from.y)/sp,back,fake:!back&&p.fakes&&hp<=p.hp/2&&Math.random()<.3};}
  let orb_r=0;
  return {boss:p.name,goal:p.hp,count:0,
    update(dt){B.flash=Math.max(0,B.flash-dt);cd=Math.max(0,cd-dt);const d=pos();B.x=d.x;B.y=d.y;if(G.done)return;
      if(B.stun>0){B.stun-=dt;B.st='hurt';if(B.stun<=0)B.st='idle';return;}
      if(!orb){B.t+=dt;if(B.t>p.wait){B.st='charge';if(B.t>p.wait+.6){B.st='fire';orb_r=0;shoot(false);B.t=0;sfx('ice');}}return;}
      orb.t+=dt;const k=Math.min(1,orb.t/orb.dur);orb.x=lerp(orb.fx,orb.tx,k);orb.y=lerp(orb.fy,orb.ty,k)-Math.sin(k*Math.PI)*40*U;
      if(k>=1){if(orb.back){const returns=orb_r<p.maxRally&&Math.random()<p.returnP-orb_r*.15;if(returns){orb_r++;B.st='fire';sfx('ice');const h=hero();orb={x:orb.x,y:orb.y,fx:B.x-60*U,fy:B.y+20*U,tx:h.x,ty:h.y,t:0,dur:Math.hypot(h.x-B.x,h.y-B.y)/((p.speed+orb_r*60)*U*1.1),back:false};}
          else{orb=null;B.flash=.4;B.stun=p.stun;G.count++;setBanner();sfx('hit');shake=.5;burst(B.x,B.y,40,['#bfe6ff','#fff','#7fd8ff'],320,.9,100,true);word(B.x,B.y-60*U,pick(['Bonk!','Great!','Smash!']));if(G.count>=G.goal)win();}}
        else{const f=orb.fake;orb=null;if(f){sfx('poof');dust(hero().x,hero().y,10,['#c8a0ff']);}else damage(hero().x,hero().y);B.t=0;}}},
    inRing(){if(!orb||orb.back)return false;const h=hero();return Math.hypot(orb.x-h.x,orb.y-h.y)<p.ring*U;},
    down(x,y){if(G.done)return;if(cd>0)return;cd=.45;HA.act=.3;if(G.inRing()){if(orb.fake){sfx('oops');word(hero().x,hero().y-70*U,STR().fake||'That one was fake!','#c8a0ff');damage(hero().x,hero().y);orb=null;return;}sfx('claw');zap(orb.x,orb.y);const h=hero(),d=pos();orb={x:orb.x,y:orb.y,fx:orb.x,fy:orb.y,tx:d.x,ty:d.y,t:0,dur:Math.hypot(d.x-orb.x,d.y-orb.y)/((p.speed+orb_r*60)*U*1.3),back:true};}
      else{sfx('cool');word(hero().x+40*U,hero().y-60*U,STR().tooEarly||'Too early!','#fff');}},
    draw(){const k=Math.min(W,H*.9)/440*.85;c.save();c.translate(B.x,B.y);c.scale(k,k);OL=2.2/k;dragonP(T,B.st==='hurt'?'hurt':B.st,B.flash>0);c.restore();OL=2.2;head('dragon',B.x-40*k,B.y-60*k);
      if(B.stun>0){for(let i=0;i<3;i++)star(B.x+Math.cos(T*5+i*2)*40*U,B.y-70*U+Math.sin(T*5+i*2)*10*U,8*U,'#ffd23f');}
      const h=hero();c.save();c.strokeStyle=G.inRing()?'#7dff9a':'rgba(255,255,255,.55)';c.lineWidth=(G.inRing()?6:3)*U;c.setLineDash([8*U,6*U]);c.beginPath();c.arc(h.x,h.y,p.ring*U,0,7);c.stroke();c.setLineDash([]);c.restore();
      if(orb){glow(orb.fake?'#c080ff':'#9fe0ff',22,()=>{c.fillStyle=orb.fake?'#c8a0ff':'#e6f8ff';c.beginPath();c.arc(orb.x,orb.y,16*U,0,7);c.fill();});star(orb.x,orb.y,9*U,orb.fake?'#7a3ab0':'#4fa8e0');}},
    hint(){return orb&&!orb.back?{x:hero().x,y:hero().y}:null;},
    bot(){if(G.inRing()&&!orb.fake&&cd<=0){const h=hero();if(Math.hypot(orb.x-h.x,orb.y-h.y)<p.ring*U*.7)G.down(h.x,h.y);}}};}
