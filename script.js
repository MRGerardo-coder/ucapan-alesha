function bukaPesan() {
    const title = document.getElementById("title");
    const message = document.getElementById("message");
    const button = document.getElementById("actionBtn");
    const card = document.querySelector(".card");
    const music = document.getElementById("bgMusic");

    // 1. Ubah konten teks ucapan
    title.innerText = "Selamat Ulang Tahun ke 7 bulan! 🎂";
    title.style.color = "#ff00b3";
    
    message.innerText = "Haloo Alesha Tsabina Mumtazah, maaff yaa om agak telat ngucapinnya soale om baru bisa buat jugaaa, selamat 7 bulan yaa anak cantikkk, semoga menjadi anak sholehah, selalu nurut sama orang tua, semua impianmu menjadi kenyataan. Terima kasih sudah lahir jadi ponakan om Tetap semangat dan bahagia selalu ya! ❤️";

    // 2. Tambahkan kelas efek pada kartu
    card.classList.add("open");

    // 3. Putar musik otomatis saat diklik
    music.play().catch(error => {
        console.log("Musik tidak bisa berputar otomatis karena kebijakan browser, butuh interaksi pengguna.");
    });

    // 4. Sembunyikan atau ubah tombol setelah diklik
    button.innerText = "Terkirim dengan Cinta! 💕";
    button.disabled = true;
    button.style.background = "#ccc";
    button.style.boxShadow = "none";
    button.style.cursor = "default";
}