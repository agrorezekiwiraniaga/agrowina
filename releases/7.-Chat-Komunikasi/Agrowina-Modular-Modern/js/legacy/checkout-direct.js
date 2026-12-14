/* === AGROWINA v2 — Checkout Direct Payment (frontend only, no backend) === */
/* Aturan: Agrowina TIDAK menampung dana. Buyer transfer langsung ke penjual. */
(function(){
  // Normalisasi stok jadi angka agar bisa dikurangi. Produk lama stoknya string.
  function agParseStock(p){
    if(typeof p.stockQty==='number') return p.stockQty;
    var m=String(p.stock||'').match(/([\d.,]+)/);
    if(m) return parseFloat(m[1].replace(/\./g,'').replace(/,/,'.'));
    return 999999; // "Tersedia" = anggap stok besar, tapi tetap tampil apa adanya
  }
  function agStockLabel(p){
    if(typeof p.stockQty==='number') return p.stockQty+' '+ (p.unit||'kg') + (p.stockQty<=0?' · Habis':'');
    return p.stock||'Tersedia';
  }
  window.agParseStock=agParseStock; window.agStockLabel=agStockLabel;
  // Simpan stok awal sekali
  try{ products.forEach(function(p){ if(typeof p.stockQty!=='number') p.stockQty=agParseStock(p); }); }catch(e){}

  var S={ qty:1, delivery:'pickup', pay:'Transfer Bank', name:'', phone:'', address:'', note:'', date:'' };
  function agShipCost(){ if(S.delivery==='pickup') return 0; if(S.delivery==='kurir') return 15000; return 25000; }
  function agTotals(p){ var sub=S.qty*(Number(p.price)||0); var ship=agShipCost(); return {sub:sub, ship:ship, fee:0, total:sub+ship}; }
  function agRefreshCheckout(id){
    var p=products.find(function(x){return x.id===id}); if(!p) return;
    var t=agTotals(p);
    var el=document.getElementById('agCoSub'); if(el) el.textContent=rupiah(t.sub);
    el=document.getElementById('agCoShip'); if(el) el.textContent=t.ship===0?'Gratis':rupiah(t.ship);
    el=document.getElementById('agCoTotal'); if(el) el.textContent=rupiah(t.total);
    el=document.getElementById('agCoQty'); if(el) el.textContent=S.qty+' '+(p.unit||'kg');
    var max=agParseStock(p);
    var warn=document.getElementById('agCoWarn'); if(warn) warn.textContent = S.qty>max ? ('Stok hanya '+max+' '+(p.unit||'kg')) : (max<=5?'Sisa stok tinggal '+max+' '+(p.unit||'kg'):'Stok tersedia');
    // radio selected style
    document.querySelectorAll('[data-ag-del]').forEach(function(l){ l.classList.toggle('sel', l.getAttribute('data-ag-del')===S.delivery); });
    document.querySelectorAll('[data-ag-pay]').forEach(function(l){ l.classList.toggle('sel', l.getAttribute('data-ag-pay')===S.pay); });
    var addr=document.getElementById('agCoAddrWrap'); if(addr) addr.style.display = S.delivery==='pickup' ? 'none':'block';
  }
  window.agCoSetQty=function(id,d){
    var p=products.find(function(x){return x.id===id}); if(!p) return;
    S.qty=Math.max(1, Math.min(agParseStock(p), S.qty+d));
    var inp=document.getElementById('agCoQtyInput'); if(inp) inp.value=S.qty;
    agRefreshCheckout(id);
  };
  window.agCoInputQty=function(id,v){
    var p=products.find(function(x){return x.id===id}); if(!p) return;
    var n=parseInt(v,10); if(isNaN(n)||n<1) n=1; S.qty=Math.min(n, agParseStock(p));
    var inp=document.getElementById('agCoQtyInput'); if(inp) inp.value=S.qty;
    agRefreshCheckout(id);
  };
  window.agCoSet=function(id,k,v){ S[k]=v; agRefreshCheckout(id); };
  window.agCoSync=function(){ S.name=document.getElementById('agCoName')?.value||''; S.phone=document.getElementById('agCoPhone')?.value||''; S.address=document.getElementById('agCoAddr')?.value||''; S.note=document.getElementById('agCoNote')?.value||''; S.date=document.getElementById('agCoDate')?.value||''; };

  // OVERRIDE: detail produk -> tombol checkout, bukan "Ajukan pembelian" kosong
  window.detailProduct=function(id){
    var p=products.find(function(x){return x.id===id}); if(!p) return;
    var soldOut=agParseStock(p)<=0;
    showModal(p.name, '<div class="detailhero">'+escapeHTML(p.emoji)+'</div><div class="badge">'+escapeHTML(p.category)+'</div><div class="detailprice">'+rupiah(p.price)+' / '+escapeHTML(p.unit)+'</div><p style="color:var(--muted);font-size:13px">'+escapeHTML(p.desc)+'</p><div class="detailgrid"><div><small>Ketersediaan</small><b>'+escapeHTML(agStockLabel(p))+'</b></div><div><small>Kualitas</small><b>'+escapeHTML(p.grade)+'</b></div><div><small>Lokasi</small><b>'+escapeHTML(p.location)+'</b></div><div><small>Penjual</small><b>'+escapeHTML(p.seller)+'</b></div></div><div class="notice">💡 <b>Direct Payment:</b> Kamu bayar langsung ke penjual. Agrowina tidak menampung / menahan dana.</div><div class="form-actions"><button class="secondary" onclick="startChat('+jsArg(p.seller)+','+jsArg(p.name)+')">Hubungi penjual</button><button class="primary" '+(soldOut?'disabled style="opacity:.5"':'onclick="openCheckout('+Number(p.id)+')"')+'>'+(soldOut?'Stok Habis':'Beli Sekarang')+'</button></div>');
  };

  window.openCheckout=function(id){
    var p=products.find(function(x){return x.id===id}); if(!p) return;
    if(agParseStock(p)<=0){ toast('Stok produk ini habis'); return; }
    S={qty:1, delivery:'pickup', pay:'Transfer Bank', name:(typeof personalProfile!=='undefined'&&personalProfile.name)||'', phone:(typeof personalProfile!=='undefined'&&personalProfile.phone)||'', address:(typeof personalProfile!=='undefined'&&personalProfile.location)||'', note:'', date:''};
    var t=agTotals(p);
    showModal('Checkout — '+p.name,
      '<div class="ag-checkout-step"><span class="on">1 · Jumlah & Kirim</span><span>2 · Bayar ke Penjual</span><span>3 · Konfirmasi</span></div>'
      +'<div class="listcard"><div class="row"><div class="avatar">'+escapeHTML(p.emoji)+'</div><div class="grow"><h3>'+escapeHTML(p.name)+'</h3><p>'+escapeHTML(p.seller)+' · '+escapeHTML(p.location)+'</p></div><b>'+rupiah(p.price)+'/'+escapeHTML(p.unit)+'</b></div></div>'
      +'<div class="field"><label>Jumlah ('+escapeHTML(p.unit)+')</label><div class="ag-qty"><button type="button" onclick="agCoSetQty('+Number(p.id)+',-1)">−</button><input id="agCoQtyInput" type="number" min="1" max="'+agParseStock(p)+'" value="1" style="width:80px;text-align:center" oninput="agCoInputQty('+Number(p.id)+',this.value)"><button type="button" onclick="agCoSetQty('+Number(p.id)+',1)">+</button><small id="agCoWarn" style="color:var(--muted)"></small></div></div>'
      +'<div class="field"><label>Pengiriman</label><div class="ag-radio">'
      +'<label data-ag-del="pickup" class="sel" onclick="agCoSet('+Number(p.id)+',\'delivery\',\'pickup\')">🏪 <b>Ambil di Tempat</b><br><small>Gratis · Janjian via chat</small><input type="radio" name="del"></label>'
      +'<label data-ag-del="kurir" onclick="agCoSet('+Number(p.id)+',\'delivery\',\'kurir\')">🛵 <b>Kurir Penjual</b><br><small>'+rupiah(15000)+' · Area lokal</small><input type="radio" name="del"></label>'
      +'<label data-ag-del="ekspedisi" onclick="agCoSet('+Number(p.id)+',\'delivery\',\'ekspedisi\')">🚚 <b>Ekspedisi</b><br><small>'+rupiah(25000)+' · Estimasi di chat</small><input type="radio" name="del"></label></div></div>'
      +'<div id="agCoAddrWrap" style="display:none"><div class="field"><label>Alamat pengiriman</label><textarea id="agCoAddr" rows="2" placeholder="Nama jalan, patokan, kecamatan, kota">'+escapeHTML(S.address)+'</textarea></div></div>'
      +'<div class="field"><label>Nama penerima</label><input id="agCoName" value="'+escapeHTML(S.name)+'" placeholder="Nama lengkap penerima"></div>'
      +'<div class="field"><label>HP penerima</label><input id="agCoPhone" value="'+escapeHTML(S.phone)+'" placeholder="08xxxxxxxxxx"></div>'
      +'<div class="field"><label>Tanggal kirim / ambil yang diinginkan (opsional)</label><input id="agCoDate" type="date"></div>'
      +'<div class="field"><label>Catatan untuk penjual (opsional)</label><input id="agCoNote" placeholder="Contoh: pilih yang masih segar, jam 10 pagi"></div>'
      +'<div class="field"><label>Metode bayar langsung ke penjual</label><div class="ag-radio">'
      +'<label data-ag-pay="Transfer Bank" class="sel" onclick="agCoSet('+Number(p.id)+',\'pay\',\'Transfer Bank\')">🏦 <b>Transfer Bank</b><br><small>Penjual kirim no. rekening via chat</small></label>'
      +'<label data-ag-pay="QRIS" onclick="agCoSet('+Number(p.id)+',\'pay\',\'QRIS\')">📱 <b>QRIS Penjual</b><br><small>Scan QR milik penjual</small></label>'
      +'<label data-ag-pay="COD" onclick="agCoSet('+Number(p.id)+',\'pay\',\'COD\')">💵 <b>COD / Bayar di Tempat</b><br><small>Bayar saat barang diterima</small></label></div></div>'
      +'<div class="ag-summary"><div class="row2"><span><span id="agCoQty">1 '+(p.unit||'kg')+'</span> × '+rupiah(p.price)+'</span><b id="agCoSub">'+rupiah(t.sub)+'</b></div><div class="row2"><span>Ongkir</span><b id="agCoShip">Gratis</b></div><div class="row2"><span>Biaya layanan Agrowina</span><b>Rp 0 — Direct Payment</b></div><div class="row2 total"><span>Total yang dibayar ke penjual</span><b id="agCoTotal">'+rupiah(t.total)+'</b></div></div>'
      +'<div class="notice">⚠️ Cek lagi nominal & nama penerima sebelum transfer. Agrowina tidak bertanggung jawab atas transfer ke rekening yang bukan milik penjual yang tertera di chat. Simpan bukti transfer.</div>'
      +'<div class="form-actions"><button class="secondary" onclick="closeModal()">Batal</button><button class="primary" onclick="confirmCheckout('+Number(p.id)+')">Buat Pesanan</button></div>');
    agRefreshCheckout(id);
  };

  window.confirmCheckout=function(id){
    var p=products.find(function(x){return x.id===id}); if(!p) return;
    agCoSync();
    if(!S.name.trim()){ toast('Nama penerima wajib diisi'); return; }
    if(!/^08\d{8,11}$/.test(S.phone.replace(/[\s-]/g,''))){ toast('Nomor HP penerima belum valid (08...)'); return; }
    if(S.delivery!=='pickup' && !S.address.trim()){ toast('Alamat pengiriman wajib diisi'); return; }
    if(S.qty>agParseStock(p)){ toast('Jumlah melebihi stok'); return; }
    var t=agTotals(p);
    var no='AGR-'+String(orders.length+22).padStart(5,'0');
    var deliveryLabel=S.delivery==='pickup'?'Ambil di Tempat':S.delivery==='kurir'?'Kurir Penjual':'Ekspedisi';
    // Kurangi stok — ini yang dulu hilang
    p.stockQty=agParseStock(p)-S.qty;
    if(typeof p.stockQty==='number' && p.stockQty<9999) p.stock='Sisa '+p.stockQty+' '+(p.unit||'kg');
    orders.unshift({no:no, name:p.name, productId:p.id, seller:p.seller, qty:S.qty+' '+(p.unit||'kg'), qtyNum:S.qty, unitPrice:Number(p.price)||0, subtotal:t.sub, shipping:t.ship, fee:0, amount:t.total, total:rupiah(t.total), status: S.pay==='COD' ? 'Menunggu Pengiriman' : 'Menunggu Pembayaran', role:'Pembelian', channel:'Pasar', paymentStatus: S.pay==='COD' ? 'COD — bayar saat terima barang' : 'Belum dibayar — transfer langsung ke penjual', paymentMethod:S.pay, delivery:deliveryLabel, deliveryCode:S.delivery, receiver:S.name, phone:S.phone, address:S.delivery==='pickup'?'Ambil di tempat — janjian via chat':S.address, note:S.note, wantDate:S.date, timeline:['Pesanan dibuat']});
    closeModal(); go('aktivitas'); awActivityTab='pesanan'; render(); toast('Pesanan '+no+' dibuat · Total '+rupiah(t.total));
    setTimeout(function(){ orderDetail(no); }, 250);
  };

  // OVERRIDE orderDetail: hilangkan dropdown bebas ganti status, ganti jadi aksi sesuai status
  window.orderDetail=function(no){
    var o=orders.find(function(x){return x.no===no}); if(!o) return;
    var isMarket=o.channel==='Agrowina Market';
    var steps=['Dibuat','Dibayar','Dikirim','Selesai'];
    var doneIdx = o.status==='Selesai'?4 : o.status==='Dalam Pengiriman'?3 : (o.status==='Pembayaran Berhasil'||o.status==='Diproses'||o.status==='Menunggu Konfirmasi Pembayaran')?2 : o.status==='Menunggu Pembayaran'?1 : 1;
    var actions='';
    if(o.status==='Menunggu Pembayaran' && !isMarket) actions='<button class="primary" style="width:100%;margin:10px 0" onclick="openDirectPayment('+jsArg(o.no)+')">Lihat Cara Bayar ke Penjual</button>';
    if(o.status==='Menunggu Pembayaran' && isMarket) actions='<button class="primary" style="width:100%;margin:10px 0" onclick="openPayment('+jsArg(o.no)+')">Lanjutkan Pembayaran (Simulasi)</button>';
    if(o.status==='Menunggu Konfirmasi Pembayaran') actions='<div class="notice">Menunggu penjual cek mutasi / bukti transfer. Kalau penjual belum respon 1×24 jam, hubungi via chat.</div><button class="secondary" style="width:100%;margin:6px 0" onclick="sellerConfirmPayment('+jsArg(o.no)+')">Konfirmasi sebagai Penjual (demo)</button>';
    if(o.status==='Pembayaran Berhasil' || o.status==='Diproses') actions='<button class="primary" style="width:100%;margin:10px 0" onclick="sellerShipOrder('+jsArg(o.no)+')">Tandai Dikirim (Penjual)</button>';
    if(o.status==='Dalam Pengiriman') actions='<button class="primary" style="width:100%;margin:10px 0" onclick="buyerReceiveOrder('+jsArg(o.no)+')">Barang Diterima — Selesaikan Pesanan</button><button class="secondary" style="width:100%" onclick="openDispute('+jsArg(o.no)+')">Laporkan Masalah</button>';
    if(o.status==='Selesai') actions='<div class="notice">✅ Pesanan selesai. Terima kasih!</div>';
    if(o.status==='Dibatalkan') actions='<div class="notice">Pesanan dibatalkan. Stok sudah dikembalikan.</div>';
    var canCancel=['Menunggu Pembayaran','Menunggu Konfirmasi'].includes(o.status);
    showModal('Detail pesanan',
      '<div class="ag-timeline">'+steps.map(function(s,i){return '<div class="'+(i<doneIdx?'done':'')+'"><i>'+(i<doneIdx?'✓':i+1)+'</i>'+s+'</div>'}).join('')+'</div>'
      +'<div class="listcard"><b>'+escapeHTML(o.no)+'</b><p>'+escapeHTML(o.name)+' · '+escapeHTML(o.seller||'')+'</p><p>'+escapeHTML(o.qty)+' · '+escapeHTML(o.delivery||'')+'</p><h3>'+escapeHTML(o.total)+'</h3><span class="badge gold">'+escapeHTML(o.status)+'</span></div>'
      +(o.subtotal!=null ? '<div class="ag-summary"><div class="row2"><span>Subtotal ('+escapeHTML(o.qty)+')</span><b>'+rupiah(o.subtotal)+'</b></div><div class="row2"><span>Ongkir — '+escapeHTML(o.delivery||'')+'</span><b>'+(o.shipping?rupiah(o.shipping):'Gratis')+'</b></div><div class="row2"><span>Biaya layanan</span><b>Rp 0</b></div><div class="row2 total"><span>Total</span><b>'+rupiah(o.amount||o.subtotal)+'</b></div></div>' : '')
      +'<div class="listcard"><h3>Penerima & Pengiriman</h3><p><b>'+escapeHTML(o.receiver||'—')+'</b> · '+escapeHTML(o.phone||'')+'</p><p>'+escapeHTML(o.address||'')+'</p>'+(o.note?'<p>Catatan: '+escapeHTML(o.note)+'</p>':'')+'</div>'
      +'<div class="notice"><b>Pembayaran:</b> '+escapeHTML(o.paymentMethod||'—')+' · '+escapeHTML(o.paymentStatus||'Belum ada pembayaran')+'<br>'+(isMarket?'Pembayaran simulasi Market.':'<b>Direct Payment:</b> Agrowina tidak menerima / menahan dana. Buyer transfer langsung ke penjual.')+'</div>'
      +actions
      +(canCancel?'<button class="secondary" style="width:100%;margin-top:6px;color:#b3483f" onclick="cancelOrder('+jsArg(o.no)+')">Batalkan Pesanan</button>':'')
      +'<div class="field" style="margin-top:12px"><label>Riwayat (frontend)</label><p style="font-size:12px;color:var(--muted)">'+escapeHTML((o.timeline||['Pesanan dibuat']).join(' → '))+'</p></div>');
  };

  window.sellerConfirmPayment=function(no){ var o=orders.find(function(x){return x.no===no}); if(!o) return; o.status='Pembayaran Berhasil'; o.paymentStatus='Dikonfirmasi penjual'; o.timeline=(o.timeline||[]); o.timeline.push('Pembayaran dikonfirmasi penjual'); closeModal(); go('aktivitas'); toast('Pembayaran dikonfirmasi — penjual bisa kirim barang'); };
  window.sellerShipOrder=function(no){ var o=orders.find(function(x){return x.no===no}); if(!o) return; o.status='Dalam Pengiriman'; o.timeline=(o.timeline||[]); o.timeline.push('Dikirim'); closeModal(); go('aktivitas'); toast('Pesanan ditandai dikirim'); };
  window.buyerReceiveOrder=function(no){ var o=orders.find(function(x){return x.no===no}); if(!o) return; o.status='Selesai'; o.paymentStatus='Selesai — barang diterima'; o.timeline=(o.timeline||[]); o.timeline.push('Barang diterima buyer'); closeModal(); go('aktivitas'); toast('Pesanan selesai. Makasih cuy!'); };
  window.cancelOrder=function(no){ var o=orders.find(function(x){return x.no===no}); if(!o) return; if(!confirm('Batalkan pesanan '+no+'? Stok akan dikembalikan.')) return; o.status='Dibatalkan'; o.paymentStatus='Dibatalkan'; var p=products.find(function(x){return x.id===o.productId}); if(p && typeof o.qtyNum==='number'){ p.stockQty=(typeof p.stockQty==='number'?p.stockQty:agParseStock(p))+o.qtyNum; p.stock='Sisa '+p.stockQty+' '+(p.unit||'kg'); } o.timeline=(o.timeline||[]); o.timeline.push('Dibatalkan — stok dikembalikan'); closeModal(); go('aktivitas'); toast('Pesanan dibatalkan'); };
  window.openDispute=function(no){ showModal('Laporkan masalah', '<p style="font-size:13px">Pesanan <b>'+escapeHTML(no)+'</b></p><div class="field"><label>Masalahnya apa?</label><select id="agDisputeType"><option>Barang belum sampai</option><option>Barang rusak / busuk</option><option>Jumlah kurang</option><option>Kualitas tidak sesuai</option><option>Penjual tidak merespons</option></select></div><div class="field"><label>Ceritain kronologinya</label><textarea id="agDisputeDesc" rows="3" placeholder="Contoh: pesan 10kg, yang datang 8kg..."></textarea></div><div class="notice">Di versi frontend ini, laporan disimpan sebagai catatan di pesanan + diarahkan ke chat penjual. Penyelesaian sengketa resmi butuh backend + bukti foto.</div><div class="form-actions"><button class="secondary" onclick="closeModal()">Batal</button><button class="primary" onclick="submitDispute('+jsArg(no)+')">Kirim Laporan</button></div>'); };
  window.submitDispute=function(no){ var o=orders.find(function(x){return x.no===no}); if(!o) return; var t=document.getElementById('agDisputeType').value; o.timeline=(o.timeline||[]); o.timeline.push('Dilaporkan: '+t); o.status='Dalam Pengiriman'; closeModal(); toast('Laporan dicatat — lanjut negosiasi via chat ya'); };

  // OVERRIDE openDirectPayment: form bukti transfer yang proper, bukan cuma tombol "Tandai sudah dibayar"
  window.openDirectPayment=function(no){
    var o=orders.find(function(x){return x.no===no}); if(!o) return;
    showModal('Bayar Langsung ke Penjual',
      '<div class="ag-checkout-step"><span>1 · Jumlah & Kirim</span><span class="on">2 · Bayar ke Penjual</span><span>3 · Konfirmasi</span></div>'
      +'<div class="listcard"><b>'+escapeHTML(o.no)+'</b><p>'+escapeHTML(o.name)+' · '+escapeHTML(o.seller||'')+'</p><h3>'+rupiah(o.amount||o.subtotal||0)+'</h3><p style="font-size:12px;color:var(--muted)">Transfer <b>nominal persis</b> ini. Beda nominal = penjual susah verifikasi.</p></div>'
      +'<div class="notice">1️⃣ Chat penjual dulu, minta <b>nama pemilik rekening + no. rekening / QRIS atas nama penjual</b> yang sama dengan nama di profil.<br>2️⃣ Transfer dari rekening kamu.<br>3️⃣ Isi form di bawah + simpan bukti transfer (screenshot) di HP kamu.<br>⚠️ Agrowina <b>tidak</b> menampung dana. Jangan transfer ke rekening atas nama lain / admin / perantara.</div>'
      +'<div class="field"><label>Metode yang dipakai</label><select id="agPayMethod"><option>Transfer Bank</option><option>QRIS</option><option>COD</option></select></div>'
      +'<div class="field"><label>Bank / e-wallet pengirim</label><input id="agPayBank" placeholder="Contoh: BCA / BRI / DANA"></div>'
      +'<div class="field"><label>Nama pemilik rekening penjual (sesuai bukti)</label><input id="agPayTo" placeholder="Harus sama dengan nama penjual"></div>'
      +'<div class="field"><label>Nominal yang ditransfer (Rp)</label><input id="agPayAmount" type="number" value="'+(o.amount||'')+'" placeholder="Harus sama dengan total"></div>'
      +'<div class="field"><label>No. referensi / berita transfer (kalau ada)</label><input id="agPayRef" placeholder="Contoh: TRF123 / berita: AGR-..."></div>'
      +'<div class="form-actions"><button class="secondary" onclick="closeModal()">Nanti</button><button class="primary" onclick="markDirectPayment('+jsArg(o.no)+')">Saya Sudah Transfer</button></div>');
  };
  window.markDirectPayment=function(no){
    var o=orders.find(function(x){return x.no===no}); if(!o) return;
    var bank=document.getElementById('agPayBank')?.value.trim(), to=document.getElementById('agPayTo')?.value.trim(), amt=Number(document.getElementById('agPayAmount')?.value||0), ref=document.getElementById('agPayRef')?.value.trim(), method=document.getElementById('agPayMethod')?.value||o.paymentMethod;
    if(!bank){ toast('Isi bank / e-wallet pengirim dulu'); return; }
    if(!to){ toast('Isi nama pemilik rekening penjual'); return; }
    if(!amt || amt!==o.amount){ toast('Nominal harus sama persis dengan total: '+rupiah(o.amount)); return; }
    o.paymentMethod=method; o.paymentStatus='Menunggu konfirmasi penjual — '+method+' · Ref: '+(ref||'-'); o.status='Menunggu Konfirmasi Pembayaran'; o.timeline=(o.timeline||[]); o.timeline.push('Buyer klaim sudah transfer ('+method+')');
    try{ agPaymentLog.unshift({no:no, amount:o.amount||0, method:method, status:o.paymentStatus, at:new Date().toISOString()}); }catch(e){}
    closeModal(); go('aktivitas'); toast('Oke, tinggal nunggu penjual konfirmasi');
  };
  // createOrder lama jangan dipakai lagi — arahkan ke checkout
  window.createOrder=function(id){ openCheckout(id); };
})();
