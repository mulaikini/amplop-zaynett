/* ================= ADMIN UI ================= */
const KEY=(o,p)=>p.split('.').reduce((a,k)=>a[k],o);
function setKey(o,p,v){const ks=p.split('.'),last=ks.pop();ks.reduce((a,k)=>a[k],o)[last]=v}
function nameList(){return st.names.split('\n').map(x=>x.trim()).filter(Boolean)}
function previewName(){return nameList()[0]||st.text.to}
let raf=0;function schedule(){cancelAnimationFrame(raf);raf=requestAnimationFrame(render)}

function render(){if($('.app').style.display==='none')return;
 const stage=$('#stage'),z=SIZES[st.size],T=TPL[st.tpl];
 if(st.view==='front'){const inn=frontInner(st,previewName());const h=Math.min(window.innerHeight-130,820);stage.innerHTML=wrapSVG(inn,`width="${f(h*z.w/z.h)}" height="${f(h)}"`)}
 else{const ps=pieceSize(st),h=Math.min(window.innerHeight-130,820);stage.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -4 ${ps.w+8} ${ps.h+8}" height="${f(h)}" width="${f(h*(ps.w+8)/(ps.h+8))}"><rect x="-4" y="-4" width="${ps.w+8}" height="${ps.h+8}" fill="#ffffff"/>${piece(st,previewName(),0,0,false)}</svg>`}
 $('#info').innerHTML=`<b>${T.id} · ${T.name}</b> — ${TIERS[T.tier]} · ${z.label} · `+(st.view==='front'?'tampak depan':'pola potong: garis utuh = potong, garis putus-putus = lipat. '+(st.size==='besar'?'Lipat belakang ke balik depan, lem lidah samping & bawah, tutup bulat dilipat ke belakang.':'Lipat belakang ke atas di balik depan, lem 2 lidah samping, tutup bulat dilipat ke belakang.'));
 const n=Math.max(nameList().length,nameList().length?0:+st.copies||1),pages=Math.ceil(n/z.perA4);
 $('#printInfo').innerHTML=`<b>${z.label}</b>: ${z.perA4} amplop per A4 (landscape). ${n} amplop → <b>${pages} lembar A4</b>.<br>Saat cetak: kertas A4, orientasi landscape, margin <i>None</i>, skala 100%, centang <i>Background graphics</i>.`;
}
function buildThumbs(){const g=$('#tplGrid');g.innerHTML='';
 TPL.forEach((T,i)=>{if(T.cat!==st.cat)return;const s=JSON.parse(JSON.stringify(st));applyTplDefaults(s,i);s.scale=1;s.density=1;s.flip=false;
  const d=document.createElement('div');d.className='thumb'+(i===st.tpl?' on':'');
  const z=SIZES[st.size];d.innerHTML=(isAI(s)?`<img src="${AITHUMB(T.id)}" style="display:block;width:100%;aspect-ratio:${z.w}/${z.h};object-fit:cover">`:wrapSVG(frontInner(s,'',false)))+`<span class="badge b-${T.tier}">${TIERS[T.tier]}</span><span class="nm">${T.id} · ${T.name}</span>`;
  d.onclick=()=>{applyTplDefaults(st,i);syncUI();buildThumbsMark();render()};g.appendChild(d)})}
function buildThumbsMark(){const ids=TPL.map((T,i)=>i).filter(i=>TPL[i].cat===st.cat);[...$('#tplGrid').children].forEach((el,j)=>el.classList.toggle('on',ids[j]===st.tpl))}
function buildCats(){$('#catTabs').innerHTML=CATS.map(([k,l])=>`<button class="tab${st.cat===k?' on':''}" data-cat="${k}">${l}</button>`).join('');
 $('#catTabs').querySelectorAll('button').forEach(b=>b.onclick=()=>{st.cat=b.dataset.cat;buildCats();buildThumbs()})}
const CKEYS=[['bg1','BG atas'],['bg2','BG bawah'],['accent','Judul & aksen'],['text','Teks isi'],['blossom','Bunga'],['bougain','Bougainvillea'],['ivory','Kubah/pagar'],['gold','Emas/ornamen'],['frame','Bingkai'],['sil','Siluet'],['palace','Istana'],['band','Pita ornamen'],['flap','Tutup amplop']];
function kindsOf(i){const s=JSON.parse(JSON.stringify(st));applyTplDefaults(s,i);return new Set(TPL[i].build(ctxFor(s)).map(l=>l.k))}
function syncUI(){
 document.querySelectorAll('[data-k]').forEach(el=>{const v=KEY(st,el.dataset.k);if(el.type==='checkbox')el.checked=!!v;else el.value=v;const o=el.parentElement.querySelector('output');if(o)o.textContent=(+v).toFixed(el.step&&el.step<1?2:0)});
 document.querySelectorAll('#sizeSeg button').forEach(b=>b.classList.toggle('on',b.dataset.size===st.size));
 document.querySelectorAll('#viewSeg button').forEach(b=>b.classList.toggle('on',b.dataset.view===st.view));
 document.querySelectorAll('#modeSeg button').forEach(b=>b.classList.toggle('on',b.dataset.mode===st.mode));
 $('#aiCtl').style.display=st.mode==='ai'?'':'none';$('#aiNote').style.display=st.mode==='ai'?'':'none';$('#toggles').style.display=st.mode==='ai'?'none':'';
 const T=TPL[st.tpl],ks=kindsOf(st.tpl),P=palette(st);
 const need={bougain:ks.has('bougain'),ivory:ks.has('dome')||ks.has('rail')||ks.has('arch'),frame:ks.has('frame')&&T.id!=='I4',sil:!!T.pal.sil,palace:T.id==='I6',band:T.id==='I4',blossom:ks.has('flower')||ks.has('garden')};
 $('#colors').innerHTML=CKEYS.filter(([k])=>need[k]===undefined||need[k]).map(([k,l])=>`<label><input type="color" data-c="${k}" value="${P[k]}"> ${l}</label>`).join('');
 $('#colors').querySelectorAll('input').forEach(el=>el.oninput=()=>{st.pal[el.dataset.c]=el.value;schedule()});
 $('#toggles').innerHTML=[...ks].map(k=>`<label><input type="checkbox" data-t="${k}" ${st.toggles[k]===false?'':'checked'}> ${KLABEL[k]||k}</label>`).join('');
 $('#toggles').querySelectorAll('input').forEach(el=>el.onchange=()=>{st.toggles[el.dataset.t]=el.checked;schedule()});
}
function tierInfo(){const by=t=>TPL.filter(x=>x.tier===t).map(x=>`${x.id} ${x.name}`).join(', ');
 $('#tierInfo').innerHTML=`<p><b>Basic</b> desain ringan, 1 motif utama: ${by('basic')}.</p><p><b>Premium</b> lebih ramai &amp; berlapis: ${by('premium')}.</p><p><b>Sultan</b> pemandangan penuh, emas, merak/istana: ${by('sultan')}.</p><p class="note">Saran paket: <b>Basic</b> = 10 amplop, 1 desain Basic. <b>Premium Box</b> = 15 amplop, 3 desain (1 per kategori) dari Basic/Premium. <b>Sultan</b> = 20 amplop, 4 desain bebas (termasuk Sultan) + nama penerima per amplop.</p>`}

async function busy(btn,fn){const t=btn.textContent;btn.disabled=true;btn.textContent='⏳ Memproses…';try{await fn()}catch(e){alert('Gagal: '+e.message)}btn.disabled=false;btn.textContent=t}

function init(){
 const fonts=Object.keys(FONTMETA).filter(x=>x!=='Amiri');document.querySelectorAll('select[data-k^="text.font"]').forEach(sel=>sel.innerHTML=fonts.map(x=>`<option>${x}</option>`).join(''));
 document.querySelectorAll('[data-k]').forEach(el=>{const ev=el.tagName==='SELECT'||el.type==='checkbox'?'change':'input';el.addEventListener(ev,()=>{const v=el.type==='checkbox'?el.checked:(el.type==='range'||el.type==='number')?parseFloat(el.value):el.value;setKey(st,el.dataset.k,v);const o=el.parentElement.querySelector('output');if(o)o.textContent=(+v).toFixed(el.step&&el.step<1?2:0);schedule()})});
 document.querySelectorAll('#sizeSeg button').forEach(b=>b.onclick=()=>{st.size=b.dataset.size;syncUI();buildThumbs();render()});
 document.querySelectorAll('#modeSeg button').forEach(b=>b.onclick=()=>{st.mode=b.dataset.mode;applyTplDefaults(st,st.tpl);syncUI();buildThumbs();render()});
 injectAIDefs($('#aiDefsWrap'));
 document.querySelectorAll('#viewSeg button').forEach(b=>b.onclick=()=>{st.view=b.dataset.view;syncUI();render()});
 $('#shuffle').onclick=()=>{st.seed=1+Math.floor(Math.random()*9999);render()};
 $('#resetCol').onclick=()=>{st.pal={};syncUI();render()};
 $('#print').onclick=e=>busy(e.target,async()=>{await preloadAI([TPL[st.tpl].id]);const z=SIZES[st.size],list=nameList().length?nameList():Array(Math.max(1,+st.copies||1)).fill(st.text.to);let h='';
  for(let i=0;i<list.length;i+=z.perA4)h+=sheetSVG(st,list.slice(i,i+z.perA4));$('#printArea').innerHTML=h;await document.fonts.ready;await new Promise(r=>setTimeout(r,300));window.print()});
 $('#dlFront').onclick=e=>busy(e.target,async()=>{const css=await fontCSS();await loadAIData(TPL[st.tpl].id);INLINE=true;const inn=frontInner(st,previewName());INLINE=false;const z=SIZES[st.size];inn.body=`<style>${css}</style>`+inn.body;const T=TPL[st.tpl];
  await svgToPNG(wrapSVG(inn,`width="${z.w*24}" height="${z.h*24}"`),z.w*24,z.h*24,`amplop-${T.id}-${st.size}-depan.png`)});
 $('#dlSheet').onclick=e=>busy(e.target,async()=>{const css=await fontCSS(),z=SIZES[st.size],list=nameList().length?nameList().slice(0,z.perA4):Array(z.perA4).fill(st.text.to);const T=TPL[st.tpl];
  await loadAIData(TPL[st.tpl].id);INLINE=true;const sv=sheetSVG(st,list,css);INLINE=false;await svgToPNG(sv.replace('width="297mm" height="210mm"','width="3508" height="2480"'),3508,2480,`amplop-${T.id}-${st.size}-A4.png`)});
 window.addEventListener('resize',schedule);
 buildCats();tierInfo();syncUI();buildThumbs();render();
 const FL=['400 40px "Great Vibes"','600 40px "Dancing Script"','600 40px "Playfair Display"','italic 500 40px "Playfair Display"','600 40px "Cormorant Garamond"','italic 500 40px "Cormorant Garamond"','600 40px "Cinzel"','600 40px "Fredoka"','700 40px "Amiri"'];
 Promise.all(FL.map(x=>document.fonts.load(x,'Aa عيد'))).then(render).catch(()=>{});document.fonts.ready.then(render);
}
init();

/* ================= PESANAN (realtime) ================= */
const ZC=window.ZN_CONFIG;
const STATUS=[['baru','🆕 Baru'],['konfirmasi','📞 Dikonfirmasi'],['produksi','🖨️ Diproduksi'],['kirim','🚚 Dikirim'],['selesai','✅ Selesai'],['batal','✖ Batal']];
let ORDERS=[],FILTER='aktif',CUR=null,unseen=0;
const tIdx=id=>TPL.findIndex(t=>t.id===id);
function tab(t){document.querySelectorAll('.topnav [data-tab]').forEach(b=>b.classList.toggle('on',b.dataset.tab===t));
 $('#ordersView').style.display=t==='orders'?'':'none';$('.app').style.display=t==='designer'?'':'none';
 if(t==='orders'){unseen=0;badge()}else{syncUI();buildThumbs();render()}}
document.querySelectorAll('.topnav [data-tab]').forEach(b=>b.onclick=()=>tab(b.dataset.tab));
function badge(){const b=$('#newBadge');b.style.display=unseen?'':'none';b.textContent=unseen;document.title=(unseen?`(${unseen}) `:'')+'Admin — zaynett_id'}
function ago(d){if(!d)return'baru saja';const s=(Date.now()-d.getTime())/1000;if(s<60)return'baru saja';if(s<3600)return Math.floor(s/60)+' mnt lalu';if(s<86400)return Math.floor(s/3600)+' jam lalu';return d.toLocaleDateString('id-ID',{day:'numeric',month:'short'})}
function followText(o){const p=ZC.packages[o.package]||{name:o.package};return [`Halo Kak ${o.name} 👋`,`Terima kasih sudah order amplop Lebaran di zaynett_id 🌙`,`Kami mau konfirmasi pesanan *${o.code}*:`,
 `• Paket: ${p.name} × ${o.count} (${o.qty} amplop, ${(SIZES[o.size]||{}).label||o.size})`,`• Desain: ${(o.designs||[]).map(d=>`${d.id} ${(TPL[tIdx(d.id)]||{}).name||''}`).join(', ')}`,
 `• Tulisan: ${o.text?.title||''} / ${o.text?.subtitle||''}`,`• Dari: ${o.text?.from||''}`,o.names?.length?`• Nama penerima: ${o.names.length} nama`:'',o.addon?`• Buku THR Anak: ${o.addon}`:'',
 `• Total: ${rp(o.total)} (belum ongkir)`,o.channel==='shopee'?`Pembayaran lewat Shopee ya Kak, cantumkan kode ${o.code} di catatan pesanan.`:'',`Apakah sudah sesuai? Kalau sudah, kami lanjut produksi 🙏`].filter(Boolean).join('\n')}
function renderOrders(){const q=$('#search').value.trim().toLowerCase();
 const cnt=k=>ORDERS.filter(o=>k==='aktif'?!['selesai','batal'].includes(o.status):k==='semua'?true:o.status===k).length;
 $('#stats').innerHTML=[['aktif','Aktif'],...STATUS,['semua','Semua']].map(([k,l])=>`<div class="stat ${FILTER===k?'on':''}" data-f="${k}"><b>${cnt(k)}</b>${l}</div>`).join('');
 $('#stats').querySelectorAll('.stat').forEach(s=>s.onclick=()=>{FILTER=s.dataset.f;renderOrders()});
 const list=ORDERS.filter(o=>FILTER==='aktif'?!['selesai','batal'].includes(o.status):FILTER==='semua'?true:o.status===FILTER)
  .filter(o=>!q||[o.code,o.name,o.phone,o.city].join(' ').toLowerCase().includes(q));
 $('#orderList').innerHTML=list.length?list.map(o=>{const p=ZC.packages[o.package]||{name:o.package},d=o.createdAt;
  return `<div class="ord s-${o.status}"><div>
   <h3>${esc(o.name)} <span class="ch ${o.channel}">${o.channel==='shopee'?'Shopee':'WhatsApp'}</span></h3>
   <div class="meta"><b>${esc(o.code)}</b> · ${ago(d)}${d?' · '+d.toLocaleString('id-ID',{dateStyle:'medium',timeStyle:'short'}):''} · 📱 ${esc(o.phone)}${o.city?' · 📍 '+esc(o.city):''}</div>
   <div class="dz">${(o.designs||[]).map(x=>`<img src="${AITHUMB(x.id)}" title="${x.id}">`).join('')}</div>
   <div class="txt"><b>${esc(p.name)}</b> × ${o.count} · ${o.qty} amplop · ${(SIZES[o.size]||{}).label||''} · <b>${rp(o.total)}</b>${o.addon?` · Buku THR × ${o.addon}`:''}<br>
   ✍️ ${esc(o.text?.title||'')} / ${esc(o.text?.subtitle||'')} — dari <b>${esc(o.text?.from||'')}</b>${o.names?.length?`<br>👤 ${o.names.length} nama: ${esc(o.names.slice(0,8).join(', '))}${o.names.length>8?'…':''}`:''}
   ${o.needDate?`<br>📅 Dibutuhkan: <b>${esc(o.needDate)}</b>`:''}${o.note?`<br>📝 ${esc(o.note)}`:''}</div></div>
   <div class="acts"><select data-st="${o.id}">${STATUS.map(([k,l])=>`<option value="${k}" ${o.status===k?'selected':''}>${l}</option>`).join('')}</select>
   <a class="wa" href="https://wa.me/${waNum(o.phone)}?text=${encodeURIComponent(followText(o))}" target="_blank" rel="noopener">💬 Follow up WA</a>
   <button data-open="${o.id}">🎨 Buka di desainer</button><button data-del="${o.id}">🗑 Hapus</button></div></div>`}).join(''):'<p class="note">Belum ada pesanan di filter ini.</p>';
 $('#orderList').querySelectorAll('[data-st]').forEach(s=>s.onchange=()=>window.ZNadmin&&window.ZNadmin.setStatus(s.dataset.st,s.value));
 $('#orderList').querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>openOrder(ORDERS.find(o=>o.id===b.dataset.open)));
 $('#orderList').querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{const o=ORDERS.find(x=>x.id===b.dataset.del);if(confirm(`Hapus pesanan ${o.code} (${o.name}) permanen? Tidak bisa dikembalikan.`))window.ZNadmin.remove(o.id)});}
function chunk(o,k){const n=(o.designs||[]).length||1,names=o.names||[];if(!names.length)return'';const per=Math.ceil(names.length/n);return names.slice(k*per,(k+1)*per).join('\n')}
function applyDesign(o,k){const d=o.designs[k],i=tIdx(d.id);st.mode='ai';st.size=o.size;applyTplDefaults(st,i);st.cat=TPL[i].cat;
 Object.assign(st.text,o.text||{});if(d.y!=null)st.text.y=d.y;st.text.toPrefix=o.names?.length?'Untuk':'';st.text.to='';
 st.names=chunk(o,k);st.copies=Math.ceil(o.qty/o.designs.length);CUR={o,k};
 $('#orderBanner').style.display='block';
 $('#orderBanner').innerHTML=`📦 <b>${esc(o.code)}</b> · ${esc(o.name)} · ${o.qty} amplop → cetak <b>${st.names?st.names.split('\n').length+' nama':st.copies+' amplop'}</b> untuk desain ini. Ganti desain: `+o.designs.map((x,j)=>`<button data-k="${j}" class="${j===k?'on':''}">${x.id} ${(TPL[tIdx(x.id)]||{}).name}</button>`).join('');
 $('#orderBanner').querySelectorAll('button').forEach(b=>b.onclick=()=>{applyDesign(o,+b.dataset.k);buildCats();syncUI();buildThumbs();render()})}
function openOrder(o){if(!o||!o.designs?.length)return;applyDesign(o,0);tab('designer');buildCats()}
function beep(){try{const a=new AudioContext(),g=a.createGain();g.connect(a.destination);[880,1320].forEach((f,i)=>{const o=a.createOscillator();o.frequency.value=f;o.connect(g);g.gain.value=.08;o.start(a.currentTime+i*.18);o.stop(a.currentTime+i*.18+.15)})}catch(e){}}
window.ZNui={
 noFirebase(){$('#fbMissing').style.display='';},
 showLogin(err){$('#loginBox').style.display='';$('#ordersBox').style.display='none';$('#logout').style.display='none';$('#who').textContent='';if(err)$('#lErr').textContent=err},
 showOrders(email){$('#loginBox').style.display='none';$('#ordersBox').style.display='';$('#logout').style.display='';$('#who').textContent=email},
 setOrders(list,added){ORDERS=list;renderOrders();
  if(added.length){unseen+=added.length;badge();beep();
   if('Notification'in window&&Notification.permission==='granted')added.forEach(o=>new Notification(`Pesanan baru ${o.code}`,{body:`${o.name} · ${(ZC.packages[o.package]||{}).name||o.package} · ${rp(o.total)} · via ${o.channel}`}))}}
};
$('#search').addEventListener('input',renderOrders);
$('#notifBtn').onclick=()=>{if('Notification'in window)Notification.requestPermission().then(p=>alert(p==='granted'?'Notifikasi aktif. Biarkan tab ini terbuka.':'Notifikasi tidak diizinkan browser.'))};
$('#loginBtn').onclick=()=>window.ZNadmin&&window.ZNadmin.login($('#lEmail').value.trim(),$('#lPass').value);
$('#lPass').addEventListener('keydown',e=>{if(e.key==='Enter')$('#loginBtn').click()});
$('#logout').onclick=()=>window.ZNadmin&&window.ZNadmin.logout();
setInterval(()=>{if($('#ordersView').style.display!=='none'&&ORDERS.length)renderOrders()},60000);
