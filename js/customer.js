/* Halaman customer: pilih paket → desain → teks → data → pesan (WA / Shopee) */
(function(){
const C=window.ZN_CONFIG, PK=C.packages, AD=C.addons.bukuTHR;
const ord={pkg:'premium',size:'besar',sel:[],active:0,cat:'flower',side:'front'};
const txt={arabic:'عيد مبارك',title:'Selamat Hari Raya',subtitle:'Idul Fitri 1448 H',from:'',fontTitle:'Great Vibes'};
const idx=id=>TPL.findIndex(t=>t.id===id);
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),2200)};
const names=()=>$('#names').value.split('\n').map(x=>x.trim()).filter(Boolean);
const P=()=>PK[ord.pkg];
const unitPrice=(ch='wa')=>P().price[ord.size][ch];
const total=(ch='wa')=>unitPrice(ch)*Math.max(1,+$('#count').value||1)+AD.price[ch]*Math.max(0,+$('#addonQty').value||0);
const qtyAll=()=>P().qty*Math.max(1,+$('#count').value||1);

/* ---------- render bits ---------- */
function pkgs(){$('#pkgs').innerHTML=Object.entries(PK).map(([k,p])=>`<button data-p="${k}" class="${ord.pkg===k?'on':''}"><b>${p.name}</b><div class="pr">${rp(p.price[ord.size].wa)} <span style="font-weight:400;font-size:11px;color:#1faa59">via WA</span></div><small style="margin-bottom:3px">Shopee: ${rp(p.price[ord.size].shopee)}</small><small>${p.desc}</small></button>`).join('');
 $('#pkgs').querySelectorAll('button').forEach(b=>b.onclick=()=>{ord.pkg=b.dataset.p;fitSel();all()})}
function fitSel(){const p=P();ord.sel=ord.sel.filter(d=>p.tiers.includes(TPL[idx(d.id)].tier)).slice(0,p.designs);if(ord.active>=ord.sel.length)ord.active=Math.max(0,ord.sel.length-1)}
function cats(){$('#cats').innerHTML=CATS.map(([k,l])=>`<button class="tab ${ord.cat===k?'on':''}" data-c="${k}">${l}</button>`).join('');
 $('#cats').querySelectorAll('button').forEach(b=>b.onclick=()=>{ord.cat=b.dataset.c;cats();grid()})}
function grid(){const z=SIZES[ord.size],p=P();
 $('#grid').innerHTML=TPL.filter(t=>t.cat===ord.cat).map(t=>{const si=ord.sel.findIndex(d=>d.id===t.id),lock=!p.tiers.includes(t.tier);
  const need=t.tier==='sultan'?'Sultan':'Premium Box / Sultan';
  return `<div class="th ${si>=0?'sel':''} ${si>=0&&si===ord.active?'act':''} ${lock?'lock':''}" data-id="${t.id}"><img loading="lazy" src="${AITHUMB(t.id)}" style="aspect-ratio:${z.w}/${z.h}" alt="${t.name}"><span class="tier t-${t.tier}">${TIERS[t.tier]}</span>${si>=0?`<span class="chk">${si+1}</span>`:''}${lock?`<span class="lk">🔒 paket ${need}</span>`:''}<span class="nm">${t.name}</span></div>`}).join('');
 $('#grid').querySelectorAll('.th').forEach(el=>el.onclick=()=>pick(el.dataset.id));
 $('#selCount').textContent=`(${ord.sel.length}/${p.designs})`}
function pick(id){const p=P(),t=TPL[idx(id)],si=ord.sel.findIndex(d=>d.id===id);
 if(!p.tiers.includes(t.tier)){toast(`Desain ${TIERS[t.tier]} tersedia di paket ${t.tier==='sultan'?'Sultan':'Premium Box atau Sultan'}`);return}
 if(si>=0){ord.active=si}
 else if(ord.sel.length<p.designs){ord.sel.push({id,y:(AIT[id]&&AIT[id].y)||.45});ord.active=ord.sel.length-1}
 else if(p.designs===1){ord.sel=[{id,y:(AIT[id]&&AIT[id].y)||.45}];ord.active=0}
 else{toast(`Paket ${p.name} maksimal ${p.designs} desain — hapus salah satu dulu`);return}
 all()}
function chips(){$('#chips').innerHTML=ord.sel.map((d,i)=>`<span class="chip ${i===ord.active?'act':''}" data-i="${i}">${i+1}. ${TPL[idx(d.id)].name}<i data-x="${i}">×</i></span>`).join('');
 $('#chips').querySelectorAll('.chip').forEach(c=>c.onclick=e=>{const x=e.target.dataset.x;if(x!==undefined){ord.sel.splice(+x,1);if(ord.active>=ord.sel.length)ord.active=Math.max(0,ord.sel.length-1)}else ord.active=+c.dataset.i;all()})}
function stFor(d){st.mode='ai';st.size=ord.size;applyTplDefaults(st,idx(d.id));
 Object.assign(st.text,{arabic:txt.arabic,title:txt.title,subtitle:txt.subtitle,from:txt.from,fontTitle:txt.fontTitle,toPrefix:P().names?'Untuk':''});const yy=ord.size==='kecil'?d.yk:d.y;if(yy!=null)st.text.y=yy;}
function preview(){const d=ord.sel[ord.active],z=SIZES[ord.size];
 if(!d){$('#stage').innerHTML='<p class="hint" style="padding:40px 10px">Pilih desain dulu ✨</p>';$('#prevInfo').textContent='';return}
 stFor(d);const nm=P().names?(names()[0]||'Nama Penerima'):'';const w=ord.size==='besar'?220:300;
 const inn=ord.side==='front'?frontInner(st,nm):backInner(st);
 $('#stage').innerHTML=wrapSVG(inn,`width="${w}" height="${Math.round(w*z.h/z.w)}"`);
 const T=TPL[idx(d.id)];$('#prevInfo').textContent=`${T.name} · ${TIERS[T.tier]} · ${z.label}`;
 $('#tY').value=st.text.y}
function sum(){const p=P(),n=Math.max(1,+$('#count').value||1),aq=Math.max(0,+$('#addonQty').value||0);
 $('#sum').innerHTML=`<div class="row"><span>Paket ${p.name} × ${n}</span><span>${qtyAll()} amplop</span></div><div class="row"><span>${SIZES[ord.size].label}</span><span>${ord.sel.length}/${p.designs} desain</span></div>${aq?`<div class="row"><span>${AD.name} × ${aq}</span><span></span></div>`:''}<div class="row tot"><span>💬 Via WhatsApp</span><span>${rp(total('wa'))}</span></div><div class="row" style="font-weight:600"><span>🛒 Via Shopee</span><span>${rp(total('shopee'))}</span></div><p class="hint">Lebih hemat ${rp(total('shopee')-total('wa'))} kalau pesan lewat WhatsApp. Belum termasuk ongkir.</p>`}
function namesBox(){$('#namesBox').style.display=P().names?'':'none';const n=names().length,q=qtyAll();$('#nameCount').textContent=`${n}/${q}`}
function all(){pkgs();document.querySelectorAll('#sizeSeg button').forEach(b=>b.classList.toggle('on',b.dataset.size===ord.size));
 document.querySelectorAll('#sideSeg button').forEach(b=>b.classList.toggle('on',b.dataset.side===ord.side));
 grid();chips();namesBox();preview();sum()}

/* ---------- order ---------- */
function code(){const d=new Date(),a='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let r='';for(let i=0;i<4;i++)r+=a[Math.floor(Math.random()*a.length)];return `ZN${String(d.getMonth()+1).padStart(2,'0')}${String(d.getDate()).padStart(2,'0')}-${r}`}
function validate(){const e=[],p=P();
 if(ord.sel.length<p.designs)e.push(`Pilih ${p.designs} desain (baru ${ord.sel.length})`);
 if($('#cName').value.trim().length<2)e.push('Isi nama lengkap');
 const ph=$('#cPhone').value.replace(/[\s-]/g,'');if(!/^(\+?62|0)8\d{7,12}$/.test(ph))e.push('Nomor WhatsApp belum benar (contoh 08123456789)');
 if(!txt.from.trim())e.push('Isi nama keluarga di kolom "Dari"');
 if(p.names&&!names().length)e.push('Paket Sultan: tulis nama penerima');
 $('#err').textContent=e.join(' · ');return !e.length}
function buildOrder(channel){const p=P(),n=Math.max(1,+$('#count').value||1);
 return{code:code(),name:$('#cName').value.trim(),phone:waNum($('#cPhone').value),city:$('#cCity').value.trim(),note:$('#cNote').value.trim(),needDate:$('#cDate').value||'',
  channel,package:ord.pkg,size:ord.size,count:n,qty:p.qty*n,designs:ord.sel.map(d=>{stFor(d);return{id:d.id,y:+(+st.text.y).toFixed(2)}}),
  text:{arabic:txt.arabic,title:txt.title,subtitle:txt.subtitle,from:txt.from,fontTitle:txt.fontTitle},names:p.names?names().slice(0,200):[],
  addon:Math.max(0,+$('#addonQty').value||0),total:total(channel==='shopee'?'shopee':'wa')}}
function summaryText(o){const p=PK[o.package];return [`*Pesanan Amplop Lebaran — ${o.code}*`,`Nama: ${o.name}`,`No. WA: ${o.phone}`,o.city?`Kota: ${o.city}`:'',
 `Paket: ${p.name} × ${o.count} (${o.qty} amplop, ${SIZES[o.size].label})`,`Desain: ${o.designs.map(d=>`${d.id} ${TPL[idx(d.id)].name}`).join(', ')}`,
 `Tulisan: ${o.text.title} / ${o.text.subtitle}${o.text.arabic?' / '+o.text.arabic:''}`,`Dari: ${o.text.from}`,
 o.names.length?`Nama penerima (${o.names.length}): ${o.names.join(', ')}`:'',o.addon?`${AD.name}: ${o.addon}`:'',
 o.needDate?`Dibutuhkan: ${o.needDate}`:'',o.note?`Catatan: ${o.note}`:'',`Total: ${rp(o.total)} (belum ongkir)`].filter(Boolean).join('\n')}
async function submit(channel,btn){if(!validate()){toast('Lengkapi dulu ya 🙏');return}
 const o=buildOrder(channel);btn.disabled=true;const old=btn.textContent;btn.textContent='⏳ Menyimpan…';let saved=false,why='';
 for(let i=0;i<20&&!window.ZNsave&&C.firebase&&C.firebase.apiKey;i++)await new Promise(r=>setTimeout(r,250));
 try{if(window.ZNsave){await window.ZNsave(o);saved=true}else why='modul database belum termuat'}catch(e){console.warn(e);why=e.code||e.message}
 o._why=why;
 btn.disabled=false;btn.textContent=old;done(o,saved)}
function done(o,saved){const p=PK[o.package];let h=`<h2 style="margin:0 0 4px">🎉 Pesanan dibuat!</h2><p class="hint">Simpan kode ini:</p><div class="code">${o.code}</div>`;
 if(o.channel==='whatsapp'){const url=`https://wa.me/${C.waNumber}?text=${encodeURIComponent(summaryText(o))}`;
  h+=`<p>Tinggal satu langkah: kirim pesananmu ke WhatsApp kami.</p><a class="btn wa" href="${url}" target="_blank" rel="noopener">💬 Kirim ke WhatsApp</a>`}
 else{const url=(C.shopeeProduct||C.shopeeLinks[o.package]||C.shopeeUrl),V=C.shopeeVariant||{};
  h+=`<ol><li>Buka produk <b>Amplop Lebaran Custom zaynett_id</b> di Shopee.</li><li>Pilih variasi <b>Paket: ${V[o.package]||p.name}</b> dan <b>Ukuran: ${V[o.size]||SIZES[o.size].label}</b>, jumlah <b>${o.count}</b>, lalu checkout.</li><li>Tulis kode <b>${o.code}</b> di <i>Pesan untuk Penjual</i> (atau kirim lewat chat Shopee).</li></ol>
  <button class="btn ghost" id="cp">📋 Salin kode</button><a class="btn sp" href="${url}" target="_blank" rel="noopener">🛒 Buka Shopee zaynett_id</a>`}
 h+=`<p class="hint">Admin akan menghubungi <b>${o.phone}</b> untuk konfirmasi desain sebelum dicetak.${saved?'':' (Catatan: data belum tersimpan otomatis'+(o._why?' — '+o._why:'')+', pastikan kamu mengirim kode/pesan ini.)'}</p><button class="btn ghost" id="close">Tutup</button>`;
 $('#mbox').innerHTML=h;$('#modal').classList.add('on');
 $('#close').onclick=()=>$('#modal').classList.remove('on');
 const cp=$('#cp');if(cp)cp.onclick=()=>{navigator.clipboard.writeText(o.code).then(()=>toast('Kode disalin'))}}

/* ---------- init ---------- */
injectAIDefs($('#aiDefsWrap'));
$('#tTitle').value=txt.title;$('#tSub').value=txt.subtitle;$('#tFont').value=txt.fontTitle;
$('#addonLbl').textContent=`${AD.name} (${rp(AD.price.wa)}/buku)`;$('#addonDesc').textContent=`Tambahan: ${AD.name} — ${AD.desc}.`;
const bind=(id,k)=>$(id).addEventListener('input',e=>{txt[k]=e.target.value;preview()});
bind('#tTitle','title');bind('#tSub','subtitle');bind('#tFrom','from');
$('#tArabic').onchange=e=>{txt.arabic=e.target.value;preview()};$('#tFont').onchange=e=>{txt.fontTitle=e.target.value;preview()};
$('#tY').addEventListener('input',e=>{const d=ord.sel[ord.active];if(d){d[ord.size==='kecil'?'yk':'y']=+e.target.value;preview()}});
$('#names').addEventListener('input',()=>{namesBox();preview()});
['#count','#addonQty'].forEach(i=>$(i).addEventListener('input',()=>{namesBox();sum()}));
document.querySelectorAll('#sizeSeg button').forEach(b=>b.onclick=()=>{ord.size=b.dataset.size;all()});
document.querySelectorAll('#sideSeg button').forEach(b=>b.onclick=()=>{ord.side=b.dataset.side;all()});
$('#orderWA').onclick=e=>submit('whatsapp',e.currentTarget);$('#orderSP').onclick=e=>submit('shopee',e.currentTarget);
$('#modal').onclick=e=>{if(e.target.id==='modal')$('#modal').classList.remove('on')};
const pre=new URLSearchParams(location.search);if(pre.get('paket')&&PK[pre.get('paket')])ord.pkg=pre.get('paket');if(pre.get('desain')&&idx(pre.get('desain'))>=0){fitSel();pick(pre.get('desain'))}
cats();all();
document.fonts&&document.fonts.ready.then(preview);
})();
