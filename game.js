/* ===================== strings ===================== */
const STRS={
en:{start:'Start',newGame:'New game',cont:'Continue',choose:'Choose',go:'Go!',next:'Next',map:'Map',retry:'Try again',levelDone:'Level complete!',failed:'Out of hearts!',watch:'Watch…',oops:'Oops!',refill:'More ammo!',
  closed:'Closed!',stunned:'Stunned!',notNow:'Not now!',dodge:'Dodge!',blocked:'Blocked!',holdShield:'Hold the shield!',hold:'HOLD',shieldUp:'Shield!',letGo:'Let go!',saveThem:'Save them!',back:'←',worlds:'Worlds',
  lvl:'Level',secret:'Secret boss',worldSaved:'restored!',titanDone:'The universe is saved!',stars:'stars',special:{catman:'Shadow Time',akita:'Storm Howl',krejty:'Healing Moon'},
  wname:{j:'Jungle Forest',i:'Ice World',z:'Zombie World',t:'Titan of Chaos'},
  names:{catman:'Cat Man',akita:'Akita',krejty:'Krejty',cat:'Cat',lojt:'Lojt',netopirek:'Netopirek',iceking:'Ice King',advisor:'The Advisor',zombieking:'Zombie King',vile:'Vile Plant',serp:'Vine Serpent',pip:'Pip',tara:'Tara',cap:'Captain Frostbite',vil:'Villager',wolf:'Alpha Wolf',titan:'Titan of Chaos'},
  phase:'Phase',wrongWay:'Wrong way!',tooSlow:'Too slow!',opposite:'Opposite!',gust:'Whoosh!',fasterTap:'Tap faster!',out:'Way out!',offBeat:'Off beat!',lostKid:'Oh no, lost!',home:'Home',chomp:'Chomp!',spill:'Spilled!',yuck:'Yuck!',frozen:'Brrr! Too slow!',tooHot:'Too hot!',tooCold:'Too cold!',perfect:'Perfect!',whichOne:'Which mirror?',tooEarly:'Too early!',fake:'That one was fake!',tapGo:'Tap to throw!',spare:'Not the seeds!',thorns:'The thorns grew!',sup:'SUPER',ready:'READY!',specDesc:{catman:'Everything slows down!',akita:'Enemies blasted!',krejty:'+1 heart and a shield!'}},
cs:{start:'Hrát',newGame:'Nová hra',cont:'Pokračovat',choose:'Vybrat',go:'Jdeme!',next:'Další',map:'Mapa',retry:'Zkusit znovu',levelDone:'Úroveň splněna!',failed:'Došla srdíčka!',watch:'Sleduj…',oops:'Jejda!',refill:'Další náboje!',
  closed:'Zavřeno!',stunned:'Omráčen!',notNow:'Teď ne!',dodge:'Uhni!',blocked:'Ubráněno!',holdShield:'Drž štít!',hold:'DRŽ',shieldUp:'Štít!',letGo:'Pusť!',saveThem:'Zachraň je!',back:'←',worlds:'Světy',
  lvl:'Úroveň',secret:'Tajný boss',worldSaved:'zachráněn!',titanDone:'Vesmír je zachráněn!',stars:'hvězd',special:{catman:'Stínový čas',akita:'Bouřlivé zavytí',krejty:'Léčivý měsíc'},
  wname:{j:'Džunglový les',i:'Ledový svět',z:'Zombie svět',t:'Titán chaosu'},
  names:{catman:'Kočičí muž',akita:'Akita',krejty:'Krejty',cat:'Kocour',lojt:'Lojt',netopirek:'Netopýrek',iceking:'Ledový král',advisor:'Rádce',zombieking:'Zombie král',vile:'Zlorostlina',serp:'Liánový had',pip:'Pip',tara:'Tara',cap:'Kapitán Omrzlík',vil:'Vesničan',wolf:'Vůdce vlků',titan:'Titán chaosu'},
  phase:'Fáze',wrongWay:'Špatně!',tooSlow:'Moc pomalu!',opposite:'Opačně!',gust:'Fíí!',fasterTap:'Rychleji!',out:'Cesta ven!',offBeat:'Mimo rytmus!',lostKid:'Ztratilo se!',home:'Domov',chomp:'Hamm!',spill:'Rozlito!',yuck:'Fuj!',frozen:'Brrr! Moc pomalé!',tooHot:'Moc horké!',tooCold:'Moc studené!',perfect:'Přesně!',whichOne:'Které zrcadlo?',tooEarly:'Moc brzy!',fake:'Ta byla falešná!',tapGo:'Klepni a hoď!',spare:'Semínka ne!',thorns:'Trny dorostly!',sup:'SUPER',ready:'PŘIPRAVENO!',specDesc:{catman:'Všechno se zpomalí!',akita:'Nepřátelé odfouknuti!',krejty:'+1 srdíčko a štít!'}}};
const STR=()=>STRS[LANG];

/* ===================== hero & state ===================== */
const HEROES={akita:{k:.46,power:'chomp'},catman:{k:.62,power:'claw'},krejty:{k:.6,power:'wand'}};
let hero=null;const HA={x:.26,jy:0,jv:0,jumps:0,oops:0,special:0,run:0,howl:0,frozen:0,lane:1};
let hearts=3,inv=0,shieldT=0,slowT=0;const SPEC={cd:0,max:22};const ATK={cd:0,max:1.1,flash:0};
function heroK(k){return HEROES[k||hero].k*U*(wide?1.05:1);}
function heroPos(){return {x:W*HA.x,y:GY-HA.jy-(hero==='akita'?110:150)*heroK()*1.6};}
function drawHero(x,y,big=1){const k=heroK()*big;let dx=0,dy=-HA.jy,rot=0;
  if(HA.oops>0)dx+=Math.sin(T*40)*6*U*HA.oops;
  if(HA.special>0){const p=1-HA.special;if(hero==='catman'){dy-=Math.sin(p*Math.PI)*90*U;rot=p*Math.PI*2;}if(hero==='krejty')dy-=Math.sin(p*Math.PI)*H*.12;if(hero==='akita')dx+=Math.sin(p*Math.PI)*W*.1;}
  if(HA.howl>0)rot-=.2*Math.sin(Math.min(1,HA.howl)*Math.PI);
  shadowAt(x,y,(hero==='akita'?110:44)*k*1.6);
  c.save();c.translate(x+dx,y+dy);const pv=(hero==='akita'?60:130)*k;c.translate(0,-pv);c.rotate(rot);c.translate(0,pv);if(inv>0&&Math.floor(T*14)%2)c.globalAlpha=.45;
  pup(hero,0,0,k,{run:HA.run||(HA.special>0&&hero==='akita'),howl:HA.howl,act:HA.act>0,dark:SC.world==='zombie',nohead:1});c.restore();
  head(hero,x+dx+PUP[hero].hx*k,y+dy+PUP[hero].hy*k);
  if(HA.frozen>0){c.save();c.globalAlpha=.4*HA.frozen;c.fillStyle='#bfe6ff';c.beginPath();c.ellipse(x,y-120*k,140*k,150*k,0,0,7);c.fill();c.restore();}
  if(shieldT>0){c.save();c.globalAlpha=.25+.1*Math.sin(T*8);c.fillStyle='#ffd8f0';c.beginPath();c.arc(x,y-130*k,170*k,0,7);c.fill();c.globalAlpha=.8;c.strokeStyle='#ff8fd8';c.lineWidth=3*U;c.stroke();c.restore();}}
/* actors: guides & side characters placed in the scene */
let ACT=[];
function actor(key,x,o={}){const a={key,x,tx:x,y:o.y,k:o.k||1,o:o,hop:0};ACT.push(a);return a;}
const AK={cat:.62,lojt:.58,netopirek:.62,pip:.62,tara:.5,advisor:.62,cap:.78,vil:.7,iceking:.6,serp:.9,vile:.72,wolf:1.5,zombieking:.76};
function drawActors(dt){for(const a of ACT){a.x=lerp(a.x,a.tx,Math.min(1,dt*3));a.hop=Math.max(0,a.hop-dt);const k=U*(AK[a.key]||.6)*a.k*(wide?1.05:(a.key==='wolf'?.72:1));const x=W*a.x;
  const y=a.y!=null?H*a.y+Math.sin(T*2+a.x*9)*10*U:GY-4*U-(a.hop>0?Math.abs(Math.sin(T*10))*20*U:0);if(a.y==null)shadowAt(x,GY-2*U,50*k*1.4);
  pup(a.key,x,y,k,{...a.o,run:Math.abs(a.x-a.tx)>.02,flip:a.o.flip});}}

/* ===================== reactions ===================== */
const QUIP={cat:{g:['c_g1','c_g2','c_g3','c_g4'],b:['c_b1','c_b2','c_b3','c_b4']},lojt:{g:['l_g1','l_g2','l_g3','l_g4'],b:['l_b1','l_b2','l_b3','l_b4']},netopirek:{g:['n_g1','n_g2','n_g3','n_g4'],b:['n_b1','n_b2','n_b3','n_b4']}};
let quipT=-99,lastQ='';
function quipId(kind,end){const gd=ACT.find(a=>QUIP[a.key]&&!a.pre);let pool=gd?QUIP[gd.key][kind]:kind==='g'?(end?['win1','win2','win3','w4','w5','w6']:['s1','s2','s3']):(end?['fail','f1','f2','f3','f4']:['d1','d2','d3']);
  if(end&&kind==='b')pool=['fail','f1','f2','f3','f4'];let id=pick(pool);if(id===lastQ&&pool.length>1)id=pool[(pool.indexOf(id)+1)%pool.length];lastQ=id;return id;}
function react(kind){if(BOT||!G||G.done||G.paused||speaking||T-quipT<7)return;quipT=T;say(quipId(kind));}

/* ===================== HUD ===================== */
const banner=$('banner');
function setBanner(){if(!G||(!G.label&&!G.boss)){banner.classList.remove('on');return;}const n=Math.min(G.count,G.goal);
  const sub=G.sub?`<span class="sub">${G.sub()}</span>`:'';const ph=G.phaseTxt?`<span class="sub">${G.phaseTxt}</span>`:'';
  banner.innerHTML=G.boss?`${G.boss}${ph}<span class="hp"><i style="width:${(1-n/G.goal)*100}%"></i></span>`:G.pct?`${G.label}<span class="hp prog"><i style="width:${n}%"></i></span>`:`${G.label}<span>${n} / ${G.goal}</span>${sub}`;banner.classList.add('on');}
function renderHearts(){$('hearts').innerHTML=[0,1,2].map(i=>`<i class="${i<hearts?'on':''}"></i>`).join('');}
function hud(on){$('hud').classList.toggle('on',on);}
function renderSpec(){const b=$('spec');const f=SPEC.cd>0?1-SPEC.cd/SPEC.max:1;b.style.setProperty('--f',(f*360)+'deg');b.classList.toggle('ready',SPEC.cd<=0);}
function maybeTut(){if(BOT||SAVE.tutSp||!G||G.done||G.paused||SPEC.cd>0||G.t<2.5||scene!=='play')return;G.paused='tut';SAVE.tutSp=1;save();const r=$('spec').getBoundingClientRect(),st=$('stage').getBoundingClientRect(),t=$('tut');
  t.style.setProperty('--x',(r.left-st.left+r.width/2)+'px');t.style.setProperty('--y',(r.top-st.top+r.height/2)+'px');$('tutMsg').innerHTML=`<b>${STR().special[hero]}</b>${LINES[LANG].tut_sp[1]}`;t.classList.add('on');document.body.classList.add('tutting');say('tut_sp');}
$('spec').addEventListener('click',e=>{e.stopPropagation();if(G&&G.paused==='tut'){$('tut').classList.remove('on');document.body.classList.remove('tutting');G.paused=0;}useSpecial();});
function useSpecial(){if(!G||G.done||SPEC.cd>0)return;SPEC.cd=SPEC.max;HA.special=1;sfx('special');say('sp_'+hero);flash=.6;flashCol='255,240,200';toast(STR().special[hero]+'! '+STR().specDesc[hero],1800);
  if(hero==='catman'){slowT=6;word(W/2,H*.35,STR().special.catman,'#d8b0ff');}
  if(hero==='akita'){HA.howl=1.4;sfx('howl');shake=.5;for(let i=0;i<40;i++){const a=i/40*6.283;fx.push({x:W*HA.x,y:GY-100*U,vx:Math.cos(a)*600*U,vy:Math.sin(a)*600*U,l:.6,L:.6,col:'#bff4ff',r:6*U,g:0});}if(G.blast)G.blast();}
  if(hero==='krejty'){hearts=Math.min(3,hearts+1);renderHearts();shieldT=5;word(W*HA.x,GY-260*U,'+♥','#ff8fd8');}}
$('quit').addEventListener('click',e=>{e.stopPropagation();$('tut').classList.remove('on');document.body.classList.remove('tutting');if(G&&!G.done){G.quit=1;G.done=1;const r=G.res;G=null;setBanner();r('quit');}});

/* ===================== challenge engine ===================== */
let G=null,stars=0,zaps=[],people=[];
const P={down:false,x:0,y:0};
function game(def){return new Promise(res=>{P.down=false;G={idle:0,count:0,objs:[],t:0,...def,res};HA.lane=1;setBanner();if(G.init)G.init();});}
function score(x,y,praise){if(G.done)return;G.count++;stars++;setBanner();G.streak=(G.streak||0)+1;if(G.streak%5===0&&G.count<G.goal-1)react('g');if(praise||G.count%4===0||G.boss)word(x,y-40*U,pick(['Great!','Wow!','Super!','Yes!','Magic!']));if(G.count>=G.goal)win();}
function win(){if(G.done)return;G.done=true;sfx('win');for(const o of G.objs)if(o.x!=null&&o.big)burst(o.x,o.y,50,['#fff','#ffd23f','#ff8fc7','#7dff9a'],340,1,150,true);
  setTimeout(()=>{if(!G)return;const r=G.res;if(G.finish)G.finish();G=null;setBanner();r('win');},1100);}
function damage(x,y){if(!G||G.done)return;if(inv>0)return;if(shieldT>0){word(x,y-40*U,STR().blocked,'#ff8fd8');sfx('shield');inv=.6;return;}
  hearts--;renderHearts();inv=1.3;G.streak=0;if(hearts>0&&Math.random()<.65)setTimeout(()=>react('b'),350);HA.oops=1;sfx('hurt');flash=.5;flashCol='255,40,60';shake=.35;$('hearts').classList.remove('bump');void $('hearts').offsetWidth;$('hearts').classList.add('bump');
  if(hearts<=0){G.done=true;sfx('lose');setTimeout(()=>{if(!G)return;const r=G.res;if(G.finish)G.finish();G=null;setBanner();r('fail');},900);}}
function miss(x,y){if(G.fumble){ATK.cd=Math.max(ATK.cd,.3);ATK.max=Math.max(ATK.cd,.3);dust(x,y,4,['#ffffff']);}}
function attack(fn){if(ATK.cd>0){ATK.flash=.3;sfx('cool');return false;}ATK.cd=ATK.max=G.atk||1.1;HA.act=.3;fn();return true;}
function zap(x,y){const h=heroPos(),k=HEROES[hero].power;sfx(k);zaps.push({x,y,hx:h.x,hy:h.y,k,l:.35});HA.act=.25;}
function drawZaps(dt){for(const z of zaps){z.l-=dt;c.save();c.globalAlpha=Math.max(0,z.l/.35);
  if(z.k==='claw'){c.strokeStyle='#ff9a2a';c.lineWidth=5*U;c.lineCap='round';for(let i=-1;i<=1;i++){c.beginPath();c.moveTo(z.x-24*U+i*12*U,z.y-28*U);c.quadraticCurveTo(z.x+i*12*U+8*U,z.y,z.x+18*U+i*12*U,z.y+28*U);c.stroke();}}
  if(z.k==='chomp'){c.strokeStyle='rgba(180,240,255,.95)';c.lineWidth=4*U;for(let i=0;i<4;i++){c.beginPath();c.moveTo(z.hx,z.hy+(i-1.5)*10*U);c.lineTo(z.x,z.y+(i-1.5)*6*U);c.stroke();}}
  if(z.k==='wand'){const g=c.createLinearGradient(z.hx,z.hy,z.x,z.y);g.addColorStop(0,'#ff6fc8');g.addColorStop(1,'#fff2a8');c.strokeStyle=g;c.lineWidth=7*U;c.lineCap='round';c.beginPath();c.moveTo(z.hx+20*U,z.hy-30*U);c.lineTo(z.x,z.y);c.stroke();star(z.x,z.y,16*U,'#fff2a8');}
  c.restore();}zaps=zaps.filter(z=>z.l>0);}
function tapObjs(x,y){let best=null,bd=1e9;for(const o of G.objs){if(o.dead||!o.tap)continue;if(!onScr(o))continue;const d=Math.hypot(o.x-x,o.y-y);if(d<o.r*1.4&&d<bd){bd=d;best=o;}}return best;}
function cure(x,y){burst(x,y,20,['#fff2a8','#ff8fc7','#fff'],220,.8,150,true);people.push({x,y:GY-6*U,l:1.8,col:pick(['#5fd0ff','#ff8fc7','#ffd23f','#7dff9a','#b48cff'])});sfx('up');}
function drawPeople(dt){for(const p of people){p.l-=dt;const up=(1.8-p.l)*H*.3;c.save();c.globalAlpha=Math.max(0,Math.min(1,p.l));c.fillStyle='rgba(255,240,160,.3)';c.fillRect(p.x-26*U,0,52*U,p.y);c.translate(p.x,p.y-up);const k=U*.7;c.scale(k,k);OL=2.2/k;personP(T,{col:p.col});c.restore();OL=2.2;}people=people.filter(p=>p.l>0);}
function evp(e){const r=cv.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top];}
cv.addEventListener('pointerdown',e=>{audioOn();const [x,y]=evp(e);P.down=true;P.x=x;P.y=y;try{cv.setPointerCapture(e.pointerId);}catch(_){}if(!G||G.done)return;G.idle=0;if(G.down)G.down(x,y);});
cv.addEventListener('pointermove',e=>{const [x,y]=evp(e);P.x=x;P.y=y;if(G&&!G.done&&G.move)G.move(x,y);});
const pUp=()=>{P.down=false;if(G&&!G.done&&G.up)G.up();};cv.addEventListener('pointerup',pUp);cv.addEventListener('pointercancel',pUp);
function drawHint(){if(!G||G.done||G.idle<4||!G.hint)return;const h=G.hint();if(!h)return;const p=(T*2)%1;c.save();c.strokeStyle='#fff';c.lineWidth=4*U;c.globalAlpha=1-p;c.beginPath();c.arc(h.x,h.y,(20+40*p)*U,0,7);c.stroke();c.globalAlpha=1;
  const ox=h.swipe?Math.sin(T*6)*40*U:h.drag?-Math.abs(Math.sin(T*2))*60*U:0;c.translate(h.x+16*U+ox,h.y+14*U+Math.sin(T*8)*5*U);c.scale(U,U);c.fillStyle='#fff';c.strokeStyle='#2a1840';c.lineWidth=2.4;c.beginPath();c.moveTo(-4,0);c.lineTo(-4,-22);c.quadraticCurveTo(0,-28,4,-22);c.lineTo(4,-6);c.lineTo(16,-4);c.quadraticCurveTo(22,0,20,10);c.lineTo(16,26);c.lineTo(-6,26);c.lineTo(-14,8);c.quadraticCurveTo(-14,2,-8,2);c.closePath();c.fill();c.stroke();c.restore();}

/* ===================== levels ===================== */
const tt=(en,cs)=>({en,cs});
const LV={
j:{scene:'jungle',calm:'lullaby',act:'gallop',guide:'cat',levels:[
  {t:tt('Into the Jungle','Do džungle'),pre:['j_intro','j1a'],how:'j1h',g:'tap',m:()=>mTap({label:tt('Cut the vines','Usekni liány')[LANG],skin:SKIN_TAP.vine,goal:14,every:.8,speed:.17,max:4,big:.25,zig:.15})},
  {t:tt('Toxic Fog','Jedovatá mlha'),pre:['j2a'],how:'j2h',g:'swipe',m:()=>mReveal({label:tt('Light seeds','Semínka')[LANG],skin:SKIN_REVEAL.fog,goal:6,haz:3,regrow:.09,tough:250})},
  {t:tt('River Crossing','Přes řeku'),pre:['j3a'],how:'j3h',g:'order',v:'river',noGuide:1,acts:[['pip',.84,{y:.24}]],m:()=>mOrder({label:tt('Stepping stones','Kameny')[LANG],n:8,time:3.2,river:1})},
  {t:tt('Jungle Run','Útěk džunglí'),pre:['j4a'],how:'j4h',g:'jump',noGuide:1,m:()=>mRun({label:tt('Run!','Utíkej!')[LANG],len:32,speed:340,gap:[1,1.6],tall:.25,roll:.2,skin:SKIN_RUN.jungle})},
  {t:tt('Vine Serpent','Liánový had'),pre:['j5a','j5b'],bp:['serp',.8,{flip:1}],how:'j5h',g:'dodge',boss:1,noGuide:1,m:()=>bDodge({name:STR().names.serp,hp:6,warn:.85,dizzy:1.5,double:1,kind:'serp'})},
  {t:tt("Pip's Song",'Pipova píseň'),pre:['j6a'],how:'j6h',g:'watch',acts:[['pip',.86,{y:.2}]],m:()=>mMemory({label:tt('Copy the song','Opakuj píseň')[LANG],...MEM.flowers,rounds:[3,4,5,6],speed:.55,pos:i=>({x:W*(.4+i*.12*(wide?1:1.05)),y:H*.5+Math.sin(i*1.3)*30*U})})},
  {t:tt('Poison Fruit','Jedovaté ovoce'),pre:['j7a'],how:'j7h',g:'slice',m:()=>mSlice({label:tt('Slice poison fruit','Rozsekej ovoce')[LANG],goal:16,every:1.05,seed:.28})},
  {t:tt('Free Mama Tiger','Osvoboď tygřici'),pre:['j8a'],how:'j8h',g:'rotate',post:['j8b'],acts:[['tara',.95,{cubs:1,k:.7}]],m:()=>mPipes({label:tt('Water for Tara','Voda pro Taru')[LANG],boards:[[4,3],[5,3],[5,4]],time:26})},
  {t:tt('Seed Slingshot','Prak se semínky'),pre:['j9a'],how:'j9h',g:'drag',m:()=>mSling({label:tt('Pop the pods','Sestřel lusky')[LANG],goal:6,targets:3,decoys:0,ammo:9,respawn:1,move:1,cols:['#fff2a0','#ffd23f','#7dff9a'],
    target:t=>{ln([[0,-60],[0,-24]],'#2f6b22',4);E(0,0,22,30,'#8a2ab0',{ao:1});E(-6,-6,5,6,'#d080ff',{ns:1});}})},
  {t:tt('The Vile Plant','Zlorostlina'),pre:['j_boss','j10a'],how:'j10h',g:'tap',boss:1,post:['j_win','j_end'],final:1,bp:['vile',.74,{}],acts:[['tara',.1,{k:.8,flip:1}]],m:()=>bPlant({hp:10,open:1.5,goo:2,gooSp:.5,tara:1})}]},
i:{scene:'ice',calm:'sparkle',act:'jungle',guide:'lojt',levels:[
  {t:tt('Slippery Slopes','Kluzké svahy'),pre:['i_intro','a_howl?','i1a'],how:'i1h',g:'slide',m:()=>mSlide({label:tt('Slide to the gate','Doklouzej k bráně')[LANG],boards:[[6,4,4],[7,5,5],[7,5,6]],time:40})},
  {t:tt('Snowball Smash','Sněhová rána'),pre:['i2a'],how:'i2h',g:'paddle',m:()=>mBreakout({label:tt('Smash the ice wall','Rozbij ledovou zeď')[LANG],cols:8,rows:4,goal:24})},
  {t:tt('Warm Them Up','Zahřej je'),pre:['i3a'],how:'i3h',g:'meter',post:['i3b'],m:()=>mMeter({label:tt('Warm the villagers','Zahřej vesničany')[LANG],n:5,z0:.2,z1:.09,s0:1.1,s1:2.1,time:7})},
  {t:tt('Crystal Bridge','Křišťálový most'),pre:['i4a'],how:'i4h',g:'watch',v:'bridge',m:()=>mGrid({label:tt('Cross the bridge','Přejdi most')[LANG],rounds:[4,5,6,7],speed:.45})},
  {t:tt('Captain Frostbite','Kapitán Omrzlík'),pre:['i5a'],bp:['cap',.74,{flip:1}],how:'i5h',g:'hold',boss:1,post:['i5b'],m:()=>bShield({name:STR().names.cap,hp:6,charge:.85,fire:1.2,open:1.3,hitR:110,fxCols:['#e6f6ff','#bfe6ff'],pos:()=>({x:W*.74,y:GY-150*U}),
    draw:(B,ph)=>{c.save();c.translate(B.x,GY-6*U);const k=U*.78;c.scale(-k,k);OL=2.2/k;capP(T,{atk:B.st==='charge'?.6:B.st==='fire'?1:0,hurt:B.flash>0});c.restore();OL=2.2;head('cap',B.x,GY-210*U);}})},
  {t:tt('Avalanche!','Lavina!'),pre:['i6a'],how:'i6h',g:'lanes',noGuide:1,m:()=>mLanes({label:tt('Grab the stars','Sbírej hvězdy')[LANG],goal:14,every:.5,speed:520,good:.35,double:.45,skin:SKIN_LANE.ice})},
  {t:tt('Crystal Rune','Křišťálová runa'),pre:['i7a'],how:'i7h',g:'trace',castle:1,m:()=>mTrace({label:tt('Trace the rune','Obkresli runu')[LANG],lens:[4,5,6,7,8],time:7})},
  {t:tt('Ice Tower','Ledová věž'),pre:['i8a'],how:'i8h',g:'stack',castle:1,m:()=>mStack({label:tt('Build the tower','Postav věž')[LANG],n:8,s0:.75,s1:1.5})},
  {t:tt('Hall of Mirrors','Zrcadlový sál'),pre:['i_king','i_twist','i9a','i_adv'],how:'i9h',g:'shell',castle:1,lightning:1,m:()=>mShell({label:tt('Find the advisor','Najdi rádce')[LANG],mirrors:[3,3,4,4,5],swaps:[4,6,7,9,11]})},
  {t:tt('The Ice Dragon','Ledový drak'),pre:['i10a'],how:'i10h',g:'volley',boss:1,castle:1,post:['i_adv2','i_king2','i_win','i_end'],final:1,m:()=>bVolley({name:tt('Ice Dragon','Ledový drak')[LANG],hp:6,speed:330,wait:1.4,ring:95,maxRally:3,returnP:.75,stun:1.6,fakes:1})}]},
z:{scene:'zombie',calm:'lullaby',act:'gallop',guide:'netopirek',levels:[
  {t:tt('Graveyard Gates','Hřbitovní brána'),pre:['z_intro','c_dark?','k_home?','z1a','z1b'],how:'z1h',g:'tap',m:()=>mWhack({label:tt('Save zombies','Zachraň zombie')[LANG],goal:12,max:3,every:.6,life:1.2,decoy:.3,rise:70,
    spots:()=>SC.spots.filter(s=>s.seg===1).map(s=>({id:s.id,x:()=>s.wx-cam.x,y:()=>GY-30*U})),onUp:(z,gone)=>{if(z.s&&SC.spots[z.s.id]&&SC.spots[z.s.id].type==='coffin')SC.lids[z.s.id]=gone?0:Math.min(1,z.up*1.4);},onGood:z=>cure(z.x,z.y),
    draw:z=>{c.save();if(!z.bad){c.beginPath();c.rect(z.x-80*U,0,160*U,GY-30*U);c.clip();}c.translate(z.x,z.bad?z.y-20*U:GY-30*U+(1-z.up)*110*U);const k=U*.72;c.scale(k,k);OL=2.2/k;if(z.bad){c.globalAlpha=z.up;ghostP(T,{});}else zombieP(T,{col:['#9fcf7a','#8fc46a','#b0d880'][z.v],hp:['5','10','20'][z.v]});c.restore();OL=2.2;}})},
  {t:tt('Bat Ride','Let na netopýrovi'),pre:['z2a'],how:'z2h',g:'tap',noGuide:1,m:()=>mFlap({label:tt('Fly through','Proleť')[LANG],goal:14,speed:215,every:1.7,gap:165,grav:1500,flap:480})},
  {t:tt('Candy Maze','Bonbonové bludiště'),pre:['z3a'],how:'z3h',g:'swipe',m:()=>mMaze({label:tt('Eat the candy corn','Sněz bonbóny')[LANG],ghosts:3,speed:4.2,gspeed:3.0,fright:6,rnd:.3})},
  {t:tt('Grave Climb','Únik z hrobu'),pre:['z4a'],how:'z4h',g:'drag',noGuide:1,m:()=>mClimb({label:tt('Climb out','Vyskákej ven')[LANG],height:2400*U,gap:[60,100],jump:820,grav:1900,side:520,crumble:.22,moving:.2})},
  {t:tt('The Alpha Wolf','Vůdce smečky'),pre:['z5a'],how:'z5h',g:'jump',boss:1,post:['z5b'],bp:['wolf',.8,{flip:1}],m:()=>bMatador({name:STR().names.wolf,hp:6,idle:1.1,warn:.8,speed:900,stun:2.2,feintT:.45})},
  {t:tt('Tombstone Drums','Náhrobní bubny'),pre:['z6a'],how:'z6h',g:'tap',m:()=>mRhythm({label:tt('Play the song','Zahraj píseň')[LANG],goal:30,bpm:108,travel:1.7,dens:.5,chord:.18,missMax:4})},
  {t:tt('Lost Ghost Kids','Ztracená strašidýlka'),pre:['z7a'],how:'z7h',g:'tap',v:'crypt',noGuide:1,m:()=>mGhosts({label:tt('Ghosts home','Strašidýlka doma')[LANG],save:8,total:10,every:2.1,speed:.065,bridge:6,shoo:5})},
  {t:tt('Kikimora Storm','Bouře kikimor'),pre:['z8a'],how:'z8h',g:'drag',noGuide:1,m:()=>mSoul({label:tt('Light the lamps','Rozsviť lampy')[LANG],lamps:4,lampT:5.5,every:1.4,speed:175,kinds:['wallL','wallR','wallT','rain','aim']})},
  {t:tt('Cure Potions','Léčivé lektvary'),pre:['z9a'],how:'z9h',g:'order',m:()=>mPotion({label:tt('Cure the zombies','Uzdrav zombie')[LANG],goal:10,pat0:16,pat1:10,gap:1.6})},
  {t:tt('The Zombie King','Zombie král'),pre:['z_king','z10a'],bp:['zombieking',.72,{}],how:'z10h',g:'drag',boss:1,post:['z_win','z_end'],final:1,m:()=>bBeam({name:STR().names.zombieking,time:8,drain:.38,recharge:.3,shield:2,summon:3,r:110,pos:()=>({x:W*.72+Math.sin(T*.7)*W*.1,y:GY-30*U-170*U*(wide?.8:.72)}),
    draw:(fl,shd)=>{const k=U*(wide?.8:.72);const x=W*.72+Math.sin(T*.7)*W*.1;c.save();c.translate(x,GY-30*U);c.scale(k,k);OL=2.2/k;kingP(T,{flash:fl,shield:shd});c.restore();OL=2.2;head('zombieking',x-10*k,GY-30*U-330*k);}})}]}};
const WORLDS=['j','i','z'];

/* ===================== save ===================== */
let SAVE={hero:null,prog:{j:0,i:0,z:0,t:0},stars:{},lang:LANG};
function save(){SAVE.hero=hero;SAVE.lang=LANG;try{localStorage.setItem('sotw52',JSON.stringify(SAVE));localStorage.setItem('sotw-lang',LANG);}catch(e){}}
function load(){try{const d=JSON.parse(localStorage.getItem('sotw52')||'null');if(d&&d.prog)SAVE=Object.assign(SAVE,d);}catch(e){}}
load();

/* ===================== screens ===================== */
let scene='title',VS=0,VSt=0;
function panel(id){['p-title','p-heroes','p-map','p-levels','p-how','p-done','p-fail','p-end'].forEach(p=>$(p).classList.toggle('on',p===id));}
function setLang(l){LANG=l;save();document.documentElement.lang=l==='cs'?'cs':'en';renderTitle();}
function renderTitle(){const s=STR();$('ttl').textContent=LANG==='cs'?'Zachránce tří světů':'Saviour of the Three Worlds';$('start').textContent=SAVE.hero?s.newGame:s.start;$('cont').textContent=s.cont;$('cont').hidden=!SAVE.hero;
  document.querySelectorAll('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===LANG));}
document.querySelectorAll('.lang button').forEach(b=>b.addEventListener('click',()=>setLang(b.dataset.l)));
const DRAW=['catman','akita','krejty'],IMG={};
function loadAll(){let n=0;const list=[...DRAW.flatMap(k=>[0,1].map(s=>`${k}_${s}`)),'forest_2','ice_2','zombie_2'];
  return Promise.all(list.map(k=>new Promise(res=>{const im=new Image();im.onload=im.onerror=()=>{n++;$('load').style.width=(n/list.length*100)+'%';res();};im.src=`i/${k}.webp`;IMG[k]=im;})));}
const ok=im=>im&&im.complete&&im.naturalWidth>0;
let THUMB={};function makeThumbs(){THUMB.akita=thumb('akita',.27,74,128);THUMB.catman=thumb('catman',.44,70,134);THUMB.krejty=thumb('krejty',.42,70,140);}

/* opening: colour the universe */
function drawVoid(){const k=VS/2,g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,mixc('#22202a','#1c1450',k));g.addColorStop(.6,mixc('#3a3842','#6a3fc0',k));g.addColorStop(1,mixc('#55525c','#ff8fc7',k));c.fillStyle=g;c.fillRect(0,0,W,H);
  if(k>.05){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=k*.5;for(let i=0;i<4;i++){const x=W*(.2+i*.22)+Math.sin(T*.3+i)*40*U,y=H*(.25+(i%2)*.2),r=(160+i*30)*U,gg=c.createRadialGradient(x,y,0,x,y,r);gg.addColorStop(0,['#ff6fc8','#5fd0ff','#ffd23f','#7dff9a'][i]);gg.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=gg;c.fillRect(x-r,y-r,r*2,r*2);}c.restore();}
  for(let i=0;i<80;i++){const x=(i*173+T*6*(1+i%3))%W,y=(i*97)%(H*.8);c.fillStyle=k>.5?`hsla(${(i*47)%360},90%,80%,${.5+.5*Math.sin(T*2+i)})`:`rgba(220,220,230,${.3+.3*Math.sin(T*2+i)})`;c.beginPath();c.arc(x,y,(1+(i%3))*U,0,7);c.fill();}
  const iy=H*.74+Math.sin(T*1.2)*6*U,iw=Math.min(W*.46,320*U);c.save();c.translate(W/2,iy);
  S([[-iw,-6],[-iw*.7,-26],[iw*.7,-26],[iw,-6],[iw*.6,40],[0,90],[-iw*.6,40]],k>.5?'#8a5a3a':'#6a6670',{ao:1});S([[-iw,-10],[-iw*.7,-30],[iw*.7,-30],[iw,-10],[iw*.7,6],[-iw*.7,6]],k>.5?'#5fc86a':'#8a8890');c.restore();return iy-24*U;}
let upgraded=false;
function drawTrio(y){const xs=[W/2-Math.min(W*.3,200*U),W/2,W/2+Math.min(W*.3,200*U)];DRAW.forEach((k,i)=>{const x=xs[i];
  if(upgraded){pup(k,x,y,HEROES[k].k*U*.62,{seed:i*3});return;}const hpx=Math.min(H*.2,150*U)*(k==='akita'?.8:1),im0=IMG[k+'_0'],im1=IMG[k+'_1'],t=Math.min(1,VS);if(!ok(im0))return;const w=hpx*im0.naturalWidth/im0.naturalHeight;
  c.save();c.translate(x,y);const f=Math.floor(T*8);c.translate(Math.sin(f*7.1+i)*1.5*U,0);c.rotate(Math.sin(f*3.3+i)*.02);c.drawImage(im0,-w/2,-hpx,w,hpx);if(t>.01&&ok(im1)){c.globalAlpha=t;c.drawImage(im1,-w/2,-hpx,w,hpx);}c.restore();});}
function starGame(){return {label:LANG==='cs'?'Chytej hvězdy':'Catch the stars',goal:12,
  update(dt){if(G.done)return;G.next=(G.next??.4)-dt;if(G.next<=0&&G.objs.filter(o=>!o.dead).length<4){G.next=rand(.5,.9);G.objs.push({x:rand(W*.1,W*.9),y:-20,vy:rand(60,95)*U,r:46*U,tap:1,rot:0,col:pick(['#ffd23f','#ff8fc7','#7dff9a','#5fd0ff'])});}
    for(const o of G.objs){o.y+=o.vy*dt;o.rot+=dt*2;if(o.y>H+30)o.dead=true;}G.objs=G.objs.filter(o=>!o.dead);},
  down(x,y){const o=tapObjs(x,y);if(!o)return;o.dead=true;sfx('good');burst(o.x,o.y,18,[o.col,'#fff'],220,.8,100,true);score(o.x,o.y);if(G.count===4){VSt=.7;rainbowWave();say('m0_cp1');}if(G.count===8){VSt=1.4;rainbowWave();say('m0_cp2');}},
  draw(){for(const o of G.objs){c.save();c.translate(o.x,o.y);c.rotate(o.rot);const col=VS>.3?o.col:'#e8e8ec';glow(col,20,()=>star(0,0,22*U,col));star(0,0,9*U,'#fff');c.restore();}},
  hint(){const o=G.objs.find(o=>o.y>40&&o.y<H*.8);return o&&{x:o.x,y:o.y};},bot(dt){G.bt=(G.bt||0)-dt;if(G.bt<=0){const o=G.objs.find(o=>o.y>20&&o.y<H-40);if(o){G.down(o.x,o.y);G.bt=.25;}}}};}
async function opening(){scene='m0';panel(null);$('mute').hidden=false;music('meadow');upgraded=false;VS=VSt=0;hearts=3;await say('intro1');
  await howCard(LANG==='cs'?'Vybarvi vesmír':'Colour the universe','intro2','stars');
  await game(starGame());VSt=2;upgraded=true;makeThumbs();sfx('up');rainbowWave();setTimeout(rainbowWave,400);flash=.8;flashCol='255,255,255';await wait(1200);await say('m0_done');heroSelect();}
let picked=null,pickTok=0;
function heroSelect(){scene='select';hero=null;picked=null;renderHeroes();$('choose').disabled=true;$('choose').textContent=STR().choose;panel('p-heroes');say('pick');}
function renderHeroes(){$('heroBtns').innerHTML=Object.keys(HEROES).map(k=>`<button class="hb" data-h="${k}" aria-pressed="${picked===k}"><img alt="" src="${THUMB[k]}"><b>${STR().names[k]}</b><small>${STR().special[k]}</small></button>`).join('');}
$('heroBtns').addEventListener('click',async e=>{const b=e.target.closest('.hb');if(!b)return;audioOn();if(skip)skip();const k=b.dataset.h,tok=++pickTok;picked=k;hero=k;HA.special=1;sfx(k==='akita'?'howl':'twinkle');renderHeroes();
  $('choose').disabled=false;$('choose').textContent=STR().choose+' '+STR().names[k];await say('h_'+k);if(tok!==pickTok)return;await say('n_'+k);});
$('choose').addEventListener('click',()=>{if(!picked)return;pickTok++;if(skip)skip();hero=picked;sfx('up');SAVE.prog={j:0,i:0,z:0,t:0};SAVE.stars={};save();worldMap(true);});
function worldsDone(){return WORLDS.filter(w=>SAVE.prog[w]>=10).length;}
async function worldMap(first){scene='map';G=null;SC.world=null;ACT=[];hud(false);music('meadow');const s=STR();const d=worldsDone();
  $('worldBtns').innerHTML=WORLDS.map(w=>{const n=SAVE.prog[w];return `<button class="wb${n>=10?' done':''}" data-w="${w}"><img alt="" src="${IMG[{j:'forest_2',i:'ice_2',z:'zombie_2'}[w]].src}"><span>${s.wname[w]}<em>${Math.min(n,10)}/10</em></span></button>`;}).join('')+
   (d===3?`<button class="wb titan" data-w="t"><span>${s.secret}<br>${s.wname.t}</span></button>`:'');
  panel('p-map');if(d===3&&!SAVE.titanSeen){SAVE.titanSeen=1;save();lightning();await say('t_intro');}else if(first)say('map');else say(['map','map2','map3','map'][d]);}
$('worldBtns').addEventListener('click',e=>{const b=e.target.closest('.wb');if(!b)return;audioOn();if(skip)skip();if(b.dataset.w==='t'){titanLevel();return;}levelMap(b.dataset.w);});
$('toMap').addEventListener('click',()=>{if(skip)skip();worldMap();});
function setupScene(w,i){const L=LV[w];SC.world=L.scene;SC.variant=L.levels[i].v||'';SC.rt=SC.restored=SAVE.prog[w]>=10?1:0;SC.kingTop=w==='i'&&i<9?1:0;SC.kingFree=w==='i'&&SAVE.prog.i>=10?1:0;
  cam.x=i*W*.35;SC.castleWX=w==='i'&&(L.levels[i].castle)?cam.x+W*.62:cam.x+W*6;SC.door=i>=7?1:0;SC.catVision=hero==='catman'?1:0;SC.lids={};
  if(w==='z')SC.spots=[{id:0,seg:1,type:'coffin',wx:cam.x+W*.46},{id:1,seg:1,type:'grave',wx:cam.x+W*.62},{id:2,seg:1,type:'coffin',wx:cam.x+W*.78},{id:3,seg:1,type:'grave',wx:cam.x+W*.93},{id:4,seg:2,type:'coffin',wx:cam.x+W*1.4}];}
function levelMap(w){scene='levels';const L=LV[w],s=STR();G=null;ACT=[];hud(false);setupScene(w,Math.min(SAVE.prog[w],9));music(L.calm);
  $('lvTitle').textContent=s.wname[w];const box=$('nodes');const n=10;
  box.innerHTML=L.levels.map((lv,i)=>{const open=i<=SAVE.prog[w],st=SAVE.stars[w+i]||0;return `<button class="node${lv.boss?' boss':''}${i<SAVE.prog[w]?' done':''}" data-i="${i}" ${open?'':'disabled'} style="--i:${i}"><b>${i+1}</b><small>${lv.t[LANG]}</small><span class="st">${'★'.repeat(st)}${'☆'.repeat(i<SAVE.prog[w]?3-st:0)}</span></button>`;}).join('');
  box.dataset.w=w;layoutNodes();panel('p-levels');}
function layoutNodes(){const box=$('nodes');const bs=[...box.children];const bw=box.clientWidth,bh=box.clientHeight;const cols=wide?5:2,rows=Math.ceil(bs.length/cols);
  bs.forEach((b,i)=>{const r=Math.floor(i/cols),q=r%2?cols-1-(i%cols):i%cols;b.style.left=((q+.5)/cols*100)+'%';b.style.top=((r+.5)/rows*100)+'%';});}
window.addEventListener('resize',()=>{if(scene==='levels')layoutNodes();});
$('nodes').addEventListener('click',e=>{const b=e.target.closest('.node');if(!b||b.disabled)return;audioOn();if(skip)skip();playLevel($('nodes').dataset.w,+b.dataset.i);});
$('lvBack').addEventListener('click',()=>{if(skip)skip();worldMap();});

const GEST={slide:'<div class="o"></div><div class="o"></div>',paddle:'<div class="o"></div><div class="o"></div>',meter:'<div class="o"></div><div class="o"></div>',trace:'<div class="o"></div><div class="o"></div><div class="o"></div><div class="o"></div>',stack:'<div class="o"></div><div class="o"></div>',shell:'<div class="o"></div><div class="o"></div><div class="o"></div>',volley:'<div class="o"></div><div class="o"></div>',slice:'<div class="o"></div><div class="o"></div>',rotate:'<div class="o"></div>',swipe:'<div class="o"></div>',order:'<div class="o">1</div><div class="o">2</div><div class="o">3</div>',drag:'<div class="o"></div>',tap:'<div class="o"></div>',jump:'<div class="o"></div>',
  watch:'<div class="o"></div><div class="o"></div><div class="o"></div><div class="o"></div>',hold:'<div class="o"></div>',stars:'<div class="o"></div><div class="o"></div>',lanes:'<div class="o"></div>',dodge:'<div class="o"></div>'};
const HAND='<div class="h"><svg viewBox="0 0 34 44"><path d="M12 2c2 0 4 2 4 4v14l2-1c2-1 4 0 5 1l3-1c2 0 3 1 4 2l2 0c2 0 3 2 3 4v8c0 6-5 11-11 11h-4c-4 0-7-2-9-5L3 26c-1-2 0-4 2-4 1 0 3 0 4 2l1 2V6c0-2 1-4 2-4z" fill="#fff" stroke="#2a1840" stroke-width="2.4" stroke-linejoin="round"/></svg></div>';
function howCard(title,id,g){$('howT').textContent=title;$('howP').textContent=LINES[LANG][id][1];$('howD').className='demo g-'+g;$('howD').innerHTML=GEST[g]+HAND;$('howGo').textContent=STR().go;panel('p-how');document.body.classList.add('howing');say(id);
  return new Promise(res=>{const go=()=>{$('howGo').removeEventListener('click',go);document.body.classList.remove('howing');if(skip)skip();panel(null);sfx('twinkle');res();};$('howGo').addEventListener('click',go);if(BOT)setTimeout(go,250);});}
async function sayList(ids){for(let id of ids){if(id.endsWith('?')){id=id.slice(0,-1);const who=LINES[LANG][id][0];if(WHO[who]!==hero)continue;if(id==='a_howl'){HA.howl=1.6;sfx('howl');}}if(id==='i_twist'||id==='j5a'||id==='z_king'||id==='j_boss')lightning();await say(id);}}
function startHud(){$('tut').classList.remove('on');document.body.classList.remove('tutting');hearts=3;inv=0;shieldT=0;slowT=0;SPEC.cd=0;ATK.cd=0;renderHearts();renderSpec();$('spec').innerHTML=`<img alt="" src="${THUMB[hero]}"><b class="lbl">${STR().sup}</b><i class="rdy">${STR().ready}</i>`;$('spec').title=STR().special[hero];hud(true);}
async function playLevel(w,i,retry){$('tut').classList.remove('on');document.body.classList.remove('tutting');const L=LV[w],lv=L.levels[i];scene='play';panel(null);setupScene(w,i);ACT=[];HA.x=wide?.22:.28;HA.jy=0;HA.jv=0;HA.run=0;HA.lane=1;G=null;people=[];
  if(!lv.noGuide&&!lv.boss)actor(L.guide,wide&&/slide|paddle|meter|trace|stack|shell|rotate/.test(lv.g)?.935:.84,L.guide==='netopirek'?{y:.3}:{});if(lv.boss&&L.guide==='netopirek')actor('netopirek',.1,{y:.3});
  (lv.acts||[]).forEach(([k,x,o])=>actor(k,x,o||{}));if(lv.bp){actor(lv.bp[0],lv.bp[1],lv.bp[2]).pre=1;}setBanner();
  music(L.calm);if(!retry){await sayList(lv.pre);}
  await howCard(lv.t[LANG],lv.how,lv.g);
  ACT=ACT.filter(a=>!a.pre&&!(w==='i'&&(i===4||i===8)&&a.key==='lojt'));startHud();music(lv.boss?'boss':L.act);const def=lv.m();if(lv.final&&w==='j'){def.onTara=()=>{const t=ACT.find(a=>a.key==='tara');if(t){t.o.roar=1;t.hop=1;}say('j10t');sfx('roar');shake=.6;};}
  const r=await game(def);hud(false);(window.__log=window.__log||[]).push([w,i,r,hearts,Math.round(T)]);
  if(r==='quit'){levelMap(w);return;}
  if(r==='fail'){music(L.calm);say(quipId('b',1));$('failT').textContent=STR().failed;$('failRetry').textContent=STR().retry;$('failMap').textContent=STR().map;panel('p-fail');
    const c2=await choice(['failRetry','failMap']);if(c2==='failRetry')return playLevel(w,i,true);return levelMap(w);}
  const st=hearts;SAVE.stars[w+i]=Math.max(SAVE.stars[w+i]||0,st);if(SAVE.prog[w]<=i)SAVE.prog[w]=i+1;save();
  if(lv.final){SC.restored=1;if(w==='i'){SC.kingFree=1;SC.soldiersHappy=1;const lj=actor('lojt',.5,{crown:1,calm:1});lj.hop=2;}music('happy');sfx('win');rainbowWave();setTimeout(rainbowWave,500);toast(STR().wname[w]+' '+STR().worldSaved,2400);await wait(1800);
    if(w==='z'&&!ACT.find(a=>a.key==='netopirek'))actor('netopirek',.5,{y:.3});if(w==='j'&&!ACT.find(a=>a.key==='cat'))actor('cat',.6);}
  music(lv.final?'happy':L.calm);rainbowWave();
  if(lv.post)await sayList(lv.post);else say(quipId('g',1));
  $('doneT').textContent=STR().levelDone;$('doneS').innerHTML=`<span class="big-st">${'★'.repeat(st)}<span class="dim">${'★'.repeat(3-st)}</span></span>`;$('doneNext').textContent=STR().next;$('doneMap').textContent=STR().map;$('doneNext').hidden=i>=9;panel('p-done');
  const c2=await choice(['doneNext','doneMap']);if(skip)skip();if(c2==='doneNext'&&i<9)return playLevel(w,i+1);if(lv.final)return worldMap();return levelMap(w);}
function choice(ids){return new Promise(res=>{const hs=ids.map(id=>{const h=()=>{ids.forEach((d,k)=>$(d).removeEventListener('click',hs[k]));res(id);};$(id).addEventListener('click',h);return h;});if(BOT)setTimeout(()=>hs[0](),400);});}

/* ===================== Titan ===================== */
async function titanLevel(retryPhase){scene='play';panel(null);SC.world='titan';SC.rt=0;SC.restored=0;ACT=[];cam.x=0;HA.x=wide?.22:.28;people=[];
  const TIT={flash:0,slam:0};const tpos=()=>({x:W*.7,y:GY-260*U*tk()});const tk=()=>U*(wide?.62:.5);
  const drawT=(o={})=>{const k=tk(),x=W*.7;c.save();c.translate(x,GY+20*U);c.scale(k,k);OL=2.2/k;titanP(T,{...o});c.restore();OL=2.2;head('titan',x,GY+20*U-660*k);};
  actor('lojt',.05,{k:.8,calm:1});actor('cat',.14,{k:.8});actor('netopirek',.1,{y:.25});
  music('titan');if(!retryPhase){await say('t1');await say('tg1');await say('tg2');}
  const phases=[
    ()=>mRunes({label:tt('Chaos runes','Runy chaosu')[LANG],goal:12,t0:2.2,t1:1.2,red:.3},drawT),
    ()=>mBalance({label:tt('Keep the colour','Udrž barvy')[LANG],time:20,amp:.16,wob:1.3,gustEvery:3.2,gustA:.28,maxT:.42,g:3.4},drawT),
    ()=>mTug({label:tt('Push the light','Zatlač světlo')[LANG],push:.075,force:.32,surgeF:.62,surgeEvery:4,surgeT:1.4},drawT),
    ()=>mInvaders({label:tt('Chaos sparks','Jiskry chaosu')[LANG],rows:2,cols:6,speed:60,step:16,rate:.25,boltP:1.0,boltS:250},drawT)];
  const hows=['th1','th2','th3','th4'],gs=['swipe','drag','tap','drag'];
  for(let ph=retryPhase||0;ph<4;ph++){await howCard(`${STR().phase} ${ph+1}/4`,hows[ph],gs[ph]);if(ph===0||retryPhase===ph)startHud();else{hud(true);hearts=Math.min(3,hearts+1);renderHearts();}
    const def=phases[ph]();def.phaseTxt=`${ph+1}/4`;const r=await game(def);hud(false);(window.__log=window.__log||[]).push(['t',ph,r,hearts,Math.round(T)]);
    if(r==='quit')return worldMap();
    if(r==='fail'){say(quipId('b',1));$('failT').textContent=STR().failed;$('failRetry').textContent=STR().retry;$('failMap').textContent=STR().map;panel('p-fail');const c2=await choice(['failRetry','failMap']);if(c2==='failRetry')return titanLevel(ph);return worldMap();}
    if(ph===1)await say('t_mid');}
  await say('t_end');SC.restored=1;music('happy');sfx('win');for(let i=0;i<4;i++)setTimeout(rainbowWave,i*400);SAVE.prog.t=1;save();await wait(1500);await say('t_win');await say('e_'+hero);
  scene='end';$('endT').textContent=STR().titanDone;$('endP').textContent=`${STR().names[hero]} ★ ${stars}`;$('again').textContent=STR().map;panel('p-end');await choice(['again']);worldMap();}

/* ===================== title / boot ===================== */
$('start').addEventListener('click',()=>{audioOn();stars=0;SAVE={hero:null,prog:{j:0,i:0,z:0,t:0},stars:{},lang:LANG};opening();});
$('cont').addEventListener('click',()=>{audioOn();hero=SAVE.hero;upgraded=true;VS=VSt=2;makeThumbs();$('mute').hidden=false;worldMap(true);});
$('mute').addEventListener('click',()=>{muted=!muted;$('mute').classList.toggle('off',muted);vo.muted=muted;duck(!!speaking);});
renderTitle();loadAll().then(()=>{$('start').disabled=false;renderTitle();});

/* ===================== main loop ===================== */
let last=performance.now();
function drawScene(dt){const w=SC.world;SC.rt=lerp(SC.rt,SC.restored,dt*.6);
  if(w==='jungle'){jungleScene(dt);if(SC.variant==='river')river();rays('255,250,200',.08*SC.rt+.03);jungleFog();}
  else if(w==='ice'){iceScene(dt);if(SC.variant==='bridge')chasm();}
  else if(w==='zombie'){if(SC.variant==='crypt')cryptScene();else zombieScene(dt);zombieDark();}
  else if(w==='titan'){titanScene();}}
function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;T+=dt;VS=lerp(VS,VSt,Math.min(1,dt*1.2));
  for(const k in HEAD)if(T-HEAD[k].t>.3)delete HEAD[k];
  HA.oops=Math.max(0,HA.oops-dt*1.6);HA.special=Math.max(0,HA.special-dt*.7);HA.howl=Math.max(0,HA.howl-dt*.6);HA.frozen=Math.max(0,HA.frozen-dt*.8);HA.act=Math.max(0,(HA.act||0)-dt);
  flash=Math.max(0,flash-dt*2.2);shake=Math.max(0,shake-dt);inv=Math.max(0,inv-dt);shieldT=Math.max(0,shieldT-dt);slowT=Math.max(0,slowT-dt);
  if(G&&!G.done&&!G.paused){SPEC.cd=Math.max(0,SPEC.cd-dt);ATK.cd=Math.max(0,ATK.cd-dt);ATK.flash=Math.max(0,ATK.flash-dt);renderSpec();}
  if(HA.jy>0||HA.jv>0){HA.jv-=2700*U*dt;HA.jy+=HA.jv*dt;if(HA.jy<=0){HA.jy=0;HA.jv=0;HA.jumps=0;}}
  const gdt=dt*(slowT>0?.4:1);
  c=ctx;c.setTransform(DPR,0,0,DPR,0,0);c.clearRect(0,0,W,H);c.save();if(shake>0)c.translate(rand(-1,1)*10*U*shake,rand(-1,1)*10*U*shake);
  maybeTut();if(G&&!G.done&&!G.paused){G.t+=dt;if(G.update)G.update(gdt);G.idle+=dt;if(BOT&&G.bot)G.bot(dt);}
  if(SC.world&&(scene==='play'||scene==='levels')){drawScene(dt);if(G&&G.drawBg)G.drawBg();drawActors(dt);if(hero&&scene==='play'&&!(G&&G.noHero))drawHero(W*HA.x,GY-4*U);drawPeople(dt);if(G&&G.draw&&scene==='play')G.draw();drawZaps(dt);
    if(SC.world==='ice')iceSnow(dt);frameFG(SC.variant==='crypt'?'crypt':SC.world);if(slowT>0){c.fillStyle=`rgba(80,30,140,${.25*Math.min(1,slowT)})`;c.fillRect(0,0,W,H);}}
  else{const iy=drawVoid();if(scene==='m0'||scene==='title'){drawTrio(iy);if(G&&G.draw)G.draw();}
    if(scene==='select'&&hero){HA.x=.5;drawHero(wide?W*.3:W/2,wide?H*.86:H*.64,1.15);}
    if(scene==='map'&&hero)drawHero(W/2,H*.42,.8);
    if(scene==='end'&&hero){drawHero(W/2,H*.62,1.1);pup('cat',W*.2,H*.9,U*.5);pup('lojt',W*.8,H*.9,U*.45,{crown:1,calm:1});pup('netopirek',W*.5,H*.2,U*.5);if(Math.random()<.04)rainbowWave();}}
  drawHint();drawBolt(dt);drawFx(dt);c.restore();
  if(flash>0){c.fillStyle=`rgba(${flashCol},${flash*.6})`;c.fillRect(0,0,W,H);}
  placeBubble();requestAnimationFrame(loop);}
requestAnimationFrame(loop);
window.__dbg={get G(){return G;},get scene(){return scene;},SAVE,play:(w,i)=>{hero=hero||'krejty';upgraded=true;makeThumbs();playLevel(w,i);},titan:()=>{hero=hero||'krejty';makeThumbs();titanLevel();},setHero:h=>{hero=h;}};
