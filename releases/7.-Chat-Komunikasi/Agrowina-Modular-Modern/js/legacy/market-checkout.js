/* === AGROWINA v3 — Pisah logika Pasar (C2C) vs Market (B2C + kurir) === */
(function(){
  // ---------- PASAR : user vs user, TANPA kurir / ongkir / alamat kirim ----------
  var P={qty:1, handover:'pickup', pay:'Transfer Bank', name:'', phone:'', date:'', note:''};
  window.agCoSet=function(id,k,v){ P[k]=v; agPasarRefresh(id); };
  window.agCoSetQty=function(id,d){ var p=products.find(function(x){return x.id===id}); if(!p) return; P.qty=Math.max(1, Math.min(agParseStock(p), P.qty+d)); var i=document.getElementById('agCoQtyInput'); if(i) i.value=P.qty; agPasarRefresh(id); };
  window.agCoInputQty=function(id,v){ var p=products.find(function(x){return x.id===id}); if(!p) return; var n=parseInt(v,10); if(isNaN(n)||n<1) n=1; P.qty=Math.min(n, agParseStock(p)); var i=document.getElementById('agCoQtyInput'); if(i) i.value=P.qty; agPasarRefresh(id); };
  function agPasarRefresh(id){
    var p=products.find(function(x){return x.id===id}); if(!p) return;
    var sub=P.qty*(Number(p.price)||0);
    var el=document.getElementById('agCoSub'); if(el) el.textContent=rupiah(sub);
    el=document.getElementById('agCoTotal'); if(el) el.textContent=rupiah(sub);
    el=document.getElementById('agCoQty'); if(el) el.textContent=P.qty+' '+(p.unit||'kg');
    document.querySelectorAll('[data-ag-hand]').forEach(function(l){ l.classList.toggle('sel', l.getAttribute('data-ag-hand')===P.handover); });
    document.querySelectorAll('[data-ag-pay]').forEach(function(l){ l.classList.toggle('sel', l.getAttribute('data-ag-pay')===P.pay); });
    var w=document.getElementById('agCoWarn'); if(w) w.textContent = P.qty>agParseStock(p) ? 'Stok hanya '+agParseStock(p)+' '+(p.unit||'kg') : '';
  }
  window.agPasarRefresh=agPasarRefresh;
  window.openCheckout=function(id){
    var p=products.find(function(x){return x.id===id}); if(!p) return;
    if(agParseStock(p)<=0){ toast('Stok produk ini habis'); return; }
    P={qty:1, handover:'pickup', pay:'Transfer Bank', name:(typeof personalProfile!=='undefined'&&personalProfile.name)||'', phone:(typeof personalProfile!=='undefined'&&personalProfile.phone)||'', date:'', note:''};
    showModal('Checkout Pasar — '+p.name,
      '<div class="notice">🤝 <b>Pasar = user vs user.</b> Nggak ada kurir Agrowina, nggak ada ongkir di app. Serah terima & ongkir (kalau ada) diatur berdua lewat chat.</div>'
      +'<div class="listcard"><div class="row"><div class="avatar">'+escapeHTML(p.emoji)+'</div><div class="grow"><h3>'+escapeHTML(p.name)+'</h3><p>'+escapeHTML(p.seller)+' · '+escapeHTML(p.location)+'</p></div><b>'+rupiah(p.price)+'/'+escapeHTML(p.unit)+'</b></div></div>'
      +'<div class="field"><label>Jumlah ('+escapeHTML(p.unit)+')</label><div class="ag-qty"><button type="button" onclick="agCoSetQty('+Number(p.id)+',-1)">−</button><input id="agCoQtyInput" type="number" min="1" max="'+agParseStock(p)+'" value="1" style="width:80px;text-align:center" oninput="agCoInputQty('+Number(p.id)+',this.value)"><button type="button" onclick="agCoSetQty('+Number(p.id)+',1)">+</button><small id="agCoWarn" style="color:var(--muted)"></small></div></div>'
      +'<div class="field"><label>Cara serah terima — disepakati via chat</label><div class="ag-radio">'
      +'<label data-ag-hand="pickup" class="sel" onclick="agCoSet('+Number(p.id)+',\'handover\',\'pickup\')">🏪 <b>Ambil di Lokasi Penjual</b><br><small>Lu dateng ke lokasi penjual</small></label>'
      +'<label data-ag-hand="meetup" onclick="agCoSet('+Number(p.id)+',\'handover\',\'meetup\')">📍 <b>Ketemuan / COD</b><br><small>Janjian titik & jam di chat</small></label>'
      +'<label data-ag-hand="seller-deliver" onclick="agCoSet('+Number(p.id)+',\'handover\',\'seller-deliver\')">🛵 <b>Diantar Penjual</b><br><small>Kalau penjual mau — ongkir dinego di chat, bukan di app</small></label></div></div>'
      +'<div class="field"><label>Nama pemesan</label><input id="agCoName" value="'+escapeHTML(P.name)+'" placeholder="Nama lengkap"></div>'
      +'<div class="field"><label>HP pemesan (buat janjian)</label><input id="agCoPhone" value="'+escapeHTML(P.phone)+'" placeholder="08xxxxxxxxxx"></div>'
      +'<div class="field"><label>Jadwal serah terima yang diinginkan (opsional)</label><input id="agCoDate" type="date"></div>'
      +'<div class="field"><label>Catatan untuk penjual (opsional)</label><input id="agCoNote" placeholder="Contoh: ambil jam 10, pilih yang segar"></div>'
      +'<div class="field"><label>Metode bayar langsung ke penjual</label><div class="ag-radio">'
      +'<label data-ag-pay="Transfer Bank" class="sel" onclick="agCoSet('+Number(p.id)+',\'pay\',\'Transfer Bank\')">🏦 <b>Transfer Bank</b><br><small>Penjual kirim no. rekening via chat</small></label>'
      +'<label data-ag-pay="QRIS" onclick="agCoSet('+Number(p.id)+',\'pay\',\'QRIS\')">📱 <b>QRIS Penjual</b><br><small>Scan QR milik penjual</small></label>'
      +'<label data-ag-pay="COD" onclick="agCoSet('+Number(p.id)+',\'pay\',\'COD\')">💵 <b>COD / Bayar di Tempat</b><br><small>Bayar pas ketemu / barang diterima</small></label></div></div>'
      +'<div class="ag-summary"><div class="row2"><span><span id="agCoQty">1 '+(p.unit||'kg')+'</span> × '+rupiah(p.price)+'</span><b id="agCoSub">'+rupiah(p.price)+'</b></div><div class="row2"><span>Ongkir</span><b>— diatur di chat</b></div><div class="row2"><span>Biaya layanan Agrowina</span><b>Rp 0 — Direct Payment</b></div><div class="row2 total"><span>Total ke penjual (belum termasuk ongkir chat)</span><b id="agCoTotal">'+rupiah(p.price)+'</b></div></div>'
      +'<div class="notice">⚠️ Kalau penjual minta ongkir, minta rinciannya di chat & pastikan nominalnya disepakati sebelum transfer. Agrowina tidak menampung dana.</div>'
      +'<div class="form-actions"><button class="secondary" onclick="closeModal()">Batal</button><button class="primary" onclick="confirmCheckout('+Number(p.id)+')">Buat Pesanan</button></div>');
    agPasarRefresh(id);
  };
  window.confirmCheckout=function(id){
    var p=products.find(function(x){return x.id===id}); if(!p) return;
    P.name=document.getElementById('agCoName')?.value||''; P.phone=document.getElementById('agCoPhone')?.value||''; P.note=document.getElementById('agCoNote')?.value||''; P.date=document.getElementById('agCoDate')?.value||'';
    if(!P.name.trim()){ toast('Nama pemesan wajib diisi'); return; }
    if(!/^08\d{8,11}$/.test(P.phone.replace(/[\s-]/g,''))){ toast('Nomor HP belum valid (08...)'); return; }
    if(P.qty>agParseStock(p)){ toast('Jumlah melebihi stok'); return; }
    var sub=P.qty*(Number(p.price)||0);
    var no='AGR-'+String(orders.length+22).padStart(5,'0');
    var handLabel=P.handover==='pickup'?'Ambil di Lokasi Penjual':P.handover==='meetup'?'Ketemuan / COD':'Diantar Penjual (ongkir via chat)';
    p.stockQty=agParseStock(p)-P.qty; if(typeof p.stockQty==='number'&&p.stockQty<9999) p.stock='Sisa '+p.stockQty+' '+(p.unit||'kg');
    orders.unshift({no:no, name:p.name, productId:p.id, seller:p.seller, qty:P.qty+' '+(p.unit||'kg'), qtyNum:P.qty, unitPrice:Number(p.price)||0, subtotal:sub, shipping:0, fee:0, amount:sub, total:rupiah(sub), status: P.pay==='COD'?'Menunggu Serah Terima':'Menunggu Pembayaran', role:'Pembelian', channel:'Pasar', paymentStatus: P.pay==='COD'?'COD — bayar saat ketemu / barang diterima':'Belum dibayar — transfer langsung ke penjual', paymentMethod:P.pay, delivery:handLabel, deliveryCode:P.handover, receiver:P.name, phone:P.phone, address:'Serah terima diatur via chat — '+handLabel, note:P.note, wantDate:P.date, timeline:['Pesanan dibuat']});
    closeModal(); go('aktivitas'); awActivityTab='pesanan'; render(); toast('Pesanan '+no+' dibuat · Total '+rupiah(sub));
    setTimeout(function(){ orderDetail(no); }, 250);
  };

  // ---------- MARKET : B2C, dijual & dikirim Agrowina — DI SINI baru ada kurir ----------
  var M={courier:'same-day', pay:'QRIS', name:'', phone:'', address:'', date:'', slot:'Pagi (08–11)'};
  window.agMarketSet=function(k,v){ M[k]=v; agMarketRefresh(); };
  function agMarketShip(){ if(M.courier==='pickup') return 0; if(M.courier==='regular') return 10000; return 15000; }
  function agMarketRefresh(){
    var sub=agTotal(), ship=agMarketShip();
    var el=document.getElementById('agMSub'); if(el) el.textContent=rupiah(sub);
    el=document.getElementById('agMShip'); if(el) el.textContent=ship===0?'Gratis':rupiah(ship);
    el=document.getElementById('agMTotal'); if(el) el.textContent=rupiah(sub+ship);
    document.querySelectorAll('[data-ag-mcourier]').forEach(function(l){ l.classList.toggle('sel', l.getAttribute('data-ag-mcourier')===M.courier); });
    document.querySelectorAll('[data-ag-mpay]').forEach(function(l){ l.classList.toggle('sel', l.getAttribute('data-ag-mpay')===M.pay); });
    var a=document.getElementById('agMAddrWrap'); if(a) a.style.display = M.courier==='pickup' ? 'none':'block';
  }
  window.agMarketRefresh=agMarketRefresh;
  window.agCheckout=function(){
    if(!agCount()){ toast('Keranjang masih kosong'); return; }
    M={courier:'same-day', pay:'QRIS', name:(typeof personalProfile!=='undefined'&&personalProfile.name)||'', phone:(typeof personalProfile!=='undefined'&&personalProfile.phone)||'', address:(typeof personalProfile!=='undefined'&&personalProfile.location)||'', date:'', slot:'Pagi (08–11)'};
    var lines=agCatalog.filter(function(it){return agQty(it.id)>0}).map(function(it){return '<div class="row"><div class="grow"><b>'+escapeHTML(it.name)+'</b><p>'+agQty(it.id)+' × '+rupiah(it.price)+'</p></div><b>'+rupiah(it.price*agQty(it.id))+'</b></div>'}).join('');
    var sub=agTotal(), ship=agMarketShip();
    showModal('Checkout Agrowina Market',
      '<div class="notice">🏪 <b>Dijual & dikirim oleh Agrowina.</b> Bukan lapak petani di Pasar. Di sini baru ada kurir & ongkir.</div>'
      +'<div style="display:grid;gap:8px">'+lines+'</div>'
      +'<div class="field"><label>Pengiriman oleh Agrowina</label><div class="ag-radio">'
      +'<label data-ag-mcourier="same-day" class="sel" onclick="agMarketSet(\'courier\',\'same-day\')">⚡ <b>Kurir Same-Day</b><br><small>'+rupiah(15000)+' · Hari ini</small></label>'
      +'<label data-ag-mcourier="regular" onclick="agMarketSet(\'courier\',\'regular\')">🚚 <b>Kurir Reguler</b><br><small>'+rupiah(10000)+' · 1–2 hari</small></label>'
      +'<label data-ag-mcourier="pickup" onclick="agMarketSet(\'courier\',\'pickup\')">🏪 <b>Ambil di Gudang Agrowina</b><br><small>Gratis</small></label></div></div>'
      +'<div id="agMAddrWrap"><div class="field"><label>Nama penerima</label><input id="agRecipient" value="'+escapeHTML(M.name)+'" placeholder="Nama penerima"></div>'
      +'<div class="field"><label>HP penerima</label><input id="agMPhone" value="'+escapeHTML(M.phone)+'" placeholder="08xxxxxxxxxx"></div>'
      +'<div class="field"><label>Alamat pengiriman</label><textarea id="agAddress" rows="2" placeholder="Nama jalan, patokan, kecamatan, kota">'+escapeHTML(M.address)+'</textarea></div>'
      +'<div class="field"><label>Tanggal kirim</label><input id="agMDate" type="date"></div>'
      +'<div class="field"><label>Slot waktu</label><select id="agMSlot"><option>Pagi (08–11)</option><option>Siang (11–14)</option><option>Sore (14–17)</option></select></div></div>'
      +'<div class="field"><label>Metode pembayaran</label><div class="ag-radio">'
      +'<label data-ag-mpay="QRIS" class="sel" onclick="agMarketSet(\'pay\',\'QRIS\')">📱 <b>QRIS</b><br><small>Simulasi</small></label>'
      +'<label data-ag-mpay="Virtual Account" onclick="agMarketSet(\'pay\',\'Virtual Account\')">🏦 <b>Virtual Account</b><br><small>Simulasi</small></label>'
      +'<label data-ag-mpay="COD" onclick="agMarketSet(\'pay\',\'COD\')">💵 <b>COD</b><br><small>Bayar ke kurir</small></label></div></div>'
      +'<div class="ag-summary"><div class="row2"><span>Subtotal</span><b id="agMSub">'+rupiah(sub)+'</b></div><div class="row2"><span>Ongkir Agrowina</span><b id="agMShip">'+rupiah(ship)+'</b></div><div class="row2 total"><span>Total</span><b id="agMTotal">'+rupiah(sub+ship)+'</b></div></div>'
      +'<div class="notice">Mode prototype: tidak ada uang yang ditagihkan. Pembayaran hanya mengubah status simulasi.</div>'
      +'<div class="form-actions"><button class="secondary" onclick="closeModal()">Lanjut Belanja</button><button class="primary" onclick="createMarketOrder()">Buat Pesanan</button></div>');
    agMarketRefresh();
  };
  window.createMarketOrder=function(){
    var recipient=document.getElementById('agRecipient')?.value.trim()||'', phone=document.getElementById('agMPhone')?.value.trim()||'', address=document.getElementById('agAddress')?.value.trim()||'', date=document.getElementById('agMDate')?.value||'', slot=document.getElementById('agMSlot')?.value||'';
    if(M.courier!=='pickup'){
      if(!recipient){ toast('Nama penerima wajib diisi'); return; }
      if(!/^08\d{8,11}$/.test(phone.replace(/[\s-]/g,''))){ toast('HP penerima belum valid (08...)'); return; }
      if(!address){ toast('Alamat pengiriman wajib diisi'); return; }
    }
    var items=agCatalog.filter(function(it){return agQty(it.id)>0}).map(function(it){return {id:it.id,name:it.name,qty:agQty(it.id),price:it.price}});
    var sub=agTotal(), ship=agMarketShip(), total=sub+ship;
    var no='AGR-'+String(orders.length+22).padStart(5,'0');
    var delLabel=M.courier==='pickup'?'Ambil di Gudang Agrowina':M.courier==='regular'?'Kurir Reguler Agrowina':'Kurir Same-Day Agrowina';
    orders.unshift({no:no, name:'Belanja Agrowina Market ('+agCount()+' item)', qty:agCount()+' item', qtyNum:agCount(), subtotal:sub, shipping:ship, fee:0, amount:total, total:rupiah(total), status: M.pay==='COD'?'Menunggu Pengiriman':'Menunggu Pembayaran', role:'Pembelian', channel:'Agrowina Market', paymentStatus: M.pay==='COD'?'COD — bayar ke kurir':'Belum Dibayar', paymentMethod:M.pay, delivery:delLabel, deliveryCode:M.courier, receiver:recipient||M.name, phone:phone, address:M.courier==='pickup'?'Ambil di Gudang Agrowina':address, wantDate:date, slot:slot, items:items, timeline:['Pesanan Market dibuat'], createdAt:new Date().toISOString()});
    window.agCart={}; closeModal(); openPayment(no);
  };
})();
