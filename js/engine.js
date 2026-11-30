/* ================= utilities ================= */
const $=s=>document.querySelector(s);
const f=n=>Math.round(n*10)/10, f3=n=>Math.round(n*1000)/1000, D2R=Math.PI/180;
let UID=0;
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function hex2rgb(h){h=h.replace('#','');return[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)]}
function mix(a,b,t){const A=hex2rgb(a),B=hex2rgb(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function G(x,y,s,flip,inner,rot=0){return `<g transform="translate(${f(x)} ${f(y)})${rot?` rotate(${rot})`:''} scale(${f3(flip?-s:s)} ${f3(s)})">${inner}</g>`}
function qb(p0,p1,p2,t){const u=1-t;return[u*u*p0[0]+2*u*t*p1[0]+t*t*p2[0],u*u*p0[1]+2*u*t*p1[1]+t*t*p2[1]]}
function qd(p0,p1,p2,t){const x=2*(1-t)*(p1[0]-p0[0])+2*t*(p2[0]-p1[0]),y=2*(1-t)*(p1[1]-p0[1])+2*t*(p2[1]-p1[1]);const l=Math.hypot(x,y)||1;return[x/l,y/l]}

/* ================= palette ================= */
const BASE={bg1:'#fbe9e1',bg2:'#f6dcd0',ivory:'#f4f0e7',ivoryShade:'#c9bfab',innerShade:'#ddd3c0',gold:'#c9a24a',
 blossom:'#e7799a',blossom2:'#f5bccb',leaf:'#7fa47b',leafDark:'#4e7a56',leafLight:'#a9c79c',stem:'#8b6b4a',
 trunk:'#9a7650',trunkDark:'#6f5235',bark:'#7a5236',berry:'#a33b5b',pcBlue:'#1f4e9e',pcGreen:'#2f7a68',pcTeal:'#3aa39a',pcGold:'#c9a24a',pcWing:'#b5894c',
 bougain:'#c2185b',bougainDark:'#8a0f43',bougainLight:'#e2528c',bronze:'#7d5f34',glass:'#f6dc96',glow:'#ffd98a',
 rose:'#e7a3b3',ground1:'#b3d698',ground2:'#7fb06a',jali:'#c9b89a',frame:'#f4f0e7',text:'#5a4632',accent:'#b0476b',
 ketupat1:'#6fae5a',ketupat2:'#a7d07f',sil:'#b9654a',birdBack:'#6e8ea6',birdBreast:'#e9823b',lavender:'#a78bd0',
 border:'#2f7a52',vine:'#a6d8ae',band:'#f4b9c8',medal:'#fbf7ef',palace:'#e8a7b4',palaceShade:'#c98292',palaceWin:'#b8677a',panel:'#fbf7ef'};
const WILD=['#f7a8c0','#ffffff','#f6d365','#c9b6e4','#f4a582'];

/* ================= motifs ================= */
function leaf(x,y,deg,len,col){return `<path transform="translate(${f(x)} ${f(y)}) rotate(${f(deg)})" d="M0 0 Q${f(len*.5)} ${f(-len*.3)} ${f(len)} 0 Q${f(len*.5)} ${f(len*.3)} 0 0Z" fill="${col}"/>`}
function blossom(x,y,r,col,center){let s=`<g transform="translate(${f(x)} ${f(y)})">`;for(let i=0;i<5;i++){const a=i*72*D2R;s+=`<circle cx="${f(Math.cos(a)*r*.55)}" cy="${f(Math.sin(a)*r*.55)}" r="${f(r*.52)}" fill="${col}" stroke="#ffffff" stroke-opacity=".45" stroke-width="1.2"/>`}return s+`<circle r="${f(r*.28)}" fill="${center}"/></g>`}
function lotus(x,y,s,rot,P){const pet='M0 0 C-22 -18 -17 -62 0 -86 C17 -62 22 -18 0 0Z';let g=`<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)}) scale(${f3(s)})"><path d="M-30 4 Q0 -14 30 4 Q0 12 -30 4Z" fill="${P.leafDark}"/>`;
 [-62,62,-34,34].forEach(a=>g+=`<path d="${pet}" transform="rotate(${a}) scale(.85)" fill="${P.blossom2}"/>`);
 [-16,16,0].forEach(a=>g+=`<path d="${pet}" transform="rotate(${a})" fill="${P.blossom}" stroke="#ffffff" stroke-opacity=".4" stroke-width="1.5"/>`);return g+'</g>'}
function peony(x,y,r,c1,c2){let s=`<g transform="translate(${f(x)} ${f(y)})">`;for(let i=0;i<8;i++){const a=i*45*D2R;s+=`<circle cx="${f(Math.cos(a)*r*.58)}" cy="${f(Math.sin(a)*r*.58)}" r="${f(r*.45)}" fill="${c2}" stroke="#ffffff" stroke-opacity=".55" stroke-width="1.2"/>`}
 for(let i=0;i<6;i++){const a=(i*60+20)*D2R;s+=`<circle cx="${f(Math.cos(a)*r*.3)}" cy="${f(Math.sin(a)*r*.3)}" r="${f(r*.36)}" fill="${c1}" stroke="#ffffff" stroke-opacity=".45" stroke-width="1"/>`}
 return s+`<circle r="${f(r*.24)}" fill="${mix(c1,'#7a2030',.25)}"/><circle r="${f(r*.09)}" fill="#f2c94c"/></g>`}
function daisy(x,y,r){let s=`<g transform="translate(${f(x)} ${f(y)})">`;for(let i=0;i<10;i++)s+=`<ellipse cy="${f(-r*.6)}" rx="${f(r*.22)}" ry="${f(r*.55)}" fill="#ffffff" stroke="#e3dccf" stroke-width="1" transform="rotate(${i*36})"/>`;return s+`<circle r="${f(r*.3)}" fill="#f2c94c"/></g>`}

function branch(P,r,o){
 const L=o.len,a=o.ang*D2R,bend=o.bend??.25;
 const p0=[0,0],p2=[Math.cos(a)*L,Math.sin(a)*L],p1=[p2[0]/2-Math.sin(a)*L*bend,p2[1]/2+Math.cos(a)*L*bend];
 let st=`<path d="M0 0 Q${f(p1[0])} ${f(p1[1])} ${f(p2[0])} ${f(p2[1])}" stroke="${P.stem}" stroke-width="${o.w||5}" fill="none" stroke-linecap="round"/>`,lv='',fl='';
 const n=Math.max(2,Math.round(o.n||8));
 for(let i=1;i<=n;i++){
  const t=Math.min(.97,i/(n+1)+(r()-.5)*.04),[x,y]=qb(p0,p1,p2,t),[tx,ty]=qd(p0,p1,p2,t),sd=i%2?1:-1,nx=-ty*sd,ny=tx*sd;
  const tl=L*.13*(1-t*.45)*(.7+r()*.6),ex=x+(nx*.75+tx*.6)*tl,ey=y+(ny*.75+ty*.6)*tl;
  st+=`<path d="M${f(x)} ${f(y)} Q${f(x+nx*tl*.6)} ${f(y+ny*tl*.6)} ${f(ex)} ${f(ey)}" stroke="${P.stem}" stroke-width="2.5" fill="none"/>`;
  const ang=Math.atan2(ny*.8+ty*.4,nx*.8+tx*.4)/D2R;
  lv+=leaf(x+nx*tl*.3,y+ny*tl*.3,ang+(r()-.5)*30,tl*(.55+r()*.3),r()<.5?P.leaf:P.leafDark);
  if(r()<.5)lv+=leaf(x,y,ang-sd*60+(r()-.5)*20,tl*.5,P.leaf);
  const roll=r();
  if(roll<.65)fl+=blossom(ex,ey,(o.fr||11)*(.8+r()*.6),r()<.55?P.blossom:P.blossom2,P.gold);
  else if(roll<.85)fl+=`<circle cx="${f(ex)}" cy="${f(ey)}" r="${f(4+r()*3)}" fill="${P.blossom2}"/>`;
 }
 const [ex,ey]=qd(p0,p1,p2,1),endAng=Math.atan2(ey,ex)/D2R;
 fl+=o.lotus?lotus(p2[0],p2[1],o.lotusS||.9,endAng+90,P):blossom(p2[0],p2[1],(o.fr||11)*1.5,P.blossom,P.gold);
 return st+lv+fl;
}
function taper(p0,p1,p2,w0,w1,col){let s='',prev=p0;const N=14;for(let i=1;i<=N;i++){const t=i/N,p=qb(p0,p1,p2,t),w=w0+(w1-w0)*t;s+=`<path d="M${f(prev[0])} ${f(prev[1])} L${f(p[0])} ${f(p[1])}" stroke="${col}" stroke-width="${f(w)}" stroke-linecap="round"/>`;prev=p}return s}
function robin(P){const b=P.birdBack,d=mix(P.birdBack,'#000000',.3);return `<path d="M-24 -22 L-58 -10 L-52 -2 L-22 -14Z" fill="${d}"/><path d="M-4 -6 L-6 2 M8 -6 L8 2" stroke="#6b5a48" stroke-width="2.5"/><ellipse cy="-22" rx="30" ry="18" fill="${b}"/><ellipse cx="13" cy="-17" rx="18" ry="12" fill="${P.birdBreast}"/><path d="M-20 -26 Q0 -40 16 -28 Q2 -18 -22 -18Z" fill="${d}"/><circle cx="23" cy="-36" r="13" fill="${b}"/><circle cx="29" cy="-32" r="7" fill="${P.birdBreast}"/><circle cx="26" cy="-39" r="2.3" fill="#1d1d1d"/><path d="M35 -38 L46 -35 L35 -32Z" fill="#3a2f28"/>`}
function chinoBranch(P,r,o){
 const L=o.len,a=o.ang*D2R,bend=o.bend??.2,W0=o.w||16;
 const p0=[0,0],p2=[Math.cos(a)*L,Math.sin(a)*L],p1=[p2[0]/2-Math.sin(a)*L*bend,p2[1]/2+Math.cos(a)*L*bend];
 let br=taper(p0,p1,p2,W0,3,P.bark),lv='',fl='',bd='';
 function cluster(p,k=1){const n=3+Math.floor(r()*4);
  for(let j=0;j<n;j++)lv+=leaf(p[0]+(r()-.5)*44,p[1]+(r()-.5)*44,r()*360,(30+r()*22)*k,r()<.5?P.leaf:P.leafDark);
  const fls=1+(r()<.6?1:0)+(r()<.3?1:0);
  for(let j=0;j<fls;j++){const roll=r(),x=p[0]+(r()-.5)*46,y=p[1]+(r()-.5)*46;
   if(roll<.5)fl+=peony(x,y,(o.fr||32)*(.7+r()*.5)*k,P.blossom,P.blossom2);
   else if(roll<.8)fl+=blossom(x,y,(13+r()*6)*k,'#ffffff',P.gold);
   else for(let q=0;q<5;q++)fl+=`<circle cx="${f(x+(r()-.5)*30)}" cy="${f(y+(r()-.5)*30)}" r="4" fill="${P.berry}"/>`;}}
 const subs=Math.max(2,Math.round(o.subs||4));
 for(let i=0;i<subs;i++){const t=.25+.65*i/Math.max(1,subs-1)+(r()-.5)*.06,q=qb(p0,p1,p2,t),[tx,ty]=qd(p0,p1,p2,t),sd=i%2?1:-1;
  const sl=L*(.22+r()*.18)*(1-t*.3),ang2=Math.atan2(ty,tx)+sd*(.5+r()*.4),e=[q[0]+Math.cos(ang2)*sl,q[1]+Math.sin(ang2)*sl];
  const m=[(q[0]+e[0])/2-Math.sin(ang2)*sl*.15*sd,(q[1]+e[1])/2+Math.cos(ang2)*sl*.15*sd];
  br+=taper(q,m,e,W0*.45*(1-t*.4),2,P.bark);
  for(let u=.3;u<=1.01;u+=.2)cluster(qb(q,m,e,u),.9);}
 for(let t=.12;t<=1.01;t+=.075)cluster(qb(p0,p1,p2,t));
 (o.birds||[]).forEach(bt=>{const q=qb(p0,p1,p2,bt);bd+=G(q[0],q[1]-W0*.35*(1-bt),.95,r()<.5,robin(P))});
 return br+lv+fl+bd;
}
function dome(P,o={}){
 const fill=o.fill||P.ivory,sh=o.shade||P.ivoryShade,gold=o.gold||P.gold,st=`stroke="${sh}" stroke-width="3"`;
 let s=`<rect x="-165" y="-48" width="330" height="18" fill="${fill}" ${st}/><rect x="-150" y="-30" width="300" height="30" fill="${fill}" ${st}/>`;
 s+=`<path d="M-130 -48 V-205 H130 V-48 Z" fill="${o.inner||P.innerShade}" opacity=".6"/>`;
 const cols=[-130,-45,45,130];
 for(let i=0;i<3;i++){const a=cols[i]+9,b=cols[i+1]-9,m=(a+b)/2;s+=`<path d="M${a} -205 L${a} -150 Q${a} -180 ${m} -188 Q${b} -180 ${b} -150 L${b} -205Z" fill="${fill}" ${st}/>`}
 cols.forEach(x=>{s+=`<rect x="${x-9}" y="-205" width="18" height="157" fill="${fill}" ${st}/><rect x="${x-14}" y="-60" width="28" height="12" fill="${fill}" ${st}/><rect x="${x-14}" y="-213" width="28" height="10" fill="${fill}" ${st}/>`});
 s+=`<path d="M-180 -213 L180 -213 L160 -240 L-160 -240Z" fill="${fill}" ${st}/><rect x="-150" y="-262" width="300" height="22" fill="${fill}" ${st}/>`;
 for(let x=-138;x<=138;x+=23)s+=`<circle cx="${x}" cy="-251" r="5" fill="${gold}"/>`;
 s+=`<rect x="-140" y="-275" width="280" height="13" fill="${fill}" ${st}/>`;
 s+=`<path d="M-132 -275 C-178 -340 -100 -415 -18 -438 Q0 -446 18 -438 C100 -415 178 -340 132 -275Z" fill="${fill}" ${st}/>`;
 for(let i=-4;i<=4;i++){const x0=i*30;s+=i===0?`<path d="M0 -275 L0 -442" ${st} fill="none"/>`:`<path d="M${x0} -275 Q${f(x0*1.25)} -380 0 -442" fill="none" stroke="${sh}" stroke-width="2"/>`}
 s+=`<path d="M0 -442 C100 -415 178 -340 132 -275 L0 -275Z" fill="${sh}" opacity=".18"/>`;
 s+=`<path d="M-14 -440 Q0 -462 14 -440Z" fill="${gold}"/><path d="M-5 -455 L0 -520 L5 -455Z" fill="${gold}"/><circle cy="-470" r="6" fill="${gold}"/>`;
 return s;
}
function domeOnly(col,sh,gold){return `<rect x="-120" y="-24" width="240" height="24" fill="${col}" stroke="${sh}" stroke-width="3"/><path d="M-115 -24 C-160 -90 -90 -160 -14 -184 Q0 -192 14 -184 C90 -160 160 -90 115 -24Z" fill="${col}" stroke="${sh}" stroke-width="3"/><path d="M0 -188 C90 -160 160 -90 115 -24 L0 -24Z" fill="${sh}" opacity=".22"/><path d="M-6 -186 L0 -240 L6 -186Z" fill="${gold}"/><circle cy="-200" r="7" fill="${gold}"/>`}
function archWin(x,y,w,h,col,sh){const a=x,b=x+w,m=x+w/2;return `<path d="M${f(a)} ${f(y+h)} V${f(y+h*.4)} Q${f(a)} ${f(y+h*.08)} ${f(m)} ${f(y)} Q${f(b)} ${f(y+h*.08)} ${f(b)} ${f(y+h*.4)} V${f(y+h)}Z" fill="${col}" stroke="${sh}" stroke-width="2"/>`}
function palace(P){
 const c=P.palace,sh=P.palaceShade,wn=P.palaceWin,g=P.gold;let s='';
 // side towers
 [-300,300].forEach(x=>{s+=`<rect x="${x-22}" y="-330" width="44" height="300" fill="${c}" stroke="${sh}" stroke-width="3"/>`+G(x,-330,.22,false,domeOnly(c,sh,g))+archWin(x-10,-300,20,40,wn,sh)+archWin(x-10,-200,20,40,wn,sh)});
 // wings
 [-235,235].forEach(x=>{s+=`<rect x="${x-70}" y="-190" width="140" height="160" fill="${c}" stroke="${sh}" stroke-width="3"/><rect x="${x-78}" y="-202" width="156" height="14" fill="${c}" stroke="${sh}" stroke-width="3"/>`+G(x,-202,.42,false,domeOnly(c,sh,g));
  for(let i=0;i<3;i++)s+=archWin(x-58+i*42,-150,32,90,wn,sh);});
 // main block
 s+=`<rect x="-165" y="-300" width="330" height="270" fill="${c}" stroke="${sh}" stroke-width="3"/><rect x="-178" y="-315" width="356" height="18" fill="${c}" stroke="${sh}" stroke-width="3"/>`;
 s+=archWin(-55,-250,110,220,wn,sh);
 for(const x of[-140,95])s+=archWin(x,-230,45,90,wn,sh)+archWin(x,-120,45,80,wn,sh);
 s+=G(0,-315,.95,false,domeOnly(c,sh,g));
 [-150,150].forEach(x=>s+=G(x,-315,.2,false,domeOnly(c,sh,g)));
 s+=`<rect x="-330" y="-30" width="660" height="30" fill="${c}" stroke="${sh}" stroke-width="3"/>`;
 return s;
}
function peacock(P){
 let s=`<path d="M-5 -100 C-120 -118 -300 -92 -445 -6 C-410 8 -360 6 -330 0 C-230 -22 -110 -48 0 -62Z" fill="${P.pcGreen}"/>`,sh='',ey='';
 for(let i=0;i<13;i++){const t=i/12,cx=-55-t*370,cy=-84+t*76,sp=28-t*12,sc=1-t*.4;(i%2?[-1,0,1]:[-.5,.5]).forEach(o=>{const ex=cx,yy=cy+o*sp;
  sh+=`<path d="M-10 -80 Q${f(ex*.5)} ${f(yy-6)} ${f(ex)} ${f(yy)}" stroke="${P.pcTeal}" stroke-width="1.4" fill="none" opacity=".5"/>`;
  ey+=`<g transform="translate(${f(ex)} ${f(yy)}) rotate(${f(-8+t*20)}) scale(${f3(sc)})"><ellipse rx="15" ry="10" fill="${P.pcGold}"/><ellipse rx="10" ry="7" fill="${P.pcTeal}"/><ellipse cx="1" rx="5.5" ry="4.2" fill="${P.pcBlue}"/><circle cx="2" r="1.8" fill="#10203f"/></g>`})}
 s+=sh+ey;
 s+=`<path d="M-38 -72 C-62 -100 -40 -152 2 -160 C34 -164 48 -136 42 -110 C36 -84 10 -66 -38 -72Z" fill="${P.pcBlue}"/>`;
 s+=`<path d="M-40 -84 C-34 -122 -2 -140 26 -124 C10 -102 -12 -88 -40 -84Z" fill="${P.pcWing}"/><path d="M-30 -92 L10 -122 M-24 -86 L18 -114 M-34 -100 L0 -128" stroke="${mix(P.pcWing,'#000000',.3)}" stroke-width="1.5" fill="none"/>`;
 s+=`<path d="M14 -142 C20 -182 30 -218 44 -238 L64 -233 C54 -206 46 -170 42 -118Z" fill="${P.pcBlue}"/><circle cx="55" cy="-240" r="14" fill="${P.pcBlue}"/><path d="M48 -244 Q58 -250 66 -242" stroke="#ffffff" stroke-width="3" fill="none"/><circle cx="59" cy="-243" r="2.6" fill="#111111"/><path d="M66 -244 L86 -238 L66 -232Z" fill="#d9ccb0"/>`;
 [[40,-280],[50,-284],[60,-281]].forEach(([x,y])=>{s+=`<path d="M53 -252 L${x} ${y}" stroke="${P.pcBlue}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="4.5" fill="${P.pcTeal}"/>`});
 s+=`<path d="M-8 -68 L-12 0 M10 -68 L14 0 M-24 0 H0 M2 0 H26" stroke="#8b7a64" stroke-width="4" stroke-linecap="round" fill="none"/>`;
 return s;
}
function palm(P,r,o={}){
 const h=o.h||520,lean=o.lean??30,top=[lean,-h],c1=[lean*.15,-h*.5];
 const trunk=o.color||P.trunk,tdk=o.color||P.trunkDark,lf=o.color||P.leaf,lfd=o.color||P.leafDark;
 let s=`<path d="M0 0 Q${f(c1[0])} ${f(c1[1])} ${f(top[0])} ${f(top[1])}" stroke="${trunk}" stroke-width="26" fill="none" stroke-linecap="round"/>`;
 if(!o.color)for(let i=1;i<16;i++){const[x,y]=qb([0,0],c1,top,i/16);s+=`<path d="M${f(x-12)} ${f(y)} q12 7 24 0" stroke="${tdk}" stroke-width="3" fill="none"/>`}
 const n=o.fronds||10;
 for(let i=0;i<n;i++){
  const ang=-185+(i+.5)*(190/n)+(r()-.5)*12,a=ang*D2R,L=(o.len||250)*(.8+r()*.35);
  const p0=top,p1=[top[0]+Math.cos(a)*L*.6,top[1]+Math.sin(a)*L*.6-20],p2=[top[0]+Math.cos(a)*L,top[1]+Math.sin(a)*L+L*.5];
  s+=`<path d="M${f(p0[0])} ${f(p0[1])} Q${f(p1[0])} ${f(p1[1])} ${f(p2[0])} ${f(p2[1])}" stroke="${lfd}" stroke-width="4" fill="none"/>`;
  for(let t=.06;t<=1;t+=.04){const[x,y]=qb(p0,p1,p2,t),[tx,ty]=qd(p0,p1,p2,t),ll=Math.min(1,t/.15)*(1-t*.65)*62;
   for(const sd of[1,-1]){const nx=-ty*sd,ny=tx*sd;s+=`<path d="M${f(x)} ${f(y)} L${f(x+(tx*.5+nx)*ll)} ${f(y+(ty*.5+ny)*ll+ll*.35)}" stroke="${sd>0?lf:lfd}" stroke-width="4.5" stroke-linecap="round"/>`}}
 }
 return s+`<circle cx="${f(top[0])}" cy="${f(top[1]+6)}" r="16" fill="${tdk}"/>`;
}
function shrub(P,r,w=170,h=120){let s='';for(let i=0;i<16;i++)s+=`<circle cx="${f((r()-.5)*w)}" cy="${f(-(r()*h*.75)-12)}" r="${f(18+r()*24)}" fill="${i%3?P.leafDark:P.leaf}"/>`;
 for(let i=0;i<10;i++)s+=`<circle cx="${f((r()-.5)*w*.9)}" cy="${f(-(r()*h*.8)-10)}" r="${f(5+r()*7)}" fill="${P.leafLight}" opacity=".8"/>`;
 for(let i=0;i<7;i++)s+=`<circle cx="${f((r()-.5)*w*.9)}" cy="${f(-(r()*h*.8)-10)}" r="4" fill="${r()<.5?P.blossom:P.blossom2}"/>`;return s}
function tree(P,r){return `<rect x="-9" y="-170" width="18" height="170" fill="${P.trunk}"/>`+G(0,-140,1.5,false,shrub(P,r,150,170))}
function garden(c,y,n){const{W,P,r,S,D}=c;let s='';const k=Math.max(2,Math.round(n*Math.min(D,1.3)));for(let i=0;i<k;i++)s+=G(W*(i+.5)/k+(r()-.5)*W*.06,y+r()*10,S*(.75+r()*.5),false,shrub(P,r));return s}
function plants(c,y,n){const{W,H,P,r,S,D}=c;let s='';const k=Math.max(1,Math.round(n*D));for(let i=0;i<k;i++)s+=G(W*(i+.5)/k+(r()-.5)*W*.08,y,S*.8,false,branch(P,r,{len:Math.min(H,2286)*(.05+r()*.05),ang:-90+(r()-.5)*50,bend:(r()-.5)*.5,n:3,fr:9}));return s}
function meadow(c,y,h,n){const{W,P,r,S}=c;let g='',fl='';
 for(let i=0;i<n*3;i++){const x=r()*W,hh=h*(.3+r()*.5);g+=`<path d="M${f(x)} ${f(y+20)} q${f((r()-.5)*20)} ${f(-hh*.5)} ${f((r()-.5)*30)} ${f(-hh)}" stroke="${r()<.5?P.leaf:P.leafDark}" stroke-width="3" fill="none"/>`}
 for(let i=0;i<n;i++){const x=r()*W,hh=h*(.5+r()*.6),tx=x+(r()-.5)*40,ty=y-hh,k=r();
  g+=`<path d="M${f(x)} ${f(y+20)} Q${f(x)} ${f(y-hh*.5)} ${f(tx)} ${f(ty)}" stroke="${P.leafDark}" stroke-width="2.5" fill="none"/>`;
  if(k<.35)fl+=daisy(tx,ty,(12+r()*8)*S);
  else if(k<.7)fl+=blossom(tx,ty,(9+r()*6)*S,WILD[Math.floor(r()*WILD.length)],'#f2c94c');
  else for(let j=0;j<6;j++)fl+=`<ellipse cx="${f(tx)}" cy="${f(ty+j*9)}" rx="5" ry="7" fill="${P.lavender}"/>`;}
 return g+fl}
function bougain(c,cx,cy,rx,ry,count){const{P,r}=c;let lv='',pt='';const pet='M0 0 C-9 -5 -10 -17 0 -20 C10 -17 9 -5 0 0Z',cols=[P.bougain,P.bougainDark,P.bougainLight];
 for(let i=0;i<Math.round(count);i++){const a=r()*Math.PI*2,rr=Math.pow(r(),.6),x=cx+Math.cos(a)*rx*rr,y=cy+Math.sin(a)*ry*rr;
  if(r()<.4)lv+=leaf(x+(r()-.5)*20,y+(r()-.5)*20,r()*360,20+r()*16,r()<.5?P.leafDark:P.leaf);
  pt+=`<g transform="translate(${f(x)} ${f(y)}) rotate(${f(r()*360)}) scale(${f3(.8+r()*.7)})" fill="${cols[Math.floor(r()*3)]}"><path d="${pet}"/><path d="${pet}" transform="rotate(120)"/><path d="${pet}" transform="rotate(240)"/><circle r="2" fill="#f7ead0"/></g>`}
 return lv+pt}
function lantern(P,len,uid,glass){const b=P.bronze;return `<line x1="0" y1="-30" x2="0" y2="${f(len)}" stroke="${b}" stroke-width="2.5"/><g transform="translate(0 ${f(len)})"><circle cy="82" r="80" fill="url(#${uid}glow)"/><circle cy="5" r="6" fill="none" stroke="${b}" stroke-width="3"/><path d="M-7 18 Q0 4 7 18Z" fill="${b}"/><path d="M-30 40 Q-24 18 0 14 Q24 18 30 40Z" fill="${b}"/><rect x="-33" y="38" width="66" height="8" rx="2" fill="${b}"/><path d="M-30 46 L-38 82 L-30 118 L30 118 L38 82 L30 46Z" fill="${glass||P.glass}" stroke="${b}" stroke-width="3"/><path d="M0 46 V118 M-17 46 L-20 82 L-17 118 M17 46 L20 82 L17 118 M-38 82 H38" stroke="${b}" stroke-width="2" fill="none"/><path d="M-12 70 Q0 56 12 70 V96 H-12Z" fill="#fff6d8" opacity=".7"/><path d="M-32 118 L32 118 L20 134 L-20 134Z" fill="${b}"/><path d="M-6 134 L0 156 L6 134Z" fill="${b}"/></g>`}
function ketupat(P,len){let s=`<line x1="0" y1="-30" x2="0" y2="${f(len)}" stroke="${P.stem}" stroke-width="2"/><g transform="translate(0 ${f(len+60)}) rotate(45)">`;const a=P.ketupat1,b=P.ketupat2,sz=84,n=4,c=sz/n;
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)s+=`<rect x="${-sz/2+i*c}" y="${-sz/2+j*c}" width="${c}" height="${c}" fill="${(i+j)%2?a:b}"/>`;
 s+=`<rect x="${-sz/2}" y="${-sz/2}" width="${sz}" height="${sz}" fill="none" stroke="${mix(a,'#000000',.3)}" stroke-width="3"/><path d="M${-sz/2} 0 H${sz/2} M0 ${-sz/2} V${sz/2}" stroke="#ffffff" stroke-opacity=".35" stroke-width="2"/></g>`;
 const by=f(len+60+sz*.707);return s+`<path d="M0 ${by} q-10 30 -26 60 l10 4 q12 -28 20 -60Z" fill="${a}"/><path d="M0 ${by} q10 30 18 66 l10 -3 q-8 -32 -24 -63Z" fill="${b}"/>`}
function crescent(r,col){const k=r*1.5;return `<path d="M0 ${-r} A${r} ${r} 0 1 0 0 ${r} A${k} ${k} 0 0 1 0 ${-r}Z" fill="${col}"/>`}
function star5(x,y,r,col){let d='';for(let i=0;i<10;i++){const a=(-90+i*36)*D2R,rr=i%2?r*.45:r;d+=(i?'L':'M')+f(x+Math.cos(a)*rr)+' '+f(y+Math.sin(a)*rr)}return `<path d="${d}Z" fill="${col}"/>`}
function twinkle(x,y,r,col){return `<path transform="translate(${f(x)} ${f(y)})" d="M0 ${f(-r)} Q0 0 ${f(r)} 0 Q0 0 0 ${f(r)} Q0 0 ${f(-r)} 0 Q0 0 0 ${f(-r)}Z" fill="${col}"/>`}
function stars(c,x,y,w,h,n,cols){const{r}=c;let s='';for(let i=0;i<Math.round(n);i++){const col=Array.isArray(cols)?cols[Math.floor(r()*cols.length)]:cols;s+=twinkle(x+r()*w,y+r()*h,8+r()*16,col)}return s}
function crane(P){const w='#ffffff',g='#b9b4ad',dk='#3d3d3d';return `<path d="M-60 6 L-150 26 M-58 2 L-148 16" stroke="#6d6a66" stroke-width="3"/><path d="M-20 -6 C-40 -70 -20 -130 30 -160 C25 -110 35 -50 15 -4Z" fill="${w}" stroke="${g}" stroke-width="2"/><path d="M30 -160 C22 -140 20 -125 22 -110 L40 -150Z" fill="${dk}" opacity=".7"/><ellipse rx="62" ry="20" transform="rotate(-8)" fill="${w}" stroke="${g}" stroke-width="2"/><path d="M-55 4 Q-75 12 -85 4 Q-70 -4 -55 -4Z" fill="${dk}"/><path d="M-5 0 C30 -40 90 -70 170 -60 C120 -40 70 -10 10 12Z" fill="${w}" stroke="${g}" stroke-width="2"/><path d="M170 -60 C150 -55 135 -50 120 -42 L150 -48Z" fill="${dk}" opacity=".7"/><path d="M50 -10 C80 -28 100 -40 128 -38" stroke="${g}" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M50 -10 C80 -28 100 -40 128 -38" stroke="${w}" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="132" cy="-38" r="9" fill="${w}" stroke="${g}" stroke-width="2"/><circle cx="131" cy="-44" r="4" fill="#d6453d"/><path d="M139 -38 L168 -32" stroke="#7a756e" stroke-width="4" stroke-linecap="round"/>`}
function birds(c,n,x,y,w,h,col){const{r}=c;let s='';for(let i=0;i<n;i++)s+=`<path transform="translate(${f(x+r()*w)} ${f(y+r()*h)}) scale(${f3(.6+r()*.8)})" d="M-18 0 Q-9 -10 0 0 Q9 -10 18 0" stroke="${col}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;return s}
function balustrade(W,y,h,P){const sh=P.ivoryShade,fi=P.ivory;let s=`<rect x="-5" y="${f(y+h)}" width="${W+10}" height="${f(h*3)}" fill="${fi}" stroke="${sh}" stroke-width="2"/>`;
 const t=y+h*.14,b=y+h*.9,hh=b-t,bw=h*.2,sp=h*.38;
 for(let x=sp/2;x<W;x+=sp)s+=`<path d="M${f(x-bw*.35)} ${f(t)} L${f(x+bw*.35)} ${f(t)} Q${f(x+bw*.2)} ${f(t+hh*.25)} ${f(x+bw*.55)} ${f(t+hh*.6)} Q${f(x+bw*.7)} ${f(t+hh*.85)} ${f(x+bw*.4)} ${f(b)} L${f(x-bw*.4)} ${f(b)} Q${f(x-bw*.7)} ${f(t+hh*.85)} ${f(x-bw*.55)} ${f(t+hh*.6)} Q${f(x-bw*.2)} ${f(t+hh*.25)} ${f(x-bw*.35)} ${f(t)}Z" fill="${fi}" stroke="${sh}" stroke-width="1.5"/>`;
 return s+`<rect x="-5" y="${f(y)}" width="${W+10}" height="${f(h*.14)}" fill="${fi}" stroke="${sh}" stroke-width="2"/><rect x="-5" y="${f(b)}" width="${W+10}" height="${f(h*.1)}" fill="${fi}" stroke="${sh}" stroke-width="2"/>`}
function cloud(c,x,y,R){return `<g transform="translate(${f(x)} ${f(y)})" fill="#ffffff" opacity=".92" filter="url(#${c.uid}b6)"><circle r="${f(R)}"/><circle cx="${f(R*.95)}" cy="${f(R*.2)}" r="${f(R*.75)}"/><circle cx="${f(-R*.95)}" cy="${f(R*.25)}" r="${f(R*.7)}"/><circle cx="${f(R*.45)}" cy="${f(-R*.45)}" r="${f(R*.7)}"/><circle cx="${f(-R*.4)}" cy="${f(-R*.3)}" r="${f(R*.62)}"/><ellipse cy="${f(R*.55)}" rx="${f(R*1.9)}" ry="${f(R*.4)}"/></g>`}
function rose(P,R){let s='';for(let i=0;i<6;i++){const a=i*60*D2R;s+=`<circle cx="${f(Math.cos(a)*R*.5)}" cy="${f(Math.sin(a)*R*.5)}" r="${f(R*.5)}" fill="${P.rose}"/>`}
 return s+`<circle r="${f(R*.55)}" fill="${mix(P.rose,'#7a2a3a',.15)}"/><path d="M${f(-R*.3)} 0 a${f(R*.3)} ${f(R*.3)} 0 1 1 ${f(R*.6)} 0 M${f(-R*.18)} 0 a${f(R*.18)} ${f(R*.15)} 0 1 0 ${f(R*.36)} 0" stroke="${mix(P.rose,'#ffffff',.5)}" stroke-width="4" fill="none"/>`+leaf(R*.7,R*.6,40,R*.9,P.leaf)+leaf(-R*.7,R*.5,140,R*.8,P.leafDark)}
function hill(c,y){const{W,H,r,uid,P}=c;let s=`<path d="M0 ${f(y)} C${W*.3} ${f(y-H*.03)} ${W*.6} ${f(y+H*.02)} ${W} ${f(y-H*.015)} V${H} H0Z" fill="url(#${uid}gr)"/>`;for(let i=0;i<50;i++){const x=f(r()*W),yy=f(y+H*.02+r()*(H-y));s+=`<path d="M${x} ${yy} l-4 -12 M${x} ${yy} l4 -11 M${x} ${yy} l0 -14" stroke="${P.leafDark}" stroke-width="2" opacity=".35"/>`}return s}
function jaliRect(c,op){return `<rect width="${c.W}" height="${c.H}" fill="url(#${c.uid}jali)" opacity="${op}"/>`}
function archRow(x,y,w,h,n,P){let s=`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="${P.ivory}" opacity=".55" stroke="${P.ivoryShade}" stroke-width="3"/>`;const cw=w/n;
 for(let i=0;i<n;i++){const a=x+cw*i+cw*.14,b=x+cw*(i+1)-cw*.14;s+=archWin(a,y+h*.1,b-a,h*.8,P.innerShade,P.ivoryShade).replace('fill=','opacity=".75" fill=');
  for(let k=1;k<4;k++){const yy=y+h*.42+(h*.48)*k/4;s+=`<line x1="${f(a)}" x2="${f(b)}" y1="${f(yy)}" y2="${f(yy)}" stroke="${P.ivoryShade}" stroke-width="1.5" opacity=".7"/>`}}
 return s+`<rect x="${f(x-8)}" y="${f(y-10)}" width="${f(w+16)}" height="12" fill="${P.ivory}" stroke="${P.ivoryShade}" stroke-width="2"/>`}
/* cusped (scalloped) arch opening path */
function cuspArch(x0,x1,yt,ya,yb,N=6){const cx=(x0+x1)/2;let d=`M${f(x0)} ${f(yb)} L${f(x0)} ${f(ya)}`;
 const seg=(A,B,C)=>{for(let i=1;i<=N;i++){const p=qb(A,B,C,i/N),pr=qb(A,B,C,(i-1)/N),rr=Math.hypot(p[0]-pr[0],p[1]-pr[1])*.62;d+=` A${f(rr)} ${f(rr)} 0 0 1 ${f(p[0])} ${f(p[1])}`}};
 seg([x0,ya],[x0,yt+(ya-yt)*.15],[cx,yt]);seg([cx,yt],[x1,yt+(ya-yt)*.15],[x1,ya]);return d+` L${f(x1)} ${f(yb)}Z`}
function archFrame(W,H,P,o){const m=W*(o.m||.09),cx=W/2,yt=H*(o.top||.1),d=cuspArch(m,W-m,yt,H*(o.spring||.3),H-m);
 return `<path d="M0 0H${W}V${H}H0Z ${d}" fill="${o.fill}" fill-rule="evenodd"/><path d="${d}" fill="none" stroke="${P.gold}" stroke-width="5"/><path d="${d}" fill="none" stroke="${P.gold}" stroke-width="1.5" opacity=".8" transform="translate(${cx} ${f(H/2)}) scale(1.025) translate(${-cx} ${f(-H/2)})"/><rect x="${f(m*.35)}" y="${f(m*.35)}" width="${f(W-m*.7)}" height="${f(H-m*.7)}" fill="none" stroke="${P.gold}" stroke-width="3"/><path d="M${cx-10} ${f(yt)} L${cx} ${f(yt-40)} L${cx+10} ${f(yt)}Z" fill="${P.gold}"/><circle cx="${cx}" cy="${f(yt-22)}" r="7" fill="${P.gold}"/>`}
/* vine border + mihrab panel + medallion band (Islamic green) */
function vineBorder(c,m){const{W,H,P,r}=c;const inset=m/2;let pts=[];const per=[[inset,inset],[W-inset,inset],[W-inset,H-inset],[inset,H-inset],[inset,inset]];
 let idx=0;for(let s=0;s<4;s++){const[a,b]=[per[s],per[s+1]];const len=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.round(len/6);const tx=(b[0]-a[0])/len,ty=(b[1]-a[1])/len;
  for(let i=0;i<n;i++){const u=i/n*len,off=Math.sin(idx*6/38)*m*.22;pts.push([a[0]+tx*u-ty*off,a[1]+ty*u+tx*off,tx,ty,idx]);idx++}}
 let d='M'+pts.map(p=>f(p[0])+' '+f(p[1])).join(' L')+'Z',lv='',fl='';const cols=[P.band,'#f08a4b','#ffffff'];
 pts.forEach((p,i)=>{if(i%7===0){const sd=(i/7)%2?1:-1,ang=Math.atan2(p[3],p[2])/D2R+sd*55;lv+=leaf(p[0],p[1],ang,m*.32,P.vine)}
  if(i%21===10)fl+=blossom(p[0],p[1],m*.17,cols[Math.floor(i/21)%3],'#f2c94c')});
 return `<path d="${d}" stroke="${P.vine}" stroke-width="3" fill="none"/>`+lv+fl}
function mihrabPath(x0,x1,yt,ya,yb){const cx=(x0+x1)/2,w=x1-x0;return `M${f(x0)} ${f(yb)} V${f(ya)} C${f(x0)} ${f(ya-(ya-yt)*.55)} ${f(cx-w*.1)} ${f(yt+(ya-yt)*.3)} ${f(cx)} ${f(yt)} C${f(cx+w*.1)} ${f(yt+(ya-yt)*.3)} ${f(x1)} ${f(ya-(ya-yt)*.55)} ${f(x1)} ${f(ya)} V${f(yb)}Z`}
function medallion(P){return `<path d="M0 -44 C28 -22 28 22 0 44 C-28 22 -28 -22 0 -44Z" fill="${P.medal}" stroke="${P.border}" stroke-width="3"/><path d="M0 -30 C18 -15 18 15 0 30 C-18 15 -18 -15 0 -30Z" fill="${P.band}"/>`+blossom(0,0,10,'#ffffff',P.border)}
function medalBand(c,y){const{W,H,P}=c;let s=`<rect x="0" y="${f(y)}" width="${W}" height="${f(H-y)}" fill="${P.band}"/>`;for(let x=0;x<=W;x+=36)s+=`<circle cx="${x}" cy="${f(y)}" r="18" fill="${P.band}"/>`;
 const n=5,cy=y+Math.min(90,(H-y)*.45);for(let i=0;i<n;i++)s+=G(W*(i+.5)/n,cy,1,false,medallion(P));
 s+=`<rect x="0" y="${f(y+Math.min(180,(H-y)*.82))}" width="${W}" height="6" fill="${P.border}" opacity=".5"/>`;return s}
function sprig(P,r){return branch(P,r,{len:150,ang:-60,bend:.2,n:5,fr:9})}

/* ================= templates (18) ================= */
const CATS=[['flower','🌸 Flower'],['garden','🌿 Garden'],['islamic','🕌 Islamic']];
const TIERS={basic:'Basic',premium:'Premium',sultan:'Sultan'};
const TPL=[
/* ---------- FLOWER ---------- */
{id:'F1',cat:'flower',tier:'basic',name:'Blush Sakura',pal:{bg1:'#f9e6e2',bg2:'#f3d7d2',text:'#6a4a42',accent:'#b04a64',blossom:'#f0a3b4',blossom2:'#f9d3da'},tex:.3,txt:{y:.6},
 build(c){const{W,H,P,r,S,D}=c;return[
 {k:'flower',svg:G(-20,H*.12,S,false,chinoBranch(P,r,{len:W*1.0,ang:-8,bend:.12,subs:4*D,w:18,birds:[.55]}))}]}},
{id:'F2',cat:'flower',tier:'basic',name:'Sage Wildflower',pal:{bg1:'#f0f3e8',bg2:'#dfe8d3',text:'#3f5040',accent:'#6f8a4e',leaf:'#8fb07f',leafDark:'#5d8058'},tex:.25,txt:{y:.42},
 build(c){const{W,H,P,r,S,D}=c;return[
 {k:'flower',svg:meadow(c,H*.97,Math.min(H*.22,440)*S,Math.round(48*D))},
 {k:'bird',svg:birds(c,3,W*.6,H*.08,W*.3,H*.06,P.leafDark)}]}},
{id:'F3',cat:'flower',tier:'premium',name:'Chinoiserie Birds',pal:{bg1:'#f8e3df',bg2:'#f1d2cc',text:'#6a4a42',accent:'#b04a64',blossom:'#ee9fb1',blossom2:'#f8d0d8'},tex:.3,txt:{y:.47,backdrop:'none'},
 build(c){const{W,H,P,r,S,D}=c;return[
 {k:'flower',svg:G(-30,H*.1,S,false,chinoBranch(P,r,{len:W*.95,ang:-6,bend:.15,subs:4*D,w:20,birds:[.4,.78]}))+G(W+30,H*.82,S,true,chinoBranch(P,r,{len:W*.9,ang:-14,bend:-.12,subs:4*D,w:20,birds:[.6]}))},
 {k:'garden',svg:stars(c,0,0,W,H,10*D,'#ffffff')}]}},
{id:'F4',cat:'flower',tier:'premium',name:'Bougainvillea Lentera',pal:{bg1:'#e3d3b3',bg2:'#cdb690',jali:'#a58d63',text:'#56392a',accent:'#9c1d4f',ivory:'#efe4cc',ivoryShade:'#b9a57f',innerShade:'#b9a37c'},txt:{y:.66,backdrop:'card'},
 build(c){const{W,H,P,r,S,D,uid}=c;let bg='';
 for(let i=0;i<=6;i++)bg+=bougain(c,W*i/6,H*(.015+r()*.03),W*.14,H*.045,60*D);
 bg+=bougain(c,W*.04,H*.11,W*.07,H*.05,30*D);
 for(let j=0;j<6;j++)bg+=bougain(c,W*(.94+r()*.05),H*(.26+j*.085),W*.09,H*.05,45*D);
 bg+=bougain(c,W*.05,H*.96,W*.15,H*.06,75*D)+bougain(c,W*.84,H*.975,W*.18,H*.05,75*D);
 return[{k:'jali',svg:jaliRect(c,.35)},{k:'arch',svg:archRow(W*.06,H*.3,W*.66,H*.2,4,P)},
 {k:'lantern',svg:[[.2,.15],[.38,.26],[.58,.19],[.75,.12]].map(([x,l])=>G(W*x,0,1.05*S,false,lantern(P,H*l/(1.05*S),uid))).join('')},{k:'bougain',svg:bg}]}},
{id:'F5',cat:'flower',tier:'sultan',name:'Vintage Rose Merak',pal:{bg1:'#f6f1e2',bg2:'#ebe4cd',rose:'#e8adb9',text:'#5d4b3a',accent:'#a45168'},tex:.55,txt:{y:.52,x:.6},
 build(c){const{W,H,P,r,S,D,uid}=c;let ro='';for(let i=0;i<Math.round(14*D);i++)ro+=G(W*(.25+r()*.8),H*r(),.6+r()*.9,false,rose(P,60));
 return[{k:'rose',svg:`<g opacity=".3" filter="url(#${uid}b2)">${ro}</g>`},
 {k:'dome',svg:G(W*.12,H*.115,.62*S,false,dome(P))},
 {k:'flower',svg:G(-10,H*.03,.8*S,false,branch(P,r,{len:W*.32,ang:35,bend:.2,n:6*D}))+G(-10,H*.31,.8*S,false,branch(P,r,{len:W*.22,ang:-15,bend:-.2,n:5*D}))+G(-10,H*.46,.8*S,false,branch(P,r,{len:W*.2,ang:12,bend:.2,n:4*D}))},
 {k:'peacock',svg:G(W*.13,H*.27,.7*S,false,peacock(P))+G(W*.2,H*.41,.7*S,false,peacock(P))},
 {k:'dome',svg:G(W*.12,H*.85,.75*S,false,dome(P))+G(W*.33,H*1.0,.8*S,false,dome(P))},
 {k:'palm',svg:G(W*.6,H*1.0,1.0*S,false,palm(P,r,{lean:-20}))},
 {k:'flower',svg:G(W+10,H*.9,.9*S,true,branch(P,r,{len:W*.32,ang:-30,bend:.2,n:6*D}))+G(W*.02,H*.72,.8*S,false,branch(P,r,{len:W*.25,ang:-45,bend:.2,n:5*D}))}]}},
{id:'F6',cat:'flower',tier:'sultan',name:'Merak Berpasangan',pal:{bg1:'#fdf8ef',bg2:'#f3e9d7',frame:'#f5e1dc',text:'#5b4636',accent:'#a5506c'},txt:{y:.44},
 build(c){const{W,H,P,r,S,D}=c;return[
 {k:'frame',svg:archFrame(W,H,P,{fill:P.frame,m:.07,spring:.27,top:.09})},
 {k:'moon',svg:G(W*.5,H*.2,.8*S,false,`<g transform="rotate(-30)">${crescent(55,P.gold)}</g>`)},
 {k:'flower',svg:G(W*.12,H*.93,S,false,branch(P,r,{len:Math.min(H*.42,700),ang:-82,bend:.12,n:10*D,lotus:true}))+G(W*.88,H*.93,S,true,branch(P,r,{len:Math.min(H*.42,700),ang:-82,bend:.12,n:10*D,lotus:true}))},
 {k:'garden',svg:garden(c,H*.935,6)},
 {k:'peacock',svg:G(W*.38,H*.93,.7*S,false,peacock(P))+G(W*.62,H*.93,.7*S,true,peacock(P))}]}},
/* ---------- GARDEN ---------- */
{id:'G1',cat:'garden',tier:'basic',name:'Palm Breeze',pal:{bg1:'#fdf4e6',bg2:'#f8e1c9',text:'#5b4130',accent:'#c0663f',ivory:'#fbefe0',ivoryShade:'#e0bf9e',innerShade:'#f3dcc3'},tex:.2,txt:{y:.4},
 build(c){const{W,H,P,r,S,D}=c;return[
 {k:'sun',svg:`<circle cx="${W*.5}" cy="${f(H*.75)}" r="${W*.3}" fill="url(#${c.uid}sun)"/>`},
 {k:'bird',svg:birds(c,5,W*.15,H*.06,W*.6,H*.1,'#c0663f')},
 {k:'dome',svg:G(W*.5,H*.96,.7*S,false,dome(P))},
 {k:'palm',svg:G(W*.12,H*1.0,S,false,palm(P,r,{lean:50}))+G(W*.9,H*1.0,.85*S,false,palm(P,r,{lean:-40}))}]}},
{id:'G2',cat:'garden',tier:'basic',name:'Bukit Hijau',pal:{bg1:'#cfe6f4',bg2:'#f3f8fb',text:'#3d4b3c',accent:'#4f7d4a'},tex:.12,txt:{y:.34},
 build(c){const{W,H,P,r,S}=c;return[
 {k:'cloud',svg:cloud(c,W*.25,H*.09,W*.09)+cloud(c,W*.75,H*.15,W*.11)},
 {k:'ground',svg:hill(c,H*.72)},
 {k:'dome',svg:G(W*.5,H*.8,.65*S,false,dome(P))},
 {k:'tree',svg:G(W*.17,H*.86,S,false,tree(P,r))+G(W*.84,H*.84,.85*S,false,tree(P,r))},
 {k:'garden',svg:garden(c,H*.99,5)}]}},
{id:'G3',cat:'garden',tier:'premium',name:'Taman Merak Blush',pal:{bg1:'#fcede5',bg2:'#f5dace',text:'#6b4a3a',accent:'#b4486e'},txt:{y:.42},
 build(c){const{W,H,P,r,S,D}=c;return[
 {k:'bird',svg:G(W*.8,H*.12,.75*S,true,crane(P))},
 {k:'flower',svg:G(-10,H*.34,S,false,branch(P,r,{len:W*.46,ang:-30,bend:-.2,n:9*D,lotus:true}))+G(-10,H*.43,S,false,branch(P,r,{len:W*.26,ang:10,bend:.25,n:5*D}))},
 {k:'dome',svg:G(W*.87,H*.86,1.05*S,false,dome(P))+G(W*.07,H*.89,.8*S,false,dome(P))},
 {k:'palm',svg:G(W*.72,H*.92,.95*S,false,palm(P,r,{lean:-40}))},
 {k:'flower',svg:plants(c,H*.94,6)},{k:'garden',svg:garden(c,H*.945,7)},
 {k:'rail',svg:balustrade(W,H*.935,H*.045,P)},
 {k:'peacock',svg:G(W*.48,H*.985,.85*S,true,peacock(P))}]}},
{id:'G4',cat:'garden',tier:'premium',name:'Lavender Bangau',pal:{bg1:'#f4effb',bg2:'#e2d7f0',blossom:'#d77fae',blossom2:'#f7dcea',leaf:'#8fae94',leafDark:'#62836c',text:'#4b3c5e',accent:'#8e4a8a',ivory:'#fcfaff',ivoryShade:'#c8bcda',innerShade:'#e6ddf1',gold:'#b99a5a'},txt:{y:.45},
 build(c){const{W,H,P,r,S,D}=c;return[
 {k:'bird',svg:G(W*.72,H*.1,.6*S,true,crane(P))+G(W*.5,H*.2,.42*S,true,crane(P))+G(W*.3,H*.12,.48*S,true,crane(P))},
 {k:'flower',svg:G(W+10,H*.02,S,true,branch(P,r,{len:W*.5,ang:55,bend:-.25,n:9*D,lotus:true}))+G(W+10,H*.18,S,true,branch(P,r,{len:W*.28,ang:15,bend:.2,n:5*D}))},
 {k:'dome',svg:G(W*.2,H*.89,.85*S,false,dome(P))+G(W*.8,H*.875,.95*S,false,dome(P))},
 {k:'garden',svg:garden(c,H*.94,7)+plants(c,H*.95,5)},
 {k:'rail',svg:balustrade(W,H*.94,H*.045,P)}]}},
{id:'G5',cat:'garden',tier:'sultan',name:'Langit Istana',pal:{bg1:'#9ec7e9',bg2:'#eef5f9',text:'#3d4b5b',accent:'#a3486a'},tex:.12,txt:{y:.38},
 build(c){const{W,H,P,r,S,D}=c;return[
 {k:'cloud',svg:cloud(c,W*.28,H*.1,W*.1)+cloud(c,W*.74,H*.18,W*.13)+cloud(c,W*.5,H*.3,W*.08)},
 {k:'rail',svg:balustrade(W,H*.6,H*.035,P)},{k:'ground',svg:hill(c,H*.655)},
 {k:'tree',svg:G(W*.94,H*.7,S,false,tree(P,r))+G(W*.05,H*.68,.8*S,false,tree(P,r))},
 {k:'dome',svg:G(W*.18,H*.77,.72*S,false,dome(P))+G(W*.82,H*.755,.9*S,false,dome(P))},
 {k:'flower',svg:G(-10,H*.01,S,false,branch(P,r,{len:W*.42,ang:52,bend:-.3,n:8*D}))+G(-10,H*.13,S,false,branch(P,r,{len:W*.24,ang:18,bend:.3,n:5*D}))+G(W+10,H*.02,S,true,branch(P,r,{len:W*.38,ang:62,bend:-.25,n:7*D,lotus:true}))},
 {k:'palm',svg:G(W*.08,H*.88,.7*S,false,palm(P,r,{lean:30}))},
 {k:'garden',svg:garden(c,H*.99,6)+plants(c,H*.975,5)},
 {k:'peacock',svg:G(W*.48,H*.94,.85*S,false,peacock(P))}]}},
{id:'G6',cat:'garden',tier:'sultan',name:'Terakota Senja',pal:{bg1:'#fde9d2',bg2:'#f3b593',sil:'#b9654a',text:'#5e2f22',accent:'#a8432f'},tex:.25,txt:{y:.36,fontTitle:'Dancing Script',fontBody:'Cormorant Garamond'},
 build(c){const{W,H,P,r,S,D}=c;const sil=P.sil,sil2=mix(sil,P.bg1,.45),dm=col=>({fill:col,shade:mix(col,'#000000',.12),gold:col,inner:mix(col,'#000000',.08)});
 return[{k:'sun',svg:`<circle cx="${W*.5}" cy="${f(H*.66)}" r="${W*.36}" fill="url(#${c.uid}sun)"/>`},
 {k:'moon',svg:G(W*.82,H*.1,.8*S,false,`<g transform="rotate(-25)">${crescent(50,'#fff6e6')}</g>`)+stars(c,W*.55,H*.04,W*.4,H*.12,5*D,'#fff6e6')},
 {k:'bird',svg:birds(c,Math.round(7*D),W*.15,H*.12,W*.5,H*.14,sil)},
 {k:'dome',svg:G(W*.34,H*.93,.6*S,false,dome(P,dm(sil2)))+G(W*.68,H*.93,.65*S,false,dome(P,dm(sil2)))+G(W*.14,H*.97,.8*S,false,dome(P,dm(sil)))+G(W*.52,H*1.0,1.0*S,false,dome(P,dm(sil)))+G(W*.88,H*.98,.85*S,false,dome(P,dm(sil)))},
 {k:'palm',svg:G(W*.03,H*1.0,.95*S,false,palm(P,r,{lean:40,color:sil}))+G(W*.97,H*1.0,1.05*S,false,palm(P,r,{lean:-45,color:sil}))},
 {k:'ground',svg:`<rect x="0" y="${f(H*.965)}" width="${W}" height="${f(H*.04)}" fill="${sil}"/>`}]}},
/* ---------- ISLAMIC ---------- */
{id:'I1',cat:'islamic',tier:'basic',name:'Ketupat Ceria',pal:{bg1:'#fff7df',bg2:'#ffe3ec',text:'#4a3a5a',accent:'#e0577f',ivory:'#ffffff',ivoryShade:'#f0b8c8',innerShade:'#fde4ec',gold:'#f2b83b',glass:'#ffd7e5',glow:'#ffc2d6',blossom:'#ff8fb1',leaf:'#79c08a',leafDark:'#4f9d68'},tex:.1,txt:{y:.53,fontTitle:'Fredoka',fontBody:'Fredoka',sizeTitle:92,sizeBody:40,backdrop:'card'},
 build(c){const{W,H,P,r,S,D,uid}=c;return[
 {k:'moon',svg:G(W*.8,H*.13,1.1*S,false,`<g transform="rotate(-20)">${crescent(80,P.gold)}</g>`)+stars(c,0,0,W,H*.85,22*D,['#f2b83b','#ff8fb1','#7cc6e8','#a8dc8c'])},
 {k:'ketupat',svg:[[.14,.1],[.36,.2],[.58,.07]].map(([x,l])=>G(W*x,0,S,false,ketupat(P,Math.min(H,2286)*l/S))).join('')},
 {k:'dome',svg:G(W*.18,H*.97,.6*S,false,dome(P))+G(W*.82,H*.96,.7*S,false,dome(P))},
 {k:'garden',svg:garden(c,H*.99,6)}]}},
{id:'I2',cat:'islamic',tier:'basic',name:'Bulan Sabit Minimal',pal:{bg1:'#e7f0ee',bg2:'#d3e4e0',text:'#2f4b47',accent:'#2f6f66',gold:'#c79a3d',bronze:'#9b7a3e'},tex:.2,txt:{y:.58,fontBody:'Cormorant Garamond'},
 build(c){const{W,H,P,r,S,D,uid}=c;let s='';[[.2,.1],[.3,.2],[.7,.16],[.82,.07]].forEach(([x,l])=>{const y=Math.min(H,2286)*l;s+=`<line x1="${W*x}" y1="0" x2="${W*x}" y2="${f(y)}" stroke="${P.gold}" stroke-width="2"/>`+star5(W*x,y+22,24*S,P.gold)});
 return[{k:'moon',svg:G(W*.5,Math.min(H*.2,380),1.3*S,false,`<g transform="rotate(-30)">${crescent(85,P.gold)}</g>`)+s},
 {k:'lantern',svg:G(W*.5,H*.82,.8*S,false,lantern(P,0,uid))}]}},
{id:'I3',cat:'islamic',tier:'premium',name:'Sage Jali Gold',pal:{bg1:'#e5ebdc',bg2:'#ccd8c0',jali:'#b59a55',frame:'#f8f4ea',gold:'#b8953f',text:'#3f4a36',accent:'#8a6d2c'},txt:{y:.57},
 build(c){const{W,H,P,r,S,D,uid}=c;return[
 {k:'jali',svg:jaliRect(c,.35)},
 {k:'frame',svg:archFrame(W,H,P,{fill:P.frame,m:.08,spring:.3,top:.1})},
 {k:'moon',svg:G(W*.5,H*.25,S,false,`<g transform="rotate(-30)">${crescent(70,P.gold)}</g>`)+stars(c,W*.3,H*.16,W*.4,H*.14,6*D,P.gold)},
 {k:'lantern',svg:G(W*.28,H*.1,.75*S,false,lantern(P,H*.1/(.75*S),uid))+G(W*.72,H*.1,.75*S,false,lantern(P,H*.16/(.75*S),uid))},
 {k:'flower',svg:G(W*.12,H*.92,S,false,branch(P,r,{len:Math.min(H*.3,520),ang:-78,bend:.18,n:7*D,lotus:true}))+G(W*.88,H*.92,S,true,branch(P,r,{len:Math.min(H*.3,520),ang:-78,bend:.18,n:7*D,lotus:true}))},
 {k:'garden',svg:garden(c,H*.925,5)}]}},
{id:'I4',cat:'islamic',tier:'premium',name:'Mihrab Hijau',pal:{bg1:'#2f7a52',bg2:'#286b47',border:'#2f7a52',vine:'#a6d8ae',band:'#f4b9c8',panel:'#fbf7ef',text:'#2f6a48',accent:'#e07a3f',gold:'#e07a3f'},tex:.12,txt:{y:.47,fontTitle:'Playfair Display',fontBody:'Cinzel',sizeTitle:96},
 build(c){const{W,H,P,r,S}=c;const m=W*.09,bandY=H-Math.min(H*.17,300);const d=mihrabPath(m*1.5,W-m*1.5,H*.08,Math.min(H*.25,420),bandY+10);
 return[{k:'frame',svg:vineBorder(c,m)},
 {k:'arch',svg:`<path d="${d}" fill="${P.panel}"/><path d="${d}" fill="none" stroke="${P.band}" stroke-width="5" transform="translate(${W/2} ${f(H/2)}) scale(.94 .97) translate(${-W/2} ${f(-H/2)})"/>`},
 {k:'moon',svg:G(W*.5,Math.min(H*.2,330),S,false,`<g transform="rotate(-30)">${crescent(34,P.accent)}</g>`+star5(30,-30,14,P.accent))},
 {k:'band',svg:medalBand(c,bandY)}]}},
{id:'I5',cat:'islamic',tier:'sultan',name:'Emerald Royale',pal:{bg1:'#165545',bg2:'#0b3128',jali:'#c9a24a',frame:'#0e3d32',gold:'#d4b062',ivory:'#104a3b',ivoryShade:'#d4b062',innerShade:'#0a2a22',text:'#f3e7c8',accent:'#e3c47c',glass:'#ffe6a8',leaf:'#4a8a6c',leafDark:'#2f6650',leafLight:'#6aa585',blossom:'#eaa7b7',blossom2:'#f7d5dd',pcGold:'#d4b062'},tex:.15,txt:{y:.5},
 build(c){const{W,H,P,r,S,D,uid}=c;return[
 {k:'jali',svg:jaliRect(c,.16)},
 {k:'frame',svg:archFrame(W,H,P,{fill:P.frame,m:.07,spring:.28,top:.09})},
 {k:'moon',svg:G(W*.5,H*.2,S,false,`<g transform="rotate(-30)">${crescent(64,P.gold)}</g>`)+stars(c,W*.15,H*.12,W*.7,H*.22,10*D,P.gold)},
 {k:'lantern',svg:G(W*.25,H*.07,.8*S,false,lantern(P,H*.12/(.8*S),uid))+G(W*.75,H*.07,.8*S,false,lantern(P,H*.16/(.8*S),uid))},
 {k:'dome',svg:G(W*.22,H*.93,.62*S,false,dome(P))+G(W*.78,H*.93,.62*S,false,dome(P))},
 {k:'flower',svg:G(W*.08,H*.93,.8*S,false,branch(P,r,{len:Math.min(H*.2,400),ang:-70,bend:.2,n:5*D}))+G(W*.92,H*.93,.8*S,true,branch(P,r,{len:Math.min(H*.2,400),ang:-70,bend:.2,n:5*D}))}]}},
{id:'I6',cat:'islamic',tier:'sultan',name:'Istana Mughal Rosé',pal:{bg1:'#faf1df',bg2:'#f4e6cc',jali:'#e3d2b0',text:'#b65d72',accent:'#c86a82',gold:'#d08a9b',palace:'#eba9b6',palaceShade:'#c98292',palaceWin:'#b8677a',ivory:'#fbf3e6',ivoryShade:'#d9b3b0',leaf:'#7fae74',leafDark:'#4f8758'},tex:.2,txt:{y:.3,sizeTitle:84,sizeBody:36,fontBody:'Cinzel'},
 build(c){const{W,H,P,r,S,D,uid}=c;const x0=W*.1,x1=W*.9,yt=H*.13,ya=H*.3,yb=Math.min(H*.84,H-120);const d=cuspArch(x0,x1,yt,ya,yb,7);
 const sc=S*Math.min(1,(yb-ya)/900);
 const scene=G(W*.5,yb-H*.04,.95*sc,false,palace(P))+G(W*.17,yb,.85*sc,false,palm(P,r,{lean:25}))+G(W*.86,yb,.75*sc,false,palm(P,r,{lean:-30}))+garden(c,yb-H*.035,5)+G(W*.66,yb-H*.01,.55*sc,true,peacock(P))+balustrade(W,yb-H*.045,H*.03,P);
 return[{k:'jali',svg:jaliRect(c,.5)},
 {k:'arch',svg:`<defs><clipPath id="${uid}clip"><path d="${d}"/></clipPath></defs><path d="${d}" fill="${mix(P.bg1,'#ffffff',.4)}"/><g clip-path="url(#${uid}clip)">${scene}</g><path d="${d}" fill="none" stroke="${P.accent}" stroke-width="5"/><path d="${d}" fill="none" stroke="${P.accent}" stroke-width="1.8" opacity=".7" transform="translate(${W/2} ${f((yt+yb)/2)}) scale(1.03 1.02) translate(${-W/2} ${f(-(yt+yb)/2)})"/>`}]}},
];
const KLABEL={dome:'Kubah/Pavilion',peacock:'Merak',palm:'Pohon Palem',flower:'Bunga & Ranting',bougain:'Bougainvillea',lantern:'Lentera',bird:'Burung',rail:'Pagar Balkon',jali:'Pola Jali',frame:'Bingkai',moon:'Bulan & Bintang',ketupat:'Ketupat',garden:'Semak/Taman',cloud:'Awan',rose:'Mawar Samar',arch:'Lengkung/Jendela',ground:'Tanah/Bukit',tree:'Pohon',sun:'Matahari',band:'Pita Ornamen'};

/* ================= Higgsfield illustrations ================= */
const AI=Object.fromEntries(TPL.map(t=>[t.id,'assets/img/'+t.id+'.jpg']));
const AITHUMB=id=>'assets/thumb/'+id+'.jpg';
const AIDATA={};
async function loadAIData(id){if(AIDATA[id])return;const b=await (await fetch(AI[id])).blob();AIDATA[id]=await new Promise(r=>{const fr=new FileReader();fr.onload=()=>r(fr.result);fr.readAsDataURL(b)})}
function preloadAI(ids){return Promise.all(ids.map(id=>new Promise(r=>{const im=new Image();im.onload=im.onerror=()=>r();im.src=AI[id]})))}
function injectAIDefs(el){el.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0"><defs>${Object.keys(AI).map(k=>`<image id="AI_${k}" width="${AIW}" height="${AIH}" href="${AI[k]}"/>`).join('')}</defs></svg>`}
const AIBG={"F1": ["#fcc7c1", "#fbc7c1"], "F2": ["#cad4ab", "#ccd3ad"], "F3": ["#fac0b7", "#f9c0b7"], "F4": ["#f4bc7d", "#f5bf81"], "F5": ["#f1d4af", "#eed1aa"], "F6": ["#fae6c7", "#fae6c8"], "G1": ["#fdb482", "#fdb883"], "G2": ["#9dcff3", "#b0d1e1"], "G3": ["#fbad90", "#fbb094"], "G4": ["#d0b8e0", "#d4bee2"], "G5": ["#bed4e5", "#bed4e5"], "G6": ["#fba36f", "#fb915a"], "I1": ["#fee4df", "#fedede"], "I2": ["#a2b78e", "#a2b78e"], "I3": ["#fbe5bc", "#f8e3ba"], "I4": ["#fbf2de", "#fbf2de"], "I5": ["#013217", "#013116"], "I6": ["#faedd8", "#faedd8"]};
const AIW=1140,AIH=2016;
const AIT={F1:{y:.55},F2:{y:.38},F3:{y:.47},F4:{y:.67},F5:{y:.5,x:.6},F6:{y:.45,sq:.86},G1:{y:.38},G2:{y:.33},G3:{y:.43},G4:{y:.46},G5:{y:.35},G6:{y:.36},I1:{y:.53},I2:{y:.62},I3:{y:.53,sq:.86},I4:{y:.5,sq:.82},I5:{y:.48,sq:.86},I6:{y:.27,sq:.82,kc:.36,ky:.17}};
let INLINE=false;
function aiImg(id,x,y,iw,ih){return INLINE?`<image href="${AIDATA[id]||AI[id]}" x="${f(x)}" y="${f(y)}" width="${f(iw)}" height="${f(ih)}" preserveAspectRatio="none"/>`:`<use href="#AI_${id}" transform="translate(${f(x)} ${f(y)}) scale(${f3(iw/AIW)} ${f3(ih/AIH)})"/>`}
/* ukuran Kecil: ornamen atas & bawah utuh, bagian tengah (area teks polos) dipendekkan lalu disambung halus */
function kecilCut(s,W,H){const id=TPL[s.tpl].id,ia=AIW*s.squeeze/AIH,ih=W/ia,rem=ih-H,c=((AIT[id]&&(AIT[id].kc||AIT[id].y))||.5)+(s.imgY-.5)*.5;return Math.max(80,Math.min(H-80,c*ih-rem/2))}
let AIK=0;
function aiArt(s,W,H){const id=TPL[s.tpl].id,ia=AIW*s.squeeze/AIH;let iw,ih,x,y;
 if(W/H<ia){ih=H;iw=H*ia;x=(W-iw)*s.imgX;y=0;return aiImg(id,x,y,iw,ih)}
 iw=W;ih=W/ia;const rem=ih-H;if(rem<=2)return aiImg(id,0,0,iw,ih);
 const cut=kecilCut(s,W,H),b=70,k='k'+(++AIK);
 return `<defs><linearGradient id="${k}g" x1="0" y1="0" x2="0" y2="${H}" gradientUnits="userSpaceOnUse"><stop offset="${f3((cut-b)/H)}" stop-color="#fff"/><stop offset="${f3((cut+b)/H)}" stop-color="#000"/></linearGradient><mask id="${k}m" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="url(#${k}g)"/></mask><clipPath id="${k}c"><rect y="${f(cut-b)}" width="${W}" height="${f(H-cut+b)}"/></clipPath></defs>`
  +`<g clip-path="url(#${k}c)">${aiImg(id,0,-rem,iw,ih)}</g><g mask="url(#${k}m)">${aiImg(id,0,0,iw,ih)}</g>`}
const isAI=s=>s.mode==='ai'&&!!AI[TPL[s.tpl].id];

/* ================= state ================= */
const SIZES={besar:{w:70,h:160,label:'Besar 7×16 cm',perA4:2},kecil:{w:70,h:90,label:'Kecil 7×9 cm',perA4:3}};
const FONTMETA={'Great Vibes':{w:400,script:1},'Dancing Script':{w:600,script:1},'Playfair Display':{w:600,it:1},'Cormorant Garamond':{w:600,it:1},'Cinzel':{w:600},'Fredoka':{w:600},'Amiri':{w:700}};
const TEXTBASE={fontTitle:'Great Vibes',fontBody:'Cinzel',sizeTitle:120,sizeBody:44,y:.45,x:.5,backdrop:'none'};
const st={mode:'ai',squeeze:1,imgX:.5,imgY:.5,tpl:0,size:'besar',view:'front',cat:'flower',seed:1,scale:1,density:1,texture:.3,flip:false,brand:true,pal:{},toggles:{},names:'',copies:6,lines:true,
 text:Object.assign({arabic:'عيد مبارك',title:'Selamat Hari Raya',subtitle:'Idul Fitri 1448 H',from:'Keluarga Besar Pratama',toPrefix:'Untuk',to:'Kak Raka'},TEXTBASE)};
function applyTplDefaults(s,i){const T=TPL[i],a=AIT[T.id]||{};s.tpl=i;s.pal={};s.toggles={};s.seed=1;s.texture=s.mode==='ai'?0:(T.tex??.3);Object.assign(s.text,TEXTBASE,T.txt||{});s.squeeze=a.sq||1;s.imgX=.5;s.imgY=.5;if(s.mode==='ai'){if(a.y!=null)s.text.y=a.y;if(s.size==='kecil'){const d=dims(s);s.text.y=a.ky||+((kecilCut(s,d.W,d.H)+0)/d.H).toFixed(2)}s.text.x=a.x||.5;s.text.backdrop='none'}}
applyTplDefaults(st,0);

function dims(s){const z=SIZES[s.size];return{W:1000,H:Math.round(1000*z.h/z.w)}}
function palette(s){const T=TPL[s.tpl],o=s.pal,P={...BASE,...T.pal,...o};
 if(o.blossom)P.blossom2=mix(o.blossom,'#ffffff',.5);
 if(o.bougain){P.bougainDark=mix(o.bougain,'#000000',.3);P.bougainLight=mix(o.bougain,'#ffffff',.25)}
 if(o.ivory){P.ivoryShade=mix(o.ivory,'#000000',.2);P.innerShade=mix(o.ivory,'#000000',.1)}
 if(o.gold)P.pcGold=o.gold;
 if(s.mode==='ai'&&AIBG[T.id]){if(!o.bg1)P.bg1=AIBG[T.id][0];if(!o.bg2)P.bg2=AIBG[T.id][1]}
 P.flap=o.flap||T.pal.flap||mix(P.bg2,P.accent,.32);
 return P}

/* ================= text layout ================= */
const MC=document.createElement('canvas').getContext('2d');
function fontStr(it,size){return `${it.it?'italic ':''}${it.it?500:it.w} ${size}px "${it.font}"`}
function textItems(s,name){const t=s.text,k=s.size==='kecil'?.66:1,it=[];
 const push=(str,font,size,col,ex={})=>{if(str&&String(str).trim())it.push({s:String(str).trim(),font,size:size*k,col,w:FONTMETA[font].w,...ex})};
 push(t.arabic,'Amiri',t.sizeTitle*.72,'accent');
 push(t.title,t.fontTitle,t.sizeTitle,'accent');
 push(t.subtitle&&t.subtitle.toUpperCase(),t.fontBody,t.sizeBody,'text',{ls:t.sizeBody*.14*k,div:true});
 push(t.from,t.fontBody,t.sizeBody*.9,'text',FONTMETA[t.fontBody].it?{it:true}:{ls:t.sizeBody*.05*k});
 push(name?((t.toPrefix?t.toPrefix+' ':'')+name):'',t.fontTitle,t.sizeTitle*.58,'accent',{gap:.35});
 return it}
function layout(s,W,H,name){const t=s.text,its=textItems(s,name),cx=W*t.x,half=Math.min(cx,W-cx),maxW=half*2*(t.backdrop==='none'?.88:.76);let total=0;
 its.forEach(it=>{MC.font=fontStr(it,it.size);try{MC.letterSpacing=(it.ls||0)+'px'}catch(e){}const w=MC.measureText(it.s).width;it.fs=w>maxW?it.size*maxW/w:it.size;
  const sc=FONTMETA[it.font].script;it.lh=it.fs*(sc?1.2:it.font==='Amiri'?1.45:1.35);it.pre=it.div?40:it.gap?it.fs*it.gap:0;total+=it.lh+it.pre});
 let y=t.y*H-total/2;const top=y;
 its.forEach(it=>{if(it.div)it.divY=y+it.pre*.5;y+=it.pre;it.base=y+it.lh*.74;y+=it.lh});
 return{its,top,bottom:y,cx,half}}
function overlaySVG(L,W,P,type){let s='';const cx=L.cx;
 if(type!=='none'&&L.its.length){const w=L.half*2*.9,x0=cx-w/2,y0=L.top-46,y1=L.bottom+40,card=mix(P.bg1,'#ffffff',.55);
  if(type==='card')s+=`<rect x="${f(x0)}" y="${f(y0)}" width="${f(w)}" height="${f(y1-y0)}" rx="28" fill="${card}" opacity=".86"/><rect x="${f(x0+14)}" y="${f(y0+14)}" width="${f(w-28)}" height="${f(y1-y0-28)}" rx="20" fill="none" stroke="${P.gold}" stroke-width="3"/>`;
  else{const ah=w*.33,d=`M${f(x0)} ${f(y1)} V${f(y0)} Q${f(x0)} ${f(y0-ah)} ${f(cx)} ${f(y0-ah*1.1)} Q${f(x0+w)} ${f(y0-ah)} ${f(x0+w)} ${f(y0)} V${f(y1)}Z`;
   s+=`<path d="${d}" fill="${card}" opacity=".88"/><path d="${d}" fill="none" stroke="${P.gold}" stroke-width="4" transform="translate(${f(cx)} ${f((y0+y1)/2)}) scale(.94 .96) translate(${f(-cx)} ${f(-(y0+y1)/2)})"/>`}}
 L.its.forEach(it=>{if(it.divY){const y=f(it.divY);s+=`<path d="M${f(cx-150)} ${y} H${f(cx-22)} M${f(cx+22)} ${y} H${f(cx+150)}" stroke="${P.gold}" stroke-width="3"/><path d="M${f(cx)} ${y-12} L${f(cx+12)} ${y} L${f(cx)} ${y+12} L${f(cx-12)} ${y}Z" fill="${P.gold}"/><circle cx="${f(cx-158)}" cy="${y}" r="4" fill="${P.gold}"/><circle cx="${f(cx+158)}" cy="${y}" r="4" fill="${P.gold}"/>`}});
 L.its.forEach(it=>{s+=`<text x="${f(cx)}" y="${f(it.base)}" text-anchor="middle" font-family="'${it.font}'" font-size="${f(it.fs)}" font-weight="${it.it?500:it.w}" font-style="${it.it?'italic':'normal'}" letter-spacing="${f(it.ls||0)}" fill="${P[it.col]}">${esc(it.s)}</text>`});
 return s}

/* ================= svg builders ================= */
function defs(c){const{P,uid}=c;return `<defs><linearGradient id="${uid}bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P.bg1}"/><stop offset="1" stop-color="${P.bg2}"/></linearGradient>
<linearGradient id="${uid}gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P.ground1}"/><stop offset="1" stop-color="${P.ground2}"/></linearGradient>
<radialGradient id="${uid}glow"><stop offset="0" stop-color="${P.glow}" stop-opacity=".7"/><stop offset="1" stop-color="${P.glow}" stop-opacity="0"/></radialGradient>
<radialGradient id="${uid}sun"><stop offset="0" stop-color="#fffaf0"/><stop offset=".75" stop-color="#fff2df" stop-opacity=".85"/><stop offset="1" stop-color="#fff2df" stop-opacity="0"/></radialGradient>
<radialGradient id="${uid}vig" cx=".5" cy=".5" r=".72"><stop offset=".55" stop-color="#7a5a30" stop-opacity="0"/><stop offset="1" stop-color="#7a5a30" stop-opacity=".35"/></radialGradient>
<pattern id="${uid}jali" width="90" height="90" patternUnits="userSpaceOnUse"><g fill="none" stroke="${P.jali}" stroke-width="3"><circle r="45"/><circle cx="90" r="45"/><circle cy="90" r="45"/><circle cx="90" cy="90" r="45"/><circle cx="45" cy="45" r="16"/><path d="M45 20 L52 45 L45 70 L38 45Z"/></g></pattern>
<filter id="${uid}b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8"/></filter>
<filter id="${uid}b2" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.5"/></filter>
<filter id="${uid}tex" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" seed="4"/><feColorMatrix values="0 0 0 0 0.42  0 0 0 0 0.33  0 0 0 0 0.2  1.5 0 0 0 -0.66"/></filter>
<filter id="${uid}stain" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency="0.005" numOctaves="2" seed="9"/><feColorMatrix values="0 0 0 0 0.55  0 0 0 0 0.45  0 0 0 0 0.28  0 0 0 1.3 -0.5"/></filter></defs>`}
function ctxFor(s){const{W,H}=dims(s),P=palette(s),uid='z'+(++UID)+'_';const k=s.size==='kecil'?.72:1;
 return{W,H,P,uid,r:mulberry32(s.seed*7919+s.tpl*101+3),S:s.scale*k,D:s.density}}
function texLayer(c,amt){const{W,H,uid}=c;return amt>0?`<g opacity="${amt}"><rect width="${W}" height="${H}" fill="#000" filter="url(#${uid}tex)"/><rect width="${W}" height="${H}" fill="#000" filter="url(#${uid}stain)" opacity=".55"/><rect width="${W}" height="${H}" fill="url(#${uid}vig)"/></g>`:''}
/* front artwork: returns inner svg content (no wrapper) */
function frontInner(s,name,withText=true){const c=ctxFor(s),{W,H,P}=c;
 let art=isAI(s)?aiArt(s,W,H):TPL[s.tpl].build(c).filter(l=>s.toggles[l.k]!==false).map(l=>l.svg).join('');
 if(s.flip)art=`<g transform="translate(${W} 0) scale(-1 1)">${art}</g>`;
 const ov=withText?overlaySVG(layout(s,W,H,name),W,P,s.text.backdrop):'';
 return{W,H,body:defs(c)+`<rect width="${W}" height="${H}" fill="url(#${c.uid}bg)"/>`+art+texLayer(c,s.texture)+ov}}
/* back panel artwork */
function backInner(s){const c=ctxFor(s),{W,H,P,r,uid}=c,T=TPL[s.tpl];let m='';
 if(isAI(s)){}else if(T.cat==='islamic')m=jaliRect(c,.3)+G(W*.5,H*.3,1,false,`<g transform="rotate(-30)">${crescent(70,P.gold)}</g>`)+star5(W*.5+60,H*.3-60,20,P.gold);
 else if(T.cat==='garden')m=G(W*.5,H*.42,.55,false,dome(P))+G(W*.2,H*.42,.45,false,palm(P,r,{lean:20,color:mix(P.bg2,P.leafDark,.5)}))+G(W*.8,H*.42,.4,false,palm(P,r,{lean:-20,color:mix(P.bg2,P.leafDark,.5)}));
 else m=G(W*.38,H*.4,1.4,false,sprig(P,r))+G(W*.62,H*.4,1.4,true,sprig(P,r));
 const t=s.text,k=s.size==='kecil'?.8:1;let tx='';
 if(t.from)tx+=`<text x="${W/2}" y="${f(H*.62)}" text-anchor="middle" font-family="'${t.fontTitle}'" font-size="${f(t.sizeTitle*.5*k)}" font-weight="${FONTMETA[t.fontTitle].w}" fill="${P.accent}">dari</text><text x="${W/2}" y="${f(H*.62+t.sizeBody*1.5*k)}" text-anchor="middle" font-family="'${t.fontBody}'" font-size="${f(t.sizeBody*.9*k)}" font-weight="${FONTMETA[t.fontBody].w}" fill="${P.text}">${esc(t.from)}</text>`;
 if(s.brand)tx+=`<text x="${W/2}" y="${f(H-40)}" text-anchor="middle" font-family="Poppins,sans-serif" font-size="26" letter-spacing="3" fill="${P.text}" opacity=".55">zaynett_id</text>`;
 if(isAI(s)){let a=aiArt(s,W,H);if(s.flip)a=`<g transform="translate(${W} 0) scale(-1 1)">${a}</g>`;m=a+`<rect width="${W}" height="${H}" fill="${P.bg1}" opacity=".8"/>`}
 return{W,H,body:defs(c)+`<rect width="${W}" height="${H}" fill="url(#${c.uid}bg)"/><g opacity=".9">${m}</g>`+texLayer(c,s.texture*.8)+tx}}
function wrapSVG(inner,attrs=''){return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${inner.W} ${inner.H}" ${attrs}>${inner.body}</svg>`}
function nested(inner,x,y,w,h,rot){const sv=`<svg x="${f3(x)}" y="${f3(y)}" width="${f3(w)}" height="${f3(h)}" viewBox="0 0 ${inner.W} ${inner.H}" preserveAspectRatio="none">${inner.body}</svg>`;return rot?`<g transform="rotate(180 ${f3(x+w/2)} ${f3(y+h/2)})">${sv}</g>`:sv}
function flapDeco(s,P,x,y,w,h){const cx=x+w/2,cy=y+h*.55,T=TPL[s.tpl];const m=T.cat==='islamic'?`<g transform="translate(${f3(cx)} ${f3(cy)}) scale(.05) rotate(150)">${crescent(70,P.gold)}</g>`:`<g transform="translate(${f3(cx)} ${f3(cy)}) scale(.06)">${blossom(0,0,60,mix(P.flap,'#ffffff',.55),P.gold)}</g>`;return `<g transform="rotate(180 ${f3(cx)} ${f3(cy)})">${m}</g>`}

/* ================= dieline (units: mm) =================
 BESAR side-seam: [lem 6][belakang 70][depan 70], tutup 25mm di atas depan, lidah bawah 15mm di bawah belakang  -> 146 × 200 mm
 KECIL bottom-fold: tutup 20mm, depan 70×90, belakang 70×90 (diputar 180°), lidah samping 7mm -> 84 × 200 mm */
function piece(s,name,ox,oy,mirror){const P=palette(s),plain=mix(P.bg1,'#ffffff',.35);let g='',cut='',fold='';const ln=s.lines;
 if(s.size==='besar'){const X=x=>ox+(mirror?146-x:x),Y=y=>oy+y;
  const bx=mirror?[70,140]:[6,76],fx=mirror?[0,70]:[76,146];
  const front=frontInner(s,name),back=backInner(s);
  g+=`<path d="M${X(6)} ${Y(25)} L${X(0)} ${Y(30)} L${X(0)} ${Y(180)} L${X(6)} ${Y(185)}Z" fill="${plain}"/>`;
  g+=`<path d="M${X(6)} ${Y(185)} L${X(10)} ${Y(200)} L${X(72)} ${Y(200)} L${X(76)} ${Y(185)}Z" fill="${plain}"/>`;
  g+=`<path d="M${X(76)} ${Y(25)} C${X(76)} ${Y(8)} ${X(88)} ${Y(0)} ${X(111)} ${Y(0)} C${X(134)} ${Y(0)} ${X(146)} ${Y(8)} ${X(146)} ${Y(25)}Z" fill="${P.flap}"/>`;
  g+=flapDeco(s,P,ox+fx[0],oy,70,25);
  g+=nested(back,ox+bx[0],oy+25,70,160,false)+nested(front,ox+fx[0],oy+25,70,160,false);
  cut=`M${X(6)} ${Y(25)} L${X(0)} ${Y(30)} L${X(0)} ${Y(180)} L${X(6)} ${Y(185)} L${X(10)} ${Y(200)} L${X(72)} ${Y(200)} L${X(76)} ${Y(185)} L${X(146)} ${Y(185)} L${X(146)} ${Y(25)} C${X(146)} ${Y(8)} ${X(134)} ${Y(0)} ${X(111)} ${Y(0)} C${X(88)} ${Y(0)} ${X(76)} ${Y(8)} ${X(76)} ${Y(25)}Z`;
  fold=`M${X(6)} ${Y(25)} V${Y(185)} M${X(76)} ${Y(25)} V${Y(185)} M${X(76)} ${Y(25)} H${X(146)} M${X(6)} ${Y(185)} H${X(76)}`;
 }else{const X=x=>ox+x,Y=y=>oy+y;const front=frontInner(s,name),back=backInner(s);
  g+=`<path d="M${X(7)} ${Y(110)} L${X(0)} ${Y(114)} L${X(0)} ${Y(196)} L${X(7)} ${Y(200)}Z M${X(77)} ${Y(110)} L${X(84)} ${Y(114)} L${X(84)} ${Y(196)} L${X(77)} ${Y(200)}Z" fill="${plain}"/>`;
  g+=`<path d="M${X(7)} ${Y(20)} C${X(7)} ${Y(6)} ${X(18)} ${Y(0)} ${X(42)} ${Y(0)} C${X(66)} ${Y(0)} ${X(77)} ${Y(6)} ${X(77)} ${Y(20)}Z" fill="${P.flap}"/>`;
  g+=flapDeco(s,P,ox+7,oy,70,20);
  g+=nested(front,ox+7,oy+20,70,90,false)+nested(back,ox+7,oy+110,70,90,true);
  cut=`M${X(7)} ${Y(20)} C${X(7)} ${Y(6)} ${X(18)} ${Y(0)} ${X(42)} ${Y(0)} C${X(66)} ${Y(0)} ${X(77)} ${Y(6)} ${X(77)} ${Y(20)} L${X(77)} ${Y(110)} L${X(84)} ${Y(114)} L${X(84)} ${Y(196)} L${X(77)} ${Y(200)} L${X(7)} ${Y(200)} L${X(0)} ${Y(196)} L${X(0)} ${Y(114)} L${X(7)} ${Y(110)}Z`;
  fold=`M${X(7)} ${Y(20)} H${X(77)} M${X(7)} ${Y(110)} H${X(77)} M${X(7)} ${Y(110)} V${Y(200)} M${X(77)} ${Y(110)} V${Y(200)}`;}
 if(ln)g+=`<path d="${cut}" fill="none" stroke="#7d7d7d" stroke-width="0.25"/><path d="${fold}" fill="none" stroke="#9a9a9a" stroke-width="0.25" stroke-dasharray="1.5 1.2"/>`;
 return g}
function pieceSize(s){return s.size==='besar'?{w:146,h:200}:{w:84,h:200}}
function slots(s){return s.size==='besar'?[{x:2.5,y:5,m:false},{x:148.5,y:5,m:true}]:[0,1,2].map(i=>({x:16.5+i*90,y:5,m:false}))}
function sheetSVG(s,names,fontCSS=''){let b=fontCSS?`<style>${fontCSS}</style>`:'';b+=`<rect width="297" height="210" fill="#ffffff"/>`;
 slots(s).forEach((sl,i)=>{if(i<names.length)b+=piece(s,names[i],sl.x,sl.y,sl.m)});
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 297 210" width="297mm" height="210mm">${b}</svg>`}


/* fonts: embed for PNG export */
let FONTCSS=null;
async function fontCSS(){if(FONTCSS!==null)return FONTCSS;try{const css=await (await fetch((document.getElementById('gfonts')||{}).href)).text();const urls=[...new Set([...css.matchAll(/url\((https:[^)]+)\)/g)].map(m=>m[1]))];
 const map={};await Promise.all(urls.map(async u=>{const b=await (await fetch(u)).blob();map[u]=await new Promise(r=>{const fr=new FileReader();fr.onload=()=>r(fr.result);fr.readAsDataURL(b)})}));
 FONTCSS=css.replace(/url\((https:[^)]+)\)/g,(m,u)=>`url(${map[u]})`)}catch(e){console.warn('font embed gagal',e);FONTCSS=''}return FONTCSS}
async function svgToPNG(svg,pw,ph,fn){const url=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml;charset=utf-8'}));const img=new Image();
 await new Promise((res,rej)=>{img.onload=res;img.onerror=rej;img.src=url});const cv=document.createElement('canvas');cv.width=pw;cv.height=ph;const x=cv.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,pw,ph);x.drawImage(img,0,0,pw,ph);URL.revokeObjectURL(url);
 await new Promise(r=>cv.toBlob(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=fn;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);r()},'image/png'))}

function waNum(p){p=String(p||'').replace(/[^0-9+]/g,'');if(p.startsWith('+'))p=p.slice(1);if(p.startsWith('0'))p='62'+p.slice(1);return p}
const rp=n=>'Rp'+Math.round(n||0).toLocaleString('id-ID');
