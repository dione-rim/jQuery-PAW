$(document).ready(function() {

    const KUNCI_PENYIMPANAN = 'data_mahasiswa_lengkap';

    // --- Definisi Elemen & Tombol ---
    const viewTambah = $('#view-tambah');
    const viewTampil = $('#view-tampil');
    const btnTambah = $('#btn-tambah');
    const btnTampil = $('#btn-tampil');
    
    // --- FUNGSI NAVIGASI TAMPILAN ---
    function aturView(namaView) {
        viewTambah.hide();
        viewTampil.hide();
        // Ganti style tombol biasa
        btnTambah.removeClass('bg-indigo-500 text-white').addClass('text-slate-700');
        btnTampil.removeClass('bg-indigo-500 text-white').addClass('text-slate-700');
        
        if (namaView === 'tambah') {
            viewTambah.fadeIn(300);
            // Style tombol aktif
            btnTambah.removeClass('text-slate-700').addClass('bg-indigo-500 text-white');
        } else {
            viewTampil.fadeIn(300);
            // Style tombol aktif
            btnTampil.removeClass('text-slate-700').addClass('bg-indigo-500 text-white');
        }
    }
    
    // --- Event Navigasi Footer ---
    btnTambah.on('click', () => aturView('tambah'));
    btnTampil.on('click', () => aturView('tampil'));

    // --- FUNGSI DATA (localStorage & render) ---
    function muatData() {
        const dataString = localStorage.getItem(KUNCI_PENYIMPANAN);
        let dataMahasiswa = JSON.parse(dataString) || [];
        const tabelBody = $('#tabel-mahasiswa tbody');
        tabelBody.empty();

        if (dataMahasiswa.length === 0) {
            tabelBody.append('<tr><td colspan="2" class="text-center p-6 text-gray-500">Belum ada data mahasiswa.</td></tr>');
        } else {
            dataMahasiswa.forEach(mahasiswa => {
                const barisHeader = `
                    <tr class="mahasiswa-header border-t border-slate-200/80 hover:bg-slate-50/50 cursor-pointer" data-nim="${mahasiswa.nim}">
                        <td class="p-4 font-medium text-slate-700">${mahasiswa.nim}</td>
                        <td class="p-4 text-slate-800">${mahasiswa.nama}</td>
                    </tr>`;
                const barisDetail = `
                    <tr class="mahasiswa-detail" style="display: none;" data-nim="${mahasiswa.nim}">
                        <td colspan="2" class="p-5 bg-slate-50/70">
                            <div class="grid grid-cols-1 md:grid-cols-3 gap-y-3 gap-x-4 text-sm">
                                <div><span class="font-semibold block text-slate-500">Jurusan</span> <span class="text-slate-700">${mahasiswa.jurusan}</span></div>
                                <div><span class="font-semibold block text-slate-500">Jenis Kelamin</span> <span class="text-slate-700">${mahasiswa.jenisKelamin}</span></div>
                                <div><span class="font-semibold block text-slate-500">Asal Sekolah</span> <span class="text-slate-700">${mahasiswa.asalSekolah}</span></div>
                                <div class="md:col-span-3"><span class="font-semibold block text-slate-500">Alamat</span> <p class="text-slate-700">${mahasiswa.alamat}</p></div>
                            </div>
                            <button class="btn-hapus mt-4 bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg text-sm transition-all transform hover:scale-105">Hapus Data</button>
                        </td>
                    </tr>`;
                tabelBody.append(barisHeader + barisDetail);
            });
        }
        return dataMahasiswa;
    }

    function simpanData(data) {
        localStorage.setItem(KUNCI_PENYIMPANAN, JSON.stringify(data));
    }

    let dataMahasiswa = muatData();

    // --- FUNGSI TAMBAH DATA (dengan animasi SLIDE DOWN) ---
    $('#form-mahasiswa').submit(function(event) {
        event.preventDefault();
        
        const mahasiswaBaru = {
            nim: $('#nim').val(), nama: $('#nama').val(), jurusan: $('#jurusan').val(),
            jenisKelamin: $('#jenis-kelamin').val(), asalSekolah: $('#asal-sekolah').val(), alamat: $('#alamat').val()
        };

        dataMahasiswa.push(mahasiswaBaru);
        simpanData(dataMahasiswa);
        
        // Buat elemen baru tapi sembunyikan
        const barisHeader = $(`<tr class="mahasiswa-header border-t border-slate-200/80 hover:bg-slate-50/50 cursor-pointer" style="display: none;" data-nim="${mahasiswaBaru.nim}"><td class="p-4 font-medium text-slate-700">${mahasiswaBaru.nim}</td><td class="p-4 text-slate-800">${mahasiswaBaru.nama}</td></tr>`);
        const barisDetail = $(`<tr class="mahasiswa-detail" style="display: none;" data-nim="${mahasiswaBaru.nim}"><td colspan="2" class="p-5 bg-slate-50/70">...detail...</td></tr>`); // Detail dibuat simpel karena tidak langsung terlihat

        if(dataMahasiswa.length === 1) $('#tabel-mahasiswa tbody').empty();

        $('#tabel-mahasiswa tbody').append(barisHeader).append(barisDetail);
        
        // **ANIMASI SLIDE DOWN AKTIF DI SINI**
        barisHeader.slideDown(400, function() {
            // Setelah slide down, muat ulang semua data agar detailnya benar
            muatData();
        });

        aturView('tampil');
        $('#form-mahasiswa')[0].reset();
    });

    // --- FUNGSI HAPUS DATA ---
    $('#tabel-mahasiswa tbody').on('click', '.btn-hapus', function() {
        const barisDetail = $(this).closest('tr.mahasiswa-detail');
        const barisHeader = barisDetail.prev('tr.mahasiswa-header');
        const nimUntukDihapus = barisDetail.data('nim');

        dataMahasiswa = dataMahasiswa.filter(m => m.nim != nimUntukDihapus);
        simpanData(dataMahasiswa);

        barisHeader.add(barisDetail).slideUp(400, function() {
            $(this).remove();
            if(dataMahasiswa.length === 0) muatData();
        });
    });

    // --- FUNGSI TOGGLE DETAIL ---
    $('#tabel-mahasiswa tbody').on('click', 'tr.mahasiswa-header', function() {
        $(this).next('tr.mahasiswa-detail').slideToggle(300);
    });

    // Atur Tampilan Awal
    aturView('tampil');
});