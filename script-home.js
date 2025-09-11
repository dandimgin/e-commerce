let allProducts = [];

async function ambilData() {
    try {
        const response = await fetch("https://fakestoreapi.com/products");
        const data = await response.json();
        allProducts = data;
        renderProducts(data);
    } catch (error) {
        console.error("Terjadi error:", error);
    }
}

function renderProducts(products) {
    const displayhtml = document.getElementById("data-product");
    displayhtml.innerHTML = "";

    products.forEach((post) => {
        const postElement = document.createElement("div");
        postElement.className =
            "bg-white shadow-md rounded-lg p-4 flex flex-col hover:shadow-lg transition";

        postElement.innerHTML = `
        <img src="${post.image}" alt="${
      post.title
    }" class="h-48 w-full object-contain mb-4 rounded">
        <h2 class="text-lg font-semibold mb-1 line-clamp-1">${post.title}</h2>
        <p class="text-gray-700 text-sm mb-2 line-clamp-2">${post.description.substring(
          0,
          80
        )}...</p>
        <span class="text-xs bg-gray-200 px-2 py-1 rounded w-fit mb-2">${
          post.category
        }</span> 
        <p class="text-green-600 font-bold text-md mb-3">$${post.price}</p>
        <div class="flex justify-between gap-2 mt-auto">
            <button class="add-to-cart w-1/2 bg-emerald-500 text-white py-2 rounded hover:bg-emerald-600 text-sm font-medium transition-all">Add to Cart</button>
            <button class="view-detail w-1/2 bg-white border px-2 text-black py-2 rounded hover:bg-blue-600 hover:text-white text-sm font-medium transition-all cursor-pointer">View Detail</button>
        </div>
        `;

        postElement.querySelector(".add-to-cart").addEventListener("click", (e) => {
            e.stopPropagation();
            addToCart(post.title, post.price, post.image);
        });

        postElement.querySelector(".view-detail").addEventListener("click", (e) => {
            e.stopPropagation();
            localStorage.setItem("detailProduk", JSON.stringify(post));
            window.location.href = "detail.html";
        });

        displayhtml.appendChild(postElement);
    });
}

document.getElementById("searchInput").addEventListener("input", function() {
    const keyword = this.value.toLowerCase();
    const filtered = allProducts.filter((p) =>
        p.title.toLowerCase().includes(keyword)
    );
    renderProducts(filtered);
});

window.onload = () => {
    ambilData();
    updateCartBadge();
    renderCartItems();
};