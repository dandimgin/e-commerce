// script-guest.js

// Tampilkan produk, tapi tombol Add to Cart akan redirect
async function ambilData() {
    try {
        const response = await fetch("https://fakestoreapi.com/products");
        const data = await response.json();
        const displayhtml = document.getElementById("data-product");
        data.forEach((post) => {
            const postElement = document.createElement("div");
            postElement.innerHTML = `
                <div class="bg-white shadow-md rounded-lg p-4 h-full flex flex-col">
                    <img src="${post.image}" alt="${
        post.title
      }" class="h-48 w-full object-contain mb-4">
                    <h2 class="text-lg font-semibold mb-2 line-clamp-1">${
                      post.title
                    }</h2>
                    <p class="text-gray-700 text-sm mb-2 line-clamp-2">${post.description.substring(
                      0,
                      100
                    )}...</p>
                    <span class="text-xs bg-gray-200 px-2 py-1 rounded w-fit">${
                      post.category
                    }</span> 
                    <div class="flex items-center justify-between mt-2">
                        <p class="text-green-600 font-bold text-md">$${
                          post.price
                        }</p>
                        <button onclick="redirectToLogin()" class="flex items-center gap-2 bg-green-600 text-white px-3 py-2 rounded hover:bg-green-700 transition cursor-pointer">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none"
                                viewBox="0 0 24 24" stroke-width="1.5"
                                stroke="currentColor" class="w-5 h-5">
                                    <path stroke-linecap="round" stroke-linejoin="round"
                                    d="M2.25 3h1.386c.51 0 .955.343 1.087.837L5.883 
                                    6H19.5a.75.75 0 01.72.962l-1.5 
                                    6a.75.75 0 01-.72.538H7.125m12.375 
                                    0a3 3 0 11-5.995.176M18.75 13.5H6.272l-1.1-4.4m0 
                                    0L4.136 4.763A1.125 1.125 0 003.03 
                                    3.75H2.25m2.922 5.35L6.272 13.5m0 
                                    0a3 3 0 105.995.176" />
                            </svg>
                            <span>Add to Cart</span>
                        </button>
                    </div>
                </div>
            `;
            displayhtml.appendChild(postElement);
        });
    } catch (error) {
        console.error("terjadi error", error);
    }
}
ambilData();

// Fungsi redirect ke login
function redirectToLogin() {
    window.location.href = "login.html";
}

// Override semua fungsi interaktif keranjang
function toggleCart() {
    redirectToLogin();
}

function addToCart() {
    redirectToLogin();
}

function clearCart() {
    redirectToLogin();
}

function checkout() {
    redirectToLogin();
}

function removeFromCart() {
    redirectToLogin();
}

// Render keranjang kosong dengan info login
function renderCartItems() {
    const container = document.getElementById("cartItems");
    if (container) {
        container.innerHTML = `
            <p class="text-center text-gray-500 text-sm">Silakan login untuk melihat isi keranjang.</p>
        `;
    }

    const total = document.getElementById("totalHarga");
    if (total) total.innerText = "Total: $0";

    const count = document.getElementById("cartCount");
    if (count) count.innerText = "0";
}
renderCartItems();