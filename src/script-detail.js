window.onload = () => {
    const data = JSON.parse(localStorage.getItem("detailProduk"));
    if (!data) {
        document.body.innerHTML =
            "<p class='text-center text-gray-500 mt-10'>Data produk tidak ditemukan.</p>";
        return;
    }

    document.getElementById("gambar").src = data.image;
    document.getElementById("judul").innerText = data.title;
    document.getElementById("kategori").innerText = data.category;
    document.getElementById("deskripsi").innerText = data.description;
    document.getElementById("harga").innerText = "$" + data.price;

    document.getElementById("btnAddDetail").addEventListener("click", () => {
        let cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];
        cartItems.push({
            nama: data.title,
            harga: data.price,
            gambar: data.image,
        });
        localStorage.setItem("cartItems", JSON.stringify(cartItems));
        updateCartBadge();
        alert("Produk ditambahkan ke keranjang!");
    });

    updateCartBadge();
    renderCartItems();
};