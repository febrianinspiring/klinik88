document.addEventListener('DOMContentLoaded', function () {
  // Nomor WA Admin Klinik Pratama 88 (format 628xxx)
  const ADMIN_WA = '6282225252788';

  const form = document.querySelector('#daftar .wpcf7-form');
  const statusSelect = document.querySelector('#daftar select[name="status-pasien"]');
  const nik = document.querySelector('#daftar input[name="nik"]');
  const wa = document.querySelector('#daftar input[name="no-wa"]');

  if (!form || !statusSelect || !nik || !wa) return;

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
    nik.placeholder = isBaru ? 'Wajib diisi — 16 digit NIK sesuai KTP' : 'Opsional — kosongkan jika pasien lama';
    wa.placeholder = isBaru ? 'Wajib diisi — contoh: 0812xxxxxxxx' : 'Opsional — isi hanya jika nomor WA ganti';
  }

  statusSelect.addEventListener('change', syncMode);
  syncMode();

  document.addEventListener('wpcf7mailsent', function (event) {
    const data = {};
    event.detail.inputs.forEach((item) => {
      data[item.name] = (item.value || '').trim();
    });

    const pesan = [
      'Halo Admin Klinik Pratama 88, saya ingin mendaftar/konsultasi:',
      '',
      'Status: ' + (data['status-pasien'] || '-'),
      'Nama: ' + (data['nama-lengkap'] || '-'),
      'NIK: ' + (data['nik'] || '- (Pasien Lama)'),
      'No. WA Aktif: ' + (data['no-wa'] || '- (Tidak ganti nomor)'),
      'Domisili: ' + (data['domisili'] || '-'),
      'Tujuan Poli: ' + (data['tujuan-poli'] || '-'),
      'Keluhan: ' + (data['keluhan'] || '-')
    ].join('\n');

    window.open('https://wa.me/' + ADMIN_WA + '?text=' + encodeURIComponent(pesan), '_blank');
  }, false);
});
