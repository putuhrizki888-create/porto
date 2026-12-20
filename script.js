// Data Buku dengan warna sampul khusus (Tanpa butuh internet)
const dataBuku = [
    { 
        id: 1, 
        judul: "Laskar Pelangi", 
        penulis: "Andrea Hirata", 
        kategori: "Novel / Fiksi",
        warna: "#e74c3c",
        ringkasan: "Kisah perjuangan 10 anak di Belitung dalam menempuh pendidikan di sekolah yang keterbatasan fasilitas." 
    },
    { 
        id: 2, 
        judul: "Pemrograman Web HTML & CSS", 
        penulis: "Budi Raharjo", 
        kategori: "Teknologi",
        warna: "#2980b9",
        ringkasan: "Panduan praktis belajar membangun tampilan website modern dari dasar hingga mahir." 
    },
    { 
        id: 3, 
        judul: "Bumi Manusia", 
        penulis: "Pramoedya Ananta Toer", 
        kategori: "Sejarah / Novel",
        warna: "#8e44ad",
        ringkasan: "Novel pergerakan era kolonial tentang Minke, pemuda Jawa yang berjuang melawan ketidakadilan." 
    },
    { 
        id: 4, 
        judul: "Atomic Habits", 
        penulis: "James Clear", 
        kategori: "Pengembangan Diri",
        warna: "#27ae60",
        ringkasan: "Buku panduan membangun kebiasaan baik dan menghilangkan kebiasaan buruk dengan perubahan-perubahan kecil." 
    },
    { 
        id: 5, 
        judul: "Belajar JavaScript Dasar", 
        penulis: "Rian Hidayat", 
        kategori: "Teknologi",
        warna: "#d35400",
        ringkasan: "Buku pemula untuk mempelajari logika pemrograman JavaScript modern pada aplikasi web." 
    }
];

// Array buku dipinjam
let bukuDipinjam = [];

// Fungsi Menampilkan Buku
function tampilkanBuku(daftar) {
    const grid = document.getElementById('bookGrid');
    const totalElement = document.getElementById('totalBuku');
    
    if (!grid) return;

    grid.innerHTML = '';
    totalElement.innerText = daftar.length;

    if (daftar.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #888;">Buku tidak ditemukan.</p>';
        return;
    }

    daftar.forEach(buku => {
        const isDipinjam = bukuDipinjam.some(b => b.id === buku.id);

        const card = document.createElement('div');
        card.className = 'book-card';
        card.innerHTML = `
            <div>
                <div class="book-cover-placeholder" style="background-color: ${buku.warna}">
                    <span><br>${buku.judul}</span>
                </div>
                <div class="card-header">
                    <span class="badge">${buku.kategori}</span>
                    <span class="status-badge ${isDipinjam ? 'status-dipinjam' : 'status-tersedia'}">
                        ${isDipinjam ? 'Dipinjam' : 'Tersedia'}
                    </span>
                </div>
                <h3>${buku.judul}</h3>
                <p>Penulis: <strong>${buku.penulis}</strong></p>
            </div>
            <div class="action-buttons">
                <button class="btn-pinjam" onclick="pinjamBuku(${buku.id})" ${isDipinjam ? 'disabled' : ''}>
                    ${isDipinjam ? 'Sudah Dipinjam' : '+ Pinjam'}
                </button>
                <button class="btn-detail" onclick="lihatDetail(${buku.id})">Detail</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Fungsi Filter Buku
function filterBuku() {
    const keyword = document.getElementById('searchInput').value.toLowerCase();
    const kategori = document.getElementById('categoryFilter').value;

    const hasilFilter = dataBuku.filter(buku => {
        const cocokKeyword = buku.judul.toLowerCase().includes(keyword) || buku.penulis.toLowerCase().includes(keyword);
        const cocokKategori = kategori === 'Semua' || buku.kategori === kategori;
        return cocokKeyword && cocokKategori;
    });

    tampilkanBuku(hasilFilter);
}

// Fungsi Pinjam Buku
function pinjamBuku(id) {
    const buku = dataBuku.find(b => b.id === id);
    
    if (bukuDipinjam.some(b => b.id === id)) {
        alert("Buku ini sudah ada di daftar pinjaman kamu!");
        return;
    }

    bukuDipinjam.push(buku);
    updateDaftarPinjaman();
    filterBuku();
    alert(`Berhasil meminjam buku "${buku.judul}"!`);
}

// Fungsi Kembali Buku
function kembalikanBuku(id) {
    bukuDipinjam = bukuDipinjam.filter(b => b.id !== id);
    updateDaftarPinjaman();
    filterBuku();
}

// Update UI Pinjaman
function updateDaftarPinjaman() {
    const list = document.getElementById('borrowedList');
    const count = document.getElementById('countPinjam');
    
    count.innerText = bukuDipinjam.length;
    list.innerHTML = '';

    if (bukuDipinjam.length === 0) {
        list.innerHTML = '<li style="color: #888;">Belum ada buku yang dipinjam.</li>';
        return;
    }

    bukuDipinjam.forEach(buku => {
        const li = document.createElement('li');
        li.className = 'borrowed-item';
        li.innerHTML = `
            <span><strong>${buku.judul}</strong> (${buku.penulis})</span>
            <button class="btn-kembali" onclick="kembalikanBuku(${buku.id})">Kembalikan</button>
        `;
        list.appendChild(li);
    });
}

// Modal Detail
function lihatDetail(id) {
    const buku = dataBuku.find(b => b.id === id);
    document.getElementById('modalJudul').innerText = buku.judul;
    document.getElementById('modalPenulis').innerText = buku.penulis;
    document.getElementById('modalKategori').innerText = buku.kategori;
    document.getElementById('modalRingkasan').innerText = buku.ringkasan;
    
    const modalGambar = document.getElementById('modalGambar');
    modalGambar.style.backgroundColor = buku.warna;
    modalGambar.innerHTML = `<span><br>${buku.judul}</span>`;
    
    document.getElementById('detailModal').style.display = 'flex';
}

function tutupModal() {
    document.getElementById('detailModal').style.display = 'none';
}

// Pengaman agar JavaScript berjalan setelah halaman siap
document.addEventListener("DOMContentLoaded", function() {
    tampilkanBuku(dataBuku);
});