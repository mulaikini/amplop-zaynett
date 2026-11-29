/* Firebase realtime untuk dashboard admin */
const C = window.ZN_CONFIG, UI = window.ZNui;
if (!C.firebase || !C.firebase.apiKey) {
  UI.noFirebase();
} else {
  const V = 'https://www.gstatic.com/firebasejs/10.12.2/';
  const { initializeApp } = await import(V + 'firebase-app.js');
  const { getAuth, signInWithEmailAndPassword, onAuthStateChanged, signOut } = await import(V + 'firebase-auth.js');
  const { getFirestore, collection, query, orderBy, limit, onSnapshot, doc, updateDoc, deleteDoc } = await import(V + 'firebase-firestore.js');
  const app = initializeApp(C.firebase), auth = getAuth(app), db = getFirestore(app);
  let unsub = null;
  window.ZNadmin = {
    login: (e, p) => signInWithEmailAndPassword(auth, e, p).catch(err => UI.showLogin('Gagal masuk: ' + err.code)),
    logout: () => signOut(auth),
    setStatus: (id, status) => updateDoc(doc(db, 'orders', id), { status }).catch(e => alert('Gagal ubah status: ' + e.code)),
    remove: (id) => deleteDoc(doc(db, 'orders', id)).catch(e => alert('Gagal hapus: ' + e.code))
  };
  onAuthStateChanged(auth, (user) => {
    if (unsub) { unsub(); unsub = null; }
    if (!user) { UI.showLogin(); return; }
    UI.showOrders(user.email);
    let first = true;
    const q = query(collection(db, 'orders'), orderBy('createdAt', 'desc'), limit(500));
    unsub = onSnapshot(q, (snap) => {
      const list = snap.docs.map(d => ({ id: d.id, ...d.data(), createdAt: d.data().createdAt ? d.data().createdAt.toDate() : null }));
      const added = first ? [] : snap.docChanges().filter(c => c.type === 'added').map(c => list.find(o => o.id === c.doc.id)).filter(Boolean);
      first = false;
      UI.setOrders(list, added);
    }, (err) => UI.showLogin('Akses ditolak (' + err.code + '). Pastikan email ini sama dengan adminEmail di firestore.rules.'));
  });
}
