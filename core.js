/* ===================== core: canvas, utils, audio, speech ===================== */
const $=id=>document.getElementById(id);
const cv=$('cv');const ctx=cv.getContext('2d');let c=ctx;
let W=0,H=0,U=1,GY=0,T=0,wide=false,DPR=1;
function fit(){DPR=Math.min(2,window.devicePixelRatio||1);W=cv.clientWidth;H=cv.clientHeight;cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR);wide=W>H*1.15;U=wide?H/430:Math.min(H/780,W/430);GY=H-34*U;}
new ResizeObserver(fit).observe(cv);fit();
const rand=(a,b)=>a+Math.random()*(b-a),lerp=(a,b,t)=>a+(b-a)*t,wait=ms=>new Promise(r=>setTimeout(r,ms)),pick=a=>a[Math.floor(Math.random()*a.length)],clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
let LANG='en';try{LANG=localStorage.getItem('sotw-lang')||'en';}catch(e){}
const BOT=!!window.__bot;

/* ---------------- audio ---------------- */
let ac=null,muted=false,musicBus=null,musicTimer=0,nb=null,curSong=null;
const vo=new Audio();vo.preload='auto';
function audioOn(){try{if(!ac)ac=new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();}catch(e){}}
function osc(f,t,d,type,vol,f2,out){const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(out||ac.destination);o.start(t);o.stop(t+d+.05);}
function noise(t,d,vol,ft,f1,f2,out,att){if(!nb){nb=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const a=nb.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;}
  const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nb;s.loop=true;f.type=ft;f.frequency.setValueAtTime(f1,t);if(f2)f.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(att?.001:vol,t);if(att)g.gain.exponentialRampToValueAtTime(vol,t+att);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(f).connect(g).connect(out||ac.destination);s.start(t);s.stop(t+d+.05);}
const mf=m=>440*Math.pow(2,(m-69)/12);
const SFX={claw:t=>{noise(t,.12,.35,'highpass',2500);noise(t+.07,.12,.3,'highpass',3000);SFX.twinkle(t+.05);},chomp:t=>{noise(t,.22,.3,'bandpass',500,2500);osc(160,t+.12,.15,'square',.1,80);SFX.twinkle(t+.08);},
  wand:t=>[88,92,95,100].forEach((m,i)=>osc(mf(m),t+i*.05,.32,'sine',.1)),twinkle:t=>[96,100,96,103].forEach((m,i)=>osc(mf(m),t+i*.06,.3,'sine',.06)),
  good:t=>[84,88,91,96].forEach((m,i)=>osc(mf(m),t+i*.05,.35,'sine',.09)),oops:t=>noise(t,.35,.25,'highpass',3000,700),
  hurt:t=>{osc(300,t,.35,'square',.12,90);noise(t,.3,.25,'lowpass',900,200);},
  up:t=>[72,74,76,79,81,84,86,88,91,93,96].forEach((m,i)=>osc(mf(m),t+i*.045,.7,'sine',.07)),roar:t=>{osc(100,t,1,'sawtooth',.09,50);noise(t,1,.3,'lowpass',800,150);},
  ice:t=>noise(t,.9,.22,'highpass',4000,1200),win:t=>{[60,64,67,72,76,79,84].forEach((m,i)=>osc(mf(m),t+i*.09,.7,'triangle',.11));SFX.up(t+.6);},
  lose:t=>[67,63,60,55].forEach((m,i)=>osc(mf(m),t+i*.18,.5,'triangle',.12)),
  hit:t=>{osc(200,t,.25,'sine',.25,60);[91,96,100].forEach((m,i)=>osc(mf(m),t+i*.04,.3,'sine',.08));},
  thunder:t=>{noise(t,.18,.5,'highpass',2000);noise(t+.05,2.6,.55,'lowpass',500,60,null,.15);osc(55,t+.05,1.8,'sine',.25,35);},
  wind:t=>{noise(t,1.6,.16,'bandpass',300,1100,null,.6);noise(t+1.4,1.8,.14,'bandpass',1100,280);},
  howl:t=>{osc(430,t,.5,'sine',.14,680);osc(680,t+.45,1.4,'sine',.14,430);osc(860,t+.45,1.4,'sine',.04,860);},
  jump:t=>[79,84,88].forEach((m,i)=>osc(mf(m),t+i*.04,.2,'sine',.08)),whoosh:t=>noise(t,.35,.25,'bandpass',600,3000),
  poof:t=>{noise(t,.3,.2,'bandpass',1200,4000);[100,103,107].forEach((m,i)=>osc(mf(m),t+.05+i*.05,.25,'sine',.06));},
  shield:t=>{osc(520,t,.4,'sine',.1,780);osc(780,t+.05,.4,'sine',.06,1040);},cool:t=>osc(220,t,.12,'square',.05,180),
  special:t=>{[60,67,72,79,84,91].forEach((m,i)=>osc(mf(m),t+i*.06,.8,'triangle',.1));noise(t,1,.15,'bandpass',400,3000);},
  gem:(t,m)=>{osc(mf(m),t,.5,'sine',.15);osc(mf(m+12),t,.4,'sine',.05);}};
function sfx(k,a){if(!ac||muted)return;try{SFX[k](ac.currentTime+.01,a);}catch(e){}}
const SONGS={meadow:{b:.42,w:'sine',v:.07,m:'72 74 76:2 79 76 74:2 72 69 72:2 r:4',bass:'48:8 45:8'},
  lullaby:{b:.34,w:'sine',v:.08,m:'76 79 83 79 81 84 88:2 86 83 79 83 81:3 r:1',bass:'52:4 57:4 55:4 57:4'},
  sparkle:{b:.12,w:'sine',v:.06,m:'72 76 79 84 76 79 84 88 74 77 81 86 79 83 86 91 72 76 79 84 76 79 84 88 71 74 79 83 74 79 83 86',bass:'48:16 43:16'},
  gallop:{b:.14,w:'square',v:.035,m:'64 64 67 64 69 67 64 62 64 64 67 64 72 71 69 67',bass:'40 r 40 40 40 r 40 40 43 r 43 43 45 r 45 45',dr:'k h h k h h k h h k h h k h s s'},
  jungle:{b:.16,w:'triangle',v:.07,m:'57:2 r:2 60:2 r:2 57:2 r 55 57:4',bass:'33:4 33:4 36:4 33:4',dr:'k r k s k r k s k k r s k r s s'},
  boss:{b:.13,w:'sawtooth',v:.03,m:'57 60 64 57 60 64 65 64 57 60 64 57 62 60 59 56',bass:'33 33 r 33 33 r 36 36 33 33 r 33 31 31 32 32',dr:'k h s h k k s h k h s h k k s s'},
  titan:{b:.15,w:'square',v:.03,m:'50 53 57 62 61 57 53 50 52 55 58 62 61 58 55 52',bass:'26:4 29:4 28:4 25:4',dr:'k r s r k k s r k r s r k k s s'},
  happy:{b:.22,w:'square',v:.04,m:'60 64 67 64 65 69 67:2 64 67 72 67 62 67 60:2',bass:'48:2 53:2 48:2 55:2 48:2 53:2 55:2 48:2',dr:'k h s h k h s h k h s h k h s h'}};
function drum(k,t,o){if(k==='k')osc(130,t,.18,'sine',.4,40,o);else if(k==='s')noise(t,.16,.18,'highpass',1500,0,o);else if(k==='h')noise(t,.05,.08,'highpass',6000,0,o);}
function music(name){if(!ac||name===curSong)return;curSong=name;clearTimeout(musicTimer);if(musicBus){const g=musicBus;g.gain.setTargetAtTime(0,ac.currentTime,.25);setTimeout(()=>{try{g.disconnect();}catch(e){}},1200);}
  if(!name){musicBus=null;return;}const s=SONGS[name],bus=ac.createGain();bus.gain.value=0;bus.gain.setTargetAtTime(muted?0:(speaking?.35:1),ac.currentTime,.3);bus.connect(ac.destination);musicBus=bus;
  const len=s.m.split(' ').reduce((a,t)=>a+(+(t.split(':')[1])||1),0)*s.b;
  const pass=t0=>{if(musicBus!==bus)return;const lay=(str,w,v)=>{let t=t0;str.split(' ').forEach(tok=>{const [m,l]=tok.split(':'),d=(+l||1)*s.b;if(m!=='r')osc(mf(+m),t,d*.92,w,v,0,bus);t+=d;});};
    lay(s.m,s.w,s.v);if(s.bass)lay(s.bass,'triangle',.09);if(s.dr){const st=s.dr.split(' ');for(let i=0;i*s.b<len-.01;i++)drum(st[i%st.length],t0+i*s.b,bus);}
    musicTimer=setTimeout(()=>pass(t0+len),Math.max(50,(t0+len-ac.currentTime-.3)*1000));};pass(ac.currentTime+.1);}
function duck(on){if(musicBus&&ac)musicBus.gain.setTargetAtTime(muted?0:(on?.35:1),ac.currentTime,.15);}
document.addEventListener('visibilitychange',()=>{if(!ac)return;if(document.hidden){ac.suspend();vo.pause();}else{ac.resume();if(speaking)vo.play().catch(()=>{});}});

/* ---------------- speech: bubbles over characters, narrator box on top ---------------- */
const HEAD={};   // key -> {x,y,t}  filled by drawers each frame
function head(key,x,y){HEAD[key]={x,y,t:T};}
const WHO={N:null,CM:'catman',AK:'akita',KR:'krejty',CAT:'cat',LJ:'lojt',NT:'netopirek',IK:'iceking',AD:'advisor',ZK:'zombieking',VP:'vile',SERP:'serp',PIP:'pip',TARA:'tara',CAP:'cap',VIL:'vil',WOLF:'wolf',TITAN:'titan'};
let skip=null,speaking=null,talker=null,talkKey=null;
const subEl=$('sub'),bub=$('bubble');
subEl.addEventListener('click',()=>{if(skip)skip();});bub.addEventListener('click',()=>{if(skip)skip();});
function say(id){if(skip)skip();bubPick=null;const L=LINES[LANG][id];if(!L){console.warn('no line',id);return Promise.resolve();}const [who,text,dur0,sub]=L;
  const dur=sub?Math.max(dur0,sub.length*.06):dur0;speaking=who;talker=WHO[who];talkKey=talker;
  const html=sub?`${text}<i>${sub}</i>`:text;
  if(who==='N'){subEl.innerHTML=`<p>${html}</p>`;subEl.classList.add('on');bub.classList.remove('on');}
  else{bub.innerHTML=`<b>${STR().names[talker]||''}</b><p>${html}</p>`;bub.classList.add('on');bub.style.visibility='hidden';subEl.classList.remove('on');}
  return new Promise(res=>{let done=false;const fin=()=>{if(done)return;done=true;skip=null;speaking=null;talker=null;vo.pause();duck(false);subEl.classList.remove('on');bub.classList.remove('on');res();};
    skip=fin;duck(true);vo.src=`a/${LANG}/${id}.mp3`;vo.muted=muted;const p=vo.play();if(p&&p.catch)p.catch(()=>{});
    let tm=setTimeout(fin,dur*1000+900);vo.onended=()=>{clearTimeout(tm);tm=setTimeout(fin,sub?Math.max(250,(dur-dur0)*1000):250);};if(BOT)setTimeout(fin,150);});}
let bubPick=null,bubT=0;
function placeBubble(){if(!bub.classList.contains('on'))return;const h=talker&&HEAD[talker];
  if(!h||T-h.t>.2){bub.style.left='50%';bub.style.top=(wide?12:70)+'px';bub.style.transform='translateX(-50%)';bub.classList.add('notail');bub.style.visibility='visible';return;}
  bub.classList.remove('notail');const bw=bub.offsetWidth,bh=bub.offsetHeight;
  /* keep the bubble off every other character (and off the speaker's own body) */
  const obs=[];for(const k in HEAD){if(k===talker||T-HEAD[k].t>.2)continue;const o=HEAD[k];obs.push([o.x-60*U,o.y-25*U,o.x+60*U,GY]);}
  obs.push([h.x-45*U,h.y+6*U,h.x+45*U,GY]);
  const top=document.getElementById('banner').classList.contains('on')?(wide?44:52):8;
  const cands=[[h.x-bw/2,h.y-bh-18],[h.x-bw*.2,h.y-bh-18],[h.x-bw*.8,h.y-bh-18],[h.x-bw/2,h.y-bh-70*U],[h.x+50*U,h.y-bh/2],[h.x-50*U-bw,h.y-bh/2]];
  const ov=(x,y)=>{let s=0;for(const o of obs){const ix=Math.max(0,Math.min(x+bw,o[2])-Math.max(x,o[0])),iy=Math.max(0,Math.min(y+bh,o[3])-Math.max(y,o[1]));s+=ix*iy;}return s;};
  if(!bubPick||T-bubT>.5){let best=null,bs=1e18;cands.forEach((cd,i)=>{const x=clamp(cd[0],8,W-bw-8),y=clamp(cd[1],top,H-bh-8);const sc=ov(x,y)*4+Math.abs(x-cd[0])*2+Math.abs(y-cd[1])*3+i*120;if(sc<bs){bs=sc;best=i;}});
    if(bubPick==null||best!==bubPick.i)bubPick={i:best};bubT=T;}
  const cd=cands[bubPick.i];const x=clamp(cd[0],8,W-bw-8),y=clamp(cd[1],top,H-bh-8);const side=bubPick.i>=4;
  bub.classList.toggle('side',side);bub.style.transform='none';bub.style.left=x+'px';bub.style.top=y+'px';bub.style.setProperty('--tail',clamp(h.x-x,24,bw-24)+'px');
  if(side)bub.style.setProperty('--tailY',clamp(h.y-y,16,bh-16)+'px');bub.classList.toggle('tl',side&&bubPick.i===4);bub.style.visibility='visible';}

/* ---------------- particles ---------------- */
let fx=[],flash=0,flashCol='255,255,255',shake=0,bolt=null;
function burst(x,y,n,cols,sp,life,g,stars){for(let i=0;i<n;i++){const a=Math.random()*6.283,v=rand(.3,1)*(sp||220)*U;fx.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:life||.8,L:life||.8,col:cols[i%cols.length],r:rand(2,5)*U,g:g??200,star:stars?i%2===0:i%4===0});}}
function dust(x,y,n,cols){for(let i=0;i<n;i++)fx.push({x:x+rand(-14,14)*U,y:y+rand(-10,10)*U,vx:rand(-30,10)*U,vy:-rand(10,50)*U,l:rand(.5,1),L:1,col:pick(cols||['#fff6c8','#ffd23f','#ff9ad8','#a8f0ff']),r:rand(1.5,3.5)*U,g:-10,star:Math.random()<.5});}
function word(x,y,t,col){fx.push({x,y,vx:0,vy:-60*U,l:1,L:1,txt:t,col:col||'#ffe066',g:0});}
function star(x,y,r,col){c.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,rr=i%2?r*.45:r;c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr);}c.closePath();c.fillStyle=col;c.fill();}
function drawFx(dt){for(const p of fx){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=p.g*dt*U;p.l-=dt;c.globalAlpha=Math.max(0,Math.min(1,p.l/p.L*1.5));
  if(p.txt){c.font=`800 ${Math.round(30*U)}px 'Baloo 2',sans-serif`;c.textAlign='center';c.lineWidth=5*U;c.strokeStyle='#4a2a8a';c.strokeText(p.txt,p.x,p.y);c.fillStyle=p.col;c.fillText(p.txt,p.x,p.y);}
  else if(p.star)star(p.x,p.y,p.r*1.8,p.col);else{c.fillStyle=p.col;c.beginPath();c.arc(p.x,p.y,p.r,0,7);c.fill();}}c.globalAlpha=1;fx=fx.filter(p=>p.l>0);if(fx.length>700)fx.splice(0,fx.length-700);}
function rainbowWave(){const cols=['#ff5d8f','#ffc83d','#7dff9a','#5fd0ff','#b48cff'];for(let i=0;i<70;i++)fx.push({x:rand(0,W),y:H+10,vx:rand(-30,30),vy:-rand(250,520)*Math.max(.7,H/700),l:1.8,L:1.8,col:cols[i%5],r:rand(3,6)*U,g:120,star:i%3===0});}
function lightning(){flash=1;flashCol='255,255,255';shake=.5;sfx('thunder');let x=rand(W*.2,W*.8);const pts=[[x,0]];for(let y=0;y<H*.6;y+=H*.06){x+=rand(-40,40)*U;pts.push([x,y]);}bolt={pts,l:.35};}
function drawBolt(dt){if(!bolt)return;bolt.l-=dt;if(bolt.l<=0){bolt=null;return;}c.save();c.strokeStyle='#fff';c.shadowColor='#c9b2ff';c.shadowBlur=20;c.lineWidth=4*U;c.beginPath();bolt.pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();c.restore();}
function toast(t,ms){const el=$('toast');el.textContent=t;el.classList.add('on');clearTimeout(toast.tm);toast.tm=setTimeout(()=>el.classList.remove('on'),ms||1600);}
