// === FILM DATA ===
const filmData = {
  lokal: [
    { value: "Tunggu Aku Sukses Nanti",              label: "Tunggu Aku Sukses Nanti",              harga: 50000 },
    { value: "Ghost In The Cell",                    label: "Ghost In The Cell",                    harga: 55000 },
    { value: "Senin Harga Naik",                     label: "Senin Harga Naik",                     harga: 45000 },
    { value: "Pelangi Di Mars",                      label: "Pelangi Di Mars",                      harga: 45000 },
    { value: "Tiba-tiba Setan",                      label: "Tiba-tiba Setan",                      harga: 55000 },
    { value: "Pesugihan Sate Gagak",                 label: "Pesugihan Sate Gagak",                 harga: 55000 },
    { value: "Musuh Dalam Selimut",                  label: "Musuh Dalam Selimut",                  harga: 55000 },
    { value: "Ayah, Ini Arahnya Ke Mana, Ya?",       label: "Ayah, Ini Arahnya Ke Mana, Ya?",       harga: 55000 },
    { value: "Danur: The Last Chapter",              label: "Danur: The Last Chapter",              harga: 45000 },
    { value: "Suzzanna: Santet Dosa di Atas Dosa",   label: "Suzzanna: Santet Dosa di Atas Dosa",   harga: 50000 },
    { value: "Godaan Setan Yang Terkutuk",           label: "Godaan Setan Yang Terkutuk",           harga: 45000 },
    { value: "Pembantaian Dukun Santet",             label: "Pembantaian Dukun Santet",             harga: 45000 },
    { value: "Bila Esok Ibu Tiada",                  label: "Bila Esok Ibu Tiada",                  harga: 50000 },
    { value: "Perewangan",                           label: "Perewangan",                           harga: 50000 },
    { value: "Jumbo",                                label: "Jumbo",                                harga: 55000 },
    { value: "Waktu Maghrib 2",                      label: "Waktu Maghrib 2",                      harga: 50000 },
    { value: "Agak Laen 2",                          label: "Agak Laen 2",                          harga: 55000 },
    { value: "Siksa Kubur",                          label: "Siksa Kubur",                          harga: 60000 },
    { value: "Vina: Sebelum 7 Hari",                 label: "Vina: Sebelum 7 Hari",                 harga: 50000 },
    { value: "Budi Pekerti",                         label: "Budi Pekerti",                         harga: 50000 },
  ],
  luar: [
    { value: "Ready Or Not 2",                       label: "Ready Or Not 2",                       harga: 50000 },
    { value: "Mission: Impossible – The Final Reckoning", label: "Mission: Impossible – The Final Reckoning", harga: 50000 },
    { value: "Thunderbolts*",                        label: "Thunderbolts*",                        harga: 45000 },
    { value: "A Minecraft Movie",                    label: "A Minecraft Movie",                    harga: 50000 },
    { value: "Snow White",                           label: "Snow White",                           harga: 55000 },
    { value: "Captain America: Brave New World",     label: "Captain America: Brave New World",     harga: 45000 },
    { value: "Jurassic World Rebirth",               label: "Jurassic World Rebirth",               harga: 50000 },
    { value: "The Fantastic Four: First Steps",      label: "The Fantastic Four: First Steps",      harga: 50000 },
    { value: "28 Years Later",                       label: "28 Years Later",                       harga: 45000 },
    { value: "Sinners",                              label: "Sinners",                              harga: 55000 },
    { value: "Final Destination: Bloodlines",        label: "Final Destination: Bloodlines",        harga: 55000 },
    { value: "The Accountant 2",                     label: "The Accountant 2",                     harga: 50000 },
    { value: "Ne Zha 2",                             label: "Ne Zha 2",                             harga: 45000 },
    { value: "Mickey 17",                            label: "Mickey 17",                            harga: 50000 },
    { value: "Until Dawn",                           label: "Until Dawn",                           harga: 55000 },
    { value: "Wolf Man",                             label: "Wolf Man",                             harga: 50000 },
    { value: "Novocaine",                            label: "Novocaine",                            harga: 45000 },
    { value: "Presence",                             label: "Presence",                             harga: 50000 },
    { value: "Warfare",                              label: "Warfare",                              harga: 45000 },
    { value: "Death of a Unicorn",                   label: "Death of a Unicorn",                   harga: 55000 },
  ]
};

const paymentLabels = {
  bca:        'BCA Transfer',
  mandiri:    'Mandiri Transfer',
  bni:        'BNI Transfer',
  bri:        'BRI Transfer',
  gopay:      'GoPay',
  ovo:        'OVO',
  dana:       'DANA',
  shopeepay:  'ShopeePay',
  qris:       'QRIS',
  tunai:      'Tunai (Kasir)',
  indomaret:  'Indomaret',
};

// === DOM REFS ===
const namaInput    = document.getElementById('nama');
const charCount    = document.getElementById('charCount');
const filmSelect   = document.getElementById('film');
const jadwalSelect = document.getElementById('jadwal');
const jumlahInput  = document.getElementById('jumlah');
const btnMinus     = document.getElementById('btnMinus');
const btnPlus      = document.getElementById('btnPlus');
const totalBox     = document.getElementById('totalBox');
const btnPesan     = document.getElementById('btnPesan');
const successMsg   = document.getElementById('successMsg');
const tabBtns      = document.querySelectorAll('.tab-btn');

const sNama     = document.getElementById('sNama');
const sFilm     = document.getElementById('sFilm');
const sKategori = document.getElementById('sKategori');
const sJadwal   = document.getElementById('sJadwal');
const sJumlah   = document.getElementById('sJumlah');
const sHarga    = document.getElementById('sHarga');
const sBayar    = document.getElementById('sBayar');
const sTotal    = document.getElementById('sTotal');

let activeTab = 'lokal';

// === FUNCTIONS ===

function formatRupiah(angka) {
  return 'Rp' + angka.toLocaleString('id-ID');
}

function populateFilms(tab) {
  filmSelect.innerHTML = '<option value="">-- Pilih Film --</option>';
  filmData[tab].forEach(f => {
    const opt = document.createElement('option');
    opt.value = f.value;
    opt.setAttribute('data-harga', f.harga);
    opt.textContent = f.label + ' — ' + formatRupiah(f.harga);
    filmSelect.appendChild(opt);
  });
}

function getHarga() {
  const opt = filmSelect.options[filmSelect.selectedIndex];
  return opt ? parseInt(opt.getAttribute('data-harga')) || 0 : 0;
}

function getSelectedPayment() {
  const checked = document.querySelector('input[name="pembayaran"]:checked');
  return checked ? checked.value : '';
}

function hitungTotal() {
  const harga  = getHarga();
  const jumlah = parseInt(jumlahInput.value) || 1;
  const total  = harga * jumlah;
  totalBox.textContent = formatRupiah(total);
  return { harga, jumlah, total };
}

function updateSummary() {
  const { harga, jumlah, total } = hitungTotal();
  const bayar = getSelectedPayment();

  sNama.textContent     = namaInput.value.trim() || '—';
  sFilm.textContent     = filmSelect.value       || '—';
  sKategori.textContent = filmSelect.value ? (activeTab === 'lokal' ? '🇮🇩 Film Lokal' : '🌍 Film Luar Negeri') : '—';
  sJadwal.textContent   = jadwalSelect.value ? jadwalSelect.value + ' WIB' : '—';
  sJumlah.textContent   = jumlah + ' tiket';
  sHarga.textContent    = harga ? formatRupiah(harga) : '—';
  sBayar.textContent    = bayar ? (paymentLabels[bayar] || bayar) : '—';
  sTotal.textContent    = total ? formatRupiah(total) : '—';
}

// === EVENTS ===

// Tabs
tabBtns.forEach(btn => {
  btn.addEventListener('click', function () {
    tabBtns.forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    activeTab = this.dataset.tab;
    populateFilms(activeTab);
    updateSummary();
  });
});

// Char counter
namaInput.addEventListener('input', function () {
  charCount.textContent = this.value.length + ' / 30 karakter';
  updateSummary();
});

filmSelect.addEventListener('change', updateSummary);
jadwalSelect.addEventListener('change', updateSummary);

document.querySelectorAll('input[name="pembayaran"]').forEach(radio => {
  radio.addEventListener('change', updateSummary);
});

btnMinus.addEventListener('click', function () {
  let val = parseInt(jumlahInput.value);
  if (val > 1) { jumlahInput.value = val - 1; updateSummary(); }
});
btnPlus.addEventListener('click', function () {
  let val = parseInt(jumlahInput.value);
  if (val < 10) { jumlahInput.value = val + 1; updateSummary(); }
});

// Submit
btnPesan.addEventListener('click', function () {
  const nama   = namaInput.value.trim();
  const film   = filmSelect.value;
  const jadwal = jadwalSelect.value;
  const bayar  = getSelectedPayment();

  if (!nama)   return alert('⚠️ Nama lengkap wajib diisi!');
  if (!film)   return alert('⚠️ Pilih film terlebih dahulu!');
  if (!jadwal) return alert('⚠️ Pilih jadwal tayang!');
  if (!bayar)  return alert('⚠️ Pilih metode pembayaran!');

  updateSummary();
  successMsg.style.display = 'block';
  successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

// Init
populateFilms(activeTab);
updateSummary();
