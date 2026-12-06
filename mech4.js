/* ===== v5.2 Zombie World: one-of-a-kind mini-games ===== */
function heroToken(x,y,r){const im=heroImg();c.save();c.fillStyle='#fff';c.strokeStyle='#2a1840';c.lineWidth=3*U;c.beginPath();c.arc(x,y,r,0,7);c.fill();c.stroke();c.clip();if(im.complete&&im.naturalWidth)c.drawImage(im,x-r*1.05,y-r*1.15,r*2.1,r*2.1);c.restore();}
function bone(x,y,len,ang,th){c.save();c.translate(x,y);c.rotate(ang||0);const t=th||7*U;c.fillStyle='#f4efe2';c.strokeStyle='#2a1840';c.lineWidth=2*U;c.beginPath();c.roundRect(-len/2,-t/2,len,t,t/2);c.fill();c.stroke();
  for(const sx of [-1,1])for(const sy of [-1,1]){c.beginPath();c.arc(sx*len/2,sy*t*.55,t*.55,0,7);c.fill();c.stroke();}c.restore();}

/* ---------- Z2  Flappy: ride a giant friendly bat through the graveyard ---------- */
function mFlap(p){let y=0,vy=0,pil=[];const X=()=>W*(wide?.28:.3),R=()=>26*U;
  return {label:p.label,goal:p.goal,noHero:1,
    init(){y=H*.42;},
    update(dt){const top=H*.1,bot=GY-18*U;vy+=p.grav*U*dt;y+=vy*dt;if(y<top){y=top;vy=0;}if(y>bot){y=bot;vy=-p.flap*U*.7;if(!G.done)damage(X(),y);}
      if(!G.done){G.next=(G.next??1.2)-dt;if(G.next<=0){G.next=p.every;const gap=p.gap*U*(wide?.95:1.2),cy=rand(top+gap/2+16*U,bot-gap/2-16*U);pil.push({x:W+60*U,cy,gap,w:58*U});}}
      for(const q of pil){q.x-=p.speed*U*dt;const r=R();if(!q.hit&&Math.abs(q.x-X())<q.w/2+r*.8&&(y<q.cy-q.gap/2+r*.8||y>q.cy+q.gap/2-r*.8)){q.hit=1;damage(X(),y);}
        if(!q.passed&&q.x<X()-q.w/2){q.passed=1;if(!q.hit)score(X(),y-40*U);}}
      pil=pil.filter(q=>q.x>-80*U);},
    down(){if(!G.done){vy=-p.flap*U;sfx('jump',.35);}},
    draw(){for(const q of pil){const tY=q.cy-q.gap/2,bY=q.cy+q.gap/2;
        c.fillStyle='#4a3a5a';c.strokeStyle='#2a1840';c.lineWidth=3*U;c.beginPath();c.roundRect(q.x-q.w/2,-20,q.w,tY+20,8*U);c.fill();c.stroke();for(let k=0;k<3;k++){ln([[q.x-q.w/2+k*q.w/3+8*U,tY-4*U],[q.x-q.w/2+k*q.w/3+4*U,tY+14*U+k*4*U]],'#3a2a4a',4*U);}
        c.fillStyle='#8a8798';c.beginPath();c.moveTo(q.x-q.w/2,H);c.lineTo(q.x-q.w/2,bY+q.w/2);c.arc(q.x,bY+q.w/2,q.w/2,Math.PI,0);c.lineTo(q.x+q.w/2,H);c.closePath();c.fill();c.stroke();txt('RIP',q.x,bY+q.w*.75,13,'#ffffff');}
      const r=R(),x=X();c.save();c.translate(x,y);c.rotate(clamp(vy/(1200*U),-.4,.5));inK(()=>batP(T*1.6,{}),0,8*U,U*1.25);heroToken(0,-14*U,r*.75);c.restore();},
    dbg(){return pil.map(q=>[Math.round(q.x),Math.round(q.cy),Math.round(q.gap)]).concat([[Math.round(y)]]);},
    hint(){return {x:X(),y:y-40*U};},
    bot(){const q=pil.find(q=>q.x>X()-q.w/2-10*U);const ty=q?q.cy+q.gap*.18:H*.45;if(y>ty&&vy>-20*U)G.down();}};}

/* ---------- Z3  Pac-Man: eat the candy corn, dodge the ghosts, lanterns turn the tables ---------- */
function mMaze(p){const MAP=["#############","#o.........o#","#.##.#.#.##.#","#....#.#....#","#.##.GGG.##.#","#....###....#","#.##.###.##.#","#o....P....o#","#############"];
  const rows=MAP.length,cols=MAP[0].length;let dots=new Set(),pl=null,gh=[],fright=0,t0=null;const DIRS=[[1,0],[-1,0],[0,1],[0,-1]];
  const wall=(x,y,isG)=>{if(x<0||y<0||x>=cols||y>=rows)return true;const ch=MAP[y][x];return ch==='#'||(!isG&&ch==='G');};
  function L(){const a=AR(),s=Math.min((a.x1-a.x0)/cols,(a.y1-a.y0)/rows);return {s,ox:(a.x0+a.x1)/2-s*cols/2,oy:(a.y0+a.y1)/2-s*rows/2};}
  function ent(x,y){return {cx:x,cy:y,nx:x,ny:y,t:1,dir:[0,0],want:[0,0],hx:x,hy:y};}
  function at(e){return {x:lerp(e.cx,e.nx,Math.min(1,e.t)),y:lerp(e.cy,e.ny,Math.min(1,e.t))};}
  function reset(){for(let y=0;y<rows;y++)for(let x=0;x<cols;x++)if(MAP[y][x]==='P'){pl=ent(x,y);pl.want=[-1,0];}gh.forEach((g,i)=>{const e=ent(g.hx,g.hy);Object.assign(g,e,{wait:1+i*1.5});});}
  function ghostDir(g){const pp=at(pl);const opts=DIRS.filter(d=>!wall(g.cx+d[0],g.cy+d[1],true));const nonRev=opts.filter(d=>!(d[0]===-g.dir[0]&&d[1]===-g.dir[1]));const o=nonRev.length?nonRev:opts;
    if(fright>0||Math.random()<p.rnd)return pick(o);let best=o[0],bd=1e9;for(const d of o){const dd=Math.hypot(g.cx+d[0]-pp.x,g.cy+d[1]-pp.y);if(dd<bd){bd=dd;best=d;}}return best;}
  function step(e,dt,sp,isG){e.t+=sp*dt;let guard=0;while(e.t>=1&&guard++<3){e.cx=e.nx;e.cy=e.ny;e.t-=1;if(!isG){const k=e.cx+','+e.cy;if(dots.has(k)){dots.delete(k);const big=MAP[e.cy][e.cx]==='o';if(big){fright=p.fright;sfx('special');}else sfx('gem',.25);G.count++;stars++;setBanner();if(G.count>=G.goal)win();}}
      let d=isG?ghostDir(e):(!wall(e.cx+e.want[0],e.cy+e.want[1])&&(e.want[0]||e.want[1])?e.want:(!wall(e.cx+e.dir[0],e.cy+e.dir[1])?e.dir:[0,0]));e.dir=d;
      if(d[0]||d[1]){e.nx=e.cx+d[0];e.ny=e.cy+d[1];}else{e.t=1;break;}}}
  return {label:p.label,goal:0,noHero:1,
    init(){for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){const ch=MAP[y][x];if(ch==='.'||ch==='o')dots.add(x+','+y);}G.goal=dots.size;
      const gs=[];for(let y=0;y<rows;y++)for(let x=0;x<cols;x++)if(MAP[y][x]==='G')gs.push([x,y]);for(let i=0;i<p.ghosts;i++){const [x,y]=gs[i%gs.length];gh.push({hx:x,hy:y,col:['#ffb3d9','#a8e6ff','#c8ffb0'][i%3]});}reset();setBanner();},
    update(dt){if(G.done)return;fright=Math.max(0,fright-dt);step(pl,dt,p.speed,false);
      for(const g of gh){if(g.wait>0){g.wait-=dt;continue;}step(g,dt,p.gspeed*(fright>0?.55:1),true);const a=at(g),b=at(pl);
        if(Math.hypot(a.x-b.x,a.y-b.y)<.6){if(fright>0){sfx('poof');const l=L();burst(l.ox+(a.x+.5)*l.s,l.oy+(a.y+.5)*l.s,16,['#fff','#c8a0ff'],200,.5,80,true);Object.assign(g,ent(g.hx,g.hy),{wait:2});word(l.ox+(a.x+.5)*l.s,l.oy+a.y*l.s,'Boo!','#fff');}
          else if(inv<=0){const l=L();damage(l.ox+(b.x+.5)*l.s,l.oy+(b.y+.5)*l.s);reset();break;}}}},
    setWant(d){pl.want=d;if(pl.t<1&&(d[0]||d[1])&&d[0]===-pl.dir[0]&&d[1]===-pl.dir[1]){const cx=pl.cx,cy=pl.cy;pl.cx=pl.nx;pl.cy=pl.ny;pl.nx=cx;pl.ny=cy;pl.t=1-pl.t;pl.dir=d;}},
    down(x,y){t0=[x,y];},
    move(x,y){if(!P.down||!t0)return;const dx=x-t0[0],dy=y-t0[1];if(Math.hypot(dx,dy)>18*U){G.setWant(Math.abs(dx)>Math.abs(dy)?[Math.sign(dx),0]:[0,Math.sign(dy)]);t0=[x,y];}},
    up(){if(t0&&Math.hypot(P.x-t0[0],P.y-t0[1])<10*U){const l=L(),b=at(pl),dx=t0[0]-(l.ox+(b.x+.5)*l.s),dy=t0[1]-(l.oy+(b.y+.5)*l.s);if(Math.hypot(dx,dy)>l.s*.5)G.setWant(Math.abs(dx)>Math.abs(dy)?[Math.sign(dx),0]:[0,Math.sign(dy)]);}t0=null;},
    draw(){const l=L(),s=l.s;panelBG(l.ox-6*U,l.oy-6*U,s*cols+12*U,s*rows+12*U,'rgba(20,10,40,.75)');
      for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){const ch=MAP[y][x],X=l.ox+x*s,Y=l.oy+y*s;if(ch==='#'){c.fillStyle='#6a4f8a';c.strokeStyle='#2a1840';c.lineWidth=2*U;c.beginPath();c.roundRect(X+1,Y+1,s-2,s-2,s*.25);c.fill();c.stroke();c.fillStyle='rgba(255,255,255,.12)';c.fillRect(X+s*.2,Y+s*.18,s*.5,s*.12);}
        if(ch==='G'){c.fillStyle='rgba(255,255,255,.06)';c.fillRect(X,Y,s,s);}
        if(dots.has(x+','+y)){const cx=X+s/2,cy=Y+s/2;if(ch==='o'){glow('#ffd23f',16,()=>{c.fillStyle='#ffd23f';c.beginPath();c.roundRect(cx-s*.18,cy-s*.25,s*.36,s*.5,s*.1);c.fill();});c.fillStyle='#fff8c0';c.beginPath();c.arc(cx,cy,s*.1,0,7);c.fill();}
          else{const r=s*.16;c.fillStyle='#fff3c0';c.beginPath();c.moveTo(cx,cy-r*1.3);c.lineTo(cx+r,cy+r);c.lineTo(cx-r,cy+r);c.closePath();c.fill();c.fillStyle='#ff9a3c';c.fillRect(cx-r*.75,cy+r*.2,r*1.5,r*.5);c.fillStyle='#ffd23f';c.fillRect(cx-r*.5,cy-r*.4,r,r*.5);}}}
      for(const g of gh){const a=at(g),gx=l.ox+(a.x+.5)*s,gy=l.oy+(a.y+.85)*s;c.save();if(fright>0)c.filter='hue-rotate(180deg) saturate(2)';if(g.wait>0)c.globalAlpha=.5;inK(()=>ghostP(T,{}),gx,gy,s/115);c.restore();if(fright>0){c.fillStyle='#2a1840';c.beginPath();c.arc(gx-s*.12,gy-s*.5,s*.06,0,7);c.arc(gx+s*.12,gy-s*.5,s*.06,0,7);c.fill();}}
      const b=at(pl);heroToken(l.ox+(b.x+.5)*s,l.oy+(b.y+.5)*s,s*.42);if(fright>0)txt(Math.ceil(fright)+'',l.ox+s*cols/2,l.oy-10*U,16,'#ffd23f');},
    hint(){return null;},
    bot(dt){G.bt=(G.bt||0)-dt;if(G.bt>0)return;G.bt=.08;const sx=pl.t>=.5?pl.nx:pl.cx,sy=pl.t>=.5?pl.ny:pl.cy;const danger=new Set();if(fright<=1)for(const g of gh){const a=at(g);for(const d of [[0,0],...DIRS])danger.add(Math.round(a.x)+d[0]+','+(Math.round(a.y)+d[1]));}
      const q=[[sx,sy,null]],seen=new Set([sx+','+sy]);while(q.length){const [x,y,f]=q.shift();const k=x+','+y;if(f&&dots.has(k)){G.setWant(f);return;}for(const d of DIRS){const nx=x+d[0],ny=y+d[1],nk=nx+','+ny;if(wall(nx,ny)||seen.has(nk)||(danger.has(nk)&&fright<=1))continue;seen.add(nk);q.push([nx,ny,f||d]);}}
      const safe=DIRS.filter(d=>!wall(sx+d[0],sy+d[1])&&!danger.has((sx+d[0])+','+(sy+d[1])));if(safe.length)G.setWant(safe[0]);}};}

/* ---------- Z4  Doodle-Jump climb: bounce up out of the open grave pit ---------- */
function mClimb(p){let pl=null,plats=[],camY=0,maxY=0,topY=0;
  function A(){return wide?{x0:W*.3,x1:W*.86}:{x0:W*.06,x1:W*.94};}
  function sy(wy){return GY-20*U-(wy-camY);}
  function add(wy){const a=A(),w=(a.x1-a.x0)*.22;const r=Math.random();plats.push({x:rand(a.x0+w/2,a.x1-w/2),y:wy,w,type:wy<60*U?'n':r<p.crumble?'c':r<p.crumble+p.moving?'m':'n',ph:rand(0,6),dead:0});}
  return {label:p.label,goal:100,pct:1,noHero:1,
    init(){const a=A();plats.push({x:(a.x0+a.x1)/2,y:0,w:(a.x1-a.x0)*.5,type:'n',ph:0});let y=0;while(y<p.height+H){y+=rand(p.gap[0],p.gap[1])*U;add(y);}topY=p.height;pl={x:(a.x0+a.x1)/2,y:10*U,vy:p.jump*U};},
    update(dt){const a=A();if(G.done)return;for(const q of plats)if(q.type==='m'){q.x=clamp(q.x+Math.sin(T*1.6+q.ph)*90*U*dt,a.x0+q.w/2,a.x1-q.w/2);}
      if(P.down){const tx=clamp(P.x,a.x0,a.x1);pl.x+=clamp(tx-pl.x,-p.side*U*dt,p.side*U*dt);}
      const prev=pl.y;pl.vy-=p.grav*U*dt;pl.y+=pl.vy*dt;
      if(pl.vy<0)for(const q of plats){if(q.dead)continue;if(prev>=q.y&&pl.y<=q.y&&Math.abs(pl.x-q.x)<q.w/2+10*U){pl.y=q.y;pl.vy=p.jump*U;sfx('jump',.3);if(q.type==='c'){q.dead=1;sfx('poof',.4);dust(pl.x,sy(q.y),8,['#e8e0d0']);}break;}}
      if(pl.y>maxY){maxY=pl.y;G.count=Math.min(100,Math.floor(maxY/topY*100));setBanner();if(maxY>=topY){G.count=100;win();}}
      camY=Math.max(camY,pl.y-(GY-20*U)*.45);
      if(sy(pl.y)>H+40*U){damage(pl.x,H-60*U);const vis=plats.filter(q=>!q.dead&&q.type!=='c'&&sy(q.y)<H-40*U&&sy(q.y)>H*.4).sort((x,y)=>x.y-y.y)[0];if(vis){pl.x=vis.x;pl.y=vis.y+4*U;pl.vy=p.jump*U;}else{pl.y=camY+60*U;pl.vy=p.jump*U*1.2;}}},
    draw(){const a=A();c.save();c.fillStyle='rgba(30,15,45,.55)';c.fillRect(a.x0-14*U,0,a.x1-a.x0+28*U,H);c.restore();
      const goalS=sy(topY);if(goalS>-80*U){glow('#fff8c0',40,()=>{c.fillStyle='#fff8d8';c.beginPath();c.arc((a.x0+a.x1)/2,goalS-30*U,30*U,0,7);c.fill();});txt(STR().out||'Way out!',(a.x0+a.x1)/2,goalS+16*U,16,'#fff8c0');}
      for(const q of plats){if(q.dead)continue;const y=sy(q.y);if(y<-30||y>H+30)continue;
        if(q.type==='c'){for(let k=-1;k<=1;k++)bone(q.x+k*q.w/3,y+4*U,q.w/3,0,8*U);}
        else{c.fillStyle=q.type==='m'?'#6a8ad0':'#8a6a4a';c.strokeStyle='#2a1840';c.lineWidth=2.5*U;c.beginPath();c.roundRect(q.x-q.w/2,y-2*U,q.w,14*U,5*U);c.fill();c.stroke();if(q.type==='n'){c.strokeStyle='#5a3a1a';c.beginPath();c.moveTo(q.x,y);c.lineTo(q.x,y+10*U);c.moveTo(q.x-6*U,y+4*U);c.lineTo(q.x+6*U,y+4*U);c.stroke();}}}
      const y=sy(pl.y);heroToken(pl.x,y-22*U,22*U);},
    hint(){return {x:pl.x,y:sy(pl.y)-60*U,drag:1};},
    bot(){const cand=plats.filter(q=>!q.dead&&q.y>pl.y+12*U&&q.y<pl.y+170*U).sort((x,y)=>(x.type==='c')-(y.type==='c')||x.y-y.y);const t=pl.vy<0?plats.filter(q=>!q.dead&&q.y<=pl.y&&q.y>pl.y-150*U).sort((x,y)=>y.y-x.y)[0]:cand[0];
      if(t){P.down=true;P.x=t.x;}else P.down=false;}};}

/* ---------- Z5  Alpha Wolf: matador duel — jump his charge so he crashes into the tombstone ---------- */
function bMatador(p){const B={x:0,st:'idle',t:0,dir:-1,flash:0,hitHero:0,feint:0,hits:0};
  const homeX=()=>W*.84,stoneX=()=>W*(wide?.07:.06),hx=()=>W*HA.x;
  return {boss:p.name,goal:p.hp,count:0,
    init(){B.x=homeX();HA.x=wide?.3:.46;},
    update(dt){B.flash=Math.max(0,B.flash-dt);if(G.done)return;B.t+=dt;const phase2=G.count>=p.hp/2;
      if(B.st==='idle'){B.dir=-1;if(B.t>p.idle){B.st='warn';B.t=0;B.feint=phase2&&Math.random()<.5?1:0;sfx('howl',.5);}}
      else if(B.st==='warn'){if(B.t>p.warn){B.st='charge';B.t=0;B.hitHero=0;}}
      else if(B.st==='charge'){if(B.feint===1&&B.x<lerp(homeX(),hx(),.45)){B.feint=2;B.st='feint';B.t=0;}
        else{B.x-=p.speed*U*(phase2?1.2:1)*dt;if(!B.hitHero&&Math.abs(B.x-hx())<36*U){if(HA.jy<70*U){B.hitHero=1;damage(hx(),GY-60*U);B.st='back';B.t=0;}}
          if(B.x<=stoneX()+40*U){B.x=stoneX()+40*U;B.st='stun';B.t=0;sfx('hit');shake=.6;burst(stoneX(),GY-90*U,24,['#e8e0d0','#ffd23f'],260,.6,300,false);word(stoneX()+40*U,GY-160*U,'Bonk!');B.hits=0;}}}
      else if(B.st==='feint'){if(B.t>p.feintT){B.st='charge';B.t=0;}}
      else if(B.st==='stun'){if(B.t>p.stun||B.hits>=2){B.st='back';B.t=0;}}
      else if(B.st==='back'){B.dir=1;B.x+=360*U*dt;if(B.x>=homeX()){B.x=homeX();B.st='idle';B.t=0;}}},
    down(x,y){if(G.done)return;if(B.st==='stun'){if(Math.hypot(x-B.x,y-(GY-70*U))<120*U){attack(()=>{B.hits++;B.flash=.3;zap(B.x,GY-80*U);G.count++;setBanner();sfx('hit');word(B.x,GY-150*U,pick(['Great!','Wow!','Yes!']));if(G.count>=G.goal)win();});return;}}
      if(HA.jy===0&&HA.jv===0){HA.jv=1000*U;sfx('jump');}},
    draw(){const sx=stoneX();inK(()=>{S([[-46,0],[-46,-120],[-30,-150],[30,-150],[46,-120],[46,0]],'#8a8798',{ao:1});},sx,GY-4*U,U);txt('RIP',sx,GY-90*U,18,'#fff');
      if(B.st==='warn'){c.save();c.globalAlpha=.4+.4*Math.sin(T*20);c.fillStyle='#ff3050';c.fillRect(sx,GY-12*U,B.x-sx,8*U);c.restore();dust(B.x+30*U,GY-6*U,1,['#c8b8a0']);}
      const k=U*(wide?1.45:1.05);c.save();c.translate(B.x,GY-6*U);c.scale(B.dir<0?-k:k,k);OL=2.2/k;wolfP(T*(B.st==='charge'?2:1),{dizzy:B.st==='stun',still:B.st==='stun'||B.st==='feint'});c.restore();OL=2.2;
      if(B.flash>0){c.save();c.globalAlpha=B.flash*2;c.fillStyle='#fff';c.beginPath();c.arc(B.x,GY-70*U,60*U,0,7);c.fill();c.restore();}
      head('wolf',B.x+(B.dir<0?-60:60)*U*(wide?1:.72),GY-120*U*(wide?1:.72));
      if(B.st==='stun')for(let i=0;i<3;i++)star(B.x+Math.cos(T*6+i*2)*34*U,GY-150*U*(wide?1:.75)+Math.sin(T*6+i*2)*8*U,8*U,'#ffd23f');
      if(B.st==='feint')txt('?',B.x,GY-170*U,26,'#fff');},
    hint(){return B.st==='stun'?{x:B.x,y:GY-70*U}:B.st==='charge'?{x:W*.5,y:H*.5}:null;},
    bot(){if(B.st==='charge'&&HA.jy===0&&HA.jv===0&&B.x-hx()<p.speed*U*(G.count>=p.hp/2?1.2:1)*.22)G.down(W*.5,H*.3);if(B.st==='stun'&&ATK.cd<=0)G.down(B.x,GY-70*U);}};}

/* ---------- Z6  Rhythm: tap the tombstone drums as the notes arrive ---------- */
function mRhythm(p){const notes=[];let beat=0,clock=0,miss=0;const SP=60/p.bpm,TRAVEL=p.travel,WIN=.14;const COL=['#ff8fc7','#7fd8ff','#ffd23f'];
  function lanes(){const a=AR();return [0,1,2].map(i=>a.y0+(a.y1-a.y0)*(.2+i*.3));}
  function hitX(){const a=AR();return a.x0+46*U;}
  return {label:p.label,goal:p.goal,
    update(dt){if(G.done)return;clock+=dt;
      while(beat*SP<clock+TRAVEL){const b=beat;beat++;if(b<2)continue;const dens=Math.min(.9,p.dens+b*.004);if(Math.random()<dens){const l=Math.floor(Math.random()*3);notes.push({l,t:b*SP,hit:0});if(Math.random()<p.chord&&b>16){let l2=(l+1+Math.floor(Math.random()*2))%3;notes.push({l:l2,t:b*SP,hit:0});}}}
      for(const n of notes){if(!n.hit&&!n.miss&&clock-n.t>WIN){n.miss=1;miss++;sfx('cool',.3);if(miss>=p.missMax){miss=0;damage(hitX(),lanes()[n.l]);}}}
      while(notes.length&&(notes[0].hit||notes[0].miss)&&clock-notes[0].t>.5)notes.shift();},
    down(x,y){if(G.done)return;const ls=lanes();let l=0;for(let i=1;i<3;i++)if(Math.abs(y-ls[i])<Math.abs(y-ls[l]))l=i;G.pad=[l,.15];
      const n=notes.filter(n=>n.l===l&&!n.hit&&!n.miss).sort((a,b)=>Math.abs(a.t-clock)-Math.abs(b.t-clock))[0];
      if(n&&Math.abs(n.t-clock)<=WIN){n.hit=1;miss=0;sfx(['twinkle','gem','good'][l]);burst(hitX(),ls[l],10,[COL[l],'#fff'],160,.4,0,true);score(hitX(),ls[l]-20*U,Math.abs(n.t-clock)<.05);if(Math.abs(n.t-clock)<.05)word(hitX()+50*U,ls[l]-30*U,STR().perfect||'Perfect!','#fff8a0');}
      else{word(hitX()+40*U,ls[l]-30*U,STR().offBeat||'Off beat!','#c8b8ff');}},
    draw(){const a=AR(),ls=lanes(),hx=hitX();panelBG(a.x0-6*U,a.y0-6*U,a.x1-a.x0+12*U,a.y1-a.y0+12*U,'rgba(20,10,40,.55)');const pulse=1-((clock/SP)%1);
      ls.forEach((y,i)=>{c.save();c.strokeStyle=COL[i];c.globalAlpha=.35;c.lineWidth=6*U;c.beginPath();c.moveTo(hx,y);c.lineTo(a.x1,y);c.stroke();c.restore();
        const on=G.pad&&G.pad[0]===i&&G.pad[1]>0;inK(()=>{S([[-26,22],[-26,-14],[-18,-26],[18,-26],[26,-14],[26,22]],on?'#fff':'#8a8798',{ao:1});},hx,y,U*(1+pulse*.06));
        c.save();c.strokeStyle=COL[i];c.lineWidth=4*U;c.beginPath();c.arc(hx,y,34*U,0,7);c.stroke();c.restore();});
      if(G.pad)G.pad[1]-=1/60;
      for(const n of notes){if(n.hit)continue;const x=hx+(n.t-clock)/TRAVEL*(a.x1-hx);if(x>a.x1+20*U)continue;const y=ls[n.l];c.save();c.globalAlpha=n.miss?.3:1;glow(COL[n.l],16,()=>{c.fillStyle=COL[n.l];c.beginPath();c.arc(x,y,16*U,0,7);c.fill();});
        c.fillStyle='#2a1840';c.beginPath();c.arc(x-5*U,y-3*U,3*U,0,7);c.arc(x+5*U,y-3*U,3*U,0,7);c.fill();c.fillRect(x-4*U,y+5*U,8*U,3*U);c.restore();}},
    hint(){const n=notes.find(n=>!n.hit&&!n.miss);return n?{x:hitX(),y:lanes()[n.l]}:null;},
    bot(){for(const n of notes){if(!n.hit&&!n.miss&&Math.abs(n.t-clock)<.035){G.down(hitX(),lanes()[n.l]);}}}};}

/* ---------- Z7  Lemmings: guide the lost ghost children home ---------- */
function mGhosts(p){const F=[{y:.24,x0:0,x1:.5},{y:.24,x0:.62,x1:.9},{y:.6,x0:.66,x1:1},{y:.6,x0:.28,x1:.48},{y:.96,x0:0,x1:.32}];
  const GAPS=[{y:.24,x0:.5,x1:.62,t:0,cd:0},{y:.6,x0:.48,x1:.66,t:0,cd:0}];const sp={x:.75,dir:1,away:0};let kids=[],spawned=0,saved=0,lost=0;
  function A(){const a=AR();return {x:a.x0,y:a.y0,w:a.x1-a.x0,h:a.y1-a.y0};}
  const px=(x)=>{const a=A();return a.x+x*a.w;},py=(y)=>{const a=A();return a.y+y*a.h;};
  function floorAt(x,y){for(const f of F)if(Math.abs(f.y-y)<.02&&x>=f.x0&&x<=f.x1)return true;for(const g of GAPS)if(g.t>0&&Math.abs(g.y-y)<.02&&x>=g.x0&&x<=g.x1)return true;return false;}
  return {label:p.label,goal:p.save,
    update(dt){if(G.done)return;G.next=(G.next??.8)-dt;if(spawned<p.total&&G.next<=0){G.next=p.every;spawned++;kids.push({x:.03,y:.24,vy:0,dir:1,st:'walk'});}
      for(const g of GAPS){g.t=Math.max(0,g.t-dt);g.cd=Math.max(0,g.cd-dt);}
      sp.away=Math.max(0,sp.away-dt);if(sp.away<=0){sp.x+=sp.dir*.09*dt;if(sp.x>.86){sp.dir=-1;}if(sp.x<.66)sp.dir=1;}
      for(const k of kids){if(k.st!=='walk'&&k.st!=='fall')continue;
        if(k.st==='walk'){k.x+=k.dir*p.speed*dt;if(k.x>=.995){k.x=.995;k.dir=-1;}if(k.x<=.005){k.x=.005;k.dir=1;}
          if(sp.away<=0&&Math.abs(k.y-.24)<.02&&Math.abs(k.x-sp.x)<.035&&k.dir===Math.sign(sp.x-k.x||1)){k.dir*=-1;sfx('oops',.3);}
          if(!floorAt(k.x,k.y)){k.st='fall';k.vy=0;}
          if(Math.abs(k.y-.96)<.02&&k.x<=.07){k.st='home';saved++;G.count=saved;setBanner();sfx('up');cure(px(k.x),py(k.y));if(saved>=p.save)win();}}
        else{k.vy+=2.2*dt;const ny=k.y+k.vy*dt;let land=null;for(const f of F.concat(GAPS.filter(g=>g.t>0)))if(k.y<=f.y&&ny>=f.y&&k.x>=f.x0&&k.x<=f.x1){land=f;break;}
          if(land){k.y=land.y;k.st='walk';}else{k.y=ny;if(k.y>1.08){k.st='lost';lost++;sfx('hurt');word(px(k.x),py(1)-40*U,STR().lostKid||'Oh no, lost!','#c8b8ff');damage(px(k.x),py(1));}}}}
      if(spawned>=p.total&&kids.every(k=>k.st==='home'||k.st==='lost')&&!G.done&&saved<p.save){spawned=0;}},
    down(x,y){const a=A();const nx=(x-a.x)/a.w,ny=(y-a.y)/a.h;
      if(Math.abs(ny-.24)<.12&&Math.abs(nx-sp.x)<.07&&sp.away<=0){sp.away=p.shoo;sfx('whoosh');word(x,y-30*U,'Shoo!','#fff');return;}
      for(const g of GAPS){if(nx>g.x0-.04&&nx<g.x1+.04&&Math.abs(ny-g.y)<.12){g.t=p.bridge;sfx('twinkle');burst(px((g.x0+g.x1)/2),py(g.y),14,['#7dff9a','#fff'],160,.5,0,true);return;}}},
    draw(){const a=A();panelBG(a.x-6*U,a.y-10*U,a.w+12*U,a.h+20*U,'rgba(20,10,40,.45)');
      c.fillStyle='rgba(120,30,60,.7)';for(const g of GAPS){c.fillRect(px(g.x0),py(1)-6*U,px(g.x1)-px(g.x0),10*U);}
      for(const f of F){c.fillStyle='#5a4a6a';c.strokeStyle='#2a1840';c.lineWidth=2.5*U;c.beginPath();c.roundRect(px(f.x0),py(f.y),px(f.x1)-px(f.x0),12*U,4*U);c.fill();c.stroke();c.fillStyle='#7a9a5a';c.fillRect(px(f.x0)+2*U,py(f.y),px(f.x1)-px(f.x0)-4*U,3*U);}
      for(const g of GAPS){const x0=px(g.x0),x1=px(g.x1),y=py(g.y);if(g.t>0){glow('#7dff9a',14,()=>{c.fillStyle='#9dffb6';c.fillRect(x0,y,x1-x0,9*U);});c.fillStyle='#2a6a3a';c.fillRect(x0,y+9*U,(x1-x0)*(g.t/p.bridge),3*U);}
        else{c.save();c.setLineDash([5*U,5*U]);c.strokeStyle='#7dff9a';c.lineWidth=3*U;c.strokeRect(x0+3*U,y-4*U,x1-x0-6*U,14*U);c.restore();txt('?',(x0+x1)/2,y+8*U,16,'#7dff9a');}}
      c.fillStyle='#4a2a6a';c.beginPath();c.roundRect(px(0)-4*U,py(.24)-46*U,30*U,46*U,[14*U,14*U,0,0]);c.fill();
      glow('#ffd23f',20,()=>{c.fillStyle='#ffe07a';c.beginPath();c.roundRect(px(.02),py(.96)-54*U,34*U,54*U,[16*U,16*U,0,0]);c.fill();});txt(STR().home||'Home',px(.04),py(.96)-62*U,13,'#ffe07a');
      if(sp.away<=0){inK(()=>spiderP(T,{}),px(sp.x),py(.24)-4*U,U*.5);}else{c.strokeStyle='#ddd';c.lineWidth=1;c.beginPath();c.moveTo(px(sp.x),a.y-10*U);c.lineTo(px(sp.x),a.y+10*U);c.stroke();inK(()=>spiderP(T,{}),px(sp.x),a.y+14*U,U*.4);}
      for(const k of kids){if(k.st==='home'||k.st==='lost')continue;c.save();c.translate(px(k.x),py(k.y));c.scale(k.dir<0?-1:1,1);inK(()=>ghostP(T*1.5+k.x*9,{}),0,0,U*.22);c.restore();}
    },
    hint(){for(const g of GAPS)if(g.t<1&&kids.some(k=>k.st==='walk'&&Math.abs(k.y-g.y)<.02&&Math.abs(k.x-(k.dir>0?g.x0:g.x1))<.14))return {x:px((g.x0+g.x1)/2),y:py(g.y)};return null;},
    bot(){const a=A();for(const g of GAPS)if(g.t<1.2&&kids.some(k=>(k.st==='walk'||k.st==='fall')&&Math.abs(k.y-g.y)<.03&&Math.abs(k.x-(k.dir>0?g.x0:g.x1))<.1))G.down(px((g.x0+g.x1)/2),py(g.y));
      if(sp.away<=0&&kids.some(k=>k.st==='walk'&&Math.abs(k.y-.24)<.02&&Math.abs(k.x-sp.x)<.12))G.down(px(sp.x),py(.24)-4*U);}};}

/* ---------- Z8  Undertale-style bullet box: steer your heart past the bones ---------- */
function mSoul(p){let so=null,bs=[],last=null,lit=0,surv=0;
  function box(){const a=AR(),s=Math.min(a.x1-a.x0,a.y1-a.y0)*.95;return {x:(a.x0+a.x1)/2-s/2,y:(a.y0+a.y1)/2-s/2,s};}
  function pattern(){const b=box(),kind=pick(p.kinds),sp=p.speed*U*(1+surv*.012);
    if(kind==='wallL'||kind==='wallR'){const gap=b.s*.32,gy=rand(b.y+gap/2+8*U,b.y+b.s-gap/2-8*U),dir=kind==='wallL'?1:-1,x=dir>0?b.x-10*U:b.x+b.s+10*U;bs.push({x,y:b.y,w:14*U,h:gy-gap/2-b.y,vx:sp*dir,vy:0});bs.push({x,y:gy+gap/2,w:14*U,h:b.y+b.s-(gy+gap/2),vx:sp*dir,vy:0});}
    if(kind==='wallT'){const gap=b.s*.32,gx=rand(b.x+gap/2+8*U,b.x+b.s-gap/2-8*U);bs.push({x:b.x,y:b.y-10*U,w:gx-gap/2-b.x,h:14*U,vx:0,vy:sp});bs.push({x:gx+gap/2,y:b.y-10*U,w:b.x+b.s-(gx+gap/2),h:14*U,vx:0,vy:sp});}
    if(kind==='rain'){for(let i=0;i<5;i++)bs.push({x:rand(b.x+6*U,b.x+b.s-16*U),y:b.y-rand(20,140)*U,w:10*U,h:34*U,vx:0,vy:sp*1.1});}
    if(kind==='aim'){for(let i=0;i<3;i++){const side=Math.floor(Math.random()*4),t=Math.random();const sx=side===0?b.x:side===1?b.x+b.s:b.x+t*b.s,sy=side===2?b.y:side===3?b.y+b.s:b.y+t*b.s;const ang=Math.atan2(so.y-sy,so.x-sx);bs.push({x:sx,y:sy,r:7*U,vx:Math.cos(ang)*sp*.9,vy:Math.sin(ang)*sp*.9,delay:i*.25});}}}
  return {label:p.label,goal:p.lamps,noHero:0,
    init(){const b=box();so={x:b.x+b.s/2,y:b.y+b.s/2};},
    update(dt){if(G.done)return;const b=box();surv+=dt;G.next=(G.next??.8)-dt;if(G.next<=0){G.next=p.every*rand(.85,1.15);pattern();}
      if(surv>=(lit+1)*p.lampT){lit++;score(b.x+b.s*(lit-.5)/p.lamps,b.y-24*U,1);}
      for(const o of bs){if(o.delay>0){o.delay-=dt;continue;}o.x+=o.vx*dt;o.y+=o.vy*dt;
        const hit=o.r?Math.hypot(o.x-so.x,o.y-so.y)<o.r+7*U:(so.x>o.x-7*U&&so.x<o.x+o.w+7*U&&so.y>o.y-7*U&&so.y<o.y+o.h+7*U);if(hit&&inv<=0)damage(so.x,so.y);}
      bs=bs.filter(o=>o.x>b.x-b.s&&o.x<b.x+2*b.s&&o.y>b.y-b.s&&o.y<b.y+2*b.s);},
    down(x,y){last=[x,y];},move(x,y){if(!P.down||!last)return;const b=box();so.x=clamp(so.x+(x-last[0])*1.15,b.x+9*U,b.x+b.s-9*U);so.y=clamp(so.y+(y-last[1])*1.15,b.y+9*U,b.y+b.s-9*U);last=[x,y];},up(){last=null;},
    draw(){const b=box();c.save();c.fillStyle='rgba(0,0,0,.82)';c.fillRect(b.x,b.y,b.s,b.s);c.strokeStyle='#fff';c.lineWidth=4*U;c.strokeRect(b.x,b.y,b.s,b.s);
      c.beginPath();c.rect(b.x,b.y,b.s,b.s);c.clip();for(const o of bs){if(o.delay>0)continue;if(o.r){c.fillStyle='#f4efe2';c.beginPath();c.arc(o.x,o.y,o.r,0,7);c.fill();}else{c.fillStyle='#f4efe2';c.fillRect(o.x,o.y,o.w,o.h);c.fillStyle='#c8c0b0';if(o.w>o.h)c.fillRect(o.x,o.y+o.h*.6,o.w,o.h*.2);else c.fillRect(o.x+o.w*.6,o.y,o.w*.2,o.h);}}
      const hx=so.x,hy=so.y,r=9*U;c.globalAlpha=inv>0&&Math.floor(T*14)%2?.4:1;c.fillStyle='#ff3050';c.beginPath();c.moveTo(hx,hy+r);c.bezierCurveTo(hx-r*1.6,hy-r*.2,hx-r*.6,hy-r*1.4,hx,hy-r*.5);c.bezierCurveTo(hx+r*.6,hy-r*1.4,hx+r*1.6,hy-r*.2,hx,hy+r);c.fill();c.restore();
      for(let i=0;i<p.lamps;i++){const lx=b.x+b.s*(i+.5)/p.lamps,ly=b.y-22*U,on=i<lit;if(on)glow('#ffd23f',20,()=>{c.fillStyle='#ffe07a';c.beginPath();c.arc(lx,ly,10*U,0,7);c.fill();});else{c.fillStyle='#4a4a5a';c.beginPath();c.arc(lx,ly,10*U,0,7);c.fill();}}
      const f=(surv%p.lampT)/p.lampT;c.fillStyle='rgba(255,255,255,.25)';c.fillRect(b.x,b.y+b.s+6*U,b.s,5*U);c.fillStyle='#ffe07a';c.fillRect(b.x,b.y+b.s+6*U,b.s*f,5*U);
      inK(()=>kikiP(T,{}),b.x+b.s+40*U,b.y+30*U,U*.5);},
    dbg(){const b=box();return [Math.round(so.x),Math.round(so.y),'box',Math.round(b.x),Math.round(b.y),Math.round(b.s)].concat(bs.filter(o=>!(o.delay>0)).map(o=>o.r?['r',Math.round(o.x),Math.round(o.y)]:[Math.round(o.x),Math.round(o.y),Math.round(o.w),Math.round(o.h)]));},
    hint(){return {x:so.x,y:so.y,drag:1};},
    bot(dt){const b=box();const clr=(x,y,ts)=>{let m=1e9;for(const o of bs){if(o.delay>.35)continue;for(const tt of ts){const ox=o.x+o.vx*tt,oy=o.y+o.vy*tt;const d=o.r?Math.hypot(ox-x,oy-y)-o.r:Math.hypot(Math.max(ox-x,0,x-(ox+o.w)),Math.max(oy-y,0,y-(oy+o.h)));m=Math.min(m,d);}}return m;};
      let best=[so.x,so.y],bv=-1e9;const R=130*U;for(let i=0;i<=10;i++)for(let j=0;j<=10;j++){const x=clamp(so.x+R*(i/5-1),b.x+10*U,b.x+b.s-10*U),y=clamp(so.y+R*(j/5-1),b.y+10*U,b.y+b.s-10*U);const d=Math.hypot(x-so.x,y-so.y);
        const t1=d/(420*U);const sc=Math.min(clr(x,y,[t1,t1+.2,t1+.4,t1+.6]),60*U)+Math.min(clr((x+so.x)/2,(y+so.y)/2,[t1/2]),40*U)*.8-d*.05-Math.hypot(x-(b.x+b.s/2),y-(b.y+b.s/2))*.03;if(sc>bv){bv=sc;best=[x,y];}}
      const mv=420*U*dt,dx=best[0]-so.x,dy=best[1]-so.y,d=Math.hypot(dx,dy);if(d>0){so.x+=dx/d*Math.min(d,mv);so.y+=dy/d*Math.min(d,mv);}}};}

/* ---------- Z9  Potion shop (Overcooked / Diner Dash): brew the cure each zombie orders ---------- */
function mPotion(p){const ING=[{k:'moon',col:'#7fb8ff'},{k:'sun',col:'#ffd23f'},{k:'rose',col:'#ff8fc7'},{k:'leaf',col:'#7dff9a'}];let mix=[],cust=[null,null,null],served=0;
  function L(){const a=AR(),w=a.x1-a.x0,h=a.y1-a.y0;return {a,w,h,cy:a.y0+h*.18,sy:a.y1-h*.12,kx:a.x0+w*.5,ky:a.y0+h*.62};}
  function newCust(i){const n=served<3?2:Math.random()<.5?2:3;const o=[];for(let k=0;k<n;k++)o.push(Math.floor(Math.random()*4));cust[i]={o,pat:1,max:lerp(p.pat0,p.pat1,Math.min(1,served/p.goal)),wait:0,col:pick(['#9fcf7a','#8fc46a','#b0d880']),bye:0};}
  function icon(i,x,y,r){const g=ING[i];c.save();c.translate(x,y);glow(g.col,8,()=>{c.fillStyle=g.col;
    if(g.k==='sun')star(0,0,r,g.col);else if(g.k==='moon'){c.beginPath();c.arc(0,0,r,0,7);c.fill();c.fillStyle='rgba(20,10,40,.9)';c.beginPath();c.arc(r*.45,-r*.25,r*.8,0,7);c.fill();}
    else if(g.k==='rose'){c.beginPath();c.moveTo(0,r);c.bezierCurveTo(-r*1.6,-r*.2,-r*.6,-r*1.4,0,-r*.5);c.bezierCurveTo(r*.6,-r*1.4,r*1.6,-r*.2,0,r);c.fill();}
    else{c.beginPath();c.ellipse(0,0,r*.55,r,.6,0,7);c.fill();}});c.restore();}
  const same=(a,b)=>a.length===b.length&&a.slice().sort().join()===b.slice().sort().join();
  return {label:p.label,goal:p.goal,
    init(){newCust(0);setTimeout(()=>{if(G&&!G.done)newCust(1);},1500);},
    update(dt){if(G.done)return;cust.forEach((cu,i)=>{if(!cu){return;}if(cu.bye>0){cu.bye-=dt;if(cu.bye<=0)cust[i]=null;return;}cu.pat-=dt/cu.max;if(cu.pat<=0){const l=L(),x=l.a.x0+l.w*(i+.5)/3;sfx('chomp');word(x,l.cy-40*U,STR().chomp||'Chomp!','#9fcf7a');damage(x,l.cy);cu.bye=.6;cu.cured=0;}});
      for(let i=0;i<3;i++)if(!cust[i]){G['w'+i]=(G['w'+i]||0)+dt;if(G['w'+i]>p.gap&&cust.filter(Boolean).length<(served>4?3:2)){G['w'+i]=0;newCust(i);}}},
    down(x,y){if(G.done)return;const l=L();
      for(let i=0;i<4;i++){const bx=l.a.x0+l.w*(i+.5)/4;if(Math.hypot(x-bx,y-l.sy)<l.w/9){if(mix.length>=3){mix=[];sfx('poof');word(l.kx,l.ky-50*U,STR().spill||'Spilled!','#fff');}mix.push(i);sfx('twinkle',.5);return;}}
      if(Math.hypot(x-l.kx,y-l.ky)<50*U){mix=[];sfx('poof');return;}
      for(let i=0;i<3;i++){const cu=cust[i];if(!cu||cu.bye>0)continue;const cx=l.a.x0+l.w*(i+.5)/3;if(Math.abs(x-cx)<l.w/6&&y<l.ky-30*U){
        if(mix.length&&same(mix,cu.o)){served++;cu.cured=1;cu.bye=1;cure(cx,l.cy+40*U);score(cx,l.cy-20*U,1);mix=[];}else{sfx('oops');word(cx,l.cy-40*U,STR().yuck||'Yuck!','#9fcf7a');cu.pat-=.25;mix=[];}return;}}},
    draw(){const l=L(),a=l.a;panelBG(a.x0-6*U,a.y0-8*U,l.w+12*U,l.h+16*U,'rgba(40,20,60,.5)');
      cust.forEach((cu,i)=>{if(!cu)return;const cx=a.x0+l.w*(i+.5)/3;c.save();if(cu.bye>0)c.globalAlpha=Math.min(1,cu.bye*2);
        inK(()=>cu.cured?personP(T,{col:'#ff8fc7'}):zombieP(T,{col:cu.col}),cx,l.cy+70*U,U*.42);c.restore();
        if(cu.bye>0)return;const bw=26*U*cu.o.length+16*U;c.fillStyle='#fff';c.strokeStyle='#2a1840';c.lineWidth=2.5*U;c.beginPath();c.roundRect(cx-bw/2,l.cy-58*U,bw,34*U,12*U);c.fill();c.stroke();
        cu.o.forEach((k,j)=>icon(k,cx-bw/2+21*U+j*26*U,l.cy-41*U,10*U));
        c.fillStyle='rgba(0,0,0,.3)';c.fillRect(cx-30*U,l.cy-20*U,60*U,6*U);c.fillStyle=cu.pat<.3?'#ff4060':'#7dff9a';c.fillRect(cx-30*U,l.cy-20*U,60*U*Math.max(0,cu.pat),6*U);});
      inK(()=>{E(0,0,46,30,'#3a3a4a',{ao:1});E(0,-22,44,10,mix.length?ING[mix[mix.length-1]].col:'#5a5a6a',{ns:1});},l.kx,l.ky,U);mix.forEach((k,j)=>icon(k,l.kx-26*U+j*26*U,l.ky-44*U,10*U));
      for(let i=0;i<4;i++){const bx=a.x0+l.w*(i+.5)/4;c.fillStyle='rgba(255,255,255,.12)';c.beginPath();c.arc(bx,l.sy,Math.min(l.w/9,34*U),0,7);c.fill();inK(()=>{E(0,6,16,18,ING[i].col,{ao:1});c.fillStyle='#8a6a4a';c.fillRect(-6,-22,12,12);},bx,l.sy,U);}},
    hint(){const cu=cust.filter(c=>c&&c.bye<=0).sort((a,b)=>a.pat-b.pat)[0];if(!cu)return null;const l=L();const need=cu.o.slice();for(const m of mix){const k=need.indexOf(m);if(k>=0)need.splice(k,1);}
      if(need.length){return {x:l.a.x0+l.w*(need[0]+.5)/4,y:l.sy};}const i=cust.indexOf(cu);return {x:l.a.x0+l.w*(i+.5)/3,y:l.cy};},
    bot(dt){G.bt=(G.bt||0)-dt;if(G.bt>0)return;G.bt=.22;const l=L();const cu=cust.filter(c=>c&&c.bye<=0).sort((a,b)=>a.pat-b.pat)[0];if(!cu)return;
      if(mix.some(m=>!cu.o.includes(m))||mix.length>cu.o.length){G.down(l.kx,l.ky);return;}const need=cu.o.slice();for(const m of mix){const k=need.indexOf(m);if(k>=0)need.splice(k,1);}
      if(need.length)G.down(l.a.x0+l.w*(need[0]+.5)/4,l.sy);else{const i=cust.indexOf(cu);G.down(l.a.x0+l.w*(i+.5)/3,l.cy);}}};}
