/* ---------- Social stories: 5 short scenes (modern standard Arabic / English) with built-in illustrations ---------- */
(function(){
const SL=()=>typeof TL!=='undefined'?TL:(typeof lang!=='undefined'?lang:'ar');
const IS_FAM=typeof PROBS!=='undefined';
const SKIN='#e9b58a',HAIR='#3b2a20',INK='#2b2b33';
/* ---- drawing kit ---- */
function face(cy,emo,r){
  const ey=cy-2,ex=10;let s='';
  if(emo==='calm')s+=`<path d="M${-ex-5} ${ey}q5 4 10 0M${ex-5} ${ey}q5 4 10 0" stroke="${INK}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
  else s+=`<circle cx="${-ex}" cy="${ey}" r="3.3" fill="${INK}"/><circle cx="${ex}" cy="${ey}" r="3.3" fill="${INK}"/>`;
  const b=(x1,y1,x2,y2)=>`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${HAIR}" stroke-width="2.6" stroke-linecap="round"/>`;
  if(emo==='angry'||emo==='shout')s+=b(-ex-6,ey-11,-ex+4,ey-6)+b(ex+6,ey-11,ex-4,ey-6);
  else if(emo==='sad'||emo==='cry')s+=b(-ex-6,ey-6,-ex+4,ey-11)+b(ex+6,ey-6,ex-4,ey-11);
  else s+=b(-ex-5,ey-9,-ex+5,ey-9)+b(ex-5,ey-9,ex+5,ey-9);
  const my=cy+13;
  if(emo==='happy'||emo==='proud')s+=`<path d="M-9 ${my}q9 10 18 0" stroke="${INK}" stroke-width="2.6" fill="#fff" stroke-linecap="round"/>`;
  else if(emo==='calm')s+=`<path d="M-6 ${my}q6 5 12 0" stroke="${INK}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
  else if(emo==='angry')s+=`<path d="M-8 ${my+3}q8 -7 16 0" stroke="${INK}" stroke-width="2.8" fill="none" stroke-linecap="round"/>`+`<circle cx="-17" cy="${cy+7}" r="6" fill="#e5534b" opacity=".35"/><circle cx="17" cy="${cy+7}" r="6" fill="#e5534b" opacity=".35"/>`;
  else if(emo==='sad')s+=`<path d="M-7 ${my+3}q7 -6 14 0" stroke="${INK}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
  else if(emo==='cry')s+=`<ellipse cx="0" cy="${my+3}" rx="7" ry="6" fill="#7a2c2c"/><path d="M-10 ${ey+5}v14M10 ${ey+5}v14" stroke="#4aa8e0" stroke-width="3.4" stroke-linecap="round"/>`;
  else if(emo==='shout')s+=`<ellipse cx="0" cy="${my+3}" rx="8" ry="9" fill="#7a2c2c"/>`+`<circle cx="-17" cy="${cy+7}" r="6" fill="#e5534b" opacity=".35"/><circle cx="17" cy="${cy+7}" r="6" fill="#e5534b" opacity=".35"/>`;
  else s+=`<path d="M-6 ${my+1}h12" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`;
  return s}
const POSES={ears:[[-33,-126],[33,-126]],down:[[-34,-46],[34,-46]],up:[[-34,-46],[37,-152]],raise:[[-34,-46],[40,-150]],stop:[[-34,-46],[46,-114]],chest:[[-8,-76],[8,-76]],reach:[[-34,-46],[64,-96]],hold:[[-18,-64],[18,-64]],cry:[[-12,-114],[12,-114]],grab:[[-34,-46],[52,-80]],point:[[-34,-46],[58,-120]],both:[[-52,-96],[52,-96]]};
function person(cx,fy,emo,pose,o){o=o||{};
  const ad=o.kind==='adult',s=(o.s||1)*(ad?1.25:1.15),shirt=o.shirt||(ad?'#6b5bb5':'#f2994a'),pants=o.pants||'#3b4a7a',hj=o.hijab;
  const hr=ad?26:28,cy=-128;let g=`<g transform="translate(${cx} ${fy}) scale(${o.flip?-s:s} ${s})">`;
  const P=POSES[pose||'down'];
  const arm=(sx,[ex,ey],big)=>`<path d="M${sx} -88L${ex} ${ey}" stroke="${shirt}" stroke-width="12" stroke-linecap="round"/><circle cx="${ex}" cy="${ey}" r="${big?9:6.5}" fill="${SKIN}"/>`;
  if(!ad&&o.sit)g+=`<rect x="-20" y="-52" width="52" height="15" rx="6" fill="${pants}"/><rect x="20" y="-52" width="13" height="46" rx="5" fill="${pants}"/><ellipse cx="30" cy="-5" rx="13" ry="6" fill="#6b4a35"/>`;
  else if(!ad){g+=`<rect x="-17" y="-42" width="13" height="34" rx="5" fill="${pants}"/><rect x="4" y="-42" width="13" height="34" rx="5" fill="${pants}"/><ellipse cx="-11" cy="-6" rx="13" ry="6" fill="#6b4a35"/><ellipse cx="11" cy="-6" rx="13" ry="6" fill="#6b4a35"/>`}
  else{g+=`<path d="M-28 -60h56l8 52h-72z" fill="${shirt}"/><ellipse cx="-12" cy="-5" rx="13" ry="5.5" fill="#4b3a2e"/><ellipse cx="12" cy="-5" rx="13" ry="5.5" fill="#4b3a2e"/>`}
  if(hj)g+=`<path d="M-${hr+10} ${cy+8}Q-${hr+16} -92 -34 -66L34 -66Q${hr+16} -92 ${hr+10} ${cy+8}Z" fill="${hj}"/>`;
  g+=`<rect x="-27" y="-100" width="54" height="${ad?50:52}" rx="14" fill="${shirt}"/>`;
  g+=arm(-24,P[0],false)+arm(24,P[1],pose==='stop');
  if(hj){g+=`<circle cx="0" cy="${cy}" r="${hr+9}" fill="${hj}"/><circle cx="0" cy="${cy+2}" r="${hr-2}" fill="${SKIN}"/>`}
  else{g+=`<circle cx="-${hr}" cy="${cy+4}" r="5" fill="${SKIN}"/><circle cx="${hr}" cy="${cy+4}" r="5" fill="${SKIN}"/><circle cx="0" cy="${cy}" r="${hr}" fill="${SKIN}"/>`;
    g+=`<path d="M-${hr} ${cy-2}a${hr} ${hr} 0 0 1 ${2*hr} 0q-12 -12 -${hr} -10q-${hr-12} -2 -${hr} 10z" fill="${o.hair||HAIR}"/>`}
  g+=face(cy,emo,hr);if(o.hp)g+=`<path d="M-${hr+4} ${cy-2}a${hr+4} ${hr+4} 0 0 1 ${2*hr+8} 0" stroke="#2b2f3a" stroke-width="7" fill="none"/><rect x="-${hr+11}" y="${cy-8}" width="13" height="26" rx="6" fill="#e5534b"/><rect x="${hr-2}" y="${cy-8}" width="13" height="26" rx="6" fill="#e5534b"/>`;
  return g+`</g>`}
const E=(x,y,t,sz)=>`<text x="${x}" y="${y}" font-size="${sz||28}" text-anchor="middle" dominant-baseline="central">${t}</text>`;
const toy=(x,y)=>`<rect x="${x}" y="${y-26}" width="26" height="26" rx="4" fill="#e5534b"/><rect x="${x+28}" y="${y-26}" width="26" height="26" rx="4" fill="#3b82c4"/><rect x="${x+14}" y="${y-52}" width="26" height="26" rx="4" fill="#f4c542"/>`;
const paper=(x,y,w,h,rot,ok)=>`<g transform="rotate(${rot||0} ${x+w/2} ${y+h/2})"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#fff" stroke="#9aa5ad" stroke-width="2"/><path d="M${x+8} ${y+12}h${w-16}M${x+8} ${y+24}h${w-26}M${x+8} ${y+36}h${w-20}" stroke="#b9c3c9" stroke-width="3" stroke-linecap="round"/>${ok?E(x+w-14,y+h-12,'✅',22):''}</g>`;
const clock=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#e5534b" stroke-width="5"/><path d="M${x} ${y}v-${r-9}M${x} ${y}l${r-12} 6" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="3" fill="${INK}"/>`;
const star=(x,y,r)=>{let p=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;p.push((x+rr*Math.cos(a)).toFixed(1)+','+(y+rr*Math.sin(a)).toFixed(1))}return `<polygon points="${p.join(' ')}" fill="#f6c431" stroke="#d99a12" stroke-width="2.5" stroke-linejoin="round"/>`};
const bubble=(x,y,t,dir)=>`<g><ellipse cx="${x}" cy="${y}" rx="34" ry="28" fill="#fff" stroke="#9aa5ad" stroke-width="3"/><path d="M${x+(dir>0?-4:-12)} ${y+24}l${dir>0?10:-6} 20l${dir>0?6:18} -22z" fill="#fff" stroke="#9aa5ad" stroke-width="3" stroke-linejoin="round"/><ellipse cx="${x}" cy="${y-4}" rx="30" ry="22" fill="#fff"/>${E(x,y,t,30)}</g>`;
const anger=(x,y)=>`<path d="M${x-14} ${y}l8 -10l4 8l8 -10M${x+10} ${y+6}l8 -10l4 8l8 -10" stroke="#e5534b" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const noise=(x,y,d)=>`<path d="M${x+d*10} ${y-12}q${d*10} 12 0 24M${x+d*24} ${y-22}q${d*14} 22 0 44M${x+d*38} ${y-32}q${d*18} 32 0 64" stroke="#e5534b" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>`;
const desk=(x,y,w)=>`<rect x="${x}" y="${y}" width="${w}" height="10" rx="3" fill="#b9854f"/><rect x="${x+8}" y="${y+10}" width="8" height="${252-y-10}" fill="#8d6238"/><rect x="${x+w-16}" y="${y+10}" width="8" height="${252-y-10}" fill="#8d6238"/>`;
const chair=(x,y,fl)=>`<rect x="${x}" y="${y}" width="40" height="8" rx="3" fill="#6b7fa3"/><rect x="${fl?x+36:x}" y="${y-44}" width="6" height="44" rx="3" fill="#6b7fa3"/><rect x="${x+4}" y="${y+8}" width="6" height="${255-y-8}" fill="#56688a"/><rect x="${x+30}" y="${y+8}" width="6" height="${255-y-8}" fill="#56688a"/>`;
const tablet=(x,y)=>`<rect x="${x}" y="${y}" width="46" height="34" rx="5" fill="#2e3340"/><rect x="${x+4}" y="${y+4}" width="38" height="26" rx="2" fill="#4aa8e0"/><path d="M${x+19} ${y+10}l12 7l-12 7z" fill="#fff"/>`;
const board=(x,y)=>`<rect x="${x}" y="${y}" width="140" height="84" rx="8" fill="#fff" stroke="#2a9aa3" stroke-width="4"/>${[0,1,2].map(i=>`<rect x="${x+10+i*43}" y="${y+14}" width="38" height="38" rx="6" fill="${i===0?'#d9f2e3':'#eef3f5'}" stroke="#b9c3c9" stroke-width="2"/>${E(x+29+i*43,y+34,['🧩','📖','🍎'][i],22)}`).join('')}${E(x+29,y+66,'✓',16).replace('<text','<text fill="#2e9e5b"')}`;
const sofa=(x,y)=>`<rect x="${x}" y="${y-60}" width="150" height="40" rx="14" fill="#c97c5d"/><rect x="${x-10}" y="${y-36}" width="170" height="36" rx="12" fill="#d98f6f"/><rect x="${x}" y="${y}" width="10" height="14" fill="#8a4f3a"/><rect x="${x+140}" y="${y}" width="10" height="14" fill="#8a4f3a"/>`;
/* backgrounds */
function bg(k){
  if(k==='play')return `<rect width="400" height="300" fill="#cdeaf9"/><circle cx="340" cy="52" r="28" fill="#fbd45b"/><rect y="205" width="400" height="95" fill="#b9e0a0"/><path d="M0 205q60 -22 120 0t120 0t120 0t40 -6v6z" fill="#a5d28b"/><rect x="40" y="120" width="14" height="86" fill="#8d6238"/><circle cx="47" cy="108" r="40" fill="#7cc27a"/>`;
  if(k==='home')return `<rect width="400" height="300" fill="#fdf0dc"/><rect y="250" width="400" height="50" fill="#cfae8c"/><rect x="40" y="40" width="96" height="84" rx="6" fill="#bfe4f6" stroke="#b9854f" stroke-width="6"/><path d="M88 40v84M40 82h96" stroke="#b9854f" stroke-width="4"/><rect x="290" y="46" width="60" height="48" rx="4" fill="#f6dba0" stroke="#b9854f" stroke-width="5"/><path d="M296 86l14 -18l12 12l10 -8l12 14z" fill="#8ec9a2"/>`;
  return `<rect width="400" height="300" fill="#e8f3f5"/><rect y="250" width="400" height="50" fill="#d8c3a0"/><rect x="24" y="36" width="150" height="86" rx="6" fill="#fff" stroke="#9db8c0" stroke-width="5"/><circle cx="62" cy="72" r="14" fill="#fbd45b"/><path d="M96 108l20 -34l20 34z" fill="#8ec9a2"/><rect x="300" y="40" width="70" height="82" rx="4" fill="#bfe4f6" stroke="#9db8c0" stroke-width="5"/><path d="M335 40v82M300 81h70" stroke="#9db8c0" stroke-width="3"/>`}
const mark=m=>m==='x'?`<g><circle cx="364" cy="38" r="22" fill="#d9534f"/><path d="M354 28l20 20M374 28l-20 20" stroke="#fff" stroke-width="6" stroke-linecap="round"/></g>`:m==='v'?`<g><circle cx="364" cy="38" r="22" fill="#2e9e5b"/><path d="M353 39l8 9l17 -19" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`:'';
const svgOf=(k,inner,m)=>`<svg viewBox="0 0 400 300" role="img" aria-hidden="true" style="width:100%;height:auto;display:block;border-radius:14px;border:4px solid ${m==='x'?'#e8a09d':m==='v'?'#8fd0aa':'#d5dde1'}">${bg(k)}${inner}${mark(m)}</svg>`;
const sink=(x,y)=>`<rect x="${x}" y="${y}" width="130" height="14" rx="5" fill="#cfd8dc"/><path d="M${x+10} ${y+14}h110v40q0 20-20 20h-70q-20 0-20-20z" fill="#e8eef1" stroke="#b0bec5" stroke-width="3"/><rect x="${x+58}" y="${y-34}" width="12" height="34" rx="4" fill="#90a4ae"/><path d="M${x+64} ${y-34}h-26v10" stroke="#90a4ae" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const water=(x,y)=>`<path d="M${x} ${y}v26" stroke="#4aa8e0" stroke-width="7" stroke-linecap="round"/><path d="M${x-10} ${y+34}q10 -8 20 0" stroke="#4aa8e0" stroke-width="4" fill="none" stroke-linecap="round"/>`;
const soap=(x,y)=>`<rect x="${x}" y="${y-34}" width="26" height="34" rx="7" fill="#f2994a"/><rect x="${x+9}" y="${y-48}" width="8" height="16" rx="3" fill="#c97c3c"/><path d="M${x+13} ${y-48}h-12" stroke="#c97c3c" stroke-width="6" stroke-linecap="round"/>`;
const suds=(x,y,n)=>Array.from({length:n},(_,i)=>`<circle cx="${x+(i%4)*11-16}" cy="${y-(i>>2)*10}" r="${9-(i%3)}" fill="#fff" stroke="#bfe0ee" stroke-width="2"/>`).join('');
const towel=(x,y)=>`<circle cx="${x+18}" cy="${y-4}" r="5" fill="#8a6a4a"/><rect x="${x}" y="${y}" width="36" height="62" rx="5" fill="#4aa8e0"/><path d="M${x} ${y+16}h36M${x} ${y+24}h36" stroke="#fff" stroke-width="3" opacity=".8"/>`;
const bag=(x,y,open,col)=>`<rect x="${x}" y="${y}" width="66" height="54" rx="12" fill="${col||'#2a9aa3'}"/><rect x="${x+8}" y="${y+24}" width="50" height="22" rx="6" fill="#1f7c85"/>`+(open?`<path d="M${x+4} ${y+2}l-8 -22h70l-8 22z" fill="#1f7c85"/>`:`<path d="M${x} ${y+10}q33 22 66 0v-4q-33 16 -66 0z" fill="#1f7c85"/><circle cx="${x+33}" cy="${y+24}" r="4" fill="#f6c431"/>`);
const book=(x,y,c)=>`<rect x="${x}" y="${y}" width="40" height="52" rx="4" fill="${c}"/><rect x="${x+5}" y="${y+6}" width="30" height="6" rx="2" fill="#fff" opacity=".8"/>`;
const bell=(x,y)=>`<path d="M${x-18} ${y+18}q0 -34 18 -36q18 2 18 36z" fill="#f6c431" stroke="#d99a12" stroke-width="3"/><circle cx="${x}" cy="${y+22}" r="5" fill="#d99a12"/><path d="M${x-30} ${y-8}q-6 12 0 24M${x+30} ${y-8}q6 12 0 24" stroke="#e5534b" stroke-width="4" fill="none" stroke-linecap="round"/>`;
const qmark=(x,y)=>`<g><ellipse cx="${x}" cy="${y}" rx="26" ry="24" fill="#fff" stroke="#9aa5ad" stroke-width="3"/>${E(x,y+1,'?',30)}</g>`;
const FL=252;
/* ---- the stories ---- */
const ST={
 calm:{t:['عِنْدَمَا أَغْضَبُ','When I feel angry'],
  s:[
   {a:'أَحْيَاناً لَا أَحْصُلُ عَلَى مَا أُرِيدُ.',e:'Sometimes I do not get what I want.',d:'a boy reaches for a toy on a high shelf while an adult shakes her head',f:B=>[B,toy(46,150)+person(180,FL,'neutral','reach')+person(320,FL,'neutral','stop',{kind:'adult',hijab:'#6b5bb5'})+bubble(250,70,'✋',1)]},
   {a:'أَشْعُرُ بِالْغَضَبِ، وَقَلْبِي يَخْفِقُ بِسُرْعَةٍ.',e:'I feel angry, and my heart beats fast.',d:'the boy looks angry with red cheeks',f:B=>[B,person(200,FL,'angry','down',{s:1.05})+anger(200,92)]},
   {a:'إِذَا صَرَخْتُ أَوْ بَكَيْتُ بِشِدَّةٍ، لَا يَفْهَمُنِي أَحَدٌ جَيِّداً.',e:'If I scream or cry hard, nobody can understand me well.',d:'the boy screams loudly, shown as the wrong choice',m:'x',f:B=>[B,person(190,FL,'shout','cry',{s:1.05})+noise(232,176,1)+noise(148,176,-1)]},
   {a:'أَسْتَطِيعُ أَنْ أَتَنَفَّسَ بِهُدُوءٍ، وَأَطْلُبَ الْمُسَاعَدَةَ.',e:'I can breathe calmly and ask for help.',d:'the boy breathes calmly with hands on chest and asks for help',m:'v',f:B=>[B,person(160,FL,'calm','chest',{s:1.05})+bubble(250,96,'🙋',-1)+person(335,FL,'neutral','down',{kind:'adult',hijab:'#6b5bb5'})]},
   {a:'ثُمَّ يُسَاعِدُنِي الْكِبَارُ، وَأَشْعُرُ بِالْفَخْرِ.',e:'Then the adults help me, and I feel proud.',d:'the boy and the adult smile together under a gold star',m:'v',f:B=>[B,person(150,FL,'happy','down')+person(270,FL,'happy','down',{kind:'adult',hijab:'#6b5bb5'})+star(210,74,30)]}]},
 hands:{t:['يَدَايَ لِلَّعِبِ لَا لِلضَّرْبِ','My hands are for playing, not hitting'],place:'play',
  s:[
   {a:'أُحِبُّ اللَّعِبَ مَعَ أَصْدِقَائِي.',e:'I love playing with my friends.',d:'two children play happily with blocks',f:B=>[B,person(130,FL,'happy','down')+person(280,FL,'happy','down',{shirt:'#4aa8e0'})+toy(176,FL)]},
   {a:'أَحْيَاناً يَأْخُذُ صَدِيقِي لُعْبَتِي، فَأَغْضَبُ.',e:'Sometimes my friend takes my toy, and I get angry.',d:'the friend grabs the toy and the boy is angry',f:B=>[B,person(130,FL,'angry','down')+person(285,FL,'neutral','grab',{shirt:'#4aa8e0',flip:true})+toy(176,FL)+anger(130,92)]},
   {a:'إِذَا ضَرَبْتُ صَدِيقِي، يَتَأَلَّمُ وَيَحْزَنُ.',e:'If I hit my friend, he gets hurt and sad.',d:'the boy raises his hand to hit and the friend cries',m:'x',f:B=>[B,person(130,FL,'angry','raise')+person(290,FL,'cry','cry',{shirt:'#4aa8e0',flip:true})]},
   {a:'أَسْتَطِيعُ أَنْ أَقُولَ: «تَوَقَّفْ!» أَوْ أَطْلُبَ الْمُعَلِّمَةَ.',e:'I can say "Stop!" or ask the teacher.',d:'the boy holds up a stop hand and calmly says stop',m:'v',f:B=>[B,person(140,FL,'calm','stop')+bubble(222,92,'✋',1)+person(285,FL,'neutral','down',{shirt:'#4aa8e0',flip:true})]},
   {a:'فَيَعُودُ اللَّعِبُ جَمِيلاً، وَيَفْرَحُ الْجَمِيعُ.',e:'Then the game is fun again, and everyone is happy.',d:'both children play happily with a star above',m:'v',f:B=>[B,person(130,FL,'happy','down')+person(280,FL,'happy','down',{shirt:'#4aa8e0'})+toy(176,FL)+star(205,68,28)]}]},
 transition:{t:['حَانَ وَقْتُ الِانْتِقَالِ','Time to change activity'],place:'both',
  s:[
   {a:'أَسْتَمْتِعُ بِاللَّعِبِ.',e:'I enjoy playing.',d:'the boy plays happily with blocks',f:B=>[B,person(150,FL,'happy','hold')+toy(206,FL)]},
   {a:'تَقُولُ الْمُعَلِّمَةُ: «انْتَهَى الْوَقْتُ».',e:'The teacher says, "Time is up."',d:'the adult points to a clock to show playtime is over',f:B=>[B,person(130,FL,'neutral','down')+toy(176,FL)+person(318,FL,'neutral','point',{kind:'adult',hijab:'#6b5bb5'})+clock(260,92,28)]},
   {a:'إِذَا رَفَضْتُ أَوْ بَكَيْتُ، يَتَأَخَّرُ النَّشَاطُ التَّالِي.',e:'If I refuse or cry, the next activity is delayed.',d:'the boy cries and refuses while the clock keeps going',m:'x',f:B=>[B,person(160,FL,'cry','cry')+clock(290,92,32)]},
   {a:'أَنْظُرُ إِلَى الْجَدْوَلِ، وَأَقُولُ: «حَسَناً، سَأَنْتَقِلُ».',e:'I look at my schedule and say, "OK, I will move on."',d:'the boy looks at a visual schedule and agrees calmly',m:'v',f:B=>[B,board(170,44)+person(110,FL,'calm','reach')+bubble(320,160,'👍',-1)]},
   {a:'أَبْدَأُ نَشَاطاً جَدِيداً، وَأَحْصُلُ عَلَى نَجْمَةٍ.',e:'I start a new activity and get a star.',d:'the boy happily starts a new activity and gets a star',m:'v',f:B=>[B,person(170,FL,'happy','hold')+E(236,200,'📖',44)+star(260,86,30)]}]},
 help:{t:['أَطْلُبُ الْمُسَاعَدَةَ','I ask for help'],place:'both',
  s:[
   {a:'تُعْطِينِي الْمُعَلِّمَةُ مُهِمَّةً.',e:'My teacher gives me a task.',d:'the adult hands the boy a worksheet at a desk',f:B=>[B,desk(120,196,130)+paper(150,176,56,22,0)+person(92,FL,'neutral','hold')+person(320,FL,'neutral','reach',{kind:'adult',hijab:'#6b5bb5'})]},
   {a:'أَحْيَاناً تَبْدُو الْمُهِمَّةُ صَعْبَةً، فَأَتْعَبُ.',e:'Sometimes the task looks hard, and I get tired.',d:'the boy looks sad at the desk',f:B=>[B,desk(120,196,130)+paper(150,176,56,22,0)+person(92,FL,'sad','down')]},
   {a:'إِذَا رَمَيْتُ الْوَرَقَةَ، لَا أَسْتَطِيعُ أَنْ أَتَعَلَّمَ.',e:'If I throw the paper, I cannot learn.',d:'the boy angrily throws the worksheet',m:'x',f:B=>[B,desk(120,196,130)+paper(250,100,60,44,-25)+person(92,FL,'angry','raise')]},
   {a:'أَرْفَعُ يَدِي وَأَقُولُ: «أَحْتَاجُ إِلَى مُسَاعَدَةٍ».',e:'I raise my hand and say, "I need help."',d:'the boy raises his hand and asks for help',m:'v',f:B=>[B,desk(120,196,130)+paper(150,176,56,22,0)+person(92,FL,'calm','up')+bubble(230,92,'🙋',1)+person(330,FL,'happy','down',{kind:'adult',hijab:'#6b5bb5'})]},
   {a:'تُسَاعِدُنِي الْمُعَلِّمَةُ، فَأُنْهِي الْمُهِمَّةَ وَأَفْرَحُ.',e:'The teacher helps me, I finish the task, and I feel happy.',d:'the adult helps; the finished paper has a check mark and a star',m:'v',f:B=>[B,desk(110,196,150)+paper(150,172,60,30,0,true)+person(92,FL,'happy','down')+person(318,FL,'happy','point',{kind:'adult',hijab:'#6b5bb5'})+star(220,84,28)]}]},
 sit:{t:['أَجْلِسُ فِي مَقْعَدِي','I stay in my seat'],place:'class',
  s:[
   {a:'أَجْلِسُ عَلَى مَقْعَدِي فِي الصَّفِّ.',e:'I sit on my chair in class.',d:'the boy sits at his desk and listens happily',f:B=>[B,desk(165,182,150)+chair(100,208)+person(128,FL,'happy','hold',{sit:true})]},
   {a:'أَحْيَاناً أَشْعُرُ بِالرَّغْبَةِ فِي الْحَرَكَةِ.',e:'Sometimes I feel like moving around.',d:'the boy looks restless',f:B=>[B,desk(165,182,150)+chair(100,208)+person(128,FL,'neutral','down',{sit:true})+E(150,70,'〰️',26)]},
   {a:'إِذَا تَرَكْتُ مَقْعَدِي دُونَ إِذْنٍ، أُفَوِّتُ الدَّرْسَ.',e:'If I leave my seat without permission, I miss the lesson.',d:'the boy walks away leaving an empty chair',m:'x',f:B=>[B,desk(165,182,150)+chair(100,208)+person(340,FL,'neutral','down',{flip:true})+E(240,150,'📖',34)]},
   {a:'أَرْفَعُ يَدِي وَأَقُولُ: «هَلْ أَسْتَطِيعُ أَنْ أَسْتَرِيحَ؟»',e:'I raise my hand and ask, "May I take a break?"',d:'the boy raises his hand and asks for a short break',m:'v',f:B=>[B,desk(165,182,150)+chair(100,208)+person(128,FL,'calm','up',{sit:true})+bubble(215,86,'⏸️',1)+person(345,FL,'happy','down',{kind:'adult',hijab:'#6b5bb5'})]},
   {a:'ثُمَّ أَعُودُ إِلَى مَقْعَدِي وَأَتَعَلَّمُ مَعَ أَصْدِقَائِي.',e:'Then I go back to my seat and learn with my friends.',d:'the boy sits back at his desk and gets a star',m:'v',f:B=>[B,desk(165,182,150)+chair(100,208)+person(128,FL,'happy','hold',{sit:true})+paper(196,176,56,22,0,true)+star(270,84,28)]}]},
 kind:{t:['كَلِمَاتِي هَادِئَةٌ وَلَطِيفَةٌ','My words are calm and kind'],place:'both',
  s:[
   {a:'أَتَحَدَّثُ مَعَ الْآخَرِينَ كُلَّ يَوْمٍ.',e:'I talk with other people every day.',d:'two children chat happily',f:B=>[B,person(130,FL,'happy','down')+person(280,FL,'happy','down',{shirt:'#4aa8e0',flip:true})+bubble(155,86,'💬',1)]},
   {a:'أَحْيَاناً أَغْضَبُ، فَأُرِيدُ أَنْ أَصْرُخَ.',e:'Sometimes I get angry and want to shout.',d:'the boy feels angry',f:B=>[B,person(200,FL,'angry','down',{s:1.05})+anger(200,92)]},
   {a:'الصُّرَاخُ وَالْكَلِمَاتُ الْمُؤْذِيَةُ تُحْزِنُ مَنْ حَوْلِي.',e:'Shouting and hurtful words make people around me sad.',d:'the boy shouts and the friend covers his ears sadly',m:'x',f:B=>[B,person(120,FL,'shout','down')+noise(166,176,1)+person(290,FL,'sad','cry',{shirt:'#4aa8e0',flip:true})]},
   {a:'أَسْتَطِيعُ أَنْ أَقُولَ بِصَوْتٍ هَادِئٍ: «أَنَا غَاضِبٌ».',e:'I can say in a calm voice, "I am angry."',d:'the boy says in a calm voice that he is angry',m:'v',f:B=>[B,person(140,FL,'calm','chest')+bubble(232,92,'😠',1)+person(290,FL,'happy','down',{shirt:'#4aa8e0',flip:true})]},
   {a:'فَيَفْهَمُنِي الْجَمِيعُ، وَيُحِبُّونَ الْحَدِيثَ مَعِي.',e:'Then everyone understands me and likes talking with me.',d:'both children smile with a heart',m:'v',f:B=>[B,person(130,FL,'happy','down')+person(280,FL,'happy','down',{shirt:'#4aa8e0',flip:true})+E(205,84,'💛',44)]}]},
 turns:{t:['أَنْتَظِرُ دَوْرِي','I wait for my turn'],place:'both',
  s:[
   {a:'يَلْعَبُ صَدِيقِي بِلُعْبَةٍ أُحِبُّهَا.',e:'My friend is playing with a toy I like.',d:'the friend holds a toy while the boy watches',f:B=>[B,person(120,FL,'neutral','down')+person(280,FL,'happy','hold',{shirt:'#4aa8e0',flip:true})+toy(176,FL)]},
   {a:'أُرِيدُهَا الْآنَ، فَأَنْزَعِجُ.',e:'I want it now, so I feel upset.',d:'the boy looks upset and wants the toy',f:B=>[B,person(120,FL,'angry','reach')+person(280,FL,'happy','hold',{shirt:'#4aa8e0',flip:true})+toy(176,FL)+anger(120,92)]},
   {a:'إِذَا أَخَذْتُهَا بِسُرْعَةٍ، يَحْزَنُ صَدِيقِي.',e:'If I grab it fast, my friend gets sad.',d:'the boy grabs the toy and the friend cries',m:'x',f:B=>[B,person(130,FL,'angry','grab')+person(285,FL,'cry','cry',{shirt:'#4aa8e0',flip:true})+toy(190,FL)]},
   {a:'أَقُولُ: «هَلْ أَسْتَطِيعُ اللَّعِبَ بَعْدَكَ؟» وَأَنْتَظِرُ دَوْرِي.',e:'I say, "Can I play after you?" and I wait my turn.',d:'the boy asks politely and waits',m:'v',f:B=>[B,person(120,FL,'calm','up')+bubble(196,92,'🙋',1)+E(160,70,'⏳',30)+person(285,FL,'happy','hold',{shirt:'#4aa8e0',flip:true})]},
   {a:'ثُمَّ يَأْتِي دَوْرِي، وَنَلْعَبُ مَعاً بِسَعَادَةٍ.',e:'Then it is my turn, and we play together happily.',d:'both children play together and a star shines above',m:'v',f:B=>[B,person(130,FL,'happy','hold')+person(280,FL,'happy','down',{shirt:'#4aa8e0',flip:true})+toy(176,FL)+star(205,68,28)]}]},
 screenoff:{t:['أُنْهِي وَقْتَ الشَّاشَةِ','I finish my screen time'],place:'home',
  s:[
   {a:'أُحِبُّ مُشَاهَدَةَ الشَّاشَةِ.',e:'I like watching the screen.',d:'the boy happily watches a tablet on the sofa',f:B=>[B,sofa(110,250)+person(185,FL-6,'happy','hold',{sit:true})+tablet(232,176)]},
   {a:'تَقُولُ أُمِّي: «انْتَهَى الْوَقْتُ».',e:'Mom says, "Time is up."',d:'the mother points to the clock',f:B=>[B,person(120,FL,'neutral','hold')+tablet(150,166)+person(310,FL,'neutral','point',{kind:'adult',hijab:'#d86a8a',shirt:'#d86a8a'})+clock(250,90,28)]},
   {a:'إِذَا صَرَخْتُ أَوْ تَمَسَّكْتُ بِالْجِهَازِ، يَحْزَنُ أَهْلِي.',e:'If I scream or hold on to the device, my family gets sad.',d:'the boy cries holding the tablet tightly',m:'x',f:B=>[B,person(150,FL,'cry','grab')+tablet(206,160)+person(320,FL,'sad','down',{kind:'adult',hijab:'#d86a8a',shirt:'#d86a8a'})]},
   {a:'أُطْفِئُ الْجِهَازَ وَأَقُولُ: «حَسَناً».',e:'I turn the device off and say, "OK."',d:'the boy calmly puts the tablet down',m:'v',f:B=>[B,desk(220,206,120)+tablet(250,172)+person(140,FL,'calm','reach')+bubble(300,92,'👍',-1)]},
   {a:'ثُمَّ أَرْسُمُ أَوْ أَلْعَبُ، وَيَفْخَرُ بِي أَهْلِي.',e:'Then I draw or play, and my family is proud of me.',d:'the boy draws happily while his mother smiles',m:'v',f:B=>[B,person(140,FL,'happy','hold')+paper(190,196,60,40,-8)+person(310,FL,'happy','down',{kind:'adult',hijab:'#d86a8a',shirt:'#d86a8a'})+star(215,82,28)]}]},
 /* ---- autism spectrum disorder level ---- */
 asd_noise:{g:'asd',t:['عِنْدَمَا يَكُونُ الصَّوْتُ عَالِياً','When the sound is loud'],place:'class',
  s:[
   {a:'أَحْيَاناً يَكُونُ الصَّوْتُ عَالِياً.',e:'Sometimes the sound is loud.',d:'a noisy classroom with sound waves around children',f:B=>[B,person(120,FL,'neutral','down')+person(280,FL,'happy','up',{kind:'adult',hijab:'#6b5bb5'})+noise(190,150,1)+noise(210,150,-1)]},
   {a:'الصَّوْتُ الْعَالِي يُزْعِجُ أُذُنَيَّ.',e:'The loud sound bothers my ears.',d:'the boy covers his ears and looks uncomfortable',f:B=>[B,person(200,FL,'sad','ears',{s:1.05})+noise(262,146,1)+noise(138,146,-1)]},
   {a:'كَثِيرُونَ يَشْعُرُونَ بِهَذَا، وَهَذَا طَبِيعِيٌّ.',e:'Many people feel this, and it is okay.',d:'the boy sits calmly beside a friend and an adult who nod kindly',f:B=>[B,person(110,FL,'calm','down')+person(200,FL,'calm','down',{shirt:'#4aa8e0',hair:'#222'})+person(310,FL,'happy','down',{kind:'adult',hijab:'#6b5bb5'})]},
   {a:'أَسْتَطِيعُ أَنْ أَضَعَ سَمَّاعَتِي أَوْ أَطْلُبَ مَكَاناً هَادِئاً.',e:'I can put on my headphones or ask for a quiet place.',d:'the boy wears headphones and feels calm',m:'v',f:B=>[B,person(190,FL,'calm','hold',{s:1.05,hp:true})+bubble(300,86,'🤫',-1)]},
   {a:'ثُمَّ أَشْعُرُ بِالْهُدُوءِ، وَتَفْخَرُ بِي الْمُعَلِّمَةُ.',e:'Then I feel calm, and my teacher is proud of me.',d:'the boy and the teacher smile under a star',m:'v',f:B=>[B,person(150,FL,'happy','down',{hp:true})+person(270,FL,'proud','down',{kind:'adult',hijab:'#6b5bb5'})+star(210,74,30)]}]},
 asd_change:{g:'asd',t:['عِنْدَمَا يَتَغَيَّرُ الْجَدْوَلُ','When the schedule changes'],place:'class',
  s:[
   {a:'لِي جَدْوَلٌ أَتَّبِعُهُ كُلَّ يَوْمٍ.',e:'I have a schedule that I follow every day.',d:'the boy beside a visual schedule board',f:B=>[B,board(200,120)+person(120,FL,'happy','point')]},
   {a:'أَحْيَاناً يَتَغَيَّرُ شَيْءٌ فِي الْجَدْوَلِ.',e:'Sometimes something in the schedule changes.',d:'the schedule shows a question mark where an activity changed',f:B=>[B,board(200,120)+qmark(270,84)+person(120,FL,'neutral','down')]},
   {a:'قَدْ أَشْعُرُ بِالْقَلَقِ، وَهَذَا لَا بَأْسَ بِهِ.',e:'I may feel worried, and that is okay.',d:'the boy looks a little worried while an adult stays calm beside him',f:B=>[B,person(150,FL,'sad','down',{s:1.05})+person(290,FL,'calm','down',{kind:'adult',hijab:'#6b5bb5'})]},
   {a:'أَتَنَفَّسُ، وَأَنْظُرُ إِلَى الْجَدْوَلِ الْجَدِيدِ.',e:'I breathe and look at the new schedule.',d:'the boy breathes calmly and looks at the updated schedule board',m:'v',f:B=>[B,board(200,120)+person(120,FL,'calm','chest')]},
   {a:'الْجَدْوَلُ الْجَدِيدُ جَيِّدٌ أَيْضاً، وَأَنَا أَسْتَطِيعُ.',e:'The new schedule is good too, and I can do it.',d:'the boy is proud next to a star',m:'v',f:B=>[B,person(200,FL,'proud','up',{s:1.05})+star(290,80,30)]}]},
 asd_greet:{g:'asd',t:['أُلْقِي التَّحِيَّةَ','I say hello'],place:'class',
  s:[
   {a:'أَرَى صَدِيقِي فِي الصَّفِّ.',e:'I see my friend in the class.',d:'two boys at the classroom, one looking at the other',f:B=>[B,person(120,FL,'neutral','down')+person(290,FL,'happy','down',{flip:true,shirt:'#4aa8e0',hair:'#222'})]},
   {a:'النَّاسُ يَسْعَدُونَ عِنْدَمَا أُحَيِّيهِمْ.',e:'People feel happy when I greet them.',d:'a friend smiles with a heart above him',f:B=>[B,person(200,FL,'happy','down',{shirt:'#4aa8e0',hair:'#222',s:1.05})+E(200,40,'💛',34)]},
   {a:'أَنْظُرُ إِلَيْهِ وَأَبْتَسِمُ.',e:'I look at him and smile.',d:'the boy looks at his friend and smiles',f:B=>[B,person(120,FL,'happy','down')+person(290,FL,'neutral','down',{flip:true,shirt:'#4aa8e0',hair:'#222'})]},
   {a:'أَقُولُ: «صَبَاحُ الْخَيْرِ».',e:'I say: "Good morning."',d:'the boy waves and says good morning in a speech bubble',m:'v',f:B=>[B,person(120,FL,'happy','up')+bubble(190,84,'👋',1)+person(290,FL,'neutral','down',{flip:true,shirt:'#4aa8e0',hair:'#222'})]},
   {a:'يَبْتَسِمُ صَدِيقِي، وَأَشْعُرُ بِالسَّعَادَةِ.',e:'My friend smiles, and I feel happy.',d:'both boys smile with a star',m:'v',f:B=>[B,person(150,FL,'happy','down')+person(260,FL,'happy','down',{flip:true,shirt:'#4aa8e0',hair:'#222'})+star(205,70,28)]}]},
 /* ---- intellectual disability level (very short, one step per scene) ---- */
 id_wash:{g:'id',cap:'steps',t:['أَغْسِلُ يَدَيَّ','I wash my hands'],place:'home',
  s:[
   {a:'أَفْتَحُ الْمَاءَ.',e:'I turn on the water.',d:'a child at a sink turns on the tap with water flowing',f:B=>[B,person(130,FL,'neutral','reach')+sink(160,176)+water(198,150)]},
   {a:'أَضَعُ الصَّابُونَ.',e:'I put on soap.',d:'the child presses soap from a pump bottle',f:B=>[B,person(130,FL,'neutral','reach')+sink(160,176)+soap(186,176)]},
   {a:'أَفْرُكُ يَدَيَّ.',e:'I rub my hands.',d:'the child rubs soapy hands over the sink',f:B=>[B,person(130,FL,'happy','hold')+sink(160,176)+suds(185,170,8)]},
   {a:'أَشْطِفُ يَدَيَّ.',e:'I rinse my hands.',d:'water rinses the soap off the hands',f:B=>[B,person(130,FL,'neutral','reach')+sink(160,176)+water(198,150)+suds(214,168,3)]},
   {a:'أُجَفِّفُهُمَا، وَأَنَا نَظِيفٌ!',e:'I dry them, and I am clean!',d:'the child dries hands with a towel and smiles',m:'v',f:B=>[B,person(140,FL,'proud','reach')+towel(232,104)+star(320,70,24)]}]},
 id_bag:{g:'id',cap:'steps',t:['أُرَتِّبُ حَقِيبَتِي','I pack my bag'],place:'class',
  s:[
   {a:'أَفْتَحُ حَقِيبَتِي.',e:'I open my bag.',d:'an open school bag on a desk and the child behind it',f:B=>[B,person(160,FL,'neutral','hold')+desk(190,176,150)+bag(235,122,true)]},
   {a:'أَضَعُ الْكِتَابَ.',e:'I put in the book.',d:'a blue book goes into the bag',f:B=>[B,person(160,FL,'neutral','hold')+desk(190,176,150)+bag(235,122,true)+book(300,92,'#3b82c4')]},
   {a:'أَضَعُ الدَّفْتَرَ.',e:'I put in the notebook.',d:'a green notebook goes into the bag',f:B=>[B,person(160,FL,'neutral','hold')+desk(190,176,150)+bag(235,122,true)+book(300,92,'#2e9e5b')]},
   {a:'أُغْلِقُ الْحَقِيبَةَ.',e:'I close the bag.',d:'the bag is closed',f:B=>[B,person(160,FL,'happy','hold')+desk(190,176,150)+bag(235,122,false)]},
   {a:'أَنَا جَاهِزٌ!',e:'I am ready!',d:'the child is proud with the bag ready',m:'v',f:B=>[B,person(160,FL,'proud','up')+bag(236,196,false)+star(300,70,26)]}]},
 id_line:{g:'id',cap:'steps',t:['أَقِفُ فِي الصَّفِّ','I stand in line'],place:'class',
  s:[
   {a:'يَرِنُّ الْجَرَسُ.',e:'The bell rings.',d:'a bell with ringing lines and the child listening',f:B=>[B,bell(290,70)+person(150,FL,'neutral','down')]},
   {a:'أَقِفُ.',e:'I stand up.',d:'the child stands up straight',f:B=>[B,person(200,FL,'neutral','down',{s:1.05})]},
   {a:'أَمْشِي إِلَى الصَّفِّ.',e:'I walk to the line.',d:'the child walks toward friends standing in line',f:B=>[B,person(110,FL,'neutral','point')+person(250,FL,'neutral','down',{flip:true,shirt:'#4aa8e0',hair:'#222'})+person(335,FL,'neutral','down',{flip:true,shirt:'#2e9e5b',hair:'#222',s:.95})]},
   {a:'أَقِفُ خَلْفَ صَدِيقِي.',e:'I stand behind my friend.',d:'the child stands right behind a friend in line',m:'v',f:B=>[B,person(230,FL,'neutral','down',{flip:true,shirt:'#4aa8e0',hair:'#222'})+person(130,FL,'happy','down',{flip:true})]},
   {a:'أَنْتَظِرُ بِهُدُوءٍ.',e:'I wait quietly.',d:'three children wait calmly in line, one star above',m:'v',f:B=>[B,person(110,FL,'calm','down',{flip:true})+person(210,FL,'calm','down',{flip:true,shirt:'#4aa8e0',hair:'#222'})+person(305,FL,'calm','down',{flip:true,shirt:'#2e9e5b',hair:'#222'})+star(200,60,26)]}]}
};
/* ---- school library, batch 1 (general level) ---- */
const KD=(x,emo,pose,o)=>person(x,FL,emo,pose,o);
const FR=(x,emo,pose,o)=>person(x,FL,emo,pose,Object.assign({flip:true,shirt:'#4aa8e0',hair:'#222'},o||{}));
const TC=(x,emo,pose,o)=>person(x,FL,emo,pose,Object.assign({kind:'adult',hijab:'#6b5bb5'},o||{}));
const S=(a,e,d,m,f)=>{const r={a,e,d,f};if(m)r.m=m;return r};
Object.assign(ST,{
 raise:{t:['أَرْفَعُ يَدِي قَبْلَ الْكَلَامِ','I raise my hand before I talk'],place:'class',s:[
  S('أَنَا أُرِيدُ أَنْ أَتَكَلَّمَ فِي الصَّفِّ.','I want to say something in class.','the boy thinks of something to say in class',0,B=>[B,KD(200,'happy','down',{s:1.05})+bubble(280,70,'💭',-1)]),
  S('الْمُعَلِّمَةُ تَشْرَحُ، وَزُمَلَائِي يَسْتَمِعُونَ.','The teacher is explaining and my classmates are listening.','the teacher explains and a friend listens',0,B=>[B,TC(300,'neutral','point')+FR(150,'calm','down')+board(30,40)]),
  S('إِذَا تَكَلَّمْتُ دُونَ إِذْنٍ، لَا نَسْمَعُ الدَّرْسَ جَيِّداً.','If I talk without permission, we cannot hear the lesson well.','the boy shouts out in class',  'x',B=>[B,KD(190,'shout','cry')+noise(232,176,1)+noise(148,176,-1)+TC(335,'sad','down')]),
  S('أَرْفَعُ يَدِي وَأَنْتَظِرُ بِهُدُوءٍ.','I raise my hand and wait quietly.','the boy raises his hand calmly','v',B=>[B,KD(160,'calm','raise')+TC(320,'neutral','down')]),
  S('تُعْطِينِي الْمُعَلِّمَةُ الْفُرْصَةَ، فَأَتَكَلَّمُ.','The teacher gives me a turn, and I speak.','the teacher nods and the boy speaks happily','v',B=>[B,KD(150,'happy','down')+bubble(230,90,'💬',1)+TC(320,'happy','point')+star(215,40,24)])]},
 listen:{t:['أَسْتَمِعُ إِلَى الْمُعَلِّمَةِ','I listen to the teacher'],place:'class',s:[
  S('الْمُعَلِّمَةُ تَقِفُ أَمَامَ الصَّفِّ لِتَشْرَحَ.','The teacher stands in front of the class to explain.','the teacher stands by the board',0,B=>[B,TC(250,'happy','point')+board(60,50)]),
  S('أَنْظُرُ إِلَيْهَا وَأُصْغِي بِأُذُنَيَّ.','I look at her and listen with my ears.','the boy looks toward the teacher and listens',0,B=>[B,KD(120,'calm','down')+TC(300,'neutral','point')+E(120,54,'👂',30)]),
  S('إِذَا لَعِبْتُ بِأَدَوَاتِي، يَفُوتُنِي الشَّرْحُ.','If I play with my things, I miss the explanation.','the boy plays with toys while the teacher talks','x',B=>[B,toy(60,200)+KD(150,'neutral','hold')+TC(320,'sad','point')]),
  S('أُبْقِي يَدَيَّ عَلَى الطَّاوِلَةِ وَأَنْظُرُ إِلَى السَّبُّورَةِ.','I keep my hands on the desk and look at the board.','the boy sits calmly with hands still','v',B=>[B,desk(70,176,150)+KD(150,'calm','down')+board(240,60)]),
  S('أَفْهَمُ الدَّرْسَ، وَتَفْرَحُ الْمُعَلِّمَةُ بِي.','I understand the lesson and the teacher is happy with me.','the boy and teacher smile under a star','v',B=>[B,KD(150,'happy','down')+TC(270,'happy','down')+star(210,70,28)])]},
 tidy:{t:['أُرَتِّبُ أَدَوَاتِي','I tidy my things'],place:'class',s:[
  S('انْتَهَتِ الْحِصَّةُ.','The lesson is over.','a bell rings, the lesson ends',0,B=>[B,bell(200,60)+KD(130,'neutral','down')]),
  S('أَدَوَاتِي وَكُتُبِي عَلَى الطَّاوِلَةِ.','My things and books are on the desk.','books and a paper on the desk',0,B=>[B,desk(90,176,220)+book(120,124,'#e5534b')+book(170,124,'#3b82c4')+paper(240,138,38,38,0)+KD(60,'neutral','down')]),
  S('أَضَعُ كُلَّ شَيْءٍ فِي حَقِيبَتِي.','I put everything in my bag.','the boy puts books into an open bag',0,B=>[B,bag(240,190,true)+KD(150,'neutral','reach')+book(190,150,'#e5534b')]),
  S('أُغْلِقُ الْحَقِيبَةَ وَأَتَأَكَّدُ أَنَّ الطَّاوِلَةَ نَظِيفَةٌ.','I close the bag and check that the desk is clean.','the boy closes the bag, the desk is clear','v',B=>[B,desk(90,176,220)+bag(240,190,false)+KD(150,'calm','down')]),
  S('أَجِدُ أَدَوَاتِي بِسُهُولَةٍ فِي الْيَوْمِ التَّالِي.','I find my things easily the next day.','the boy smiles holding his bag','v',B=>[B,KD(170,'happy','down')+bag(220,190,false)+star(210,60,26)])]},
 bellst:{t:['عِنْدَمَا يَرِنُّ الْجَرَسُ','When the bell rings'],place:'class',s:[
  S('فِي الْمَدْرَسَةِ جَرَسٌ يَرِنُّ فِي أَوْقَاتٍ مُحَدَّدَةٍ.','At school there is a bell that rings at set times.','a school bell',0,B=>[B,bell(200,80)+noise(236,96,1)+noise(164,96,-1)]),
  S('الْجَرَسُ يُخْبِرُنَا أَنَّ الْوَقْتَ قَدْ تَغَيَّرَ.','The bell tells us that it is time for something new.','a clock and a bell',0,B=>[B,clock(140,110,44)+bell(270,90)]),
  S('قَدْ يَكُونُ صَوْتُهُ عَالِياً، وَيُمْكِنُنِي أَنْ أَضَعَ يَدَيَّ عَلَى أُذُنَيَّ.','It may be loud, and I can put my hands on my ears.','the boy covers his ears',0,B=>[B,KD(200,'sad','ears')+noise(250,176,1)]),
  S('أَتَوَقَّفُ عَمَّا أَفْعَلُهُ وَأُرَتِّبُ أَغْرَاضِي.','I stop what I am doing and put my things away.','the boy stops and tidies his bag','v',B=>[B,KD(130,'calm','down')+bag(220,190,true)]),
  S('أَمْشِي مَعَ زُمَلَائِي إِلَى مَكَانِي التَّالِي.','I walk with my classmates to the next place.','children walk together','v',B=>[B,KD(110,'happy','point')+FR(230,'happy','down')+FR(320,'happy','down',{shirt:'#2e9e5b'})])]},
 sched:{t:['عِنْدَمَا يَتَغَيَّرُ الْجَدْوَلُ','When the schedule changes'],place:'class',s:[
  S('أَعْرِفُ جَدْوَلِي، وَأُحِبُّ أَنْ أَعْرِفَ مَاذَا سَيَحْدُثُ.','I know my schedule, and I like to know what will happen.','a schedule board',0,B=>[B,board(130,60)+KD(80,'happy','point')]),
  S('أَحْيَاناً يَتَغَيَّرُ الْجَدْوَلُ، وَهَذَا يَحْدُثُ لِلْجَمِيعِ.','Sometimes the schedule changes, and this happens to everyone.','a question mark over the board',0,B=>[B,board(130,60)+qmark(300,70)]),
  S('قَدْ أَشْعُرُ بِالْقَلَقِ.','I might feel worried.','the boy looks worried',0,B=>[B,KD(200,'sad','down',{s:1.05})]),
  S('أَتَنَفَّسُ بِهُدُوءٍ وَأَسْأَلُ الْمُعَلِّمَةَ: مَاذَا سَنَفْعَلُ الْآنَ؟','I breathe calmly and ask the teacher: what are we doing now?','the boy breathes and asks the teacher','v',B=>[B,KD(130,'calm','chest')+bubble(210,90,'🙋',-1)+TC(320,'neutral','down')]),
  S('تُخْبِرُنِي الْمُعَلِّمَةُ، وَأَسْتَطِيعُ أَنْ أُجَرِّبَ.','The teacher tells me, and I can try.','the teacher explains and the boy is calm','v',B=>[B,KD(140,'happy','down')+TC(280,'happy','point')+star(210,60,24)])]},
 brk:{t:['أَطْلُبُ اسْتِرَاحَةً','I ask for a break'],place:'class',s:[
  S('أَحْيَاناً أَشْعُرُ بِالتَّعَبِ أَوْ بِالضِّيقِ فِي الصَّفِّ.','Sometimes I feel tired or upset in class.','the boy looks upset',0,B=>[B,KD(200,'sad','down',{s:1.05})]),
  S('لَا أُرِيدُ أَنْ أَصْرُخَ أَوْ أَهْرُبَ.','I do not want to scream or run away.','the boy wants to stay calm','x',B=>[B,KD(200,'shout','cry')+noise(250,176,1)]),
  S('أَرْفَعُ بِطَاقَةَ الِاسْتِرَاحَةِ أَوْ أَقُولُ: «أُرِيدُ اسْتِرَاحَةً».','I hold up the break card or say: "I need a break."','the boy raises a card and asks the teacher','v',B=>[B,KD(140,'calm','raise')+bubble(215,84,'✋',1)+TC(320,'neutral','down')]),
  S('أَجْلِسُ فِي الرُّكْنِ الْهَادِئِ وَأَتَنَفَّسُ.','I sit in the quiet corner and breathe.','the boy breathes in a quiet corner','v',B=>[B,KD(200,'calm','chest',{s:1.05})]),
  S('أَعُودُ إِلَى مَكَانِي، وَأَشْعُرُ بِالْهُدُوءِ.','I go back to my place, and I feel calm.','the boy returns smiling','v',B=>[B,KD(170,'happy','down')+star(210,70,26)])]},
 sayno:{t:['أَقُولُ «لَا» بِلُطْفٍ','I say "no" kindly'],place:'class',s:[
  S('أَحْيَاناً يَطْلُبُ مِنِّي زَمِيلِي شَيْئاً لَا أُرِيدُهُ.','Sometimes a classmate asks for something I do not want to give.','a friend reaches for the boy\'s toy',0,B=>[B,toy(140,200)+KD(110,'neutral','hold')+FR(320,'neutral','reach')]),
  S('يَحِقُّ لِي أَنْ أَقُولَ «لَا».','I am allowed to say "no".','the boy thinks',0,B=>[B,KD(200,'calm','down',{s:1.05})+bubble(280,70,'💭',-1)]),
  S('لَا أَدْفَعُهُ وَلَا أَصْرُخُ.','I do not push him or shout.','the boy shouts and pushes','x',B=>[B,KD(150,'angry','grab')+anger(150,90)+FR(300,'sad','down')]),
  S('أَقُولُ بِصَوْتٍ هَادِئٍ: «لَا، شُكْراً».','I say in a calm voice: "No, thank you."','the boy says no calmly','v',B=>[B,KD(130,'calm','stop')+bubble(215,88,'✋',1)+FR(320,'neutral','down')]),
  S('يَفْهَمُنِي زَمِيلِي، وَنَبْقَى أَصْدِقَاءَ.','My classmate understands me, and we stay friends.','both children smile','v',B=>[B,KD(150,'happy','down')+FR(260,'happy','down')+star(205,70,26)])]},
 joinplay:{t:['أَلْعَبُ مَعَ أَصْدِقَائِي','I play with my friends'],place:'play',s:[
  S('فِي الْفُرْصَةِ أَرَى أَطْفَالاً يَلْعَبُونَ.','At break I see children playing.','children play together',0,B=>[B,FR(240,'happy','down')+FR(330,'happy','down',{shirt:'#2e9e5b'})+toy(270,150)+KD(90,'neutral','down')]),
  S('أُرِيدُ أَنْ أَلْعَبَ مَعَهُمْ.','I want to play with them.','the boy wants to join',0,B=>[B,KD(120,'neutral','point')+bubble(200,80,'💭',1)+FR(310,'happy','down')]),
  S('أَقْتَرِبُ وَأَقُولُ: «هَلْ أَلْعَبُ مَعَكُمْ؟»','I walk up and say: "Can I play with you?"','the boy asks to join','v',B=>[B,KD(150,'happy','up')+bubble(225,84,'🙋',1)+FR(300,'neutral','down')]),
  S('يَقُولُونَ نَعَمْ، فَأَنْتَظِرُ دَوْرِي.','They say yes, and I wait for my turn.','the children welcome him',0,B=>[B,KD(150,'happy','down')+FR(270,'happy','down')+FR(340,'happy','down',{shirt:'#2e9e5b'})]),
  S('نَلْعَبُ مَعاً وَنَضْحَكُ.','We play together and laugh.','they play and smile','v',B=>[B,KD(130,'happy','up')+FR(250,'happy','up')+star(190,60,26)])]},
 lose:{t:['عِنْدَمَا أَخْسَرُ فِي اللَّعِبِ','When I lose a game'],place:'play',s:[
  S('فِي اللَّعِبِ يَفُوزُ لَاعِبٌ، وَيَخْسَرُ لَاعِبٌ.','In a game one player wins and one player loses.','two children play a game',0,B=>[B,KD(120,'neutral','down')+FR(290,'happy','up')]),
  S('أَحْيَاناً أَخْسَرُ أَنَا.','Sometimes I lose.','the boy lost',0,B=>[B,KD(200,'sad','down',{s:1.05})]),
  S('أَشْعُرُ بِالْحُزْنِ، وَهَذَا طَبِيعِيٌّ.','I feel sad, and that is normal.','the boy is sad',0,B=>[B,KD(200,'sad','down',{s:1.05})+bubble(290,70,'💧',-1)]),
  S('لَا أَضْرِبُ وَلَا أَرْمِي الْأَدَوَاتِ.','I do not hit or throw things.','the boy throws things angrily','x',B=>[B,KD(180,'angry','grab')+anger(180,90)+toy(260,200)]),
  S('أَقُولُ: «لُعْبَةٌ جَمِيلَةٌ، سَأُحَاوِلُ مَرَّةً أُخْرَى».','I say: "Good game, I will try again."','the boy shakes his friend\'s hand and smiles','v',B=>[B,KD(140,'happy','reach')+FR(270,'happy','down')+star(205,60,26)])]},
 sorry:{t:['أَعْتَذِرُ','I say sorry'],place:'play',s:[
  S('أَحْيَاناً أُخْطِئُ، فَأُؤْذِي زَمِيلِي دُونَ قَصْدٍ.','Sometimes I make a mistake and hurt a classmate without meaning to.','the boy bumps into a friend',0,B=>[B,KD(130,'neutral','reach')+FR(260,'sad','down')]),
  S('زَمِيلِي حَزِينٌ.','My classmate is sad.','the friend is sad',0,B=>[B,FR(200,'sad','down',{s:1.05})]),
  S('أَقْتَرِبُ مِنْهُ بِهُدُوءٍ.','I walk up to him quietly.','the boy approaches calmly',0,B=>[B,KD(120,'calm','down')+FR(280,'sad','down')]),
  S('أَقُولُ: «أَنَا آسِفٌ».','I say: "I am sorry."','the boy says sorry','v',B=>[B,KD(130,'calm','chest')+bubble(215,88,'💬',1)+FR(290,'sad','down')]),
  S('يَبْتَسِمُ زَمِيلِي، وَنَعُودُ أَصْدِقَاءَ.','My classmate smiles, and we are friends again.','both smile','v',B=>[B,KD(150,'happy','down')+FR(260,'happy','down')+star(205,64,26)])]}
});
/* ---- library batch 2: more school + home stories ---- */
Object.assign(ST,{
 toilet:{t:['أَسْتَخْدِمُ الْحَمَّامَ فِي الْمَدْرَسَةِ','I use the bathroom at school'],place:'class',s:[
  S('أَشْعُرُ أَنِّي أُرِيدُ الْحَمَّامَ.','I feel that I need the bathroom.','the boy needs the bathroom',0,B=>[B,KD(200,'neutral','down',{s:1.05})+bubble(290,70,'🚻',-1)]),
  S('أَرْفَعُ يَدِي وَأَقُولُ لِلْمُعَلِّمَةِ: «أُرِيدُ الْحَمَّامَ».','I raise my hand and tell the teacher: "I need the bathroom."','the boy raises his hand and asks the teacher','v',B=>[B,KD(140,'calm','raise')+TC(320,'neutral','down')]),
  S('أَذْهَبُ إِلَى الْحَمَّامِ وَأُغْلِقُ الْبَابَ.','I go to the bathroom and close the door.','the boy walks to the bathroom',0,B=>[B,KD(130,'calm','point')+E(300,150,'🚪',64)]),
  S('أَغْسِلُ يَدَيَّ بِالْمَاءِ وَالصَّابُونِ.','I wash my hands with water and soap.','the boy washes his hands','v',B=>[B,sink(210,150)+soap(280,160)+KD(130,'happy','reach')]),
  S('أَعُودُ إِلَى صَفِّي وَأَجْلِسُ فِي مَكَانِي.','I go back to class and sit in my place.','the boy returns to his desk','v',B=>[B,desk(150,176,150)+KD(110,'happy','down')+star(300,70,24)])]},
 canteen:{t:['أَشْتَرِي مِنَ الْمَقْصِفِ','I buy from the canteen'],place:'play',s:[
  S('فِي الْفُرْصَةِ أَذْهَبُ إِلَى الْمَقْصِفِ.','At break I go to the canteen.','the boy walks to the canteen',0,B=>[B,KD(110,'happy','point')+E(300,140,'🏪',72)]),
  S('أَقِفُ فِي الصَّفِّ وَأَنْتَظِرُ دَوْرِي.','I stand in line and wait for my turn.','children wait in line','v',B=>[B,KD(120,'calm','down')+FR(220,'neutral','down')+FR(310,'neutral','down',{shirt:'#2e9e5b'})]),
  S('أَقُولُ لِلْبَائِعِ مَا أُرِيدُ بِصَوْتٍ هَادِئٍ.','I tell the seller what I want in a calm voice.','the boy asks the seller','v',B=>[B,KD(130,'calm','point')+bubble(210,84,'🥪',1)+TC(320,'happy','down')]),
  S('أُعْطِيهِ النُّقُودَ وَأَقُولُ: «شُكْراً».','I give him the money and say: "Thank you."','the boy pays and says thanks','v',B=>[B,KD(130,'happy','reach')+E(220,140,'🪙',36)+TC(320,'happy','down')]),
  S('أَجْلِسُ وَآكُلُ بِهُدُوءٍ.','I sit down and eat quietly.','the boy eats calmly','v',B=>[B,KD(180,'happy','hold')+E(250,160,'🥪',44)])]},
 lineup:{t:['أَقِفُ فِي الطَّابُورِ','I stand in the line'],place:'class',s:[
  S('فِي الصَّبَاحِ نَقِفُ فِي طَابُورٍ.','In the morning we stand in a line.','children stand in a line',0,B=>[B,FR(110,'neutral','down')+FR(210,'neutral','down',{shirt:'#2e9e5b'})+FR(310,'neutral','down')]),
  S('كُلُّ طَالِبٍ لَهُ مَكَانٌ فِي الصَّفِّ.','Every student has a place in the line.','the boy has his place',0,B=>[B,FR(110,'neutral','down')+KD(210,'calm','down')+FR(310,'neutral','down')]),
  S('إِذَا دَفَعْتُ أَوْ تَكَلَّمْتُ بِصَوْتٍ عَالٍ، يَنْزَعِجُ زُمَلَائِي.','If I push or talk loudly, my classmates get upset.','the boy pushes in the line','x',B=>[B,FR(110,'sad','down')+KD(210,'shout','grab')+noise(250,170,1)+FR(320,'sad','down')]),
  S('أَقِفُ فِي مَكَانِي وَيَدَايَ إِلَى جَانِبِي.','I stand in my place with my hands by my sides.','the boy stands calmly','v',B=>[B,FR(110,'neutral','down')+KD(210,'calm','down')+FR(310,'neutral','down')]),
  S('أَمْشِي مَعَ الطَّابُورِ إِلَى الصَّفِّ بِهُدُوءٍ.','I walk with the line to class quietly.','the line walks to class','v',B=>[B,FR(110,'happy','point')+KD(210,'happy','point')+FR(310,'happy','point')+star(210,50,24)])]},
 substitute:{t:['عِنْدَمَا تَأْتِي مُعَلِّمَةٌ بَدِيلَةٌ','When a substitute teacher comes'],place:'class',s:[
  S('أَحْيَاناً لَا تَأْتِي مُعَلِّمَتِي.','Sometimes my teacher does not come.','an empty teacher place',0,B=>[B,board(60,50)+KD(250,'neutral','down')+qmark(320,80)]),
  S('تَأْتِي مُعَلِّمَةٌ أُخْرَى لِتَكُونَ مَعَنَا.','Another teacher comes to be with us.','a new teacher comes in',0,B=>[B,TC(280,'happy','point',{hijab:'#c0568b'})+KD(130,'neutral','down')]),
  S('قَدْ أَشْعُرُ بِالْقَلَقِ لِأَنَّهَا جَدِيدَةٌ.','I may feel worried because she is new.','the boy feels worried',0,B=>[B,KD(200,'sad','down',{s:1.05})]),
  S('أُسَلِّمُ عَلَيْهَا وَأَتَّبِعُ الْقَوَاعِدَ نَفْسَهَا.','I greet her and follow the same rules.','the boy greets the teacher','v',B=>[B,KD(130,'happy','up')+bubble(215,88,'👋',1)+TC(320,'happy','down',{hijab:'#c0568b'})]),
  S('تَعُودُ مُعَلِّمَتِي فِي يَوْمٍ آخَرَ.','My own teacher comes back another day.','his teacher is back','v',B=>[B,KD(140,'happy','down')+TC(290,'happy','point')+star(215,60,26)])]},
 angry:{t:['عِنْدَمَا أَغْضَبُ فِي الصَّفِّ','When I feel angry in class'],place:'class',s:[
  S('أَحْيَاناً أَغْضَبُ فِي الصَّفِّ.','Sometimes I feel angry in class.','the boy is angry',0,B=>[B,KD(200,'angry','grab',{s:1.05})+anger(200,90)]),
  S('جِسْمِي يَصِيرُ سَاخِناً وَقَلْبِي يَنْبِضُ بِسُرْعَةٍ.','My body gets hot and my heart beats fast.','his heart beats fast',0,B=>[B,KD(200,'angry','chest',{s:1.05})+E(300,100,'❤️',44)]),
  S('لَا أَصْرُخُ وَلَا أَضْرِبُ.','I do not scream or hit.','the boy shouts','x',B=>[B,KD(180,'shout','cry')+noise(235,176,1)+noise(130,176,-1)]),
  S('آخُذُ نَفَساً عَمِيقاً وَأَعُدُّ حَتَّى عَشَرَةٍ.','I take a deep breath and count to ten.','the boy breathes deeply','v',B=>[B,KD(180,'calm','chest',{s:1.05})+E(290,90,'🔟',44)]),
  S('أَطْلُبُ اسْتِرَاحَةً أَوْ أُخْبِرُ الْمُعَلِّمَةَ.','I ask for a break or tell the teacher.','the boy tells the teacher','v',B=>[B,KD(140,'calm','raise')+TC(320,'happy','down')+star(215,60,24)])]},
 testfear:{t:['عِنْدَمَا أَخَافُ مِنَ الِاخْتِبَارِ','When I am afraid of a test'],place:'class',s:[
  S('غَداً عِنْدِي اخْتِبَارٌ.','Tomorrow I have a test.','a test paper',0,B=>[B,paper(170,120,70,90,0)+KD(90,'neutral','point')]),
  S('قَدْ أَشْعُرُ بِالْخَوْفِ، وَهَذَا طَبِيعِيٌّ.','I might feel afraid, and that is normal.','the boy feels afraid',0,B=>[B,KD(200,'sad','down',{s:1.05})]),
  S('أَتَنَفَّسُ بِهُدُوءٍ وَأَقُولُ لِنَفْسِي: «سَأُحَاوِلُ».','I breathe calmly and tell myself: "I will try."','the boy breathes and thinks','v',B=>[B,KD(180,'calm','chest',{s:1.05})+bubble(290,70,'💪',-1)]),
  S('أَقْرَأُ السُّؤَالَ جَيِّداً وَأُجِيبُ بِمَا أَعْرِفُ.','I read the question well and answer what I know.','the boy reads the test','v',B=>[B,desk(70,176,170)+paper(120,128,50,40,0)+KD(220,'calm','down')]),
  S('إِذَا لَمْ أَعْرِفْ، أَسْأَلُ الْمُعَلِّمَةَ أَوْ أَنْتَقِلُ لِسُؤَالٍ آخَرَ.','If I do not know, I ask the teacher or go to another question.','the boy asks the teacher','v',B=>[B,KD(140,'calm','raise')+TC(320,'happy','down')+star(215,60,24)])]},
 homework:{t:['أَبْدَأُ الْوَاجِبَ','I start my homework'],place:'home',s:[
  S('لَدَيَّ وَاجِبٌ مِنَ الْمَدْرَسَةِ.','I have homework from school.','the boy has homework',0,B=>[B,KD(120,'neutral','hold')+book(250,150,'#3b82c4')]),
  S('أَحْيَاناً لَا أُرِيدُ أَنْ أَبْدَأَ.','Sometimes I do not want to start.','the boy does not want to start',0,B=>[B,KD(200,'sad','down',{s:1.05})]),
  S('أَخْتَارُ مَكَاناً هَادِئاً وَأُحْضِرُ أَدَوَاتِي.','I choose a quiet place and bring my things.','the boy sets up his things','v',B=>[B,desk(70,176,170)+book(120,128,'#e5534b')+KD(240,'calm','reach')]),
  S('أَعْمَلُ قَلِيلاً ثُمَّ آخُذُ اسْتِرَاحَةً قَصِيرَةً.','I work for a bit, then take a short break.','the boy works then rests','v',B=>[B,desk(70,176,170)+KD(240,'happy','down')+clock(130,100,40)]),
  S('أُنْهِي الْوَاجِبَ وَأَشْعُرُ بِالْفَخْرِ.','I finish my homework and feel proud.','the boy is proud','v',B=>[B,KD(170,'happy','up')+star(230,60,30)+book(280,170,'#3b82c4')])]},
 finish:{t:['عِنْدَمَا يَنْتَهِي النَّشَاطُ الَّذِي أُحِبُّهُ','When an activity I enjoy ends'],place:'play',s:[
  S('أُحِبُّ نَشَاطاً مُمْتِعاً.','I enjoy a fun activity.','the boy plays happily',0,B=>[B,KD(170,'happy','up')+toy(260,180)]),
  S('يَرِنُّ الْجَرَسُ، وَالنَّشَاطُ يَنْتَهِي.','The bell rings and the activity ends.','the bell rings',0,B=>[B,bell(230,70)+KD(130,'neutral','down')]),
  S('قَدْ أَحْزَنُ، وَهَذَا طَبِيعِيٌّ.','I may feel sad, and that is normal.','the boy feels sad',0,B=>[B,KD(200,'sad','down',{s:1.05})]),
  S('أَقُولُ: «انْتَهَى، وَسَنَلْعَبُ مَرَّةً أُخْرَى».','I say: "It is over, and we will play again."','the boy says it is over calmly','v',B=>[B,KD(140,'calm','chest')+bubble(220,86,'💬',1)+TC(320,'happy','down')]),
  S('أَنْتَقِلُ إِلَى النَّشَاطِ التَّالِي.','I move on to the next activity.','the boy goes to the next activity','v',B=>[B,KD(140,'happy','point')+board(240,60)+star(300,40,22)])]},
 crowded:{t:['عِنْدَمَا يَكُونُ الصَّفُّ مُزْدَحِماً','When the class is crowded'],place:'class',s:[
  S('أَحْيَاناً يَكُونُ فِي الصَّفِّ أَطْفَالٌ كَثِيرُونَ.','Sometimes there are many children in class.','a crowded class',0,B=>[B,FR(90,'neutral','down')+FR(180,'neutral','down',{shirt:'#2e9e5b'})+KD(270,'neutral','down')+FR(350,'neutral','down')]),
  S('الْأَصْوَاتُ كَثِيرَةٌ، وَقَدْ أَتَضَايَقُ.','There are many sounds and I may feel uncomfortable.','lots of noise',0,B=>[B,KD(200,'sad','ears',{s:1.05})+noise(260,170,1)+noise(140,170,-1)]),
  S('أَطْلُبُ مَكَاناً أَهْدَأَ أَوْ أَضَعُ سَمَّاعَةَ الْأُذُنَيْنِ.','I ask for a quieter place or put on my headphones.','the boy wears headphones','v',B=>[B,KD(200,'calm','down',{hp:true,s:1.05})]),
  S('أَتَنَفَّسُ بِهُدُوءٍ وَأَنْظُرُ إِلَى مَا أَفْعَلُهُ.','I breathe calmly and look at what I am doing.','the boy focuses','v',B=>[B,desk(70,176,170)+KD(230,'calm','chest',{hp:true})]),
  S('يَهْدَأُ الصَّفُّ، وَأَشْعُرُ بِالرَّاحَةِ.','The class calms down, and I feel comfortable.','calm again','v',B=>[B,KD(170,'happy','down')+star(240,70,26)])]},
 sharing:{t:['أُشَارِكُ أَدَوَاتِي مَعَ زَمِيلِي','I share my things with a classmate'],place:'class',s:[
  S('أَحْيَاناً نَحْتَاجُ أَدَاةً وَاحِدَةً لِطِفْلَيْنِ.','Sometimes two children need the same tool.','two children one toy',0,B=>[B,KD(120,'neutral','hold')+toy(200,190)+FR(300,'neutral','reach')]),
  S('زَمِيلِي يُرِيدُ أَنْ يَسْتَخْدِمَهَا.','My classmate wants to use it.','the friend wants it',0,B=>[B,FR(250,'neutral','reach')+KD(110,'neutral','hold')]),
  S('لَا أَسْحَبُهَا مِنْ يَدِهِ.','I do not pull it out of his hand.','the boy grabs it','x',B=>[B,KD(140,'angry','grab')+FR(280,'sad','reach')+toy(210,180)]),
  S('أَقُولُ: «بَعْدَ دَقِيقَتَيْنِ يَكُونُ دَوْرُكَ».','I say: "In two minutes it is your turn."','the boy offers a turn','v',B=>[B,KD(130,'calm','chest')+bubble(215,88,'⏳',1)+FR(310,'neutral','down')]),
  S('نَتَشَارَكُ وَنَفْرَحُ.','We share and feel happy.','both smile','v',B=>[B,KD(140,'happy','down')+FR(260,'happy','down')+toy(205,190)+star(205,60,24)])]},
 morning:{t:['رُوتِينُ الصَّبَاحِ','My morning routine'],place:'home',s:[
  S('أَسْتَيْقِظُ فِي الصَّبَاحِ.','I wake up in the morning.','the boy wakes up',0,B=>[B,E(120,150,'🛏️',90)+KD(260,'happy','up')]),
  S('أَغْسِلُ وَجْهِي وَأُنَظِّفُ أَسْنَانِي.','I wash my face and brush my teeth.','the boy brushes his teeth',0,B=>[B,sink(230,150)+KD(130,'happy','reach')+E(180,90,'🪥',36)]),
  S('أَلْبَسُ مَلَابِسِي.','I put on my clothes.','the boy gets dressed',0,B=>[B,KD(180,'happy','down',{s:1.05})+E(290,150,'👕',54)]),
  S('آكُلُ فَطُورِي.','I eat my breakfast.','the boy eats breakfast',0,B=>[B,desk(70,176,200)+E(130,140,'🍞',40)+E(190,140,'🥛',36)+KD(280,'happy','hold')]),
  S('آخُذُ حَقِيبَتِي وَأَذْهَبُ إِلَى الْمَدْرَسَةِ.','I take my bag and go to school.','the boy goes to school','v',B=>[B,KD(130,'happy','point')+bag(240,190,false)+star(300,60,24)])]},
 sleep:{t:['وَقْتُ النَّوْمِ','Bedtime'],place:'home',s:[
  S('يَحِينُ وَقْتُ النَّوْمِ.','It is time for bed.','the clock shows night',0,B=>[B,clock(200,100,56)+E(300,80,'🌙',48)+KD(100,'neutral','down')]),
  S('أُطْفِئُ الشَّاشَةَ وَأُنَظِّفُ أَسْنَانِي.','I turn off the screen and brush my teeth.','the boy brushes his teeth',0,B=>[B,KD(140,'calm','reach')+E(220,100,'🪥',38)+sink(290,150)]),
  S('أَلْبَسُ بِيجَامَتِي.','I put on my pajamas.','the boy wears pajamas',0,B=>[B,KD(180,'calm','down',{s:1.05})+E(290,150,'👚',50)]),
  S('أَسْتَمِعُ إِلَى قِصَّةٍ هَادِئَةٍ.','I listen to a quiet story.','the boy listens to a story','v',B=>[B,KD(130,'calm','down')+TC(300,'happy','hold')+E(215,130,'📖',40)]),
  S('أَنَامُ فِي سَرِيرِي وَأَرْتَاحُ.','I sleep in my bed and rest.','the boy sleeps','v',B=>[B,E(200,150,'🛏️',110)+E(300,80,'🌙',44)+E(120,90,'💤',36)])]},
 mealtable:{t:['أَجْلِسُ عَلَى مَائِدَةِ الطَّعَامِ','I sit at the dinner table'],place:'home',s:[
  S('الطَّعَامُ جَاهِزٌ، وَنَجْتَمِعُ عَلَى الْمَائِدَةِ.','The food is ready and we gather at the table.','the family at the table',0,B=>[B,desk(80,176,240)+E(150,140,'🍲',44)+KD(100,'happy','down')+TC(330,'happy','down')]),
  S('أَغْسِلُ يَدَيَّ ثُمَّ أَجْلِسُ فِي مَكَانِي.','I wash my hands then sit in my place.','the boy washes hands first',0,B=>[B,sink(230,150)+soap(290,160)+KD(130,'happy','reach')]),
  S('أَجِدُ أَحْيَاناً طَعَاماً لَا أُحِبُّهُ.','Sometimes I find food I do not like.','the boy dislikes the food',0,B=>[B,desk(80,176,240)+E(170,140,'🥦',40)+KD(260,'sad','down')]),
  S('لَا أَرْمِيهِ، وَأَقُولُ: «لَا أُرِيدُ، شُكْراً».','I do not throw it, and I say: "No thank you."','the boy says no thanks','v',B=>[B,KD(140,'calm','stop')+bubble(220,90,'🙏',1)+TC(320,'happy','down')]),
  S('أَنْتَظِرُ حَتَّى نَنْتَهِيَ مَعاً ثُمَّ أَقُولُ: «الْحَمْدُ لِلَّهِ».','I wait until we finish together and say: "Thank God."','everyone finishes together','v',B=>[B,KD(130,'happy','down')+TC(320,'happy','down')+star(215,60,24)])]},
 screen:{t:['عِنْدَمَا يَنْتَهِي وَقْتُ الْجِهَازِ','When screen time ends'],place:'home',s:[
  S('أُحِبُّ اللَّعِبَ بِالْجِهَازِ.','I like playing on the tablet.','the boy plays on a tablet',0,B=>[B,KD(130,'happy','hold')+E(240,130,'📱',52)]),
  S('لِلْجِهَازِ وَقْتٌ مُحَدَّدٌ، ثُمَّ يَنْتَهِي.','Screen time has a set time, then it ends.','a timer on the screen',0,B=>[B,clock(200,100,56)+KD(100,'neutral','down')]),
  S('قَدْ أَغْضَبُ، لَكِنِّي لَا أَصْرُخُ وَلَا أَرْمِي الْجِهَازَ.','I may feel angry, but I do not scream or throw the tablet.','the boy shouts and throws','x',B=>[B,KD(170,'angry','grab')+anger(170,90)+E(270,160,'📱',44)]),
  S('أُسَلِّمُ الْجِهَازَ وَأَتَنَفَّسُ بِهُدُوءٍ.','I hand over the tablet and breathe calmly.','the boy hands over the tablet','v',B=>[B,KD(130,'calm','reach')+E(220,140,'📱',44)+TC(320,'happy','down')]),
  S('أَخْتَارُ نَشَاطاً آخَرَ أُحِبُّهُ.','I choose another activity that I like.','the boy chooses another activity','v',B=>[B,KD(140,'happy','up')+toy(250,180)+star(215,60,24)])]},
 bath:{t:['أَسْتَحِمُّ','I take a shower'],place:'home',s:[
  S('أَسْتَحِمُّ لِأَكُونَ نَظِيفاً.','I take a shower to be clean.','the boy needs a bath',0,B=>[B,KD(150,'neutral','down')+E(290,140,'🚿',64)]),
  S('أَخْلَعُ مَلَابِسِي وَأَضَعُهَا فِي مَكَانِهَا.','I take off my clothes and put them in their place.','the boy puts clothes away',0,B=>[B,KD(140,'calm','reach')+E(280,160,'🧺',54)]),
  S('الْمَاءُ دَافِئٌ، وَأَسْتَعْمِلُ الصَّابُونَ.','The water is warm and I use soap.','the boy uses soap',0,B=>[B,E(230,100,'🚿',64)+soap(290,170)+KD(130,'happy','reach')]),
  S('أُجَفِّفُ جِسْمِي بِالْمِنْشَفَةِ.','I dry my body with a towel.','the boy dries with a towel','v',B=>[B,KD(150,'happy','hold')+towel(240,150)]),
  S('أَلْبَسُ ثِيَابِي النَّظِيفَةَ وَأَشْعُرُ بِالْانْتِعَاشِ.','I put on clean clothes and feel fresh.','the boy feels fresh','v',B=>[B,KD(170,'happy','up')+star(240,70,26)])]},
 guests:{t:['عِنْدَمَا يَزُورُنَا ضُيُوفٌ','When guests visit us'],place:'home',s:[
  S('أَحْيَاناً يَزُورُنَا ضُيُوفٌ فِي الْبَيْتِ.','Sometimes guests visit our home.','guests arrive',0,B=>[B,E(300,130,'🚪',64)+KD(120,'neutral','down')+TC(210,'happy','down')]),
  S('الْأَصْوَاتُ تَزْدَادُ، وَالْبَيْتُ يَكُونُ مُزْدَحِماً.','There are more sounds and the house is busy.','the house is noisy',0,B=>[B,KD(190,'sad','ears')+noise(260,170,1)]),
  S('أُسَلِّمُ عَلَى الضُّيُوفِ أَوْ أَبْتَسِمُ لَهُمْ.','I greet the guests or smile at them.','the boy greets guests','v',B=>[B,KD(130,'happy','up')+TC(300,'happy','down')+bubble(215,88,'👋',1)]),
  S('إِذَا تَعِبْتُ، أَذْهَبُ إِلَى غُرْفَتِي لِأَرْتَاحَ.','If I get tired, I go to my room to rest.','the boy rests in his room','v',B=>[B,E(120,150,'🛏️',80)+KD(260,'calm','down')]),
  S('أَعُودُ إِلَيْهِمْ حِينَ أَكُونُ مُسْتَعِدّاً.','I go back to them when I am ready.','the boy rejoins everyone','v',B=>[B,KD(150,'happy','down')+TC(290,'happy','down')+star(215,60,24)])]},
 doctor:{t:['أَزُورُ الطَّبِيبَ','I visit the doctor'],place:'home',s:[
  S('أَذْهَبُ إِلَى الطَّبِيبِ لِيَطْمَئِنَّ عَلَيَّ.','I go to the doctor so he can check on me.','the boy goes to the doctor',0,B=>[B,KD(120,'neutral','down')+E(300,130,'🏥',72)]),
  S('أَجْلِسُ فِي غُرْفَةِ الِانْتِظَارِ مَعَ أُمِّي.','I sit in the waiting room with my mom.','waiting room',0,B=>[B,KD(130,'calm','down')+TC(250,'happy','down')+clock(340,70,34)]),
  S('الطَّبِيبُ يَنْظُرُ إِلَيَّ وَيَسْمَعُ قَلْبِي.','The doctor looks at me and listens to my heart.','the doctor listens to his heart',0,B=>[B,KD(130,'calm','chest')+TC(280,'happy','down',{hijab:null,kind:'adult'})+E(215,120,'🩺',40)]),
  S('قَدْ أَشْعُرُ بِالْخَوْفِ، فَأَتَنَفَّسُ بِهُدُوءٍ.','I might feel afraid, so I breathe calmly.','the boy breathes calmly','v',B=>[B,KD(180,'calm','chest',{s:1.05})]),
  S('أَنْتَهِي مِنَ الزِّيَارَةِ وَأَكُونُ شُجَاعاً.','I finish the visit and I am brave.','the boy is brave','v',B=>[B,KD(170,'happy','up')+star(240,70,30)])]},
 shop:{t:['أَذْهَبُ إِلَى السُّوقِ','I go to the market'],place:'home',s:[
  S('أَذْهَبُ إِلَى السُّوقِ مَعَ أُسْرَتِي.','I go to the market with my family.','the family goes shopping',0,B=>[B,KD(130,'happy','down')+TC(250,'happy','down')+E(340,140,'🛒',56)]),
  S('فِي السُّوقِ أَصْوَاتٌ وَنَاسٌ كَثِيرُونَ.','At the market there are sounds and many people.','a busy market',0,B=>[B,KD(190,'sad','ears')+noise(260,170,1)+FR(340,'neutral','down')]),
  S('أَبْقَى بِجَانِبِ أُسْرَتِي وَأُمْسِكُ يَدَهَا.','I stay next to my family and hold her hand.','the boy holds a hand','v',B=>[B,KD(150,'calm','reach')+TC(250,'happy','down')]),
  S('لَا آخُذُ شَيْئاً دُونَ أَنْ أَسْأَلَ.','I do not take anything without asking.','the boy asks before taking','v',B=>[B,KD(130,'calm','raise')+bubble(215,88,'🙋',1)+E(320,150,'🧸',48)]),
  S('نَشْتَرِي مَا نَحْتَاجُهُ ثُمَّ نَعُودُ إِلَى الْبَيْتِ.','We buy what we need then go home.','they go home','v',B=>[B,KD(130,'happy','down')+TC(250,'happy','down')+E(340,140,'🛍️',52)+star(215,50,24)])]}
});
const TIPS={
 raise:'استعملي بطاقة «يدي» أو إشارة بصرية على الطاولة، وكافئي الانتظار الهادئ فوراً. ابدئي بانتظار قصير (5 ثوانٍ) وزيديه تدريجياً.',
 listen:'قلّلي المشتتات على الطاولة، واجلسي بالقرب منه، واستعملي إشارة ثابتة للانتباه. مدحي السلوك المحدد: «أعجبني أنك نظرت إليّ».',
 tidy:'اجعلي الترتيب خطوات مصوّرة معلّقة قرب الحقيبة، وخصّصي مكاناً ثابتاً لكل أداة.',
 bellst:'درّبيه على الجرس قبل أن يرنّ: «سيرنّ الجرس بعد دقيقة». وفّري سمّاعة أذنين لمن يتأذى من الصوت.',
 sched:'اجعلي الجدول البصري مرئياً دائماً، وأخبريه بالتغيير مسبقاً قدر الإمكان، واستعملي بطاقة «تغيير» ليتعلم الرمز.',
 brk:'علّمي بطاقة الاستراحة في وقت هادئ قبل الاحتياج، واجعلي الاستراحة قصيرة ومحددة بمؤقت، وتجنبي استعمالها للهروب من كل المهام.',
 sayno:'علّمي بديلاً مقبولاً مثل «لا شكراً» أو «بعد قليل» وتمثيلاً بالأدوار مع زميل متعاون قبل التطبيق.',
 joinplay:'رتّبي صديقاً داعماً مسبقاً، وابدئي بألعاب منظمة بقواعد واضحة، ثم تدرّجي إلى اللعب الحر.',
 lose:'درّبيه في ألعاب بسيطة بحضور الكبار أولاً، وكافئي الخسارة الهادئة أكثر من الفوز.',
 sorry:'فرّقي بين الخطأ غير المقصود والمقصود. الاعتذار لفظي أو بإيماءة أو ببطاقة، فلا تفرضي صيغة واحدة.',
 toilet:'وفّري بطاقة بصرية للحمّام وخطوات غسل اليدين مصوّرة، وتأكدي من وجود وقت ثابت للذهاب لمن يحتاج.',
 canteen:'تدرّبي معه على الموقف في الصف أولاً (تمثيل شراء) واستعملي نقوداً جاهزة بالعدد الصحيح في البداية.',
 lineup:'حدّدي له مكاناً بعلامة على الأرض، ويفضّل أن يكون في أول الطابور أو آخره، وكافئي الوقوف الهادئ.',
 substitute:'أخبري الطالب مسبقاً بالتغيير إن أمكن، واترك للبديلة ورقة قصيرة عن روتينه وما يهدئه.',
 angry:'علّميه علامات الغضب في جسمه مبكراً، وتدرّبي على التنفس في وقت هادئ قبل التطبيق، واربطيها ببطاقة الاستراحة.',
 testfear:'خفّفي الضغط بتجهيز مكان هادئ ووقت إضافي إن لزم، ودرّبيه على نماذج قصيرة قبل الاختبار.',
 homework:'تواصلي مع الأسرة على روتين ثابت ومكان هادئ، ومهام قصيرة مع استراحات، وكافئي البدء لا الإتمام فقط.',
 finish:'استعملي مؤقتاً بصرياً وإنذاراً قبل النهاية («دقيقتان ثم ننتهي»)، وأعطيه ما يتطلع إليه بعد النشاط.',
 crowded:'اجعلي له مقعداً بعيداً عن الزحام أو ركناً هادئاً، وسمّاعات أذنين عند الحاجة، ونبّهيه قبل الأنشطة المزدحمة.',
 sharing:'استعملي مؤقتاً ليرى متى يأتي دوره، وكافئي التشارك فوراً، وقلّلي الأدوات المحدودة في البداية.',
 morning:'يصلح مع جدول مصوّر على الجدار. شاركيه الأسرة ليطبقوه بنفس الترتيب كل يوم.',
 sleep:'يصلح مع روتين ثابت وإضاءة هادئة، وإطفاء الشاشات قبل النوم بنصف ساعة على الأقل.',
 mealtable:'لا تجبريه على تناول ما لا يحبه، وقدّمي طعاماً جديداً بكميات صغيرة بجانب طعام يحبه.',
 screen:'أنذريه قبل نهاية الوقت بدقيقتين، واستعملي مؤقتاً مرئياً، وجهّزي نشاطاً بديلاً محبباً.',
 bath:'اشرحي الخطوات بصرياً، وراعي حساسية الماء والصوت، وأعطيه خياراً بسيطاً (صابون أو إسفنجة).',
 guests:'أخبريه مسبقاً بالزيارة ومن سيأتي، وجهّزي له ركناً هادئاً، ولا تجبريه على السلام الجسدي.',
 doctor:'اعرضي صوراً أو لعباً تمثّل الزيارة قبلها، وأخبري الطبيب مسبقاً بما يحتاجه الطفل من هدوء.',
 shop:'حدّدي مهمة صغيرة له (يحمل شيئاً)، ووفّري قائمة مصوّرة، وابدئي بزيارات قصيرة.'
};
Object.keys(TIPS).forEach(k=>{if(ST[k])ST[k].tip=TIPS[k]});
/* which problem uses which story (family / teacher use different problem ids) */
const MAP_FAM={tantrum:'calm',aggr:'hands',trans:'transition',screen:'screenoff',sib:'turns',words:'kind',home:'help',chores:'help',takes:'turns',selfinj:null};
const MAP_TEA={tantrum:'calm',aggr:'hands',peer:'hands',trans:'transition',seat:'sit',elope:'sit',refuse:'help',verbal:'kind',takes:'turns',depend:'help'};
const storyKey=id=>(IS_FAM?MAP_FAM:MAP_TEA)[id]||null;
const U={ar:{title:'قصة اجتماعية',intro:'قصة من خمسة مشاهد بجمل قصيرة. اقرأها مع الطفل في وقت هادئ وقبل الموقف، وليس أثناء الغضب.',read:'🔊 اقرأ القصة',stop:'⏹ إيقاف',print:'🖨 طباعة / حفظ PDF',making:'جارٍ تجهيز الملف...',copy:'نسخ النص',prompt:'برومت لتوليد الصور',img:'غيّر الصورة',save:'احفظ',saved:'تم الحفظ ✓',unsaved:'لم تُحفظ بعد — اضغطي «احفظ»',saveErr:'تعذّر الحفظ',restore:'الرسم الأصلي',note:'الرسومات داخل المنصة بسيطة. يمكنك استبدال أي مشهد بصورة تولّدها أنت بزر «غيّر الصورة»، أو استخدم البرومت لتوليد صور مناسبة.',cap:['الموقف','الشعور','ما يحدث','ما أفعله','النتيجة'],lvl:'المستوى',lv:{gen:'عام',asd:'اضطراب طيف التوحد',id:'إعاقة ذهنية (مبسّط)'},pick:'القصة',step:'الخطوة',introG:{asd:'قصة موجّهة لطلاب اضطراب طيف التوحد: تصف الموقف وشعور الطالب وما يستطيع فعله بلغة إيجابية ومباشرة. اقرأها في وقت هادئ وقبل الموقف.',id:'قصة مبسّطة: خطوة واحدة في كل مشهد وجملة قصيرة جداً. تُقرأ وتُطبَّق عملياً كل يوم مع صورة أو أداة حقيقية.'},copied:'تم النسخ',pc:'تم نسخ البرومت'},
 en:{title:'Social story',intro:'A five-scene story with short sentences. Read it with the child at a calm time, before the situation, not during anger.',read:'🔊 Read the story',stop:'⏹ Stop',print:'🖨 Print / Save PDF',making:'Preparing the file...',copy:'Copy text',prompt:'Image prompt',img:'Change picture',save:'Save',saved:'Saved ✓',unsaved:'Not saved yet',saveErr:'Could not save',restore:'Original drawing',note:'The built-in drawings are simple. You can replace any scene with an image you generate using "Change picture", or use the prompt to generate better ones.',cap:['Situation','Feeling','What happens','What I do','Result'],lvl:'Level',lv:{gen:'General',asd:'Autism spectrum disorder',id:'Intellectual disability (simplified)'},pick:'Story',step:'Step',introG:{asd:'A story for students with autism spectrum disorder: it describes the situation, the student\'s feelings and what they can do, in positive, direct language. Read it at a calm time, before the situation.',id:'A simplified story: one step per scene and very short sentences. Read it and practise it with a real object or picture every day.'},copied:'Copied',pc:'Prompt copied'}};
const HK={'\u064E':'fa','\u064F':'da','\u0650':'ki','\u0652':'su','\u0651':'sh','\u064B':'tn','\u064C':'tn','\u064D':'tn'};
function colored(t){const f=document.createDocumentFragment();let buf='';
  const flush=()=>{if(buf){f.append(document.createTextNode(buf));buf=''}};
  for(const ch of t){const c=HK[ch];if(c){flush();const sp=document.createElement('span');sp.className='hk '+c;sp.textContent=ch;f.append(sp)}else buf+=ch}
  flush();return f}
const hasTashkeel=t=>/[\u064B-\u0652]/.test(t);
const LEG=[['fa','فَتْحَة'],['da','ضَمَّة'],['ki','كَسْرَة'],['su','سُكُون'],['sh','شَدَّة'],['tn','تَنْوِين']];
function legend(){const d=document.createElement('div');d.className='legend noprint';d.append(document.createTextNode('ألوان الحركات: '));LEG.forEach(([c,n])=>{const s=document.createElement('span');s.className='lg';const m=document.createElement('span');m.className='hk '+c;m.textContent='\u25CF';s.append(m,document.createTextNode(' '+n));d.append(s)});return d}
const tt=()=>U[SL()==='en'?'en':'ar'];
function story(key){const s=ST[key];const L=SL()==='en'?1:0;const place=s.place==='both'?(IS_FAM?'home':'class'):(s.place||(IS_FAM?'home':'class'));
  return{key,g:s.g||'gen',cap:s.cap,title:s.t[L],place,scenes:s.s.map((x,i)=>({n:i+1,text:L?x.e:x.a,d:x.d,m:x.m,svg:(()=>{const r=x.f(place);return svgOf(r[0],r[1],x.m)})()}))}}
function promptText(st){return 'Create 5 consistent, child-friendly flat illustrations for an autism-friendly social story titled "'+st.title+'". Use the same characters in every image: a boy about 6 years old with short dark hair and an orange shirt, and a kind female teacher or mother wearing a purple hijab. Soft pastel colors, clean thick outlines, simple uncluttered background, calm expressions, 4:3 landscape, no text inside the images.\n'+st.scenes.map(s=>'Scene '+s.n+': '+s.d+(s.m==='x'?' (show this as the unwanted behavior, gentle, with a small red X)':s.m==='v'?' (show this as the desired behavior, with a small green check)':'')+'.').join('\n')}
function stopRead(){try{stopSpeaking()}catch(e){try{speechSynthesis.cancel()}catch(x){}}}
function printStory(node){
  const en=SL()==='en';const LOGOURL=new URL(en?'logo-en.webp':'logo.webp',location.href).href;const clone=node.cloneNode(true);clone.querySelectorAll('.noprint').forEach(n=>n.remove());
  const css=(document.getElementById('storyCss')||{}).textContent||'';
  let w=null;try{w=window.open('','_blank')}catch(e){}
  const build=LOGO=>'<!doctype html><html lang="'+(en?'en':'ar')+'" dir="'+(en?'ltr':'rtl')+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+(clone.querySelector('h3')?clone.querySelector('h3').textContent.replace(/</g,''):'')+'</title><style>'+css+'body{margin:0;padding:10mm;font-family:system-ui,"Segoe UI",Tahoma,sans-serif;background:#fff;color:#000}.story{border:0;margin:0;padding:0}.story .grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}.story .sc{break-inside:avoid;border:1px solid #bbb;padding:6px;border-radius:10px}.story svg{width:100%;height:auto;display:block}.story img{max-width:100%}.bar{padding:8px;margin-bottom:8px;text-align:center}@media print{.bar{display:none}}</style></head><body><div class="bar"><button onclick="window.print()" style="font-size:18px;padding:8px 18px">'+(en?'Print / Save PDF':'طباعة / حفظ PDF')+'</button></div><div class="ph" style="text-align:center;border-bottom:2px solid #1f6f8b;padding-bottom:10px;margin-bottom:12px"><img id="plogo" src="'+LOGO+'" style="height:110px;width:auto;max-width:70%;display:block;margin:0 auto 6px"><div><b style="font-size:18px">'+(en?'Smart Inclusion Advisor':'مستشار الدمج الذكي')+'</b></div></div>'+clone.outerHTML+'</body></html>';
  const toData=async()=>{try{const r=await fetch(LOGOURL);const b=await r.blob();return await new Promise(ok=>{const fr=new FileReader();fr.onload=()=>ok(fr.result);fr.onerror=()=>ok(LOGOURL);fr.readAsDataURL(b)})}catch(e){return LOGOURL}};
  toData().then(L=>{const html=build(L);
    if(w&&w.document){w.document.open();w.document.write(html);w.document.close();const go=()=>{try{w.focus();w.print()}catch(e){}};const im=w.document.getElementById('plogo');setTimeout(go,700);return}
    try{const bl=new Blob([html],{type:'text/html'});const u=URL.createObjectURL(bl);location.href=u}catch(e){window.print()}})}

/* ---- save as PDF without the browser print dialog (the Android print preview hangs) ---- */
async function saveStoryPdf(node){
  const en=SL()==='en';
  const LOGOURL=new URL(en?'logo-en.webp':'logo.webp',location.href).href;
  let logo=LOGOURL;try{const b=await (await fetch(LOGOURL)).blob();logo=await new Promise(ok=>{const fr=new FileReader();fr.onload=()=>ok(fr.result);fr.onerror=()=>ok(LOGOURL);fr.readAsDataURL(b)})}catch(e){}
  const clone=node.cloneNode(true);clone.querySelectorAll('.noprint,input').forEach(n=>n.remove());
  const css=(document.getElementById('storyCss')||{}).textContent||'';
  const W=640;
  const wrap=document.createElement('div');wrap.setAttribute('dir',en?'ltr':'rtl');
  wrap.style.cssText='width:'+W+'px;box-sizing:border-box;padding:28px;background:#fff;color:#1b1b1b;font-family:system-ui,"Segoe UI",Tahoma,Arial,sans-serif';
  const head=document.createElement('div');head.style.cssText='text-align:center;border-bottom:2px solid #1f6f8b;padding-bottom:10px;margin-bottom:12px';
  head.innerHTML='<img src="'+logo+'" style="height:110px;width:auto;max-width:70%;display:block;margin:0 auto 6px"/><b style="font-size:20px">'+(en?'Smart Inclusion Advisor':'مستشار الدمج الذكي')+'</b>';
  wrap.append(head,clone);
  const stage=document.createElement('div');stage.style.cssText='position:fixed;left:-9999px;top:0';const st=document.createElement('style');st.textContent=css;stage.append(st,wrap);document.body.append(stage);
  try{
    await new Promise(r=>setTimeout(r,150));
    const H=Math.ceil(wrap.getBoundingClientRect().height);
    const xml=new XMLSerializer().serializeToString(wrap);
    const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'"><foreignObject width="100%" height="100%"><style xmlns="http://www.w3.org/1999/xhtml">'+css.replace(/</g,'&lt;')+'</style>'+xml+'</foreignObject></svg>';
    const img=new Image();await new Promise((ok,no)=>{img.onload=ok;img.onerror=no;img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)});
    const k=2,cv=document.createElement('canvas');cv.width=W*k;cv.height=H*k;const cx=cv.getContext('2d');cx.fillStyle='#fff';cx.fillRect(0,0,cv.width,cv.height);cx.drawImage(img,0,0,cv.width,cv.height);
    const jpg=await new Promise(ok=>cv.toBlob(ok,'image/jpeg',0.88));if(!jpg)throw new Error('canvas');
    const bytes=new Uint8Array(await jpg.arrayBuffer());
    const pw=595,ph=842,m=20,sc=Math.min((pw-2*m)/W,(ph-2*m)/H),dw=W*sc,dh=H*sc,dx=(pw-dw)/2,dy=ph-m-dh;
    const enc=new TextEncoder();const parts=[];let len=0;const offs=[];const push=x=>{const b=typeof x==='string'?enc.encode(x):x;parts.push(b);len+=b.length};
    push('%PDF-1.4\n');
    const obj=(n,body)=>{offs[n]=len;push(n+' 0 obj\n');if(typeof body==='string')push(body);else body();push('\nendobj\n')};
    obj(1,'<< /Type /Catalog /Pages 2 0 R >>');
    obj(2,'<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
    obj(3,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+pw+' '+ph+'] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>');
    obj(4,()=>{push('<< /Type /XObject /Subtype /Image /Width '+cv.width+' /Height '+cv.height+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+bytes.length+' >>\nstream\n');push(bytes);push('\nendstream')});
    const cs='q '+dw.toFixed(2)+' 0 0 '+dh.toFixed(2)+' '+dx.toFixed(2)+' '+dy.toFixed(2)+' cm /Im0 Do Q';
    obj(5,'<< /Length '+cs.length+' >>\nstream\n'+cs+'\nendstream');
    const xo=len;push('xref\n0 6\n0000000000 65535 f \n');for(let i=1;i<=5;i++)push(String(offs[i]).padStart(10,'0')+' 00000 n \n');
    push('trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n'+xo+'\n%%EOF');
    const out=new Blob(parts,{type:'application/pdf'});
    const name=(en?'story':'قصة-اجتماعية')+'.pdf';
    const file=new File([out],name,{type:'application/pdf'});
    if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],title:name});return}catch(e){if(e&&e.name==='AbortError')return}}
    const a=document.createElement('a');a.href=URL.createObjectURL(out);a.download=name;document.body.append(a);a.click();setTimeout(()=>{a.remove();URL.revokeObjectURL(a.href)},4000);
  }finally{stage.remove()}
}
function ensureCss(){if(document.getElementById('storyCss'))return;const c=document.createElement('style');c.id='storyCss';c.textContent=`
.story{border:1px solid var(--line,#d5dde1);border-radius:16px;padding:14px;margin:12px 0;background:var(--surface,#fff)}
.story h3{margin:0 0 4px}.story .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin:12px 0}
.story .sc{border:1px solid var(--line,#d5dde1);border-radius:14px;padding:8px;background:var(--bg,#fff)}
.story .hk{font-weight:800;-webkit-print-color-adjust:exact;print-color-adjust:exact}.story .fa{color:#d62828}.story .da{color:#1f9d3a}.story .ki{color:#1f6fe0}.story .su{color:#8a3fc7}.story .sh{color:#e07b00}.story .tn{color:#d81b78}
.story .legend{font-size:.85rem;margin:6px 0;display:flex;flex-wrap:wrap;gap:4px 12px;align-items:center}.story .lg{white-space:nowrap}
.story .tx{font-size:1.25rem;line-height:2.2}
.story .lvrow{align-items:center}.story .lvsel{max-width:100%;padding:6px 8px;border-radius:10px;border:1px solid var(--line,#ccd);background:var(--bg,#fff);color:inherit;font:inherit;flex:0 1 14rem}
.story .cap{font-size:.78rem;opacity:.75;margin:6px 2px 0;font-weight:700}.story .tx{font-size:1.12rem;line-height:1.9;margin:4px 2px;font-weight:600}
.story .row{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}.story .mini{padding:4px 12px;border-radius:99px;border:1px solid var(--line,#c8d2d7);background:transparent;color:inherit;font:inherit;font-size:.85rem;cursor:pointer}
.story .sc img.up{width:100%;height:auto;display:block;border-radius:14px;border:4px solid #d5dde1}
#storyPrintRoot{display:none}
@media print{html.printing body>*:not(#storyPrintRoot){display:none!important}html.printing #storyPrintRoot{display:block!important;padding:8mm;background:#fff;color:#000;direction:${SL()==='en'?'ltr':'rtl'}}
html.printing .story{border:0}html.printing .story .grid{grid-template-columns:1fr 1fr}html.printing .story .sc{break-inside:avoid;border:1px solid #bbb}}
`;document.head.appendChild(c)}
function storyNode(key,origin,fixed,opts){opts=opts||{};
  ensureCss();const st=story(key),u=tt();origin=origin||(st.g==='gen'?key:null);
  const node=h('div',{class:'story',id:'story-'+key});
  const swap=k=>{const n=storyNode(k,origin,fixed,opts);node.replaceWith(n)};
  const lvSel=h('select',{'aria-label':u.lvl,class:'lvsel'},['gen','asd','id'].map(g=>h('option',{value:g,...(g===st.g?{selected:''}:{})},u.lv[g])));
  lvSel.addEventListener('change',()=>{const g=lvSel.value;if(g==='gen'){swap(origin||Object.keys(ST).find(k=>(ST[k].g||'gen')==='gen'))}else swap(Object.keys(ST).find(k=>ST[k].g===g))});
  const ctl=h('div',{class:'row noprint lvrow'},h('span',{class:'small'},u.lvl+': '),lvSel);
  if(st.g!=='gen'){const ks=Object.keys(ST).filter(k=>ST[k].g===st.g);const stSel=h('select',{'aria-label':u.pick,class:'lvsel'},ks.map(k=>h('option',{value:k,...(k===key?{selected:''}:{})},ST[k].t[SL()==='en'?1:0])));stSel.addEventListener('change',()=>swap(stSel.value));ctl.append(stSel)}
  node.append(h('h3',{},u.title+': '+st.title),fixed?'':ctl,h('p',{class:'muted small'},st.g==='gen'?u.intro:u.introG[st.g]));if(opts.showTip&&ST[key]&&ST[key].tip)node.append(h('div',{class:'noprint',style:'margin:6px 0;padding:8px 10px;border-radius:10px;background:#fff6d6;color:#4a3b00;border:1px solid #e8c95a;font-size:.9rem'},h('b',{text:'💡 نصيحة للمعلم: '}),ST[key].tip));if(SL()!=='en')node.append(legend());
  const grid=h('div',{class:'grid'});
  const pics=(opts.pics&&opts.pics[key])||opts.pics&&opts.pics.__one||{};
  const showImg=(pic,src)=>{pic.replaceChildren();const im=document.createElement('img');im.className='up';im.alt='';im.src=src;pic.append(im)};
  const shrink=(f,cb)=>{const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const M=640,k=Math.min(1,M/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);cb(c.toDataURL('image/jpeg',0.8))};im.onerror=()=>cb(null);im.src=r.result};r.readAsDataURL(f)};
  st.scenes.forEach((sc,i)=>{const cell=h('div',{class:'sc'});const pic=h('div',{class:'pic'});pic.innerHTML=sc.svg;if(pics[sc.n])showImg(pic,pics[sc.n]);
    const msg=h('span',{class:'muted small noprint'});let pending=null;
    const file=h('input',{type:'file',accept:'image/*',class:'noprint',hidden:true});
    const saveB=h('button',{type:'button',class:'mini noprint',hidden:true},'💾 '+u.save);
    saveB.addEventListener('click',async()=>{if(!pending||!opts.onSave)return;saveB.disabled=true;try{await opts.onSave(key,sc.n,pending);pics[sc.n]=pending;pending=null;saveB.hidden=true;msg.textContent=u.saved}catch(e){msg.textContent=u.saveErr}saveB.disabled=false});
    file.addEventListener('change',()=>{const f=file.files&&file.files[0];if(!f)return;shrink(f,d=>{if(!d){msg.textContent=u.saveErr;return}showImg(pic,d);if(opts.onSave){pending=d;saveB.hidden=false;msg.textContent=u.unsaved}})});
    const rest=h('button',{type:'button',class:'mini noprint',hidden:!(opts.onSave&&pics[sc.n])},u.restore);
    rest.addEventListener('click',async()=>{try{await opts.onSave(key,sc.n,null);delete pics[sc.n];pending=null;saveB.hidden=true;rest.hidden=true;pic.innerHTML=sc.svg;msg.textContent=u.saved}catch(e){msg.textContent=u.saveErr}});
    saveB.addEventListener('click',()=>{rest.hidden=false});
    cell.append(pic,h('div',{class:'cap'},st.cap==='steps'?(u.step+' '+sc.n):(sc.n+'. '+u.cap[i])),h('div',{class:'tx'},hasTashkeel(sc.text)?colored(sc.text):sc.text),
      h('div',{class:'row noprint'},h('button',{type:'button',class:'mini',onclick:()=>{stopRead();speak(sc.text,0,true)}},'🔊'),opts.onSave?h('button',{type:'button',class:'mini',onclick:()=>file.click()},u.img):'',opts.onSave?saveB:'',opts.onSave?rest:'',file),msg);
    grid.append(cell)});
  const all=st.scenes.map(s=>s.text).join(' ');
  const rb=h('button',{type:'button',class:'btn sm'},u.read);
  rb.addEventListener('click',()=>{stopRead();speak(all,0,true)});
  node.append(grid,h('div',{class:'row noprint'},rb,
    h('button',{type:'button',class:'btn sm ghost',onclick:stopRead},u.stop),
    h('button',{type:'button',class:'btn sm ghost',onclick:async()=>{try{toast(u.making);await saveStoryPdf(node)}catch(e){printStory(node)}}},u.print),
    h('button',{type:'button',class:'btn sm ghost',onclick:()=>{copyText(st.title+'\n\n'+st.scenes.map(s=>s.n+'. '+s.text).join('\n'));toast(u.copied)}},u.copy),
    h('button',{type:'button',class:'btn sm ghost',onclick:()=>{copyText(promptText(st));toast(u.pc)}},u.prompt)),
    h('p',{class:'muted small noprint'},u.note));
  return node}
window.STORY={has:id=>!!storyKey(id),key:storyKey,node:id=>storyNode(storyKey(id)),nodeByKey:(k,o,f,op)=>storyNode(k,o,f,op),catalog:()=>Object.keys(ST).map(k=>({key:k,hasTip:!!ST[k].tip,g:ST[k].g||'gen',p:ST[k].place==='home'?'home':'school',title:ST[k].t[0]})),keys:()=>Object.keys(ST),_svgs:key=>story(key).scenes.map(s=>s.svg),label:()=>tt().title};
})();
