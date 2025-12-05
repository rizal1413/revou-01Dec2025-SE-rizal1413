window.onload = function () {
    let nama = prompt("Isi Nama Kamu");

    if (!nama || nama.trim() === "") {
        nama = "Saudaraku";
    }

    document.getElementById("hasil").textContent = 
    " " + nama;
};

function kirimPesan() {    
    const nama = document.getElementById("nama").value;
    const tanggal = document.getElementById("tanggal").value;
    const gender = document.getElementById("gender").value;
    const pesan = document.getElementById("pesan").value;

    // Tampilkan waktu submit
    const waktuSekarang = new Date().toLocaleString();

    document.getElementById("submit").textContent = waktuSekarang;
    document.getElementById("outNama").textContent = nama;
    document.getElementById("outTanggal").textContent = tanggal;
    document.getElementById("outGender").textContent = gender;
    document.getElementById("outPesan").textContent = pesan;
}
