/* AGROWINA — JavaScript bundle hasil pemisahan dari HTML asli.
   Urutan blok script asli dipertahankan untuk menjaga dependensi global.
   Tahap 2: hardening output dinamis pada area profil, publikasi, chat, dan kebun; backend tetap ditunda.
*/


/* ===== SCRIPT BLOCK 1 (original order preserved) ===== */


const seedProducts=[
{id:1,name:'Tomat Segar',emoji:'🍅',category:'Sayuran',price:8500,unit:'kg',stock:'500 kg',grade:'Grade A',location:'Lembang, Bandung Barat',seller:'Tani Makmur',desc:'Tomat segar hasil panen petani lokal. Dipanen sesuai permintaan.'},
{id:2,name:'Kentang Granola',emoji:'🥔',category:'Sayuran',price:12000,unit:'kg',stock:'2 ton',grade:'Grade A',location:'Pangalengan, Bandung',seller:'Mitra Tani Sejahtera',desc:'Kentang pilihan untuk kebutuhan pasar, restoran, dan pengolahan.'},
{id:3,name:'Cabai Merah Keriting',emoji:'🌶️',category:'Sayuran',price:32000,unit:'kg',stock:'150 kg',grade:'Super',location:'Ciwidey, Bandung',seller:'Kebun Barokah',desc:'Cabai merah keriting segar dengan kualitas pilihan.'},
{id:4,name:'Wortel Lokal',emoji:'🥕',category:'Sayuran',price:7000,unit:'kg',stock:'800 kg',grade:'Grade A',location:'Lembang, Bandung Barat',seller:'Tani Makmur',desc:'Wortel lokal segar, tersedia untuk pembelian grosir.'},
{id:5,name:'Pisang Cavendish',emoji:'🍌',category:'Buah',price:18000,unit:'sisir',stock:'300 sisir',grade:'Grade A',location:'Subang, Jawa Barat',seller:'Agro Buah Jaya',desc:'Pisang pilihan untuk toko buah dan kebutuhan usaha.'},
{id:6,name:'Beras Premium',emoji:'🌾',category:'Pangan',price:14500,unit:'kg',stock:'1 ton',grade:'Premium',location:'Cianjur, Jawa Barat',seller:'Berkah Pangan',desc:'Beras premium hasil penggilingan mitra.'}
];
let products=[...seedProducts], offers=[{id:21,name:'Kentang Granola',qty:'2 ton',price:'Rp 11.500/kg',location:'Pangalengan, Bandung',seller:'Mitra Tani Sejahtera',grade:'Grade A',emoji:'🥔'},{id:22,name:'Bawang Daun',qty:'500 kg',price:'Harga negosiasi',location:'Lembang, Bandung Barat',seller:'Koperasi Sayur Lembang',grade:'Segar',emoji:'🧅'}];
let requests=[{id:31,name:'Tomat Grade A',qty:'5 ton',price:'Rp 8.000–9.000/kg',location:'Bandung Kota',buyer:'CV Dapur Nusantara',need:'Minggu ini',emoji:'🍅'},{id:32,name:'Cabai Merah Keriting',qty:'1 ton',price:'Harga terbuka',location:'Cimahi, Jawa Barat',buyer:'Mitra Distribusi Jabar',need:'20 Desember',emoji:'🌶️'}];
let orders=[{no:'AGR-00021',name:'Kentang Granola',qty:'500 kg',total:'Rp 5.750.000',status:'Menunggu Konfirmasi',role:'Pembelian'},{no:'AGR-00018',name:'Tomat Segar',qty:'100 kg',total:'Rp 850.000',status:'Diproses',role:'Penjualan'}];
let conversations=[{id:1,name:'Mitra Tani Sejahtera',topic:'Kentang Granola',last:'Apakah bisa dikirim hari Jumat?',time:'10.42',messages:[['them','Selamat pagi, apakah masih mencari kentang?'],['mine','Iya, saya tertarik dengan penawaran 2 ton.'],['them','Apakah bisa dikirim hari Jumat?']]}];
let page='beranda',marketTab='penawaran',activityTab='pesanan',filter='Semua',searchTerm='';
let businessProfiles=[{name:'Agro Mitra Sejahtera',type:'Perdagangan hasil pertanian',location:'Bandung, Jawa Barat',status:'Belum diverifikasi',description:'Mitra perdagangan hasil pertanian.'}];
let personalProfile={name:'Pengguna Agrowina',email:'pengguna@email.com',phone:'Belum ditambahkan',location:'Belum diatur'};

/* Utility murni dipindahkan ke ES Module: ../utils.js. */
function toast(t){let e=document.getElementById('toast');if(!e){e=document.createElement('div');e.id='toast';e.style='position:fixed;bottom:90px;left:50%;transform:translateX(-50%);background:#183f30;color:white;padding:12px 17px;border-radius:12px;z-index:30;font-size:12px;box-shadow:0 5px 20px #0003';document.body.appendChild(e)}e.textContent=t;e.style.display='block';clearTimeout(window.tt);window.tt=setTimeout(()=>e.style.display='none',2400)}
function go(p){page=p;document.querySelectorAll('.nav').forEach(n=>n.classList.toggle('active',n.dataset.page===p));document.getElementById('top').style.display='block';render()}
function render(){const m=document.getElementById('main');if(page==='beranda')home(m);if(page==='pasar')market(m);if(page==='market')myMarket(m);if(page==='aktivitas')activity(m);if(page==='pesan')messages(m);if(page==='akun')account(m)}
function productCard(p){return `<article class="product" onclick="detailProduct(${Number(p.id)||0})"><div class="prod-img"><span class="tag">${escapeHTML(p.category)}</span>${escapeHTML(p.emoji)}</div><div class="prod-info"><h3>${escapeHTML(p.name)}</h3><div class="price">${rupiah(p.price)}<small style="font-weight:500;color:#718078">/${escapeHTML(p.unit)}</small></div><div class="meta">⌖ ${escapeHTML(p.location)}<br>Stok: ${escapeHTML(p.stock)}</div></div></article>`}

function market(m){if(marketTab==='produk')marketTab='penawaran';let data=marketTab==='produk'?products:marketTab==='penawaran'?offers:requests;let q=searchTerm.toLowerCase();if(q)data=data.filter(x=>(x.name+' '+(x.location||'')+' '+(x.seller||x.buyer||'')).toLowerCase().includes(q));if(marketTab==='produk'&&filter!=='Semua')data=data.filter(x=>x.category===filter);m.innerHTML=`<div class="page-title"><h1>Pasar</h1><button class="primary" onclick="openCreate('${marketTab}')">＋ Publikasikan</button></div><div class="tabs">${[['penawaran','Penawaran'],['permintaan','Permintaan']].map(([k,v])=>`<button class="${marketTab===k?'active':''}" onclick="marketTab='${k}';searchTerm='';render()">${v}</button>`).join('')}</div><div class="search" style="border:1px solid var(--line);margin-bottom:13px"><input id="marketSearch" placeholder="Cari ${marketTab}..." value="${escapeHTML(searchTerm)}" onkeydown="if(event.key==='Enter'){searchTerm=this.value;render()}"><button onclick="searchTerm=document.getElementById('marketSearch').value;render()">Cari</button></div>${marketTab==='produk'?`<div class="chips" style="margin-bottom:13px">${['Semua','Sayuran','Buah','Pangan','Perkebunan','Peternakan','Perikanan'].map(c=>`<button class="chip ${filter===c?'active':''}" onclick="filter='${c}';render()">${c}</button>`).join('')}</div><div class="grid">${data.map(productCard).join('')||empty('Produk belum ditemukan','Coba kata kunci lain.')}</div>`:data.map(marketTab==='penawaran'?offerCard:requestCard).join('')||empty('Belum ada publikasi','Jadilah yang pertama mempublikasikan kebutuhan atau pasokan.')}`}
function offerCard(o){return `<div class="listcard"><div class="row"><div class="avatar">${escapeHTML(o.emoji||'📦')}</div><div class="grow"><h3>${escapeHTML(o.name)}</h3><p>${escapeHTML(o.seller)} · ${escapeHTML(o.location)}</p></div><span class="badge">Pasokan</span></div><div class="cardfoot"><span><b>${escapeHTML(o.qty)}</b><br><small style="color:var(--muted)">${escapeHTML(o.grade||'Kualitas sesuai kesepakatan')}</small></span><span style="text-align:right"><b style="color:var(--green)">${escapeHTML(o.price)}</b><br><button class="link" onclick="startChat(${jsArg(o.seller)},${jsArg(o.name)})">Hubungi pemasok →</button></span></div></div>`}
function requestCard(r){return `<div class="listcard"><div class="row"><div class="avatar">${escapeHTML(r.emoji||'🧾')}</div><div class="grow"><h3>${escapeHTML(r.name)}</h3><p>${escapeHTML(r.buyer)} · Tujuan ${escapeHTML(r.location)}</p></div><span class="badge gold">Dibutuhkan</span></div><div class="cardfoot"><span><b>${escapeHTML(r.qty)}</b><br><small style="color:var(--muted)">Kebutuhan: ${escapeHTML(r.need)}</small></span><span style="text-align:right"><b style="color:var(--green)">${escapeHTML(r.price)}</b><br><button class="link" onclick="startChat(${jsArg(r.buyer)},${jsArg(r.name)})">Ajukan penawaran →</button></span></div></div>`}
function empty(t,d){return `<div class="empty"><div>🌿</div><h3>${t}</h3><p>${d}</p></div>`}



function openPersonalProfile(){showModal('Informasi pribadi',`<div class="profile-edit-top"><div class="account-avatar">${escapeHTML((personalProfile.name||'P').charAt(0).toUpperCase())}</div><div><b>Profil pengguna</b><p>Informasi dasar akun Agrowina.</p></div></div><div class="field"><label>Nama pengguna</label><input id="personalName" value="${escapeHTML(personalProfile.name)}"></div><div class="field"><label>Email</label><input id="personalEmail" type="email" value="${escapeHTML(personalProfile.email)}"></div><div class="field"><label>Nomor telepon</label><input id="personalPhone" value="${escapeHTML(personalProfile.phone)}" placeholder="Masukkan nomor telepon"></div><div class="field"><label>Lokasi pengguna</label><input id="personalLocation" value="${escapeHTML(personalProfile.location)}" placeholder="Kabupaten/Kota, Provinsi"></div><div class="form-actions"><button class="secondary" onclick="closeModal()">Batal</button><button class="primary" onclick="savePersonalProfile()">Simpan perubahan</button></div>`)}
function savePersonalProfile(){personalProfile.name=document.getElementById('personalName').value.trim()||'Pengguna Agrowina';personalProfile.email=document.getElementById('personalEmail').value.trim();personalProfile.phone=document.getElementById('personalPhone').value.trim()||'Belum ditambahkan';personalProfile.location=document.getElementById('personalLocation').value.trim()||'Belum diatur';closeModal();render();toast('Profil pribadi diperbarui (simulasi)')}
function openBusiness(index=null){let b=index===null?{name:'',type:'Petani / produsen',location:'',description:''}:businessProfiles[index];if(!b)return;let title=index===null?'Tambah Profil Bisnis':'Kelola Profil Bisnis';showModal(title,`<p class="modal-copy">Profil bisnis bersifat opsional. Anda tetap dapat menggunakan Agrowina tanpa membuat profil bisnis.</p><div class="field"><label>Nama bisnis / usaha</label><input id="businessName" value="${escapeHTML(b.name||'')}" placeholder="Contoh: Tani Makmur"></div><div class="field"><label>Jenis kegiatan usaha</label><select id="businessType">${['Petani / produsen','Perdagangan hasil pertanian','Pemasok / distributor','Koperasi / kelompok tani','UMKM pengolahan','Jasa pendukung agribisnis','Lainnya'].map(x=>`<option ${b.type===x?'selected':''}>${escapeHTML(x)}</option>`).join('')}</select></div><div class="field"><label>Lokasi usaha</label><input id="businessLocation" value="${escapeHTML(b.location||'')}" placeholder="Kabupaten/Kota, Provinsi"></div><div class="field"><label>Deskripsi usaha</label><textarea id="businessDescription" placeholder="Ceritakan kegiatan usaha Anda...">${escapeHTML(b.description||'')}</textarea></div><div class="form-actions"><button class="secondary" onclick="closeModal()">Batal</button><button class="primary" onclick="saveBusiness(${index===null?'null':Number(index)})">Simpan profil</button></div>`)}
function saveBusiness(index){let name=document.getElementById('businessName').value.trim();if(!name){toast('Nama bisnis wajib diisi');return}let data={name,type:document.getElementById('businessType').value,location:document.getElementById('businessLocation').value.trim(),description:document.getElementById('businessDescription').value.trim(),status:'Belum diverifikasi'};if(index===null)businessProfiles.push(data);else businessProfiles[index]=data;closeModal();render();toast('Profil bisnis disimpan (simulasi)')}
function openVerification(){showModal('Verifikasi Akun & Bisnis',`<div class="verify-panel"><span>✓</span><div><b>Verifikasi belum dilakukan</b><p>Lengkapi data identitas dan informasi usaha. Status verifikasi hanya akan berubah setelah pemeriksaan.</p></div></div><div class="notice">Untuk prototype ini, pengajuan verifikasi belum terhubung ke layanan pemeriksaan dokumen.</div><button class="primary" style="width:100%;margin-top:14px" onclick="closeModal();toast('Alur verifikasi disiapkan untuk tahap berikutnya')">Mengerti</button>`)}
function openSettings(){showModal('Pengaturan',`<div class="settings-row"><span>Notifikasi aktivitas</span><label class="switch"><input type="checkbox" checked><i></i></label></div><div class="settings-row"><span>Notifikasi pesan</span><label class="switch"><input type="checkbox" checked><i></i></label></div><div class="settings-row"><span>Pengingat perkembangan kebun</span><label class="switch"><input type="checkbox" checked><i></i></label></div><div class="notice">Preferensi di atas masih berupa tampilan prototype dan belum disimpan ke server.</div><button class="primary" style="width:100%;margin-top:14px" onclick="closeModal()">Selesai</button>`)}
function detailProduct(id){let p=products.find(x=>x.id===id);if(!p)return;showModal(p.name,`<div class="detailhero">${escapeHTML(p.emoji)}</div><div class="badge">${escapeHTML(p.category)}</div><div class="detailprice">${rupiah(p.price)} / ${escapeHTML(p.unit)}</div><p style="color:var(--muted);font-size:13px">${escapeHTML(p.desc)}</p><div class="detailgrid"><div><small>Ketersediaan</small><b>${escapeHTML(p.stock)}</b></div><div><small>Kualitas</small><b>${escapeHTML(p.grade)}</b></div><div><small>Lokasi</small><b>${escapeHTML(p.location)}</b></div><div><small>Penjual</small><b>${escapeHTML(p.seller)}</b></div></div><div class="form-actions"><button class="secondary" onclick="startChat(${jsArg(p.seller)},${jsArg(p.name)})">Hubungi penjual</button><button class="primary" onclick="createOrder(${Number(p.id)||0})">Ajukan pembelian</button></div>`)}
function createOrder(id){let p=products.find(x=>x.id===id);if(!p)return;orders.unshift({no:'AGR-'+String(orders.length+22).padStart(5,'0'),name:p.name,qty:'Jumlah sesuai kesepakatan',total:'Menunggu kesepakatan',status:'Menunggu Konfirmasi',role:'Pembelian',channel:'Pasar',paymentStatus:'Belum ada pembayaran'});closeModal();go('aktivitas');toast('Permintaan pembelian simulasi dibuat')}
function orderDetail(no){let o=orders.find(x=>x.no===no);if(!o)return;let market=o.channel==='Agrowina Market';let pay=o.paymentStatus||'Belum ada pembayaran';let paymentAction='';if(market&&o.status==='Menunggu Pembayaran')paymentAction=`<button class="primary" style="width:100%;margin:10px 0" onclick="openPayment(${jsArg(o.no)})">Lanjutkan pembayaran</button>`;else if(!market&&o.status==='Menunggu Pembayaran')paymentAction=`<button class="primary" style="width:100%;margin:10px 0" onclick="openDirectPayment(${jsArg(o.no)})">Lihat instruksi pembayaran ke penjual</button>`;showModal('Detail pesanan',`<div class="listcard"><b>${escapeHTML(o.no)}</b><p>${escapeHTML(o.name)}</p><p>${escapeHTML(o.qty)}</p><h3>${escapeHTML(o.total)}</h3><span class="badge gold">${escapeHTML(o.status)}</span></div><div class="notice"><b>Status pembayaran:</b> ${escapeHTML(pay)}<br>${market?'Pembayaran simulasi diproses melalui checkout Agrowina Market.':'Pembayaran Pasar dilakukan langsung kepada penjual. Agrowina hanya mencatat status transaksi dan tidak menerima atau menahan dana.'}</div>${paymentAction}<div class="field"><label>Perbarui status pesanan (simulasi)</label><select id="orderStatus">${['Menunggu Konfirmasi','Menunggu Kesepakatan','Menunggu Pembayaran','Menunggu Konfirmasi Pembayaran','Pembayaran Berhasil','Diproses','Dalam Pengiriman','Selesai','Dibatalkan'].map(x=>`<option ${o.status===x?'selected':''}>${x}</option>`).join('')}</select></div><button class="primary" style="width:100%" onclick="o.status=document.getElementById('orderStatus').value;closeModal();render();toast('Status pesanan diperbarui')">Simpan status</button>`)}

function agSetMarketType(type){
  window.agMarketType=type;
  document.querySelectorAll('.ag-type-toggle button').forEach(function(b){
    b.classList.toggle('active',b.dataset.type===type);
  });
  var label=document.getElementById('agLocationLabel');
  if(label)label.textContent=type==='penawaran'?'Lokasi asal produk/pasokan':'Lokasi tujuan permintaan';
}
function agRenderMarketPhotos(){
  var box=document.getElementById('agPhotoGrid');
  if(!box)return;
  box.innerHTML=(window.agMarketPhotos||[]).map(function(src,i){
    return "<div class='ag-photo-item'><img src='"+src+"' alt='Foto produk'><button type='button' onclick='agRemoveMarketPhoto("+i+")'>×</button></div>";
  }).join('');
  var count=document.getElementById('agPhotoCount');
  if(count)count.textContent=(window.agMarketPhotos||[]).length+'/3 foto';
}
function agHandleMarketPhotos(input){
  var files=Array.from(input.files||[]);
  var current=window.agMarketPhotos||[];
  if(current.length+files.length>3)toast('Maksimal 3 foto.');
  files.slice(0,Math.max(0,3-current.length)).forEach(function(file){
    if(!file.type.startsWith('image/')){toast('File harus berupa gambar.');return;}
    if(file.size>5*1024*1024){toast('Ukuran setiap foto maksimal 5 MB.');return;}
    var reader=new FileReader();
    reader.onload=function(){
      window.agMarketPhotos.push(reader.result);
      agRenderMarketPhotos();
    };
    reader.readAsDataURL(file);
  });
  input.value='';
}
function agRemoveMarketPhoto(index){
  window.agMarketPhotos.splice(index,1);
  agRenderMarketPhotos();
}
function agToggleMarketCategory(){
  var picker=document.getElementById('agCategoryPicker');
  if(picker)picker.hidden=!picker.hidden;
}
function agChooseMarketCategory(name,icon){
  window.agMarketCategory=name;
  var label=document.getElementById('agCategoryLabel');
  if(label)label.innerHTML='<span>'+icon+' '+name+'</span><b>⌄</b>';
  document.querySelectorAll('.ag-category-option').forEach(function(b){
    b.classList.toggle('active',b.dataset.category===name);
  });
  var picker=document.getElementById('agCategoryPicker');
  if(picker)picker.hidden=true;
}
function agUpdateMapLink(){
  var address=document.getElementById('floc');
  var link=document.getElementById('agMapLink');
  if(address&&link){
    link.href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(address.value);
  }
}
function agOpenMarketCreate(type){
  window.agMarketType=type==='permintaan'?'permintaan':'penawaran';
  window.agMarketPhotos=[];
  window.agMarketCategory='Sayuran';

  var cats=[['🥬','Sayuran'],['🍎','Buah'],['🌾','Pangan'],['🌴','Perkebunan'],['🐄','Peternakan'],['🐟','Perikanan'],['🌱','Benih'],['🥫','Produk Olahan']];

  var categoryHtml=cats.map(function(c){
    return "<button type='button' class='ag-category-option "+(c[1]==='Sayuran'?'active':'')+"' data-category='"+c[1]+"' onclick='agChooseMarketCategory(\""+c[1]+"\",\""+c[0]+"\")'><span>"+c[0]+"</span>"+c[1]+"</button>";
  }).join('');

  var html=[
    "<div class='ag-market-form'>",
    "<div class='ag-type-toggle'>",
    "<button type='button' data-type='penawaran' onclick='agSetMarketType(\"penawaran\")'>📦 Penawaran</button>",
    "<button type='button' data-type='permintaan' onclick='agSetMarketType(\"permintaan\")'>🧾 Permintaan</button>",
    "</div>",
    "<div class='ag-photo-box'>",
    "<div class='ag-photo-head'><b>Foto Komoditas / Produk</b><small id='agPhotoCount'>0/3 foto</small></div>",
    "<div class='ag-form-note'>Maksimal 3 foto, ukuran maksimal 5 MB per foto.</div>",
    "<label class='ag-photo-add'>＋ Tambahkan Foto<input type='file' accept='image/*' multiple onchange='agHandleMarketPhotos(this)' hidden></label>",
    "<div class='ag-photo-grid' id='agPhotoGrid'></div>",
    "</div>",
    "<div class='field'><label>Nama Komoditas / Produk</label><input id='fname' maxlength='100' placeholder='Contoh: Tomat Segar'></div>",
    "<div class='field'><label>Kategori</label>",
    "<button type='button' class='ag-category-trigger' id='agCategoryLabel' onclick='agToggleMarketCategory()'><span>🥬 Sayuran</span><b>⌄</b></button>",
    "<div class='ag-category-grid' id='agCategoryPicker' hidden>"+categoryHtml+"</div></div>",
    "<div class='field'><label>Harga per satuan (Rp)</label><input id='fprice' type='number' min='0' placeholder='Contoh: 8500'></div>",
    "<div class='field'><label>Stok / Jumlah Ketersediaan</label><input id='fqty' maxlength='60' placeholder='Contoh: 500 kg'></div>",
    "<div class='field'><label id='agLocationLabel'>Lokasi</label><input id='floc' maxlength='250' placeholder='Alamat lengkap, kecamatan, kota/kabupaten' oninput='agUpdateMapLink()'>",
    "<div class='ag-location-help'><small>Masukkan alamat lengkap lokasi produk atau tujuan.</small><a id='agMapLink' href='https://www.google.com/maps' target='_blank' rel='noopener noreferrer'>Buka Google Maps ↗</a></div></div>",
    "<div class='field'><label>Deskripsi / Ketentuan (opsional)</label><textarea id='fdesc' maxlength='1000' placeholder='Informasi tambahan...'></textarea></div>",
    "<div class='ag-form-note'>Data dan foto bersifat sementara selama aplikasi berjalan. Belum diunggah ke server.</div>",
    "<div class='form-actions'><button class='secondary' onclick='closeModal()'>Batal</button><button class='primary' onclick='saveListing(window.agMarketType)'>Terbitkan</button></div>",
    "</div>"
  ].join('');

  showModal('Publikasikan ke Pasar',html);
  agSetMarketType(window.agMarketType);
}

function openCreate(type){
  if(type!=='produk'){agOpenMarketCreate(type);return;}let title=type==='produk'?'Jual Produk':type==='penawaran'?'Buat Penawaran Pasokan':'Buat Permintaan Pembelian';let extra=type==='produk'?`<div class="field"><label>Harga per satuan (Rp)</label><input id="fprice" type="number" placeholder="Contoh: 8500"></div><div class="field"><label>Stok/ketersediaan</label><input id="fstock" placeholder="Contoh: 500 kg"></div>`:`<div class="field"><label>Jumlah dan satuan</label><input id="fqty" placeholder="Contoh: 2 ton"></div><div class="field"><label>Harga indikatif / kisaran harga</label><input id="fprice" placeholder="Boleh dikosongkan"></div><div class="field"><label>${type==='penawaran'?'Tanggal ketersediaan':'Batas waktu kebutuhan'}</label><input id="fdate" type="date"></div>`;showModal(title,`<div class="field"><label>Nama komoditas / produk</label><input id="fname" placeholder="Contoh: Tomat Segar"></div><div class="field"><label>Kategori</label><select id="fcat"><option>Sayuran</option><option>Buah</option><option>Pangan</option><option>Perkebunan</option><option>Peternakan</option><option>Perikanan</option><option>Benih</option><option>Produk Olahan</option></select></div>${extra}<div class="field"><label>Lokasi ${type==='permintaan'?'tujuan':'produk/pasokan'}</label><input id="floc" placeholder="Contoh: Lembang, Bandung Barat"></div><div class="field"><label>Kualitas / grade</label><input id="fgrade" placeholder="Contoh: Grade A"></div><div class="field"><label>Deskripsi dan ketentuan</label><textarea id="fdesc" placeholder="Jelaskan detail produk atau kebutuhan..."></textarea></div><div class="notice">Publikasi akan ditambahkan ke data prototype lokal. Validasi admin dan unggah foto belum diaktifkan.</div><div class="form-actions"><button class="secondary" onclick="closeModal()">Batal</button><button class="primary" onclick="saveListing('${type}')">Terbitkan</button></div>`)}
function saveListing(type){
  let name=document.getElementById('fname')?.value.trim()||'';
  if(!name){toast('Nama komoditas wajib diisi');return}

  if(type==='produk'){
    let loc=document.getElementById('floc').value||'Lokasi belum ditentukan';
    let price=document.getElementById('fprice')?.value||'Harga negosiasi';
    products.unshift({
      id:Date.now(),
      name,
      emoji:'🌱',
      category:document.getElementById('fcat').value,
      price:Number(price)||0,
      unit:'kg',
      stock:document.getElementById('fstock').value||'Tersedia',
      grade:document.getElementById('fgrade').value||'Belum ditentukan',
      location:loc,
      seller:'Pengguna Agrowina',
      desc:document.getElementById('fdesc').value||'Produk baru dipublikasikan.'
    });
  }else if(type==='penawaran'||type==='permintaan'){
    let qty=document.getElementById('fqty')?.value.trim()||'';
    let loc=document.getElementById('floc')?.value.trim()||'';
    let rawPrice=document.getElementById('fprice')?.value.trim()||'';
    let category=window.agMarketCategory||'Sayuran';
    let photos=(window.agMarketPhotos||[]).slice(0,3);
    let desc=document.getElementById('fdesc')?.value.trim()||'';
    let price=rawPrice?'Rp '+Number(rawPrice).toLocaleString('id-ID'):(type==='penawaran'?'Harga negosiasi':'Harga terbuka');

    if(!qty){toast('Jumlah dan satuan wajib diisi');return}
    if(!loc){toast('Alamat lokasi wajib diisi');return}

    let common={
      id:Date.now(),
      name,
      qty,
      price,
      location:loc,
      category,
      emoji:'🌱',
      photos,
      desc
    };

    if(type==='penawaran'){
      offers.unshift({
        ...common,
        seller:'Pengguna Agrowina'
      });
    }else{
      requests.unshift({
        ...common,
        buyer:'Pengguna Agrowina',
        need:'Sesuai kesepakatan'
      });
    }
  }else{
    toast('Jenis publikasi tidak dikenali');
    return;
  }

  closeModal();
  go('pasar');
  marketTab=type;
  render();
  toast('Publikasi berhasil ditambahkan');
}
function openProposal(id){let c=conversations.find(x=>x.id===id);if(!c)return;showModal('Proposal negosiasi',`<p style="font-size:12px;color:var(--muted)">Untuk ${escapeHTML(c.name)} · ${escapeHTML(c.topic)}</p><div class="field"><label>Komoditas</label><input id="pn" value="${escapeHTML(c.topic)}"></div><div class="field"><label>Jumlah</label><input id="pq" placeholder="Contoh: 500 kg"></div><div class="field"><label>Harga satuan (Rp)</label><input id="pp" type="number" placeholder="Contoh: 8500"></div><div class="field"><label>Kualitas / grade</label><input id="pg" placeholder="Contoh: Grade A"></div><div class="field"><label>Ketentuan pengiriman</label><input id="pd" placeholder="Contoh: Diantar ke Bandung"></div><div class="field"><label>Masa berlaku proposal</label><input id="pv" type="date"></div><button class="primary" style="width:100%" onclick="submitProposal(${Number(id)||0})">Kirim proposal</button>`)}
function submitProposal(id){let c=conversations.find(x=>x.id===id),q=document.getElementById('pq').value,p=document.getElementById('pp').value;if(!q||!p){toast('Jumlah dan harga wajib diisi');return}let total=Number(p)*parseFloat(q.replace(/[^\d.]/g,''));c.messages.push(['mine',`📄 PROPOSAL v1 — ${document.getElementById('pn').value}\nJumlah: ${q}\nHarga: ${rupiah(p)} / satuan\nTotal indikatif: ${rupiah(total)}\nKualitas: ${document.getElementById('pg').value||'-'}\nPengiriman: ${document.getElementById('pd').value||'-'}\nStatus: Menunggu Respons`]);c.last='Proposal negosiasi dikirim';closeModal();openChat(id);toast('Proposal simulasi dikirim')}

// Payment prototype: local-only simulation; no real payment gateway or fund movement.
let agPaymentLog=[];
function openPayment(no){var o=orders.find(function(x){return x.no===no});if(!o)return;var method=o.paymentMethod||'QRIS';var code=method==='QRIS'?'QRIS-DEMO-'+o.no:method==='Virtual Account'?'8808'+o.no.replace(/\D/g,''):'AGRO-DEMO-'+o.no;showModal('Pembayaran Pesanan',`<div class="listcard"><span class="badge">${escapeHTML(method)} · SIMULASI</span><h2 style="color:var(--green);margin:10px 0">${escapeHTML(o.total)}</h2><p>Nomor pesanan: <b>${escapeHTML(o.no)}</b></p><p>Referensi pembayaran: <b>${escapeHTML(code)}</b></p></div><div class="notice">Ini adalah instruksi demo, bukan QRIS/nomor rekening aktif. Jangan melakukan transfer sungguhan.</div><div class="field"><label>Status pembayaran</label><select id="agDemoPayStatus"><option value="success">Simulasikan pembayaran berhasil</option><option value="pending">Tetap menunggu pembayaran</option><option value="failed">Simulasikan pembayaran gagal</option></select></div><div class="form-actions"><button class="secondary" onclick="closeModal();go('aktivitas')">Nanti</button><button class="primary" onclick="completeDemoPayment(${jsArg(o.no)})">Konfirmasi Simulasi</button></div>`)}
function completeDemoPayment(no){var o=orders.find(function(x){return x.no===no});if(!o)return;var state=document.getElementById('agDemoPayStatus').value;if(state==='success'){o.paymentStatus='Berhasil (simulasi)';o.status='Pembayaran Berhasil'}else if(state==='failed'){o.paymentStatus='Gagal (simulasi)';o.status='Menunggu Pembayaran'}else{o.paymentStatus='Menunggu Pembayaran';o.status='Menunggu Pembayaran'}agPaymentLog.unshift({no:no,amount:o.amount||0,method:o.paymentMethod,status:o.paymentStatus,at:new Date().toISOString()});closeModal();go('aktivitas');toast(state==='success'?'Pembayaran simulasi berhasil':'Status pembayaran diperbarui')}
function openDirectPayment(no){var o=orders.find(function(x){return x.no===no});if(!o)return;showModal('Pembayaran langsung ke penjual',`<div class="listcard"><b>${escapeHTML(o.no)}</b><p>${escapeHTML(o.name)}</p><h3>${escapeHTML(o.total)}</h3></div><div class="notice">Pasar menggunakan skema pembayaran langsung. Hubungi penjual melalui chat untuk meminta rekening/QRIS milik penjual dan pastikan nominal serta identitas penerima sebelum membayar. Agrowina tidak menampung dana.</div><div class="field"><label>Catatan / metode yang disepakati</label><input id="directPayNote" placeholder="Contoh: Transfer bank sesuai chat penjual" value="${escapeHTML(o.paymentMethod||'')}"></div><div class="form-actions"><button class="secondary" onclick="closeModal()">Kembali</button><button class="primary" onclick="markDirectPayment(${jsArg(o.no)})">Tandai sudah dibayar</button></div>`)}
function markDirectPayment(no){var o=orders.find(function(x){return x.no===no});if(!o)return;o.paymentMethod=document.getElementById('directPayNote').value||'Sesuai kesepakatan';o.paymentStatus='Menunggu konfirmasi penjual';o.status='Menunggu Konfirmasi Pembayaran';agPaymentLog.unshift({no:no,amount:0,method:o.paymentMethod,status:o.paymentStatus,at:new Date().toISOString()});closeModal();go('aktivitas');toast('Status menunggu konfirmasi penjual')}
function showModal(title,body){document.getElementById('modalTitle').textContent=title;document.getElementById('modalBody').innerHTML=body;document.getElementById('modalback').classList.add('show')}
function closeModal(){document.getElementById('modalback').classList.remove('show')}
function searchAll(){searchTerm=document.getElementById('globalSearch').value.trim();filter='Semua';marketTab='penawaran';go('pasar')}
document.getElementById('dateLine').textContent=new Intl.DateTimeFormat('id-ID',{weekday:'long',day:'numeric',month:'long'}).format(new Date());
// render() dipindah ke akhir script (lihat bawah) — render awal di sini menabrak deklarasi `let awFarms` di bawahnya (TDZ) dan menggagalkan seluruh script.


// --- Complete Agrowina feature layer (front-end prototype; local demo data) ---
let awFarms=[
 {id:501,name:'Kebun Kubis Lembang',owner:'Pengguna Agrowina',business:'Agro Mitra Sejahtera',commodity:'Kubis',count:4200,plantDate:'2026-10-18',status:'Pertumbuhan',province:'Jawa Barat',city:'Kabupaten Bandung Barat',district:'Lembang',village:'Cikidang',address:'Area kebun sayur Cikidang, Lembang',landmark:'Dekat jalan menuju kawasan kebun sayur',notes:'Tanaman tumbuh merata. Pemupukan susulan sudah dilakukan.',updates:[{date:'2026-12-10',note:'Pertumbuhan daun semakin baik.',photo:''},{date:'2026-11-25',note:'Perawatan dan pemupukan susulan.',photo:''}]},
 {id:502,name:'Lahan Tomat Pangalengan',owner:'Mitra Tani Sejahtera',business:'Mitra Tani Sejahtera',commodity:'Tomat',count:1800,plantDate:'2026-09-28',status:'Menjelang panen',province:'Jawa Barat',city:'Kabupaten Bandung',district:'Pangalengan',village:'Margamulya',address:'Blok pertanian Margamulya',landmark:'Masuk dari jalan utama dekat pos kelompok tani',notes:'Sebagian buah mulai memasuki fase pematangan.',updates:[{date:'2026-12-11',note:'Pemeriksaan kondisi buah dan pemeliharaan.',photo:''}]},
 {id:503,name:'Kebun Wortel Barokah',owner:'Kebun Barokah',business:'Kebun Barokah',commodity:'Wortel',count:6500,plantDate:'2026-11-02',status:'Pertumbuhan',province:'Jawa Barat',city:'Kabupaten Bandung',district:'Ciwidey',village:'Panundaan',address:'Lahan pertanian Panundaan',landmark:'Dekat area pasar sayur desa',notes:'Perkembangan tanaman dipantau rutin.',updates:[{date:'2026-12-08',note:'Penyiangan dan pemantauan kelembapan.',photo:''}]}
];
let awFollowed=[501,503];
let awInterests=[
 {id:1,farmId:502,buyer:'CV Pangan Sejahtera',type:'Perdagangan hasil pertanian',location:'Bandung, Jawa Barat',date:'12 Des 2026',note:'Tertarik dengan hasil panen tomat.'},
 {id:2,farmId:501,buyer:'Toko Sayur Makmur',type:'Ritel bahan pangan',location:'Cimahi, Jawa Barat',date:'11 Des 2026',note:'Ingin mengetahui perkiraan ketersediaan kubis.'}
];
let awActivityTab='pantauan';
// ageText disediakan oleh modul farms.js melalui bridge window.ageText.

// Snapshot eksplisit untuk modul dashboard; state utama tetap dikelola legacy.
function getDashboardSnapshot(){return {farms:awFarms,followedIds:awFollowed,products,offers,requests,orders,interests:awInterests}}

function home(m){let followed=awFarms.filter(f=>awFollowed.includes(f.id));m.innerHTML=`
 <section class="home-welcome">
  <div class="home-welcome-copy"><span class="home-eyebrow">AGROWINA WORKSPACE</span><h1>Selamat datang di ruang agribisnis Anda.</h1><p>Kelola peluang perdagangan, pantau aktivitas, dan hubungkan usaha dari kebun hingga pasar.</p><button class="home-welcome-cta" onclick="go('pasar')">Jelajahi Pasar <span>→</span></button></div>
  <div class="home-welcome-art" aria-hidden="true"><span class="art-orbit orbit-one"></span><span class="art-orbit orbit-two"></span><span class="art-leaf">✳</span><span class="art-caption">GROW<br>TOGETHER</span></div>
 </section>
 <section class="home-stats" aria-label="Ringkasan Agrowina">
  <div class="home-stat"><span class="stat-icon">🌱</span><div><small>Kebun terdaftar</small><b>${awFarms.length}</b></div></div>
  <div class="home-stat"><span class="stat-icon">🥬</span><div><small>Produk tersedia</small><b>${products.length}</b></div></div>
  <div class="home-stat"><span class="stat-icon">🤝</span><div><small>Penawaran & permintaan</small><b>${offers.length+requests.length}</b></div></div>
 </section>
 <div class="section-head home-module-heading"><div><h2>Jelajahi ekosistem</h2><p>Akses area utama Agrowina dalam satu tempat.</p></div></div>
 <section class="home-module-grid">
  <button class="home-module-card" onclick="go('pasar')"><span class="home-module-icon">⚖️</span><span><b>Agrowina Pasar</b><small>Jual beli antar pelaku usaha</small></span><i>↗</i></button>
  <button class="home-module-card" onclick="go('market')"><span class="home-module-icon">🛒</span><span><b>Agrowina Market</b><small>Belanja produk pilihan</small></span><i>↗</i></button>
  <button class="home-module-card" onclick="go('aktivitas')"><span class="home-module-icon">📋</span><span><b>Aktivitas</b><small>Pesanan dan perkembangan</small></span><i>↗</i></button>
  <button class="home-module-card" onclick="go('akun')"><span class="home-module-icon">🌾</span><span><b>Kebun & Profil</b><small>Kelola data kebun Anda</small></span><i>↗</i></button>
 </section>
 <div class="section-head home-module-heading"><div><h2>Aksi cepat</h2><p>Mulai aktivitas perdagangan tanpa langkah berlebih.</p></div></div>
 <div class="quick">
  <button onclick="openCreate('produk')"><span class="ico">🛍️</span><span>Jual Produk</span></button>
  <button onclick="go('pasar');marketTab='penawaran';render()"><span class="ico">🔎</span><span>Jelajahi Pasar</span></button>
  <button onclick="openCreate('permintaan')"><span class="ico">🧾</span><span>Pasang Permintaan</span></button>
  <button onclick="openCreate('penawaran')"><span class="ico">📦</span><span>Pasang Penawaran</span></button>
 </div>
 <div class="home-editorial-banner"><div><span class="home-eyebrow">DARI HULU KE HILIR</span><strong>Terhubung dari kebun hingga pasar.</strong><p>Temukan petani, pantau perkembangan kebun, dan bangun peluang niaga.</p></div><div class="home-banner-symbol">🌿</div></div>
 <div class="section-head"><div><h2>Jelajah Kebun</h2><p>Ikuti perkembangan kebun dan hasil panen komunitas.</p></div><button class="link" onclick="go('akun')">Kelola kebun →</button></div>
 ${awFarms.length?awFarms.map(farmCard).join(''):'<div class="home-empty-state"><span>🌱</span><b>Belum ada kebun untuk ditampilkan</b><p>Tambahkan data kebun melalui halaman akun untuk mulai memantau perkembangannya.</p><button class="secondary" onclick="go(&quot;akun&quot;)">Buka profil & kebun</button></div>'}
 <div class="section-head"><div><h2>Produk terbaru</h2><p>Peluang produk yang tersedia di Agrowina Pasar.</p></div><button class="link" onclick="go('pasar');marketTab='penawaran';render()">Lihat penawaran →</button></div><div class="grid">${products.slice(0,4).map(productCard).join('')}</div>`}
function farmCard(f){let followed=awFollowed.includes(f.id);return `<article class="farm-card"><div class="farm-cover"><span class="farm-status">${escapeHTML(f.status)}</span>🌱🌿</div><div class="farm-body"><h3>${escapeHTML(f.name)}</h3><div class="farm-meta">${escapeHTML(f.owner)} · ${escapeHTML(f.district)}, ${escapeHTML(f.city)}</div><div class="farm-stats"><div class="farm-stat"><small>Komoditas</small><b>${escapeHTML(f.commodity)}</b></div><div class="farm-stat"><small>Jumlah tanaman</small><b>${Number(f.count).toLocaleString('id-ID')}</b></div><div class="farm-stat"><small>Usia tanaman</small><b>${escapeHTML(ageText(f.plantDate))}</b></div></div><div class="farm-meta">Ditanam ${new Date(f.plantDate+'T00:00:00').toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'})}</div><div class="farm-actions" style="margin-top:12px"><button class="secondary" onclick="farmDetail(${Number(f.id)||0})">Lihat kebun</button><button class="${followed?'secondary':'primary'}" onclick="toggleFollow(${Number(f.id)||0})">${followed?'✓ Dipantau':'＋ Pantau Kebun'}</button></div><button class="link" style="margin-top:9px;padding:5px 0" onclick="expressInterest(${Number(f.id)||0})">Minat Hasil Panen →</button></div></article>`}
function farmDetail(id){let f=awFarms.find(x=>x.id===id);if(!f)return;let history=(f.updates||[]).map(u=>`<div class="progress-item"><small>${escapeHTML(new Date(u.date+'T00:00:00').toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'}))}</small><p>${escapeHTML(u.note)}</p>${u.photo?`<img class="chat-attachment" src="${escapeHTML(u.photo)}" alt="Foto perkembangan kebun">`:''}</div>`).join('');showModal(f.name,`<div class="farm-cover" style="border-radius:14px">🌿🌱</div><div class="farm-stats"><div class="farm-stat"><small>Komoditas</small><b>${escapeHTML(f.commodity)}</b></div><div class="farm-stat"><small>Jumlah tanaman</small><b>${Number(f.count).toLocaleString('id-ID')}</b></div><div class="farm-stat"><small>Usia tanaman</small><b>${escapeHTML(ageText(f.plantDate))}</b></div></div><div class="listcard"><b>Informasi kebun</b><p>Pemilik: ${escapeHTML(f.owner)}</p><p>Status budidaya: ${escapeHTML(f.status)}</p><p>Tanggal tanam: ${escapeHTML(f.plantDate)}</p><p>Lokasi: ${escapeHTML([f.province,f.city,f.district,f.village].join(', '))}</p><p>Alamat: ${escapeHTML(f.address)}</p><p>Patokan lokasi: ${escapeHTML(f.landmark)}</p></div><div class="listcard"><b>Catatan kebun</b><p>${escapeHTML(f.notes||'Belum ada catatan.')}</p></div><h3 style="font-size:14px">Riwayat perkembangan</h3>${history||empty('Belum ada pembaruan','Petani belum menambahkan perkembangan kebun.')}<div class="form-actions"><button class="secondary" onclick="toggleFollow(${Number(f.id)||0});farmDetail(${Number(f.id)||0})">${awFollowed.includes(f.id)?'Berhenti pantau':'Pantau Kebun'}</button><button class="primary" onclick="expressInterest(${Number(f.id)||0})">Minat Hasil Panen</button></div>`)}
function toggleFollow(id){if(awFollowed.includes(id)){awFollowed=awFollowed.filter(x=>x!==id);toast('Kebun dihapus dari pantauan')}else{awFollowed.push(id);toast('Kebun berhasil dipantau')}render()}
function expressInterest(id){let f=awFarms.find(x=>x.id===id);if(!f)return;let existing=awInterests.find(x=>x.farmId===id&&x.buyer==='Pengguna Agrowina');if(existing){toast('Minat hasil panen sudah pernah dikirim');return}awInterests.unshift({id:Date.now(),farmId:id,buyer:'Pengguna Agrowina',type:'Profil pribadi',location:personalProfile.location,date:new Date().toLocaleDateString('id-ID'),note:'Tertarik dengan hasil panen '+f.commodity});toast('Minat hasil panen dikirim ke petani');go('aktivitas');awActivityTab='minat'}
function openFarmForm(id=null){let f=id?awFarms.find(x=>x.id===id):{name:'',commodity:'',count:'',plantDate:'',status:'Persiapan lahan',province:'',city:'',district:'',village:'',address:'',landmark:'',notes:''};if(!f)return;showModal(id?'Kelola Kebun':'Tambah Kebun',`<div class="field"><label>Nama kebun *</label><input id="farmName" value="${escapeHTML(f.name)}"></div><div class="field"><label>Komoditas *</label><input id="farmCommodity" value="${escapeHTML(f.commodity)}" placeholder="Contoh: Kubis"></div><div class="field"><label>Jumlah tanaman *</label><input id="farmCount" type="number" min="1" value="${escapeHTML(f.count)}"></div><div class="field"><label>Tanggal penanaman *</label><input id="farmDate" type="date" value="${escapeHTML(f.plantDate)}"></div><div class="field"><label>Status budidaya *</label><select id="farmStatus">${['Persiapan lahan','Penanaman','Pertumbuhan','Perawatan','Menjelang panen','Siap panen','Selesai panen'].map(x=>`<option ${f.status===x?'selected':''}>${escapeHTML(x)}</option>`).join('')}</select></div><div class="field"><label>Provinsi *</label><input id="farmProvince" value="${escapeHTML(f.province)}"></div><div class="field"><label>Kabupaten/Kota *</label><input id="farmCity" value="${escapeHTML(f.city)}"></div><div class="field"><label>Kecamatan *</label><input id="farmDistrict" value="${escapeHTML(f.district)}"></div><div class="field"><label>Desa/Kelurahan *</label><input id="farmVillage" value="${escapeHTML(f.village)}"></div><div class="field"><label>Alamat detail *</label><textarea id="farmAddress">${escapeHTML(f.address)}</textarea></div><div class="field"><label>Patokan lokasi *</label><input id="farmLandmark" value="${escapeHTML(f.landmark)}" placeholder="Contoh: dekat pasar desa..."></div><div class="field"><label>Catatan kebun</label><textarea id="farmNotes">${escapeHTML(f.notes||'')}</textarea></div><div class="form-note">Setiap lahan memiliki satu tanggal penanaman. Usia tanaman dihitung otomatis dari tanggal tersebut.</div><button class="primary" style="width:100%" onclick="saveFarm(${id===null?'null':Number(id)})">Simpan kebun</button>`)}
function saveFarm(id){let val=x=>document.getElementById(x).value.trim();let required=['farmName','farmCommodity','farmCount','farmDate','farmProvince','farmCity','farmDistrict','farmVillage','farmAddress','farmLandmark'];if(required.some(x=>!val(x))){toast('Lengkapi seluruh kolom wajib (*)');return}let f={id:id||Date.now(),name:val('farmName'),commodity:val('farmCommodity'),count:Number(val('farmCount')),plantDate:val('farmDate'),status:document.getElementById('farmStatus').value,province:val('farmProvince'),city:val('farmCity'),district:val('farmDistrict'),village:val('farmVillage'),address:val('farmAddress'),landmark:val('farmLandmark'),notes:val('farmNotes'),owner:personalProfile.name,business:businessProfiles[0]?.name||personalProfile.name,updates:[]};if(id){let old=awFarms.find(x=>x.id===id);f.updates=old.updates||[];awFarms=awFarms.map(x=>x.id===id?f:x)}else awFarms.unshift(f);closeModal();go('akun');toast('Data kebun tersimpan di prototype')}
function addFarmUpdate(id){showModal('Tambah perkembangan kebun',`<div class="field"><label>Tanggal pembaruan</label><input id="updateDate" type="date" value="${new Date().toISOString().slice(0,10)}"></div><div class="field"><label>Catatan perkembangan</label><textarea id="updateNote" placeholder="Ceritakan perkembangan tanaman..."></textarea></div><div class="field"><label>Foto perkembangan (opsional)</label><input id="updatePhoto" type="file" accept="image/*"></div><button class="primary" style="width:100%" onclick="saveFarmUpdate(${id})">Publikasikan perkembangan</button>`)}
function saveFarmUpdate(id){let f=awFarms.find(x=>x.id===id),date=document.getElementById('updateDate').value,note=document.getElementById('updateNote').value.trim(),file=document.getElementById('updatePhoto').files[0];if(!note){toast('Catatan perkembangan wajib diisi');return}let done=photo=>{f.updates.unshift({date,note,photo:photo||''});closeModal();toast('Perkembangan kebun dipublikasikan');go('akun')};if(file){let r=new FileReader();r.onload=()=>done(r.result);r.readAsDataURL(file)}else done('')}
function manageFarms(){showModal('Kebun Saya',`<button class="primary" style="width:100%;margin-bottom:12px" onclick="openFarmForm()">＋ Tambah Kebun</button>${awFarms.filter(f=>f.owner===personalProfile.name||f.owner==='Pengguna Agrowina').map(f=>`<div class="listcard"><div class="row"><div class="avatar">🌱</div><div class="grow"><h3>${escapeHTML(f.name)}</h3><p>${escapeHTML(f.commodity)} · ${escapeHTML(f.status)} · ${escapeHTML(ageText(f.plantDate))}</p></div></div><div class="cardfoot"><button class="link" onclick="farmDetail(${Number(f.id)||0})">Detail</button><button class="link" onclick="openFarmForm(${Number(f.id)||0})">Edit</button><button class="link" onclick="addFarmUpdate(${Number(f.id)||0})">＋ Update</button></div></div>`).join('')}`)}
function activity(m){let tabs=[['pantauan','Kebun Dipantau'],['minat','Minat Hasil Panen'],['diminati','Peminat Kebun Saya'],['negosiasi','Negosiasi'],['pesanan','Pesanan']];let content='';if(awActivityTab==='pantauan'){let fs=awFarms.filter(f=>awFollowed.includes(f.id));content=fs.map(f=>`<div class="listcard"><div class="row"><div class="avatar">🌿</div><div class="grow"><h3>${escapeHTML(f.name)}</h3><p>${escapeHTML(f.commodity)} · ${escapeHTML(f.status)} · ${escapeHTML(ageText(f.plantDate))}</p></div></div><div class="cardfoot"><span>${escapeHTML(f.district)}, ${escapeHTML(f.city)}</span><button class="link" onclick="farmDetail(${Number(f.id)||0})">Lihat kebun →</button></div></div>`).join('')||empty('Belum ada kebun dipantau','Jelajahi kebun dan pilih Pantau Kebun.')}else if(awActivityTab==='minat'){content=awInterests.filter(x=>x.buyer==='Pengguna Agrowina').map(x=>{let f=awFarms.find(z=>z.id===x.farmId);return `<div class="listcard"><h3>Minat hasil panen</h3><p>${escapeHTML(f?.commodity||'Komoditas')} · ${escapeHTML(f?.name||'Kebun')}</p><p>${escapeHTML(x.note)} · ${escapeHTML(x.date)}</p></div>`}).join('')||empty('Belum ada minat hasil panen','Minat yang Anda kirim akan tampil di sini.')}else if(awActivityTab==='diminati'){content=awInterests.filter(x=>x.buyer!=='Pengguna Agrowina').map(x=>{let f=awFarms.find(z=>z.id===x.farmId);return `<div class="listcard"><div class="interest-row"><div class="interest-avatar">${escapeHTML((x.buyer||'?').charAt(0))}</div><div class="grow"><h3>${escapeHTML(x.buyer)}</h3><p>${escapeHTML(x.type)} · ${escapeHTML(x.location)}</p></div><span class="badge">Calon pembeli</span></div><p style="margin-top:10px">Tertarik pada <b>${escapeHTML(f?.commodity||'hasil panen')}</b> dari ${escapeHTML(f?.name||'kebun Anda')}.</p><div class="cardfoot"><span>${escapeHTML(x.date)}</span><button class="primary" onclick="startChat(${jsArg(x.buyer)},${jsArg('Minat hasil panen '+(f?.commodity||''))})">Mulai chat</button></div></div>`}).join('')||empty('Belum ada calon pembeli','Daftar peminat hasil panen akan tampil di sini.')}else if(awActivityTab==='negosiasi'){content=conversations.map(c=>`<div class="listcard"><h3>${escapeHTML(c.name)}</h3><p>${escapeHTML(c.topic)} · ${escapeHTML(c.last)}</p><div class="cardfoot"><span>Ruang chat aktif</span><button class="link" onclick="openChat(${Number(c.id)||0})">Buka chat →</button></div></div>`).join('')||empty('Belum ada negosiasi','Mulai percakapan dari publikasi atau profil bisnis.')}else{content=orders.map(o=>`<div class="listcard"><div class="row"><div class="avatar">🧾</div><div class="grow"><h3>${escapeHTML(o.name)}</h3><p>${escapeHTML(o.no)} · ${escapeHTML(o.role)}</p></div><span class="badge gold">${escapeHTML(o.status)}</span></div><div class="cardfoot"><span>${escapeHTML(o.qty)} · ${escapeHTML(o.total)}</span><button class="link" onclick="orderDetail(${jsArg(o.no)})">Detail →</button></div></div>`).join('')||empty('Belum ada pesanan','Pesanan dari kesepakatan akan muncul di sini.')}m.innerHTML=`<div class="page-title"><h1>Aktivitas</h1></div><div class="activity-tabs">${tabs.map(([k,v])=>`<button class="${awActivityTab===k?'active':''}" onclick="awActivityTab='${k}';render()">${v}</button>`).join('')}</div>${content}`}
function messages(m){m.innerHTML=`<div class="page-title"><h1>Pesan</h1><span class="badge">${conversations.length} percakapan</span></div><div class="search" style="margin-bottom:13px"><input id="chatSearch" placeholder="Cari nama akun atau bisnis..." oninput="filterChats(this.value)"></div><div id="chatList">${chatListHtml()}</div>`}
function chatListHtml(q=''){return conversations.filter(c=>!q||(c.name+' '+c.topic).toLowerCase().includes(q.toLowerCase())).map(c=>`<div class="chat-room" onclick="openChat(${Number(c.id)||0})"><div class="row"><div class="avatar">${escapeHTML((c.name||'A').charAt(0))}</div><div class="grow"><h3>${escapeHTML(c.name)}</h3><div class="lastline">${escapeHTML(c.last||'Mulai percakapan')} · ${c.contexts?.length||1} konteks publikasi</div></div><small>${escapeHTML(c.time||'')}</small></div></div>`).join('')||empty('Belum ada percakapan','Mulai chat melalui publikasi atau profil bisnis.')}
function filterChats(q){let el=document.getElementById('chatList');if(el)el.innerHTML=chatListHtml(q)}
function startChat(name,topic,source='publikasi'){let c=conversations.find(x=>x.name.toLowerCase()===String(name).toLowerCase());if(!c){c={id:Date.now(),name,topic,last:'Percakapan dimulai',time:'Baru',contexts:[],messages:[]};conversations.unshift(c)}if(!c.contexts)c.contexts=[c.topic];if(topic&&!c.contexts.includes(topic))c.contexts.push(topic);c.last='Konteks: '+(topic||'Profil bisnis');closeModal();go('pesan');setTimeout(()=>openChat(c.id),20)}
function openChat(id){let c=conversations.find(x=>x.id===id);if(!c)return;if(!c.contexts)c.contexts=[c.topic||'Percakapan umum'];let bubbles=c.messages.map(msg=>{let who=msg[0],body=msg[1],kind=msg[2];let rendered=kind==='image'?`<img class="chat-attachment" src="${escapeHTML(body)}" alt="Foto terkirim">`:kind==='video'?`<video class="chat-attachment" controls src="${escapeHTML(body)}"></video>`:kind==='audio'?`<audio controls src="${escapeHTML(body)}" style="max-width:220px"></audio>`:escapeHTML(body);return `<div class="chatbubble ${who==='mine'?'mine':''}">${rendered}</div>`}).join('');showModal(c.name,`<div class="form-note">Satu ruang percakapan untuk akun ini. Konteks terkait: ${c.contexts.map(x=>`<span class="file-chip">${escapeHTML(x)}</span>`).join(' ')}</div><div class="chatbox" id="chatbox">${bubbles||'<div class="empty"><div>💬</div><h3>Mulai percakapan</h3><p>Sampaikan kebutuhan atau pertanyaan Anda.</p></div>'}</div><div class="chat-compose"><input id="chatText" type="text" placeholder="Tulis pesan..." onkeydown="if(event.key==='Enter')sendMessage(${Number(id)||0})"><button class="primary" onclick="sendMessage(${Number(id)||0})">Kirim</button></div><div class="chat-tools"><label>📷 Foto<input type="file" accept="image/*" onchange="sendAttachment(${Number(id)||0},this,'image')"></label><label>🎥 Video<input type="file" accept="video/*" onchange="sendAttachment(${Number(id)||0},this,'video')"></label><label>🎙️ Suara<input type="file" accept="audio/*" onchange="sendAttachment(${Number(id)||0},this,'audio')"></label><button onclick="openProposal(${Number(id)||0})">＋ Proposal</button></div><div class="notice">Lampiran yang didukung: foto, video, dan pesan suara. Dokumen tidak disediakan pada V1.</div>`);setTimeout(()=>{let b=document.getElementById('chatbox');if(b)b.scrollTop=b.scrollHeight},20)}
function sendMessage(id){let input=document.getElementById('chatText'),v=input?.value.trim();if(!v)return;let c=conversations.find(x=>x.id===id);c.messages.push(['mine',v,'text']);c.last=v;c.time='Baru';openChat(id)}
function sendAttachment(id,input,kind){let file=input.files[0];if(!file)return;let max=kind==='video'?35*1024*1024:12*1024*1024;if(file.size>max){toast('Ukuran file terlalu besar untuk demo prototype');input.value='';return}let r=new FileReader();r.onload=()=>{let c=conversations.find(x=>x.id===id);c.messages.push(['mine',r.result,kind]);c.last=kind==='image'?'📷 Foto':kind==='video'?'🎥 Video':'🎙️ Pesan suara';c.time='Baru';openChat(id)};r.readAsDataURL(file)}
function account(m){let businessCards=businessProfiles.map((b,i)=>`<article class="business-card"><div class="business-mark">${escapeHTML((b.name||'B').charAt(0))}</div><div class="business-copy"><div class="business-name">${escapeHTML(b.name)}</div><div class="business-meta">${escapeHTML(b.type)} · ${escapeHTML(b.location||'Lokasi belum diatur')}</div><div class="business-status"><span class="badge gold">${escapeHTML(b.status||'Belum diverifikasi')}</span></div></div><button class="tiny-icon" onclick="openBusiness(${i})">•••</button><button class="link" onclick="publicBusinessProfile(${i})">Lihat profil →</button></article>`).join('');m.innerHTML=`<div class="account-head"><div><div class="eyebrow">RUANG PERSONAL</div><h1>Akun Saya</h1><p>Kelola identitas dan aktivitas Agrowina Anda.</p></div><button class="settings-btn" onclick="openSettings()">⚙</button></div><section class="account-profile"><div class="account-avatar">${escapeHTML((personalProfile.name||'P').charAt(0).toUpperCase())}</div><div class="account-person"><h2>${escapeHTML(personalProfile.name)}</h2><p>${escapeHTML(personalProfile.email)}</p><span class="account-tag"><i></i> Akun aktif</span></div><button class="edit-profile" onclick="openPersonalProfile()">Edit profil ↗</button></section><div class="account-section-title"><div><h2>Profil Bisnis</h2><p>Anda dapat memiliki lebih dari satu profil bisnis.</p></div><button class="add-business" onclick="openBusiness()">＋ Tambah</button></div><div class="business-list">${businessCards||'<div class="no-business"><b>Belum ada profil bisnis</b><p>Anda tetap bisa memakai Agrowina dengan profil pribadi.</p><button class="primary" onclick="openBusiness()">Buat profil bisnis</button></div>'}</div><div class="account-section-title compact"><div><h2>Pengelolaan Kebun</h2><p>Daftarkan lahan dan bagikan perkembangan budidaya.</p></div><button class="add-business" onclick="openFarmForm()">＋ Tambah</button></div><div class="listcard"><div class="row"><div class="avatar">🌱</div><div class="grow"><h3>Kebun Saya</h3><p>${awFarms.length} data kebun · usia tanaman dihitung otomatis</p></div><button class="link" onclick="manageFarms()">Kelola →</button></div></div><div class="account-section-title compact"><div><h2>Preferensi & Bantuan</h2></div></div><div class="account-links"><button class="account-link" onclick="openPersonalProfile()"><span class="link-icon blue">👤</span><span><b>Informasi Pribadi</b><small>Nama, kontak, dan lokasi</small></span><i>›</i></button><button class="account-link" onclick="openSettings()"><span class="link-icon neutral">⚙</span><span><b>Pengaturan & Notifikasi</b><small>Preferensi pesan dan perkembangan kebun</small></span><i>›</i></button><button class="account-link" onclick="toast('Pusat bantuan Agrowina')"><span class="link-icon neutral">?</span><span><b>Pusat Bantuan</b><small>Panduan dan dukungan</small></span><i>›</i></button><button class="account-link" onclick="showModal('Tentang Agrowina','<p class=\'modal-copy\'>Agrowina menghubungkan pelaku agribisnis dari hulu hingga hilir melalui perdagangan, kolaborasi, dan inovasi.</p><div class=\'notice\'>Frontend Prototype V1.0.</div>')"><span class="link-icon neutral">ⓘ</span><span><b>Tentang Kami</b><small>Kenali Agrowina lebih dekat</small></span><i>›</i></button></div><div class="logout-wrap"><button class="logout-btn" onclick="confirmLogout()"><span>↪</span> Keluar dari Akun</button></div><div class="account-footer">AGROWINA · AGRIBUSINESS NETWORK <span>Frontend Prototype V1.0</span></div>`}
function openBusinessProfileChat(name){startChat(name,'Profil bisnis','profil')}
function publicBusinessProfile(i){let b=businessProfiles[i];if(!b)return;showModal(b.name,`<div class="profilehero"><div class="avatar">🏢</div><div><b>${escapeHTML(b.name)}</b><p>${escapeHTML(b.type)} · ${escapeHTML(b.location||'Lokasi belum diatur')}</p></div></div><p class="modal-copy">${escapeHTML(b.description||'Profil bisnis di Agrowina.')}</p><div class="form-actions"><button class="primary" onclick="startChat(${jsArg(b.name)},'Profil bisnis','profil')">Kirim Pesan</button></div>`)}
function showView(v){document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));document.getElementById('view-'+v).classList.add('active');current=v;window.scrollTo(0,0);}
function authToast(m){const t=document.getElementById('auth-toast');t.textContent=m;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2600);}
function togglePass(id,btn){const i=document.getElementById(id);const show=i.type==='password';i.type=show?'text':'password';btn.innerHTML=show?`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#667085" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.94 10.94 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><path d="M6.61 6.61A13.5 13.5 0 0 0 1 12s4 8 11 8a10.94 10.94 0 0 0 5.39-1.39"/><line x1="2" y1="2" x2="22" y2="22"/></svg>`:`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#667085" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8Z"/><circle cx="12" cy="12" r="3"/></svg>`;btn.setAttribute('aria-label',show?'Sembunyikan kata sandi':'Tampilkan kata sandi');}
function showErr(id,msg){const e=document.getElementById(id);if(!msg){e.classList.remove('show');e.textContent='';}else{e.textContent=msg;e.classList.add('show');}}
function replaySplashThenHome(){const s=document.getElementById('splash');s.classList.remove('hide');setTimeout(()=>s.classList.add('hide'),240);setTimeout(()=>enterApplication(),300);}
function enterApplication(){
  document.getElementById('auth-app').style.display='none';
  document.getElementById('application-shell').style.display='block';
  const name=document.getElementById('reg-name').value.trim() || document.getElementById('log-contact').value.trim() || 'Pengguna Agrowina';
  if(typeof personalProfile!=='undefined'){personalProfile.name=name;personalProfile.email=document.getElementById('log-contact').value.trim() || document.getElementById('reg-contact').value.trim() || 'pengguna@agrowina.id';}
  go('beranda');
}
function googleLogin(){replaySplashThenHome();}
// initial splash
setTimeout(()=>{document.getElementById('splash').classList.add('hide');showView('register');},520);
document.getElementById('btn-register').onclick=()=>{
let ok=true;const n=document.getElementById('reg-name').value.trim(),c=document.getElementById('reg-contact').value.trim(),p=document.getElementById('reg-pass').value,cf=document.getElementById('reg-confirm').value;
if(!n){showErr('e-reg-name','Nama lengkap wajib diisi');ok=false;}else showErr('e-reg-name','');
if(!c){showErr('e-reg-contact','Nomor HP / Email wajib diisi');ok=false;}else showErr('e-reg-contact','');
if(p.length<6){showErr('e-reg-pass','Kata sandi minimal 6 karakter');ok=false;}else showErr('e-reg-pass','');
if(cf!==p){showErr('e-reg-confirm','Konfirmasi kata sandi tidak sama');ok=false;}else showErr('e-reg-confirm','');
if(!document.getElementById('reg-agree').checked){showErr('e-reg-agree','Harap setujui Syarat & Ketentuan');ok=false;}else showErr('e-reg-agree','');
if(!ok) return; const b=document.getElementById('btn-register');b.textContent='Menyimpan akun…';b.disabled=true; setTimeout(()=>{b.textContent='Daftar Sekarang';b.disabled=false;authToast('Akun berhasil dibuat, selamat datang!');replaySplashThenHome();},1200);
};
document.getElementById('btn-login').onclick=()=>{
let ok=true;const c=document.getElementById('log-contact').value.trim(),p=document.getElementById('log-pass').value;
if(!c){showErr('e-log-contact','Nomor HP / Email wajib diisi');ok=false;}else showErr('e-log-contact','');
if(p.length<6){showErr('e-log-pass','Kata sandi minimal 6 karakter');ok=false;}else showErr('e-log-pass','');
if(!ok) return; const b=document.getElementById('btn-login');b.textContent='Memproses…';b.disabled=true; setTimeout(()=>{b.textContent='Masuk';b.disabled=false;authToast('Login berhasil, selamat datang!');replaySplashThenHome();},1200);
};
document.getElementById('btn-forgot-send').onclick=()=>{const c=document.getElementById('forgot-contact').value.trim();if(!c){showErr('e-forgot-contact','Nomor HP / Email wajib diisi');return;}showErr('e-forgot-contact','');const b=document.getElementById('btn-forgot-send');b.textContent='Mengirim…';b.disabled=true;setTimeout(()=>{b.textContent='Kirim Kode Verifikasi';b.disabled=false;authToast('Kode verifikasi terkirim ke '+c);showView('forgot2');startCountdown();},1000);};
let countdownInt;function startCountdown(){let s=30;const btn=document.getElementById('btn-resend');btn.disabled=true;btn.textContent='Kirim ulang kode ('+s+')';clearInterval(countdownInt);countdownInt=setInterval(()=>{s--;if(s<=0){clearInterval(countdownInt);btn.disabled=false;btn.textContent='Kirim ulang kode';}else btn.textContent='Kirim ulang kode ('+s+')';},1000);}
document.getElementById('btn-resend').onclick=()=>{authToast('Kode baru terkirim');startCountdown();};
document.querySelectorAll('.otp').forEach((inp,idx,arr)=>{inp.addEventListener('input',()=>{inp.value=inp.value.replace(/[^0-9]/g,'');if(inp.value&&idx<3) arr[idx+1].focus();});inp.addEventListener('keydown',e=>{if(e.key==='Backspace'&&!inp.value&&idx>0) arr[idx-1].focus();});});
document.getElementById('btn-reset').onclick=()=>{const code=[...document.querySelectorAll('.otp')].map(i=>i.value).join('');let ok=true;if(code.length<4){showErr('e-otp','Kode harus 4 digit');ok=false;}else showErr('e-otp','');const p=document.getElementById('forgot-new').value,cf=document.getElementById('forgot-confirm').value;if(p.length<6){showErr('e-forgot-new','Kata sandi minimal 6 karakter');ok=false;}else showErr('e-forgot-new','');if(cf!==p){showErr('e-forgot-confirm','Konfirmasi tidak sama');ok=false;}else showErr('e-forgot-confirm','');if(!ok) return;authToast('Kata sandi berhasil diubah, silakan masuk');document.getElementById('log-contact').value=document.getElementById('forgot-contact').value;setTimeout(()=>showView('login'),800);};



/* ===== SCRIPT BLOCK 3 (original order preserved) ===== */

function confirmLogout(){
  showModal('Keluar dari Agrowina',`<p class="modal-copy">Apakah Anda yakin ingin keluar dari akun ini?</p><div class="form-actions"><button class="secondary" onclick="closeModal()">Batal</button><button class="primary" style="background:#b3483f" onclick="closeModal();leaveApplication()">Ya, Keluar</button></div>`);
}
function leaveApplication(){
  document.getElementById('application-shell').style.display='none';
  document.getElementById('auth-app').style.display='block';
  document.getElementById('log-pass').value='';
  showView('login');
  authToast('Anda telah keluar dari Agrowina.');
}

/* AGROWINA MARKET = toko milik APLIKASI (kayak Sayurbox). BUKAN lapak user, BUKAN lapak petani di Pasar.
   Penjualnya satu: Agrowina. Harga pasti, tambah keranjang, checkout langsung, dikirim Agrowina.
   Pasar = lapak banyak penjual, nego lewat chat. */
var agCatalog=[
{id:1001,name:'Tomat Segar',emoji:'🍅',cat:'Sayuran',price:8500,oldPrice:10500,unit:'kg',stock:'Stok tersedia',tag:'Best Seller',desc:'Tomat segar Grade A, dipanen pagi ini.'},
{id:1002,name:'Kentang Granola',emoji:'🥔',cat:'Sayuran',price:12000,oldPrice:14500,unit:'kg',stock:'Stok tersedia',tag:'Promo',desc:'Kentang pilihan, cocok untuk restoran & pengolahan.'},
{id:1003,name:'Cabai Merah Keriting',emoji:'🌶️',cat:'Sayuran',price:32000,oldPrice:0,unit:'kg',stock:'Stok terbatas',tag:'',desc:'Cabai merah keriting segar, kualitas Super.'},
{id:1004,name:'Wortel Lokal',emoji:'🥕',cat:'Sayuran',price:7000,oldPrice:9000,unit:'kg',stock:'Stok tersedia',tag:'Promo',desc:'Wortel lokal segar, manis, bisa grosir.'},
{id:1005,name:'Pisang Cavendish',emoji:'🍌',cat:'Buah',price:18000,oldPrice:0,unit:'sisir',stock:'Stok tersedia',tag:'',desc:'Pisang Cavendish matang sempurna.'},
{id:1006,name:'Beras Premium',emoji:'🌾',cat:'Pangan',price:14500,oldPrice:16500,unit:'kg',stock:'Stok tersedia',tag:'Best Seller',desc:'Beras premium, pulen, hasil penggilingan mitra.'},
{id:1007,name:'Bayam Hijau',emoji:'🥬',cat:'Sayuran',price:5000,oldPrice:0,unit:'ikat',stock:'Stok tersedia',tag:'Fresh Hari Ini',desc:'Bayam hijau segar, petik pagi.'},
{id:1009,name:'Daging Sapi Segar',emoji:'🥩',cat:'Daging',price:125000,oldPrice:140000,unit:'kg',stock:'Stok tersedia',tag:'Best Seller',desc:'Daging sapi segar, potong harian, cocok untuk rendang & steak.'},
{id:1010,name:'Daging Ayam Broiler',emoji:'🍗',cat:'Daging',price:34000,oldPrice:0,unit:'kg',stock:'Stok tersedia',tag:'',desc:'Ayam broiler segar, sudah dibersihkan.'},
{id:1011,name:'Pupuk NPK 16-16-16',emoji:'🧪',cat:'Pupuk',price:28000,oldPrice:32000,unit:'kg',stock:'Stok tersedia',tag:'Promo',desc:'Pupuk NPK seimbang untuk fase vegetatif & generatif.'},
{id:1012,name:'Pupuk Organik Cair',emoji:'🌱',cat:'Pupuk',price:45000,oldPrice:0,unit:'botol',stock:'Stok tersedia',tag:'',desc:'POC untuk menyuburkan tanah & memperkuat tanaman.'},
{id:1013,name:'Benih Cabai Rawit',emoji:'🌶️',cat:'Kebutuhan Tani',price:15000,oldPrice:0,unit:'bungkus',stock:'Stok tersedia',tag:'',desc:'Benih cabai rawit unggul, daya tumbuh tinggi.'},
{id:1014,name:'Mulsa Plastik Hitam Perak',emoji:'🧻',cat:'Kebutuhan Tani',price:65000,oldPrice:0,unit:'roll',stock:'Stok tersedia',tag:'',desc:'Mulsa untuk menjaga kelembapan tanah & menekan gulma.'},
{id:1008,name:'Telur Ayam Negeri',emoji:'🥚',cat:'Peternakan',price:28000,oldPrice:31000,unit:'kg',stock:'Stok tersedia',tag:'Promo',desc:'Telur ayam negeri segar, 1 kg isi ±16 butir.'}
];
if(!window.agCart)window.agCart={};
if(!window.agCat)window.agCat='Semua';
if(window.agQuery===undefined)window.agQuery='';
if(!window.agSort)window.agSort='relevan';
if(window.agPromoOnly===undefined)window.agPromoOnly=false;
function agQty(id){return window.agCart[id]||0}
function agCount(){var n=0;Object.keys(window.agCart).forEach(function(k){n+=window.agCart[k]});return n}
function agTotal(){var s=0;agCatalog.forEach(function(it){s+=it.price*agQty(it.id)});return s}
function agAdd(id){window.agCart[id]=agQty(id)+1;render()}
function agDec(id){if(window.agCart[id]>1)window.agCart[id]--;else delete window.agCart[id];render()}
function agDetail(id){var it=agCatalog.find(function(x){return x.id===id});if(!it)return;showModal(it.name,`<div class="detailhero">${it.emoji}</div><span class="badge">Dijual & dikirim oleh Agrowina</span><div class="detailprice">${rupiah(it.price)} / ${it.unit}</div><p style="color:var(--muted);font-size:13px">${it.desc}</p><div class="detailgrid"><div><small>Stok</small><b>${it.stock}</b></div><div><small>Pengiriman</small><b>Oleh Agrowina</b></div></div><div class="form-actions"><button class="secondary" onclick="closeModal()">Tutup</button><button class="primary" onclick="closeModal();agAdd(${it.id});toast('Ditambahkan ke keranjang')">＋ Keranjang</button></div>`)}
function agCheckout(){if(!agCount()){toast('Keranjang masih kosong');return}var lines=agCatalog.filter(function(it){return agQty(it.id)>0}).map(function(it){return `<div class="row"><div class="grow"><b>${escapeHTML(it.name)}</b><p>${agQty(it.id)} x ${rupiah(it.price)}</p></div><b>${rupiah(it.price*agQty(it.id))}</b></div>`}).join('');showModal('Checkout Agrowina Market',`<p class="modal-copy">Dijual & dikirim oleh <b>Agrowina</b>. Bukan dari lapak petani di Pasar.</p><div style="display:grid;gap:8px">${lines}</div><div class="row" style="margin-top:12px;border-top:1px solid var(--line);padding-top:10px"><b>Total pembayaran</b><b style="color:var(--green)">${rupiah(agTotal())}</b></div><div class="field"><label>Nama penerima</label><input id="agRecipient" placeholder="Nama penerima"></div><div class="field"><label>Alamat pengiriman</label><textarea id="agAddress" placeholder="Alamat lengkap penerima"></textarea></div><div class="field"><label>Metode pembayaran</label><select id="agPayMethod"><option value="QRIS">QRIS (simulasi)</option><option value="Virtual Account">Virtual Account (simulasi)</option><option value="Transfer Bank">Transfer Bank (simulasi)</option><option value="E-Wallet">E-Wallet (simulasi)</option></select></div><div class="notice">Mode prototype: tidak ada uang yang ditagihkan. Pembayaran hanya mengubah status simulasi.</div><div class="form-actions"><button class="secondary" onclick="closeModal()">Lanjut Belanja</button><button class="primary" onclick="createMarketOrder()">Buat Pesanan</button></div>`)}
function createMarketOrder(){var recipient=document.getElementById('agRecipient').value.trim(),address=document.getElementById('agAddress').value.trim(),method=document.getElementById('agPayMethod').value;if(!recipient||!address){toast('Nama penerima dan alamat wajib diisi');return}var items=agCatalog.filter(function(it){return agQty(it.id)>0}).map(function(it){return {id:it.id,name:it.name,qty:agQty(it.id),price:it.price}});var total=agTotal();var no='AGR-'+String(orders.length+22).padStart(5,'0');var order={no:no,name:'Belanja Agrowina Market ('+agCount()+' item)',qty:agCount()+' item',total:rupiah(total),amount:total,status:'Menunggu Pembayaran',role:'Pembelian',channel:'Agrowina Market',paymentStatus:'Belum Dibayar',paymentMethod:method,recipient:recipient,address:address,items:items,createdAt:new Date().toISOString()};orders.unshift(order);window.agCart={};closeModal();openPayment(no)}
function agLiveSearch(v){window.agQuery=v.trim();var q=window.agQuery.toLowerCase();var cards=document.querySelectorAll('#agProductGrid article');var shown=0;cards.forEach(function(c){var hit=!q||(c.getAttribute('data-search')||'').indexOf(q)!==-1;c.style.display=hit?'':'none';if(hit)shown++});var empty=document.getElementById('agEmptyState');if(empty)empty.style.display=shown===0?'block':'none';var grid=document.getElementById('agProductGrid');if(grid)grid.style.display=shown===0?'none':'grid';var cnt=document.getElementById('agResultCount');if(cnt)cnt.textContent='Menampilkan '+shown+' produk'+(q?' • Cari: '+window.agQuery:'')+' • Kategori: '+(window.agCat==='Semua'?'Semua Produk':window.agCat);var clr=document.getElementById('agSearchClear');if(clr)clr.style.display=v?'block':'none';var btn=document.querySelector('.ag-filterbtn');if(btn)btn.classList.toggle('active',!!(window.agQuery||window.agCat!=='Semua'||window.agSort!=='relevan'||window.agPromoOnly))}
function agClearSearch(){window.agQuery='';var inp=document.getElementById('agSearchInput');if(inp){inp.value='';inp.focus()}agLiveSearch('')}
function agOpenFilter(){var cats=[{n:'Semua',ico:'🛒'},{n:'Sayuran',ico:'🥬'},{n:'Daging',ico:'🥩'},{n:'Pupuk',ico:'🧪'},{n:'Kebutuhan Tani',ico:'🧑‍🌾'},{n:'Buah',ico:'🍌'},{n:'Pangan',ico:'🌾'},{n:'Peternakan',ico:'🥚'}];var sorts=[{v:'relevan',l:'Paling Relevan'},{v:'termurah',l:'Harga Termurah'},{v:'termahal',l:'Harga Termahal'}];showModal('Filter Cepat',`<p style="font-size:13px;color:var(--muted);margin:0 0 4px">Filter kategori & urutan. Buat cari nama produk, ketik langsung di kolom pencarian di atas.</p><p style="font-size:13px;font-weight:800;margin:16px 0 8px">Kategori</p><div class="ag-modal-cat">${cats.map(function(c){return `<button class="chip ${window.agCat===c.n?'active':''}" onclick="window.agCat='${c.n}';closeModal();render()">${c.ico} ${c.n}</button>`}).join('')}</div><p style="font-size:13px;font-weight:800;margin:16px 0 8px">Urutkan</p><div class="ag-sortrow">${sorts.map(function(s){return `<button class="chip ${window.agSort===s.v?'active':''}" onclick="window.agSort='${s.v}';closeModal();render()">${s.l}</button>`}).join('')}</div><p style="font-size:13px;font-weight:800;margin:16px 0 8px">Lainnya</p><div class="ag-sortrow"><button class="chip ${window.agPromoOnly?'active':''}" onclick="window.agPromoOnly=!window.agPromoOnly;closeModal();render()">🏷️ Promo aja</button></div><div class="form-actions" style="margin-top:18px"><button class="secondary" onclick="closeModal();window.agQuery='';window.agCat='Semua';window.agSort='relevan';window.agPromoOnly=false;render()">Reset</button><button class="primary" onclick="closeModal();render()">Tampilkan Hasil</button></div>`);}
function myMarket(m){var cats=[{n:'Semua',ico:'🛒'},{n:'Sayuran',ico:'🥬'},{n:'Daging',ico:'🥩'},{n:'Pupuk',ico:'🧪'},{n:'Kebutuhan Tani',ico:'🧑‍🌾'},{n:'Buah',ico:'🍌'},{n:'Pangan',ico:'🌾'},{n:'Peternakan',ico:'🥚'}];var list=agCatalog.filter(function(it){if(window.agCat!=='Semua'&&it.cat!==window.agCat)return false;if(window.agQuery){var q=window.agQuery.toLowerCase();if((it.name+' '+it.cat+' '+it.desc).toLowerCase().indexOf(q)===-1)return false}if(window.agPromoOnly&&!it.oldPrice)return false;return true});if(window.agSort==='termurah')list=list.slice().sort(function(a,b){return a.price-b.price});if(window.agSort==='termahal')list=list.slice().sort(function(a,b){return b.price-a.price});
var catLabel=(window.agCat==='Semua'?'Semua Produk':window.agCat);
m.innerHTML=`<div style="background:linear-gradient(115deg,#164d36,#286b4a);border-radius:19px;padding:18px;color:#fff;margin-bottom:14px"><div style="font-size:11px;letter-spacing:1.5px;opacity:.85">AGROWINA MARKET · TOKO MILIK APLIKASI</div><h1 style="margin:6px 0 4px;font-size:22px">Belanja langsung dari Agrowina.</h1><p style="margin:0;font-size:12px;color:#d0e0d3">Kayak Sayurbox — yang jualan Agrowina sendiri. Harga pasti, tanpa nego, dikirim Agrowina.</p><div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap"><span style="background:#ffffff22;border:1px solid #ffffff44;border-radius:999px;padding:6px 10px;font-size:11px">🚚 Pengiriman oleh Agrowina</span><span style="background:#ffffff22;border:1px solid #ffffff44;border-radius:999px;padding:6px 10px;font-size:11px">✅ Harga pasti, tanpa nego</span></div></div>
<div style="background:#fff;border:1px solid var(--line);border-radius:14px;padding:12px;margin-bottom:14px;display:flex;gap:10px;align-items:center"><span style="font-size:22px">🎁</span><div style="flex:1"><b style="font-size:13px">Promo hari ini</b><p style="margin:2px 0 0;font-size:11px;color:var(--muted)">Tomat & Wortel turun harga. Selama stok masih ada.</p></div><button class="secondary" onclick="window.agCat='Sayuran';render()">Lihat Promo</button></div>
<div class="ag-searchrow"><label class="ag-searchbox">🔍 <input id="agSearchInput" type="search" placeholder="Mau cari apa? tomat, daging, pupuk..." value="${escapeHTML(window.agQuery||'')}" oninput="agLiveSearch(this.value)" onkeydown="if(event.key==='Enter'){event.preventDefault();this.blur()}"><button id="agSearchClear" class="ag-search-clear" onclick="agClearSearch()" aria-label="Hapus pencarian">✕</button></label><button class="ag-filterbtn ${(window.agQuery||window.agCat!=='Semua'||window.agSort!=='relevan'||window.agPromoOnly)?'active':''}" onclick="agOpenFilter()">⚙️ Filter<span class="dot"></span></button></div>
<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:2px"><b style="font-size:13px">Kategori</b><span style="font-size:11px;color:var(--muted)">Geser ➜</span></div><div class="ag-catbar">${cats.map(function(c){var n=c.n==='Semua'?agCatalog.length:agCatalog.filter(function(x){return x.cat===c.n}).length;return `<button class="chip ${window.agCat===c.n?'active':''}" onclick="window.agCat='${c.n}';render()"><span class="cat-ico">${c.ico}</span>${c.n}<span class="cat-num">${n} produk</span></button>`}).join('')}</div><div class="ag-cat-count" id="agResultCount">Menampilkan <b>${list.length} produk</b> • Kategori: <b>${catLabel}</b> ${window.agCat!=='Semua'?`<button class="link" onclick="window.agCat='Semua';render()" style="font-size:11px">Lihat Semua ✕</button>`:''}</div>
${list.length===0?`<div style="background:#fff;border:1px solid var(--line);border-radius:16px;padding:28px 16px;text-align:center;margin-bottom:12px"><div style="font-size:36px">🔍</div><b style="font-size:14px">Nggak ketemu, cuy</b><p style="font-size:12px;color:var(--muted);margin:6px 0 12px">Coba ganti kata kunci atau reset filternya.</p><button class="secondary" onclick="window.agQuery='';window.agCat='Semua';window.agSort='relevan';window.agPromoOnly=false;render()">Reset Filter</button></div>`:''}<div id="agEmptyState" style="display:none;background:#fff;border:1px solid var(--line);border-radius:16px;padding:28px 16px;text-align:center;margin-bottom:12px"><div style="font-size:36px">🔍</div><b style="font-size:14px">Nggak ketemu, cuy</b><p style="font-size:12px;color:var(--muted);margin:6px 0 12px">Coba ganti kata kunci atau reset filternya.</p><button class="secondary" onclick="agClearSearch()">Hapus Pencarian</button></div><div id="agProductGrid" style="display:grid;grid-template-columns:1fr 1fr;gap:10px">${list.map(function(it){var q=agQty(it.id);return `<article data-search="${(it.name+' '+it.cat+' '+it.desc).toLowerCase().replace(/"/g,'&quot;')}" style="background:#fff;border:1px solid var(--line);border-radius:16px;overflow:hidden;cursor:pointer" onclick="agDetail(${it.id})"><div style="background:#f0f6ed;font-size:44px;text-align:center;padding:18px 8px;position:relative">${it.emoji}${it.tag?`<span style="position:absolute;top:8px;left:8px;background:#b3483f;color:#fff;font-size:9px;font-weight:800;padding:4px 7px;border-radius:999px">${it.tag}</span>`:''}</div><div style="padding:11px"><div style="font-size:10px;color:var(--muted)">Oleh Agrowina · ${it.cat}</div><b style="font-size:13px;line-height:1.3;display:block;margin:2px 0">${it.name}</b>${it.oldPrice?`<div style="font-size:11px;color:#a0a99f;text-decoration:line-through">${rupiah(it.oldPrice)}</div>`:''}<div style="font-size:14px;font-weight:800;color:var(--green)">${rupiah(it.price)}<small style="font-weight:500;color:#718078">/${it.unit}</small></div><div style="font-size:10px;color:var(--muted);margin:3px 0">${it.stock}</div>${q===0?`<button class="primary" style="width:100%;padding:9px" onclick="event.stopPropagation();agAdd(${it.id})">＋ Keranjang</button>`:`<div style="display:flex;align-items:center;gap:8px;justify-content:center"><button class="secondary" style="padding:7px 12px" onclick="event.stopPropagation();agDec(${it.id})">−</button><b>${q}</b><button class="primary" style="padding:7px 12px" onclick="event.stopPropagation();agAdd(${it.id})">＋</button></div>`}</div></article>`}).join('')}</div>
<div class="notice" style="margin-top:14px">Beda sama <b>Pasar</b>: di Pasar yang jualan petani / pedagang lain, harga bisa nego lewat chat. Di sini yang jualan <b>Agrowina sendiri</b>.</div>
${agCount()>0?`<button class="ag-float-cart" onclick="agCheckout()" aria-label="Lihat keranjang"><span>🛒</span><span class="ag-float-badge">${agCount()}</span></button>`:''}`}


/* ===== SCRIPT BLOCK 4 (original order preserved) ===== */

(function(){
  var _show = window.showModal, _close = window.closeModal, _go = window.go;
  function cartBar(hide){
    document.querySelectorAll('.ag-float-cart').forEach(function(el){ el.style.display = hide ? 'none' : ''; });
      document.querySelectorAll('div').forEach(function(el){
      var s = el.getAttribute('style')||'';
      if(s.indexOf('bottom:82px')>-1){ el.style.display = hide ? 'none' : ''; }
    });
  }
  window.showModal = function(){ var r = _show && _show.apply(this, arguments); document.body.classList.add('modal-open'); cartBar(true); return r; };
  window.closeModal = function(){ var r = _close && _close.apply(this, arguments); document.body.classList.remove('modal-open'); cartBar(false); return r; };
  window.go = function(){ try{ window.closeModal(); }catch(e){} return _go && _go.apply(this, arguments); };
  // Jaga-jaga: klik nav manapun selalu nutup popup dulu
  document.addEventListener('click', function(e){
    var nav = e.target.closest && e.target.closest('.nav, .bottom button, nav button');
    if(nav){ try{ window.closeModal(); }catch(err){} }
  }, true);
  // Tutup popup kalau pindah halaman via hash / back
  window.addEventListener('hashchange', function(){ try{ window.closeModal(); }catch(e){} });
})();


/* ===== AGROWINA V2 MODULES — additive layer; original modules remain intact ===== */
(function(){
  const $=id=>document.getElementById(id);
  const demoUsers=[
    {name:'Andi Pratama',email:'andi@agrowina.id',role:'Administrator',status:'Aktif'},
    {name:'Siti Rahma',email:'siti@agrowina.id',role:'Manajer Kebun',status:'Aktif'},
    {name:'Budi Santoso',email:'budi@agrowina.id',role:'Petani',status:'Aktif'},
    {name:'Dina Putri',email:'dina@agrowina.id',role:'Keuangan',status:'Menunggu'}
  ];
  const demoNotifs=[
    {icon:'🌦️',title:'Perhatian cuaca',desc:'Prakiraan hujan berpotensi memengaruhi jadwal pemupukan.',time:'08.15',kind:'warn'},
    {icon:'📦',title:'Pembaruan pesanan',desc:'Pesanan AGR-00021 menunggu konfirmasi mitra.',time:'Kemarin',kind:''},
    {icon:'🌱',title:'Jadwal kebun',desc:'Pemeriksaan tanaman cabai masuk agenda hari ini.',time:'Kemarin',kind:''}
  ];
  const demoPrices=[
    {name:'Cabai Merah Keriting',unit:'kg',price:32000,change:'+4,8%',trend:'Naik'},
    {name:'Tomat',unit:'kg',price:8500,change:'-2,1%',trend:'Turun'},
    {name:'Kentang Granola',unit:'kg',price:12000,change:'+1,2%',trend:'Naik'},
    {name:'Wortel',unit:'kg',price:7000,change:'0,0%',trend:'Stabil'}
  ];
  const tasks=[
    {date:14,title:'Inspeksi kebun cabai',type:'Pemantauan',status:'Terjadwal'},
    {date:16,title:'Pemupukan tanaman',type:'Pemupukan',status:'Terjadwal'},
    {date:18,title:'Evaluasi irigasi',type:'Perawatan',status:'Terjadwal'}
  ];
  let readNotifs=0, reportPeriod='Bulan ini', aiHistory=[];
  window.agroUsers=demoUsers;
  window.agroTasks=tasks;
  window.agroAddTask=function(){
    const title=($('taskTitle')?.value||'').trim(),date=Number($('taskDate')?.value||0),type=$('taskType')?.value||'Pemantauan';
    if(!title||date<1||date>31){toast('Isi nama kegiatan dan tanggal yang valid');return}
    tasks.push({date,title,type,status:'Terjadwal'});render();toast('Kegiatan ditambahkan ke kalender');
  };
  window.agroAddUser=function(){
    const name=($('userName')?.value||'').trim(),email=($('userEmail')?.value||'').trim(),role=$('userRole')?.value||'Petani';
    if(!name||!email||!email.includes('@')){toast('Lengkapi nama dan email yang valid');return}
    demoUsers.push({name,email,role,status:'Aktif'});render();toast('Pengguna ditambahkan (data prototype)');
  };
  window.agroSetRole=function(i,v){demoUsers[i].role=v;render();toast('Role diperbarui pada prototype')};
  window.agroMarkRead=function(){readNotifs=demoNotifs.length;render();toast('Notifikasi ditandai sudah dibaca')};
  window.agroReport=function(){toast('Laporan '+reportPeriod+' disiapkan dalam tampilan prototype')};
  window.agroTrace=function(){
    const code=($('traceCode')?.value||'').trim().toUpperCase();
    if(!code){toast('Masukkan kode batch terlebih dahulu');return}
    const out=$('traceResult');
    if(out)out.innerHTML=`<div class="listcard"><div class="row"><div class="avatar">🌾</div><div class="grow"><h3>Batch ${escapeHTML(code)}</h3><p>Contoh alur ketertelusuran produk</p></div><span class="module-tag">Data demo</span></div><div class="progress-item"><small>10 Desember · Lembang</small><p>Penanaman / asal kebun dicatat.</p></div><div class="progress-item"><small>12 Desember · Lembang</small><p>Pemantauan dan pencatatan panen.</p></div><div class="progress-item"><small>14 Desember · Gudang</small><p>Pemeriksaan kualitas dan persiapan distribusi.</p></div></div>`;
  };
  window.agroAsk=function(){
    const input=$('aiInput'),q=(input?.value||'').trim();if(!q)return;
    aiHistory.push({mine:true,text:q});
    const lower=q.toLowerCase();
    let answer='Saya bisa membantu merangkum operasional kebun, menyusun jadwal, membaca data harga, dan membuat daftar pemeriksaan. Untuk analisis akurat, hubungkan data kebun dan sumber harga terlebih dahulu.';
    if(lower.includes('cabai'))answer='Untuk komoditas cabai, catat kondisi daun dan buah, kelembapan tanah, serta riwayat pemupukan. Jadwalkan inspeksi rutin dan sesuaikan tindakan berdasarkan kondisi lapangan.';
    else if(lower.includes('harga'))answer='Bandingkan harga dari beberapa pasar dan tanggal pencatatan. Data harga pada prototype ini masih contoh, belum terhubung ke sumber pasar real-time.';
    else if(lower.includes('jadwal')||lower.includes('kalender'))answer='Buat kegiatan berdasarkan fase tanam: persiapan lahan, penanaman, pemantauan, pemupukan, pengendalian, dan panen. Masukkan tanggal aktual agar pengingat bisa digunakan.';
    aiHistory.push({mine:false,text:answer});render();
  };
  const tile=(icon,title,desc,page)=>`<button class="module-tile" onclick="go('${page}')"><span class="mi">${icon}</span><b>${title}</b><small>${desc}</small></button>`;
  function hub(m){
    m.innerHTML=`<div class="page-title"><div><h1>Pusat Kontrol</h1><p class="module-muted">Semua alat pribadi untuk mengelola aktivitas dan kebun Anda.</p></div></div>
    <div class="section-head"><h2>Aktivitas & Pengelolaan</h2></div>
    <div class="module-grid">
      ${tile('📊','Laporan Saya','Lihat ringkasan aktivitas pribadi.','reports')}
      ${tile('🗓️','Kalender Tani','Atur agenda dan kegiatan budidaya.','calendar')}
      ${tile('📈','Harga Komoditas','Pantau referensi harga komoditas.','prices')}
      ${tile('🌦️','Cuaca & Alert','Pantau kondisi dan pengingat kebun.','weather')}
      ${tile('🤖','Agrowina AI','Bantuan informasi pertanian.','ai')}
    </div>
    <p class="module-muted" style="margin-top:14px">Pusat Kontrol berisi alat bantu untuk aktivitas Anda, bukan pengaturan administrator.</p>`;
  }
  function users(m){
    m.innerHTML=`<div class="page-title"><h1>User Management & Role Akses</h1><button class="secondary" onclick="go('pusat')">← Pusat</button></div>
    <div class="module-kpis"><div class="module-kpi"><small>Total pengguna</small><b>${demoUsers.length}</b></div><div class="module-kpi"><small>Role tersedia</small><b>5</b></div><div class="module-kpi"><small>Menunggu</small><b>${demoUsers.filter(x=>x.status==='Menunggu').length}</b></div></div>
    <div class="listcard"><h3>Tambah pengguna</h3><div class="field"><label>Nama pengguna</label><input id="userName" placeholder="Nama lengkap"></div><div class="field"><label>Email</label><input id="userEmail" placeholder="nama@email.com"></div><div class="field"><label>Role</label><select id="userRole"><option>Administrator</option><option>Manajer Kebun</option><option>Petani</option><option>Keuangan</option><option>Pedagang</option></select></div><button class="primary" onclick="agroAddUser()">＋ Tambah Pengguna</button></div>
    <div class="section-head"><h2>Daftar Pengguna</h2></div>${demoUsers.map((u,i)=>`<div class="listcard"><div class="row"><div class="avatar">👤</div><div class="grow"><h3>${escapeHTML(u.name)}</h3><p>${escapeHTML(u.email)}</p></div><span class="module-tag ${u.status==='Menunggu'?'warn':''}">${u.status}</span></div><div class="field"><label>Role & hak akses</label><select onchange="agroSetRole(${i},this.value)">${['Administrator','Manajer Kebun','Petani','Keuangan','Pedagang'].map(r=>`<option ${u.role===r?'selected':''}>${r}</option>`).join('')}</select></div></div>`).join('')}
    <div class="notice"><b>Kontrol akses (rancangan):</b> Administrator — seluruh modul; Manajer Kebun — kebun, kalender, laporan; Petani — kegiatan dan traceability; Keuangan — laporan; Pedagang — pasar dan pesanan. Login/otorisasi server belum diterapkan.</div>`;
  }
  function notifications(m){
    m.innerHTML=`<div class="page-title"><h1>Notification Center</h1><button class="secondary" onclick="go('pusat')">← Pusat</button></div><div class="row" style="justify-content:space-between;margin-bottom:12px"><span class="module-muted">${demoNotifs.length-readNotifs} notifikasi belum dibaca</span><button class="link" onclick="agroMarkRead()">Tandai semua dibaca</button></div>${demoNotifs.map(n=>`<div class="listcard"><div class="row"><div class="avatar">${n.icon}</div><div class="grow"><h3>${n.title}</h3><p>${n.desc}</p><small class="module-muted">${n.time}</small></div>${readNotifs?'<span class="module-tag">Dibaca</span>':'<span class="module-tag warn">Baru</span>'}</div></div>`).join('')}<div class="notice">Notifikasi ini masih simulasi lokal. Push notification dan sinkronisasi lintas perangkat memerlukan backend.</div>`;
  }
  function reports(m){
    m.innerHTML=`<div class="page-title"><div><h1>Laporan Saya</h1><p class="module-muted">Ringkasan aktivitas pribadi di Agrowina.</p></div><button class="secondary" onclick="go('pusat')">← Pusat Kontrol</button></div>
    <div class="tabs">${['Minggu ini','Bulan ini','Tahun ini'].map(x=>`<button class="${reportPeriod===x?'active':''}" onclick="reportPeriod='${x}';render()">${x}</button>`).join('')}</div>
    <div class="module-kpis">
      <div class="module-kpi"><small>Data kebun saya</small><b>${awFarms.length}</b></div>
      <div class="module-kpi"><small>Agenda tercatat</small><b>${tasks.length}</b></div>
      <div class="module-kpi"><small>Agenda selesai</small><b>${tasks.filter(t=>String(t.status||'').toLowerCase()==='selesai').length}</b></div>
    </div>
    <div class="listcard"><h3>Aktivitas pribadi</h3>
      <div class="module-row"><span>🌱</span><div class="grow"><b>Pengelolaan kebun</b><p class="module-muted">Jumlah kebun yang tercatat pada akun Anda.</p></div><b>${awFarms.length}</b></div>
      <div class="module-row"><span>🗓️</span><div class="grow"><b>Agenda budidaya</b><p class="module-muted">Kegiatan yang Anda masukkan ke kalender.</p></div><b>${tasks.length}</b></div>
      <div class="module-actions"><button class="primary" onclick="agroReport()">Siapkan Ringkasan</button></div>
    </div>
    <p class="module-muted">Ringkasan ini berdasarkan data yang tersedia di prototype akun Anda. Data transaksi atau analitik pasar pribadi akan muncul jika modul terkait sudah terhubung.</p>`;
  }
  function calendar(m){
    const days=['Min','Sen','Sel','Rab','Kam','Jum','Sab'];
    m.innerHTML=`<div class="page-title"><h1>Smart Farming Calendar</h1><button class="secondary" onclick="go('pusat')">← Pusat</button></div><div class="listcard"><h3>Desember 2026</h3><div class="module-calendar">${days.map(d=>`<div style="min-height:28px;background:#f3f6f0;font-weight:800">${d}</div>`).join('')}${Array.from({length:31},(_,i)=>`<div class="${i+1===14?'today':''} ${tasks.some(t=>t.date===i+1)?'has-task':''}">${i+1}</div>`).join('')}</div><p class="module-muted">Titik hijau menandakan ada agenda. Tanggal dapat disesuaikan dengan jadwal kebun.</p></div><div class="listcard"><h3>Tambah agenda budidaya</h3><div class="field"><label>Nama kegiatan</label><input id="taskTitle" placeholder="Contoh: pemantauan pertumbuhan"></div><div class="field"><label>Tanggal (1–31 Desember)</label><input id="taskDate" type="number" min="1" max="31" placeholder="14"></div><div class="field"><label>Kategori</label><select id="taskType"><option>Pemantauan</option><option>Pemupukan</option><option>Penyiraman</option><option>Pengendalian OPT</option><option>Panen</option><option>Perawatan</option></select></div><button class="primary" onclick="agroAddTask()">＋ Simpan Agenda</button></div><div class="section-head"><h2>Agenda Terjadwal</h2></div>${tasks.slice().sort((a,b)=>a.date-b.date).map(t=>`<div class="listcard"><div class="row"><div class="avatar">🗓️</div><div class="grow"><h3>${escapeHTML(t.title)}</h3><p>${t.date} Desember · ${escapeHTML(t.type)}</p></div><span class="module-tag">${t.status}</span></div></div>`).join('')}`;
  }
  function prices(m){
    m.innerHTML=`<div class="page-title"><h1>Commodity Price Intelligence</h1><button class="secondary" onclick="go('pusat')">← Pusat</button></div><div class="notice">Harga berikut adalah <b>data simulasi</b> untuk menampilkan konsep analisis. Belum terhubung ke pasar atau API harga real-time.</div><div class="module-kpis"><div class="module-kpi"><small>Komoditas dipantau</small><b>${demoPrices.length}</b></div><div class="module-kpi"><small>Wilayah acuan</small><b>Jabar</b></div><div class="module-kpi"><small>Pembaruan</small><b>Demo</b></div></div>${demoPrices.map(p=>`<div class="listcard"><div class="row"><div class="avatar">🌾</div><div class="grow"><h3>${p.name}</h3><p>Harga acuan contoh / ${p.unit}</p></div><div style="text-align:right"><b style="color:var(--green)">${rupiah(p.price)}</b><p class="module-muted">${p.change} · ${p.trend}</p></div></div></div>`).join('')}<div class="listcard"><h3>Insight pasar (contoh)</h3><p class="module-muted">Bandingkan harga antarwilayah, pantau tren mingguan, dan simpan harga historis sebelum menentukan waktu jual.</p></div>`;
  }
  function traceability(m){
    m.innerHTML=`<div class="page-title"><h1>Produk Traceability</h1><button class="secondary" onclick="go('pusat')">← Pusat</button></div><div class="listcard"><h3>Lacak asal dan perjalanan produk</h3><p class="module-muted">Masukkan kode batch untuk melihat contoh riwayat produksi, pemeriksaan, dan distribusi.</p><div class="field"><label>Kode batch</label><input id="traceCode" placeholder="Contoh: AGR-CAB-001"></div><button class="primary" onclick="agroTrace()">Lacak Produk</button></div><div id="traceResult"></div><div class="notice">Traceability sesungguhnya memerlukan pencatatan batch dari petani, proses pascapanen, gudang, hingga penerima.</div>`;
  }
  function weather(m){
    m.innerHTML=`<div class="page-title"><h1>Weather & Farm Alert</h1><button class="secondary" onclick="go('pusat')">← Pusat</button></div><div class="listcard"><div class="row"><div class="avatar">🌦️</div><div class="grow"><h3>Panel Cuaca Kebun</h3><p>Wilayah contoh: Lembang, Bandung Barat</p></div><span class="module-tag warn">Data demo</span></div><div class="module-kpis"><div class="module-kpi"><small>Kondisi</small><b>Berawan</b></div><div class="module-kpi"><small>Suhu</small><b>24°C</b></div><div class="module-kpi"><small>Peluang hujan</small><b>60%</b></div></div><p class="module-muted">Contoh peringatan: periksa drainase dan tunda penyemprotan bila hujan diperkirakan turun. Selalu verifikasi kondisi aktual sebelum mengambil tindakan.</p></div><div class="section-head"><h2>Farm Alerts</h2></div><div class="listcard"><div class="row"><div class="avatar">⚠️</div><div class="grow"><h3>Potensi hujan</h3><p>Periksa saluran air dan kondisi lahan sebelum kegiatan lapangan.</p></div><span class="module-tag warn">Perhatian</span></div></div><div class="listcard"><div class="row"><div class="avatar">🌿</div><div class="grow"><h3>Pengingat inspeksi</h3><p>Jadwalkan pemantauan daun, kelembapan tanah, dan kondisi tanaman.</p></div><span class="module-tag">Rutin</span></div></div><div class="notice">Cuaca real-time, lokasi kebun, dan alert otomatis belum tersambung ke layanan eksternal.</div>`;
  }
  function ai(m){
    m.innerHTML=`<div class="page-title"><h1>Agrowina AI Agent</h1><button class="secondary" onclick="go('pusat')">← Pusat</button></div><div class="listcard"><div class="row"><div class="avatar">🤖</div><div class="grow"><h3>Asisten operasional pertanian</h3><p>Ajukan pertanyaan tentang budidaya, kalender, harga, atau operasional.</p></div><span class="module-tag warn">Mode demo</span></div><div class="module-chat" id="aiChat">${aiHistory.map(x=>`<div class="module-bubble ${x.mine?'mine':''}">${escapeHTML(x.text)}</div>`).join('')||'<div class="module-bubble">Halo! Saya Agrowina AI Agent versi prototype. Apa yang ingin kamu bahas?</div>'}</div><div class="chatinput"><input id="aiInput" placeholder="Tulis pertanyaan..." onkeydown="if(event.key==='Enter')agroAsk()"><button class="primary" onclick="agroAsk()">Kirim</button></div></div><div class="notice">Respons saat ini berbasis aturan contoh di browser, bukan model AI terhubung. Jangan gunakan sebagai satu-satunya dasar keputusan budidaya atau keuangan.</div>`;
  }
  const originalRender=window.render;
  window.render=function(){
    const m=$('main');if(!m)return;
    const routes={pusat:hub,notifications,reports,calendar,prices,weather,ai};
    if(routes[page]){document.querySelectorAll('.nav').forEach(n=>n.classList.toggle('active',n.dataset.page===page));$('top').style.display='none';routes[page](m);return}
    if(originalRender)originalRender();
  };

})();
