/* =========================================================
   PENGATURAN TOKO — ubah bagian ini saja
   ========================================================= */
window.ZN_CONFIG = {
  brand: 'zaynett_id',
  waNumber: '628981900372',                 // nomor WhatsApp Bisnis (format 62...)
  shopeeUrl: 'https://shopee.co.id/zaynett_id',
  // link 1 listing Shopee (variasi Paket × Ukuran). Isi setelah produk tayang; kosong = link toko di atas
  shopeeProduct: 'https://shopee.co.id/Amplop-Lebaran-Custom-Nama-Premium-Angpao-THR-Idul-Fitri-2027-Desain-Lukis-Box-Hampers-Isi-10-20-i.27433566.54722442131',
  // nama variasi persis seperti di Shopee
  shopeeVariant: { basic: 'Basic', premium: 'Premium Box', sultan: 'Sultan', besar: 'Besar 7x16', kecil: 'Kecil 7x9' },
  shopeeLinks: { basic: '', premium: '', sultan: '' },

  // email akun admin di Firebase Authentication (harus sama dengan di firestore.rules)
  adminEmail: 'mulaikini24@gmail.com',

  // tempel dari Firebase Console > Project settings > Your apps > Web app > Config
  firebase: {
    apiKey: 'AIzaSyANfTIGgx5pdzaY1SjVRafsVuPbbkU8Qtc',
    authDomain: 'zaynett-amplop.firebaseapp.com',
    projectId: 'zaynett-amplop',
    storageBucket: 'zaynett-amplop.firebasestorage.app',
    messagingSenderId: '1027272090764',
    appId: '1:1027272090764:web:fe10b36a699268b6de87a9'
  },


  /* Harga Shopee  = (3 × HPP + Rp1.250) ÷ 0,9  (sudah menanggung admin Shopee 10%)
     Harga WhatsApp = 3 × HPP                    (tanpa potongan admin → lebih murah ±11%)
     HPP per amplop: Besar ±Rp2.375 (kertas Rp525 + tinta ±Rp1.800 + lem)
                     Kecil ±Rp1.600 (kertas Rp350 + tinta ±Rp1.200 + lem)   */
  packages: {
    basic:   { name: 'Basic',       qty: 10, designs: 1, tiers: ['basic'],                     names: false,
               price: { besar: { wa: 74900,  shopee: 83900 },  kecil: { wa: 51900,  shopee: 58900 } },  desc: '10 amplop · 1 desain · nama keluarga · plastik OPP + stiker segel' },
    premium: { name: 'Premium Box', qty: 15, designs: 3, tiers: ['basic', 'premium'],          names: false,
               price: { besar: { wa: 129900, shopee: 145900 }, kecil: { wa: 94900,  shopee: 106900 } }, desc: '15 amplop · 3 desain · box + pita + kartu ucapan' },
    sultan:  { name: 'Sultan',      qty: 20, designs: 4, tiers: ['basic', 'premium', 'sultan'], names: true,
               price: { besar: { wa: 187900, shopee: 209900 }, kecil: { wa: 141900, shopee: 158900 } }, desc: '20 amplop · 4 desain bebas · nama penerima tiap amplop · hard box + kartu QR ucapan' }
  },
  addons: {
    bukuTHR: { name: 'Buku THR Anak', price: { wa: 12900, shopee: 14900 }, desc: 'catat THR, target menabung, mewarnai' }
  }
};
