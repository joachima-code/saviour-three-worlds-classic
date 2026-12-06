/* ===== v5.2: one-of-a-kind mini-games (each used exactly once in the whole game) ===== */
function segDist(ax,ay,bx,by,px,py){const dx=bx-ax,dy=by-ay,l=dx*dx+dy*dy||1;const t=clamp(((px-ax)*dx+(py-ay)*dy)/l,0,1);return Math.hypot(ax+dx*t-px,ay+dy*t-py);}
function inK(fn,x,y,k){c.save();c.translate(x,y);c.scale(k,k);const o=OL;OL=2.2/k;fn();OL=o;c.restore();}

/* ---------- J7  Fruit-Ninja style: slice poison fruit, spare golden seeds ---------- */
function mSlice(p){const trail=[];let last=null;
  function launch(){const n=Math.random()<.35?2:1;for(let i=0;i<n;i++){const seed=Math.random()<p.seed;const x=rand(W*(wide?.4:.18),W*.88);const apex=rand(H*.16,H*.42),g=900*U;
    G.objs.push({x,y:GY+30*U,vx:rand(-50,50)*U,vy:-Math.sqrt(2*g*(GY+30*U-apex)),g,r:34*U,seed,rot:0,vr:rand(-3,3)});}}
  function cut(o,dx,dy){if(o.seed){o.cut=1;o.l=.5;sfx('oops');word(o.x,o.y-40*U,STR().spare||'Not the seeds!','#ffd23f');damage(o.x,o.y);return;}
    o.cut=1;o.l=.7;const n=Math.hypot(dx,dy)||1;o.nx=-dy/n;o.ny=dx/n;o.ang=Math.atan2(dy,dx);sfx('claw');burst(o.x,o.y,16,['#c050ff','#7dff9a','#fff'],260,.6,200,false);score(o.x,o.y);}
  return {label:p.label,goal:p.goal,
    update(dt){if(!G.done){G.next=(G.next??.5)-dt;if(G.next<=0){G.next=rand(.85,1.2)*p.every;launch();}}
      for(const o of G.objs){o.x+=o.vx*dt;o.y+=o.vy*dt;o.vy+=o.g*dt;o.rot+=o.vr*dt;if(o.cut){o.l-=dt;continue;}
        if(o.vy>0&&o.y>GY+20*U&&!o.gone){o.gone=1;if(!o.seed&&!G.done){burst(o.x,GY-10*U,18,['#a040e0','#60ff80'],200,.6,300,false);sfx('chomp');damage(o.x,GY-50*U);}else if(o.seed)dust(o.x,GY-10*U,8,['#ffd23f','#fff']);}}
      G.objs=G.objs.filter(o=>!o.gone&&!(o.cut&&o.l<=0));for(const t of trail)t.l-=dt;while(trail.length&&trail[0].l<=0)trail.shift();},
    down(x,y){last=[x,y];trail.push({x,y,l:.2});},
    move(x,y){if(!P.down||!last)return;const [lx,ly]=last;if(Math.hypot(x-lx,y-ly)<5)return;trail.push({x,y,l:.2});
      for(const o of G.objs)if(!o.cut&&!o.gone&&segDist(lx,ly,x,y,o.x,o.y)<o.r)cut(o,x-lx,y-ly);last=[x,y];},
    up(){last=null;},
    draw(){for(const o of G.objs){if(o.seed){c.save();c.globalAlpha=o.cut?Math.max(0,o.l*2):1;c.translate(o.x,o.y);c.rotate(o.rot);glow('#ffd23f',24,()=>star(0,0,26*U,'#ffd23f'));star(0,0,11*U,'#fff8d0');c.restore();continue;}
        const k=U,dr=o.cut?(.7-o.l)*80*U:0;
        for(const h of o.cut?[-1,1]:[0]){c.save();c.translate(o.x+(o.nx||0)*dr*h,o.y+(o.ny||0)*dr*h);c.rotate(o.cut?o.ang+h*(.7-o.l)*2:o.rot);if(o.cut){c.globalAlpha=Math.min(1,o.l*2);c.beginPath();c.rect(-60*U,h<0?-60*U:0,120*U,60*U);c.clip();}
          inK(()=>{E(0,4,32,30,'#8a2ab0',{ao:1});E(-10,-4,8,9,'#c88aff',{ns:1});E(12,8,6,7,'#c88aff',{ns:1});E(0,14,5,5,'#c88aff',{ns:1});ln([[0,-26],[4,-40]],'#3a5a1a',5);E(10,-36,10,5,'#5fc86a');if(o.cut)E(0,0,24,6,'#d8ff9a',{ns:1});},0,0,k);c.restore();}}
      if(trail.length>1){c.save();c.lineCap='round';c.lineJoin='round';for(let i=1;i<trail.length;i++){const a=trail[i-1],b=trail[i];c.strokeStyle=`rgba(255,255,255,${b.l*4})`;c.lineWidth=(3+b.l*40)*U;c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();}c.restore();}},
    hint(){const o=G.objs.find(o=>!o.seed&&!o.cut&&o.vy>-300*U);return o&&{x:o.x,y:o.y,swipe:1};},
    bot(dt){G.bt=(G.bt||0)-dt;if(G.bt>0)return;const o=G.objs.filter(o=>!o.seed&&!o.cut&&!o.gone&&o.y<GY-30*U).sort((a,b)=>b.y-a.y)[0];if(!o)return;
      const ok=a=>!G.objs.some(s=>s.seed&&!s.cut&&segDist(o.x-70*U*Math.cos(a),o.y-70*U*Math.sin(a),o.x+70*U*Math.cos(a),o.y+70*U*Math.sin(a),s.x,s.y)<s.r+8*U);
      const a=[0,Math.PI/2,Math.PI/4,-Math.PI/4].find(ok);if(a==null)return;const dx=70*U*Math.cos(a),dy=70*U*Math.sin(a);
      P.down=true;G.down(o.x-dx,o.y-dy);G.move(o.x,o.y);G.move(o.x+dx,o.y+dy);P.down=false;G.up();G.bt=.25;}};}

/* ---------- J8  Pipe Mania style: rotate root tiles so water reaches Tara's thorn cage ---------- */
function mPipes(p){const N=1,Ea=2,So=4,We=8,OPP={1:4,2:8,4:1,8:2},DIR=[[0,-1,N],[1,0,Ea],[0,1,So],[-1,0,We]];
  const rot=m=>((m<<1)|(m>>3))&15;let B=null,bi=0,thorn=0,wait=0;
  function gen(cols,rows){for(let tries=0;tries<200;tries++){const r0=Math.floor(Math.random()*rows),r1=Math.floor(Math.random()*rows);const path=[[0,r0]],seen=new Set(['0,'+r0]);let ok=true;
      while(true){const [cc,cr]=path[path.length-1];if(cc===cols-1&&cr===r1)break;const opts=[];
        for(const [dx,dy] of [[1,0],[0,-1],[0,1]]){const nc=cc+dx,nr=cr+dy;if(nc<0||nc>=cols||nr<0||nr>=rows||seen.has(nc+','+nr))continue;if(cc===cols-1&&dx===0&&Math.sign(r1-cr)!==dy)continue;for(let w=0;w<(dx?3:1);w++)opts.push([nc,nr]);}
        if(!opts.length){ok=false;break;}const n=pick(opts);path.push(n);seen.add(n[0]+','+n[1]);}
      if(!ok||path.length<cols+1)continue;
      const T=[];for(let x=0;x<cols;x++){T[x]=[];for(let y=0;y<rows;y++){const m=pick([N|So,N|Ea,N|Ea|So,N|Ea]);T[x][y]={m,sol:0,va:0};}}
      path.forEach(([x,y],i)=>{const prev=i?path[i-1]:[x-1,y],next=i<path.length-1?path[i+1]:[x+1,y];let m=0;for(const q of [prev,next]){const d=DIR.find(d=>d[0]===q[0]-x&&d[1]===q[1]-y);m|=d[2];}T[x][y]={m,sol:m,va:0};});
      for(let x=0;x<cols;x++)for(let y=0;y<rows;y++){const t=T[x][y];const k=Math.floor(Math.random()*4);for(let i=0;i<k;i++)t.m=rot(t.m);}
      const b={cols,rows,r0,r1,T,path};if(flow(b).solved){const t=T[path[0][0]][path[0][1]];t.m=rot(t.m);}return b;}}
  function flow(b){const wet=new Set();const s=b.T[0][b.r0];if(!(s.m&We))return {wet,solved:false};const q=[[0,b.r0]];wet.add('0,'+b.r0);
    while(q.length){const [x,y]=q.shift(),m=b.T[x][y].m;for(const [dx,dy,bit] of DIR){if(!(m&bit))continue;const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=b.cols||ny>=b.rows)continue;if(!(b.T[nx][ny].m&OPP[bit]))continue;const k=nx+','+ny;if(!wet.has(k)){wet.add(k);q.push([nx,ny]);}}}
    const e=b.T[b.cols-1][b.r1];return {wet,solved:wet.has((b.cols-1)+','+b.r1)&&!!(e.m&Ea)};}
  function lay(){const x0=W*(wide?.32:.06),x1=W*(wide?.82:.94),y0=H*(wide?.17:.22),y1=wide?GY-30*U:H*.58;const s=Math.min((x1-x0)/(B.cols+1),(y1-y0)/B.rows);
    return {s,ox:(x0+x1)/2-s*B.cols/2,oy:(y0+y1)/2-s*B.rows/2};}
  function newBoard(){const d=p.boards[Math.min(bi,p.boards.length-1)];B=gen(d[0],d[1]);B.f=flow(B);thorn=0;}
  return {label:p.label,goal:p.boards.length,
    init(){newBoard();},
    update(dt){for(let x=0;x<B.cols;x++)for(let y=0;y<B.rows;y++){const t=B.T[x][y];t.va*=Math.pow(.0005,dt);}
      if(wait>0){wait-=dt;if(wait<=0&&!G.done){bi++;newBoard();}return;}
      if(!G.done){thorn+=dt/p.time;if(thorn>=1){thorn=0;const L=lay();damage(L.ox+L.s*B.cols,L.oy+L.s*(B.r1+.5));word(W*.6,H*.25,STR().thorns||'The thorns grew!','#ff8a8a');}}},
    down(x,y){if(wait>0||G.done)return;const L=lay();const tx=Math.floor((x-L.ox)/L.s),ty=Math.floor((y-L.oy)/L.s);if(tx<0||ty<0||tx>=B.cols||ty>=B.rows){if(G.fumbleT)return;return;}
      const t=B.T[tx][ty];t.m=rot(t.m);t.va=-Math.PI/2;sfx('twinkle',.5);B.f=flow(B);
      if(B.f.solved){wait=1.3;sfx('up');const e=[L.ox+L.s*B.cols,L.oy+L.s*(B.r1+.5)];burst(e[0],e[1],40,['#4fc3f7','#bff4ff','#7dff9a','#fff'],300,1,120,true);score(e[0],e[1],1);}},
    draw(){const L=lay(),s=L.s;
      c.save();c.fillStyle='rgba(40,30,10,.35)';c.beginPath();c.roundRect(L.ox-10*U,L.oy-10*U,s*B.cols+20*U,s*B.rows+20*U,16*U);c.fill();c.restore();
      for(let x=0;x<B.cols;x++)for(let y=0;y<B.rows;y++){const t=B.T[x][y],cx=L.ox+s*(x+.5),cy=L.oy+s*(y+.5),wet=B.f.wet.has(x+','+y);
        c.save();c.translate(cx,cy);c.rotate(t.va);c.fillStyle=wet?'#6f9a5a':'#7b6a4a';c.strokeStyle='#2a1840';c.lineWidth=2.5*U;c.beginPath();c.roundRect(-s*.46,-s*.46,s*.92,s*.92,s*.14);c.fill();c.stroke();
        for(const [dx,dy,bit] of DIR){if(!(t.m&bit))continue;c.lineCap='round';c.strokeStyle='#4a2c12';c.lineWidth=s*.26;c.beginPath();c.moveTo(0,0);c.lineTo(dx*s*.47,dy*s*.47);c.stroke();
          c.strokeStyle=wet?'#4fd0ff':'#8a5a2a';c.lineWidth=s*.13;c.beginPath();c.moveTo(0,0);c.lineTo(dx*s*.47,dy*s*.47);c.stroke();}
        c.fillStyle=wet?'#bff4ff':'#a07a4a';c.beginPath();c.arc(0,0,s*.1,0,7);c.fill();c.restore();}
      const sy=L.oy+s*(B.r0+.5),ex=L.ox+s*B.cols,ey=L.oy+s*(B.r1+.5);
      c.save();glow('#4fd0ff',18,()=>{c.fillStyle='#4fc3f7';c.beginPath();c.ellipse(L.ox-s*.28,sy,s*.26,s*.34,0,0,7);c.fill();});c.fillStyle='#fff';c.globalAlpha=.7;c.beginPath();c.arc(L.ox-s*.32,sy-s*.1,s*.07,0,7);c.fill();c.restore();
      c.save();c.translate(ex+s*.42,ey);const k=s/80;c.scale(k,k);c.strokeStyle='#2a1840';c.lineWidth=3/k*U;for(let i=-2;i<=2;i++){c.fillStyle=B.f.solved?'#9a8a6a':'#3a6a1a';c.beginPath();c.moveTo(i*12-4,40);c.quadraticCurveTo(i*14,0,i*12+2,-40);c.lineTo(i*12+8,-40);c.quadraticCurveTo(i*14+6,0,i*12+6,40);c.fill();c.stroke();
        for(let j=-30;j<=30;j+=20){c.fillStyle='#2a4a10';c.beginPath();c.moveTo(i*12+6,j);c.lineTo(i*12+16,j-5);c.lineTo(i*12+6,j+5);c.fill();}}c.restore();
      const mx=ex+s*.42,my=L.oy-14*U;c.save();c.fillStyle='rgba(0,0,0,.35)';c.fillRect(mx-s*.4,my-6*U,s*.8,10*U);c.fillStyle=thorn>.7?'#ff4060':'#5fc86a';c.fillRect(mx-s*.4,my-6*U,s*.8*thorn,10*U);c.restore();},
    hint(){if(wait>0)return null;const L=lay();for(const [x,y] of B.path){const t=B.T[x][y];if(t.m!==t.sol&&!(B.f.wet.has(x+','+y)&&false))return {x:L.ox+L.s*(x+.5),y:L.oy+L.s*(y+.5)};}return null;},
    bot(dt){G.bt=(G.bt||0)-dt;if(G.bt>0||wait>0)return;const L=lay();for(const [x,y] of B.path){const t=B.T[x][y];if(t.m!==t.sol){G.down(L.ox+L.s*(x+.5),L.oy+L.s*(y+.5));G.bt=.2;return;}}}};}
