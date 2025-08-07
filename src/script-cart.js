let cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];

function addToCart(nama, harga, gambar) {
    cartItems.push({ nama, harga, gambar });
    saveCart();
    renderCartItems();
    toggleCart();
}

function saveCart() {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
}

function renderCartItems() {
    const container = document.getElementById("cartItems");
    if (!container) return;

    container.innerHTML = "";
    let total = 0;

    cartItems.forEach((item, index) => {
        const div = document.createElement("div");
        div.className =
            "flex justify-between items-center border p-2 rounded shadow";
        div.innerHTML = `
            <div class="flex gap-3 items-center">
                <img src="${item.gambar}" alt="${item.nama}" class="w-12 h-12 object-contain rounded" />
                <div>
                    <p class="font-semibold text-sm line-clamp-1">${item.nama}</p>
                    <p class="text-xs text-gray-500">$ ${item.harga.toLocaleString("id-ID")}</p>
                </div>
            </div>
            <button onclick="removeFromCart(${index})" class="text-red-500 hover:underline text-sm">Hapus</button>
        `;
        container.appendChild(div);
        total += item.harga;
    });

    const totalEl = document.getElementById("totalHarga");
    if (totalEl) totalEl.innerText = `Total: $ ${total.toLocaleString("id-ID")}`;

    updateCartBadge();
}

function removeFromCart(index) {
    cartItems.splice(index, 1);
    saveCart();
    renderCartItems();
}

function clearCart() {
    cartItems.length = 0;
    saveCart();
    renderCartItems();
}

function checkout() {
    if (cartItems.length === 0) {
        alert("Keranjang kosong!");
        return;
    }
    alert("Pesanan berhasil, terima kasih sudah belanja!");
    clearCart();
    toggleCart();
}

function goToCheckout() {
    if (cartItems.length === 0) {
        alert("Keranjang kosong!");
        return;
    }
    localStorage.setItem("checkoutItems", JSON.stringify(cartItems));
    window.location.href = "detailcheckout.html";
}


function toggleCart() {
    const sidebar = document.getElementById("cartSidebar");
    if (sidebar) sidebar.classList.toggle("translate-x-full");
}

function updateCartBadge() {
    const badge = document.getElementById("badgeCart");
    if (!badge) return;

    if (cartItems.length > 0) {
        badge.textContent = cartItems.length;
        badge.classList.remove("hidden");
    } else {
        badge.classList.add("hidden");
    }
}


document.getElementById("btnBuyNow").addEventListener("click", function() {
    const nama = document.getElementById("judul").innerText;
    const harga = parseInt(document.getElementById("harga").innerText.replace(/[^0-9]/g, ''));
    const gambar = document.getElementById("gambar").src;

    addToCart(nama, harga, gambar);
    checkout();
});