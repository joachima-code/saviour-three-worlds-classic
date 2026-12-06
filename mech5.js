/* ===== v5.2 Titan of Chaos: four one-of-a-kind phases ===== */
const DIR4={U:[0,-1],D:[0,1],L:[-1,0],R:[1,0]},OPP4={U:'D',D:'U',L:'R',R:'L'};
function arrowAt(x,y,d,r,col){const ang={R:0,D:Math.PI/2,L:Math.PI,U:-Math.PI/2}[d];c.save();c.translate(x,y);c.rotate(ang);c.fillStyle=col;c.strokeStyle='#2a1840';c.lineWidth=4*U;c.beginPath();c.moveTo(r,0);c.lineTo(0,-r*.8);c.lineTo(0,-r*.35);c.lineTo(-r,-r*.35);c.lineTo(-r,r*.35);c.lineTo(0,r*.35);c.lineTo(0,r*.8);c.closePath();c.fill();c.stroke();c.restore();}

/* ---------- T1  Dance-arrow runes: swipe the way each arrow points (red = opposite!) ---------- */
function mRunes(p,drawT){let cur=null,t0=null,fl=0,n=0;
  const C=()=>({x:W*(wide?.46:.5),y:H*(wide?.42:.36)});
  function next(){const d=pick(['U','D','L','R']);const red=n>=3&&Math.random()<p.red;const dur=lerp(p.t0,p.t1,Math.min(1,n/(p.goal-1)));cur={d,red,t:0,dur,done:0};n++;}
  function judge(d){if(!cur||cur.done)return;const want=cur.red?OPP4[cur.d]:cur.d;const c0=C();if(d===want){cur.done=1;sfx('claw');fl=.25;burst(c0.x,c0.y,26,cur.red?['#ff6080','#fff']:['#7fd8ff','#ffd23f','#fff'],300,.6,0,true);score(c0.x,c0.y-60*U);setTimeout(()=>{if(G&&!G.done)next();},300);}
    else{cur.done=1;sfx('oops');word(c0.x,c0.y-70*U,STR().wrongWay||'Wrong way!','#ff8a8a');damage(c0.x,c0.y);setTimeout(()=>{if(G&&!G.done)next();},500);}}
  return {label:p.label,goal:p.goal,drawBg:()=>drawT({flash:fl>0}),
    init(){next();},
    update(dt){fl=Math.max(0,fl-dt);if(!cur||cur.done||G.done)return;cur.t+=dt;if(cur.t>cur.dur){cur.done=1;const c0=C();sfx('roar',.5);shake=.4;word(c0.x,c0.y-70*U,STR().tooSlow||'Too slow!','#ff8a8a');damage(c0.x,c0.y);setTimeout(()=>{if(G&&!G.done)next();},500);}},
    down(x,y){t0=[x,y];},
    move(x,y){if(!P.down||!t0)return;const dx=x-t0[0],dy=y-t0[1];if(Math.hypot(dx,dy)>42*U){judge(Math.abs(dx)>Math.abs(dy)?(dx>0?'R':'L'):(dy>0?'D':'U'));t0=null;}},
    up(){t0=null;},
    draw(){if(!cur||cur.done)return;const c0=C(),r=Math.min(W,H)*.13,k=1-cur.t/cur.dur;
      c.save();glow(cur.red?'#ff3050':'#7fd8ff',30,()=>{c.fillStyle='rgba(20,10,40,.8)';c.beginPath();c.arc(c0.x,c0.y,r*1.25,0,7);c.fill();});
      c.strokeStyle=cur.red?'#ff3050':'#ffd23f';c.lineWidth=8*U;c.beginPath();c.arc(c0.x,c0.y,r*1.25,-Math.PI/2,-Math.PI/2+Math.PI*2*k);c.stroke();c.restore();
      arrowAt(c0.x,c0.y,cur.d,r*.75,cur.red?'#ff6080':'#7fd8ff');if(cur.red)txt(STR().opposite||'Opposite!',c0.x,c0.y+r*1.25+26*U,18,'#ff8090');},
    hint(){if(!cur||cur.done)return null;const c0=C(),dd=DIR4[cur.red?OPP4[cur.d]:cur.d];return {x:c0.x+dd[0]*60*U,y:c0.y+dd[1]*60*U};},
    bot(dt){if(!cur||cur.done||cur.t<.3)return;judge(cur.red?OPP4[cur.d]:cur.d);}};}

/* ---------- T2  Balance: tilt the bridge so the colour orb doesn't roll off ---------- */
function mBalance(p,drawT){let s=0,v=0,tilt=0,pt=0,surv=0,gust=0,gt=0,reset=0;
  const C=()=>({x:W*(wide?.47:.5),y:H*(wide?.5:.46),L:Math.min(W*(wide?.5:.84),380*U)});
  return {label:p.label,goal:100,pct:1,drawBg:()=>drawT({slam:gust>0?1:0}),
    update(dt){if(G.done)return;if(reset>0){reset-=dt;return;}surv+=dt;G.count=Math.min(100,Math.floor(surv/p.time*100));setBanner();if(surv>=p.time){win();return;}
      gt-=dt;if(gt<=0){gt=rand(p.gustEvery*.7,p.gustEvery*1.3);gust=.9;G.gdir=pick([-1,1]);sfx('wind',.6);shake=.3;}gust=Math.max(0,gust-dt);
      const lvl=Math.min(1,surv/p.time);tilt=Math.sin(T*p.wob)*p.amp*(.6+lvl*.6)+(gust>0?G.gdir*p.gustA:0);
      const c0=C();if(P.down){pt=clamp((P.x-c0.x)/(c0.L/2),-1,1)*p.maxT;}else pt*=Math.pow(.02,dt);
      const a=clamp(tilt+pt,-.6,.6);v+=Math.sin(a)*p.g*dt;v*=Math.pow(.6,dt);s+=v*dt;
      if(Math.abs(s)>1){sfx('hurt');damage(c0.x+Math.sign(s)*c0.L/2,c0.y);s=0;v=0;reset=.8;pt=0;}},
    draw(){const c0=C(),a=clamp(tilt+pt,-.6,.6);c.save();c.translate(c0.x,c0.y);
      inK(()=>S([[-22,60],[0,0],[22,60]],'#6a4f8a',{ao:1}),0,6*U,U);
      c.rotate(a);const g=c.createLinearGradient(-c0.L/2,0,c0.L/2,0);['#ff6b6b','#ffd23f','#7dff9a','#5fd0ff','#b48cff'].forEach((col,i)=>g.addColorStop(i/4,col));
      c.fillStyle=g;c.strokeStyle='#2a1840';c.lineWidth=3*U;c.beginPath();c.roundRect(-c0.L/2,-7*U,c0.L,14*U,7*U);c.fill();c.stroke();
      for(const sx of [-1,1]){c.fillStyle='#ff3050';c.fillRect(sx*c0.L/2-(sx>0?10*U:0),-16*U,10*U,9*U);}
      if(reset<=0){const ox=s*c0.L/2;glow('#ffffff',20,()=>{const gg=c.createRadialGradient(ox-6*U,-30*U,2,ox,-22*U,20*U);gg.addColorStop(0,'#fff');gg.addColorStop(1,'#ff8fe8');c.fillStyle=gg;c.beginPath();c.arc(ox,-22*U,16*U,0,7);c.fill();});}
      c.restore();if(gust>0)txt(STR().gust||'Whoosh!',c0.x+G.gdir*c0.L*.3,c0.y-90*U,20,'#c8e8ff');},
    hint(){const c0=C();return {x:c0.x-Math.sign(s||1)*c0.L*.3,y:c0.y+50*U,drag:1};},
    bot(){const c0=C();const want=clamp(-tilt-s*.9-v*.9,-p.maxT,p.maxT);P.down=true;P.x=c0.x+want/p.maxT*c0.L/2;}};}

/* ---------- T3  Tug of light: tap fast to push your rainbow into the Titan's beam ---------- */
function mTug(p,drawT){let m=0,surge=0,st=0,pause=0,taps=0;
  const hp=()=>{const h=heroPos();return {x:h.x+20*U,y:h.y+10*U};},tp=()=>({x:W*.7,y:GY+20*U-320*U*(wide?.62:.5)});
  return {label:p.label,goal:100,pct:1,drawBg:()=>drawT({flash:surge<=0&&m>.5,weak:m>.6}),
    update(dt){if(G.done)return;if(pause>0){pause-=dt;return;}st-=dt;if(st<=0){st=rand(p.surgeEvery*.7,p.surgeEvery*1.3);surge=p.surgeT;sfx('roar',.6);shake=.3;}surge=Math.max(0,surge-dt);
      m-=(surge>0?p.surgeF:p.force)*dt;G.count=Math.max(0,Math.min(100,Math.round((m+1)/2*100)));setBanner();
      if(m>=1){win();return;}if(m<=-1){const h=hp();damage(h.x,h.y);m=-.2;pause=.8;}},
    down(){if(G.done||pause>0)return;m+=p.push;taps++;if(taps%3===0)sfx('twinkle',.3);},
    draw(){const a=hp(),b=tp(),k=(m+1)/2,mx=lerp(a.x,b.x,k),my=lerp(a.y,b.y,k);c.save();c.lineCap='round';
      const g=c.createLinearGradient(a.x,a.y,mx,my);['#ff6b6b','#ffd23f','#7dff9a','#5fd0ff','#b48cff'].forEach((col,i)=>g.addColorStop(i/4,col));
      glow('#fff',20,()=>{c.strokeStyle=g;c.lineWidth=(16+Math.sin(T*30)*3)*U;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(mx,my);c.stroke();});
      glow('#a020ff',20,()=>{c.strokeStyle=surge>0?'#ff2060':'#5a1a8a';c.lineWidth=(surge>0?22:16)*U;c.beginPath();c.moveTo(b.x,b.y);c.lineTo(mx,my);c.stroke();});
      for(let i=0;i<5;i++){star(mx+rand(-18,18)*U,my+rand(-18,18)*U,rand(5,11)*U,pick(['#fff','#ffd23f','#ff8fe8']));}c.restore();
      if(surge>0)txt(STR().fasterTap||'Tap faster!',W*.5,H*.22,22,'#ff8090');},
    hint(){return {x:W*.5,y:H*.6};},
    bot(dt){G.bt=(G.bt||0)-dt;if(G.bt<=0){G.down();G.bt=1/8.5;}}};}

/* ---------- T4  Space-Invaders finale: destroy the chaos sparks with your auto-firing light ---------- */
function mInvaders(p,drawT){let sx=0,shots=[],bolts=[],inv2=[],fdir=1,fx=0,fy=0,fire=0,kills=0;
  const A=()=>wide?{x0:W*.26,x1:W*.96,y0:H*.12,y1:GY-30*U}:{x0:W*.06,x1:W*.94,y0:H*.14,y1:GY-30*U};
  function form(){inv2=[];const a=A();for(let r=0;r<p.rows;r++)for(let i=0;i<p.cols;i++)inv2.push({i,r,dead:0});fx=0;fy=0;}
  function pos(e){const a=A(),gw=(a.x1-a.x0)*.62,cw=gw/(p.cols-1||1);return {x:a.x0+(a.x1-a.x0-gw)/2+fx+e.i*cw,y:a.y0+30*U+fy+e.r*42*U};}
  return {label:p.label,goal:p.rows*p.cols,noHero:1,drawBg:()=>drawT({weak:1}),
    init(){const a=A();sx=(a.x0+a.x1)/2;form();},
    update(dt){if(G.done)return;const a=A(),gw=(a.x1-a.x0)*.62,lim=(a.x1-a.x0-gw)/2;const alive=inv2.filter(e=>!e.dead);const sp=p.speed*U*(1+(1-alive.length/inv2.length)*1.2);
      fx+=fdir*sp*dt;if(Math.abs(fx)>lim){fx=Math.sign(fx)*lim;fdir*=-1;fy+=p.step*U;}
      if(P.down)sx=clamp(lerp(sx,P.x,Math.min(1,dt*14)),a.x0+20*U,a.x1-20*U);
      fire-=dt;if(fire<=0){fire=p.rate;shots.push({x:sx,y:a.y1-30*U});sfx('wand',.18);}
      for(const s of shots){s.y-=520*U*dt;for(const e of alive){if(e.dead)continue;const q=pos(e);if(Math.hypot(q.x-s.x,q.y-s.y)<23*U){e.dead=1;s.dead=1;kills++;burst(q.x,q.y,12,['#b48cff','#fff','#ffd23f'],180,.4,0,true);G.count=kills;setBanner();sfx('poof',.4);if(kills>=G.goal){win();return;}break;}}}
      shots=shots.filter(s=>!s.dead&&s.y>a.y0-20*U);
      if(alive.length&&Math.random()<p.boltP*dt*(1+kills/G.goal)){const e=pick(alive),q=pos(e);bolts.push({x:q.x,y:q.y+12*U});}
      for(const b of bolts){b.y+=p.boltS*U*(wide?.72:1)*dt;if(!b.hit&&Math.abs(b.x-sx)<22*U&&Math.abs(b.y-(a.y1-20*U))<18*U){b.hit=1;damage(sx,a.y1-20*U);}}bolts=bolts.filter(b=>!b.hit&&b.y<H);
      const low=Math.max(...alive.map(e=>pos(e).y));if(low>a.y1-70*U){damage(sx,a.y1-20*U);fy=0;}},
    draw(){const a=A();for(const e of inv2){if(e.dead)continue;const q=pos(e);c.save();glow('#a020ff',14,()=>{c.fillStyle='#3a1060';c.beginPath();c.arc(q.x,q.y,15*U,0,7);c.fill();});
        c.strokeStyle='#b48cff';c.lineWidth=2*U;for(let k=0;k<6;k++){const an=k/6*6.283+T*2;c.beginPath();c.moveTo(q.x+Math.cos(an)*15*U,q.y+Math.sin(an)*15*U);c.lineTo(q.x+Math.cos(an)*22*U,q.y+Math.sin(an)*22*U);c.stroke();}
        c.fillStyle='#ff4060';c.beginPath();c.arc(q.x-5*U,q.y-2*U,3*U,0,7);c.arc(q.x+5*U,q.y-2*U,3*U,0,7);c.fill();c.restore();}
      for(const s of shots){glow('#fff8a0',10,()=>{c.fillStyle='#fff8a0';c.fillRect(s.x-3*U,s.y-12*U,6*U,18*U);});}
      for(const b of bolts){c.strokeStyle='#ff4060';c.lineWidth=4*U;c.beginPath();c.moveTo(b.x,b.y-10*U);c.lineTo(b.x+5*U,b.y);c.lineTo(b.x-5*U,b.y+5*U);c.lineTo(b.x,b.y+14*U);c.stroke();}
      const y=a.y1-20*U;glow('#ffffff',16,()=>{c.fillStyle='#ffffff';c.beginPath();c.ellipse(sx,y+14*U,34*U,12*U,0,0,7);c.fill();});['#ff6b6b','#ffd23f','#7dff9a','#5fd0ff'].forEach((col,i)=>{c.fillStyle=col;c.fillRect(sx-30*U+i*15*U,y+20*U,14*U,4*U);});heroToken(sx,y-4*U,20*U);},
    dbg(){return {sx:Math.round(sx),fy:Math.round(fy),kills,alive:inv2.filter(e=>!e.dead).length,b:bolts.map(b=>[Math.round(b.x),Math.round(b.y)])};},
    hint(){return {x:sx,y:A().y1-20*U,drag:1};},
    bot(){const a=A(),y=a.y1-20*U;const alive=inv2.filter(e=>!e.dead);if(!alive.length)return;const danger=x=>bolts.some(b=>Math.abs(b.x-x)<40*U&&b.y>y-260*U&&b.y<y+10*U);
      let tx=pos(alive.sort((m,n)=>Math.abs(pos(m).x-sx)-Math.abs(pos(n).x-sx))[0]).x;if(danger(tx)||danger(sx)){const opts=[sx-70*U,sx+70*U,sx-140*U,sx+140*U].filter(x=>x>a.x0+20*U&&x<a.x1-20*U&&!danger(x));if(opts.length)tx=opts[0];}
      P.down=true;P.x=tx;}};}
