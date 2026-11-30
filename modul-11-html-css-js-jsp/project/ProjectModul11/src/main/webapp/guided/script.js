// ===== Variabel & tipe data =====
var a;
console.log("a:", a); // undefined, karena belum diisi

var nama = 'Budi';
console.log("nama:", nama);
nama = 1; // JavaScript boleh mengganti tipe data
console.log("nama setelah diubah:", nama);

// ===== Array =====
var data = ['satu', 2, true];
var arr2 = [[1, 2], ['satu', 'dua']];

console.log("data[2]:", data[2]);          // true
console.log("arr2[1][0]:", arr2[1][0]);    // satu
console.log("data[10]:", data[10]);         // undefined (index tidak ada)

data.push('d');
console.log("setelah push:", data);
data.pop();
console.log("setelah pop:", data);
console.log("panjang data:", data.length);

// ===== Objek =====
var objek_kosong = {};

var mobil = {
    "warna-badan": "merah",
    "nomor-polisi": "BK1234AB"
};

var jadwal = {
    platform: 34,
    telah_berangkat: false,
    tujuan: "Medan",
    asal: "Jakarta"
};

// jadwal didefinisikan ulang dengan objek bersarang
var jadwal = {
    platform: 34,
    telah_berangkat: false,
    asal: {
        kode_kota: "MDN",
        nama_kota: "Medan",
        waktu: "2013-12-29 14:00"
    },
    tujuan: {
        kode_kota: "JKT",
        nama_kota: "Jakarta",
        waktu: "2013-12-29 17:30"
    }
};

console.log("warna-badan:", mobil["warna-badan"]);
console.log("platform:", jadwal.platform);
console.log("asal:", jadwal.asal.nama_kota);
console.log("tujuan:", jadwal.tujuan.nama_kota);

mobil["warna-badan"] = "pink";
console.log("warna-badan setelah diubah:", mobil["warna-badan"]);

