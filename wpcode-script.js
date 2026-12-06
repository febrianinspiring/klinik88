/* =========================================================
   WPCode JS — Klinik Pratama 88 (100% Parity with index.html)
   Pasang di: WPCode -> Add Snippet -> JavaScript Snippet -> Site Wide Footer
   ========================================================= */

document.addEventListener('DOMContentLoaded', function () {
  var ADMIN_WA = '6282225252788';

  /* ---------- 1. TAB FILTER 8 DOKTER ---------- */
  var tabButtons = document.querySelectorAll('.k88-tab-btn');
  var docCards = document.querySelectorAll('.k88-doc-card');

  function getFilterKey(el) {
    if (el.classList.contains('k88-filter-gigi')) return 'gigi';
    if (el.classList.contains('k88-filter-kecantikan')) return 'kecantikan';
    if (el.classList.contains('k88-filter-umum')) return 'umum';
    return 'all';
  }

  tabButtons.forEach(function (btnWrap) {
    btnWrap.addEventListener('click', function (e) {
      e.preventDefault();
      var filter = getFilterKey(btnWrap);

      tabButtons.forEach(function (b) {
        b.classList.toggle('k88-tab-active', b === btnWrap);
      });

      docCards.forEach(function (card) {
        var visible = filter === 'all' || card.classList.contains('k88-poli-' + filter);
        card.classList.toggle('k88-hidden', !visible);
      });
    });
  });

  /* ---------- 2. AUTO-PILIH POLI & DOKTER KE FORM CF7 ---------- */
  var poliMap = {
    'k88-pick-gigi': 'Poli Gigi',
    'k88-pick-kecantikan': 'Poli Kecantikan',
    'k88-pick-umum': 'Poli Umum',
    'k88-pick-usg': 'USG & Pemeriksaan Kehamilan',
    'k88-pick-khitan': 'Layanan Khitan',
    'k88-pick-apotek': 'Apotek / Farmasi'
  };

  function setCf7Poli(poliValue, doctorName) {
    var poliSelect = document.querySelector('#daftar select[name="tujuan-poli"]');
    var keluhanField = document.querySelector('#daftar textarea[name="keluhan"]');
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
        var card = el.closest('.k88-doc-card');
        var docHeading = card ? card.querySelector('h3, .elementor-heading-title') : null;
        var docName = docHeading ? docHeading.textContent.trim() : '';
        setCf7Poli(poliMap[cls], docName);

        var target = document.getElementById('daftar');
        if (target && !el.closest('a')) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  });

  /* ---------- 3. FORM BERTAHAP CF7 (PASIEN BARU vs LAMA) -> WHATSAPP ---------- */
  var form = document.querySelector('#daftar .wpcf7-form');
  var statusRadios = document.querySelectorAll('#daftar input[name="status-pasien"]');
  var statusSelect = document.querySelector('#daftar select[name="status-pasien"]');
  var nikInput = document.querySelector('#daftar input[name="nik"]');
  var waInput = document.querySelector('#daftar input[name="no-wa"]');
  var nikLbl = document.querySelector('#daftar .k88-nik-lbl');
  var waLbl = document.querySelector('#daftar .k88-wa-lbl');
  var tanggalInput = document.querySelector('#daftar input[name="tanggal-kunjungan"]');

  if (tanggalInput) {
    if (!tanggalInput.value) {
      var today = new Date().toISOString().split('T')[0];
      tanggalInput.min = today;
      tanggalInput.value = today;
    }
    tanggalInput.addEventListener('click', function () {
      if (typeof tanggalInput.showPicker === 'function') {
        try { tanggalInput.showPicker(); } catch (err) {}
      }
    });
  }

  function applyPatientMode(val) {
    if (!form) return;
    if (!val) {
      form.classList.remove('k88-ready');
      return;
    }
    form.classList.add('k88-ready');
    var isBaru = val === 'Pasien Baru';

    if (nikInput) {
      nikInput.required = isBaru;
      nikInput.placeholder = isBaru ? 'Contoh: 647201...' : 'Opsional (pasien lama)';
    }
    if (waInput) {
      waInput.required = isBaru;
      waInput.placeholder = isBaru ? 'Contoh: 0812xxxx' : 'Opsional (isi jika ganti nomor)';
    }
    if (nikLbl) nikLbl.textContent = isBaru ? 'NIK (16 Digit) *' : 'NIK (Opsional)';
    if (waLbl) waLbl.textContent = isBaru ? 'No. WhatsApp *' : 'No. WhatsApp (Opsional)';
  }

  if (statusRadios.length > 0) {
    statusRadios.forEach(function (radio) {
      radio.addEventListener('change', function () {
        document.querySelectorAll('#daftar .wpcf7-radio .wpcf7-list-item').forEach(function (item) {
          item.classList.remove('k88-radio-checked');
        });
        var itemWrap = radio.closest('.wpcf7-list-item');
        if (itemWrap) itemWrap.classList.add('k88-radio-checked');
        applyPatientMode(radio.value);
      });
    });
  } else if (statusSelect) {
    statusSelect.addEventListener('change', function () {
      applyPatientMode(statusSelect.value);
    });
    applyPatientMode(statusSelect.value);
  }

  /* Redirect ke WhatsApp Admin setelah CF7 terkirim */
  document.addEventListener('wpcf7mailsent', function (event) {
    var data = {};
    if (event.detail && Array.isArray(event.detail.inputs)) {
      event.detail.inputs.forEach(function (item) {
        if (item.value) data[item.name] = String(item.value).trim();
      });
    }

    var lines = [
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
