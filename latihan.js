function masukTaman(waktu) {
    if (waktu < 6 || waktu > 18) {
        console.log("Taman tutup, datang lagi besok !");
        return;
    }
    console.log("Selamat datang di taman !");
}