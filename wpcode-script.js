/* =========================================================
   WPCode JS — Klinik Pratama 88 (Site Wide Footer / JS)
   1. Tab Filter 8 Dokter (Default: Semua Dokter)
   2. Auto-pilih Poli & Dokter saat klik Kartu Layanan / Dokter
   3. Form Bertahap CF7 (Pasien Baru vs Lama) -> WhatsApp Admin
   ========================================================= */

document.addEventListener('DOMContentLoaded', function () {
  const ADMIN_WA = '6282225252788';

  /* ---------- 1. TAB FILTER DOKTER ---------- */
  const tabButtons = document.querySelectorAll('.k88-tab-btn');
  const docCards = document.querySelectorAll('.k88-doc-card');

  function getFilterFromEl(el) {
    if (el.classList.contains('k88-filter-gigi')) return 'gigi';
    if (el.classList.contains('k88-filter-kecantikan')) return 'kecantikan';
    if (el.classList.contains('k88-filter-umum')) return 'umum';
    return 'all';
  }

  tabButtons.forEach(function (btnWrap) {
    btnWrap.addEventListener('click', function (e) {
      e.preventDefault();
      const filter = getFilterFromEl(btnWrap);

      tabButtons.forEach(function (b) {
        b.classList.toggle('k88-tab-active', b === btnWrap);
      });

      docCards.forEach(function (card) {
        const show = filter === 'all' || card.classList.contains('k88-poli-' + filter);
        card.classList.toggle('k88-hidden', !show);
      });
    });
  });

  /* ---------- 2. AUTO-PILIH POLI & DOKTER KE FORM CF7 ---------- */
  const poliMap = {
    'k88-pick-gigi': 'Poli Gigi',
    'k88-pick-kecantikan': 'Poli Kecantikan',
    'k88-pick-umum': 'Poli Umum, USG & Pemeriksaan Kehamilan',
    'k88-pick-khitan': 'Layanan Khitan',
    'k88-pick-apotek': 'Apotek / Farmasi'
  };

  function setCf7Poli(poliValue, doctorName) {
    const poliSelect = document.querySelector('#daftar select[name="tujuan-poli"]');
    const keluhanField = document.querySelector('#daftar textarea[name="keluhan"]');
    if (poliSelect && poliValue) {
      poliSelect.value = poliValue;
    }
    if (keluhanField && doctorName) {
      keluhanField.value = 'Ingin daftar ke ' + doctorName;
    }
  }

  Object.keys(poliMap).forEach(function (cls) {
    document.querySelectorAll('.' + cls).forEach(function (el) {
      el.addEventListener('click', function () {
        const card = el.closest('.k88-doc-card');
        const docHeading = card ? card.querySelector('h3, .elementor-heading-title') : null;
        const docName = docHeading ? docHeading.textContent.trim() : '';
        setCf7Poli(poliMap[cls], docName);
      });
    });
  });

  /* ---------- 3. LOGIKA FORM BERTAHAP CF7 -> WHATSAPP ---------- */
  const form = document.querySelector('#daftar .wpcf7-form');
  const statusSelect = document.querySelector('#daftar select[name="status-pasien"]');
  const nik = document.querySelector('#daftar input[name="nik"]');
  const wa = document.querySelector('#daftar input[name="no-wa"]');
  const tanggal = document.querySelector('#daftar input[name="tanggal-kunjungan"]');

  if (tanggal && !tanggal.value) {
    const today = new Date().toISOString().split('T')[0];
    tanggal.min = today;
    tanggal.value = today;
  }

  if (form && statusSelect && nik && wa) {
    function syncMode() {
      const val = statusSelect.value;
      if (!val) {
        form.classList.remove('k88-ready');
        return;
      }

      form.classList.add('k88-ready');
      const isBaru = val === 'Pasien Baru';

      nik.required = isBaru;
      wa.required = isBaru;
      nik.placeholder = isBaru
        ? 'Wajib diisi — 16 digit NIK sesuai KTP'
        : 'Opsional — kosongkan jika pasien lama';
      wa.placeholder = isBaru
        ? 'Wajib diisi — contoh: 0812xxxxxxxx'
        : 'Opsional — isi hanya jika nomor WA ganti';
    }

    statusSelect.addEventListener('change', syncMode);
    syncMode();
  }

  document.addEventListener('wpcf7mailsent', function (event) {
    const data = {};
    if (event.detail && Array.isArray(event.detail.inputs)) {
      event.detail.inputs.forEach(function (item) {
        data[item.name] = (item.value || '').trim();
      });
    }

    const lines = [
      'Halo Admin Klinik Pratama 88, saya ingin mendaftar kunjungan:',
      '',
      '*Status Pasien:* ' + (data['status-pasien'] || '-'),
      '*Nama Lengkap:* ' + (data['nama-lengkap'] || '-'),
      data['nik'] ? '*NIK:* ' + data['nik'] : null,
      data['no-wa'] ? '*No. WhatsApp:* ' + data['no-wa'] : null,
      '*Poli Tujuan:* ' + (data['tujuan-poli'] || '-'),
      '*Pembayaran:* ' + (data['pembayaran'] || '-'),
      '*Rencana Tanggal:* ' + (data['tanggal-kunjungan'] || '-'),
      data['keluhan'] ? '*Catatan/Dokter:* ' + data['keluhan'] : null,
      '',
      'Mohon info konfirmasi jadwalnya. Terima kasih.'
    ].filter(Boolean).join('\n');

    window.open('https://wa.me/' + ADMIN_WA + '?text=' + encodeURIComponent(lines), '_blank', 'noopener');
  }, false);
});
