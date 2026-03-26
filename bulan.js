// Ambil elemen cart count
const cartCount = document.getElementById("cartCount");

// Ambil data keranjang dari localStorage (biar tidak reset saat refresh/pindah halaman)
let count = parseInt(localStorage.getItem("cartCount")) || 0;
cartCount.textContent = count;

// Tambahkan event listener ke semua tombol "Beli Sekarang"
document.querySelectorAll(".btn-buy").forEach((btn) => {
    btn.addEventListener("click", (e) => {
        const productCard = e.target.closest(".product-card");
        const img = productCard.querySelector("img");

        // Duplikat gambar produk
        const flyingImg = img.cloneNode(true);
        flyingImg.classList.add("flying-img");
        document.body.appendChild(flyingImg);

        // Posisi awal (produk)
        const rect = img.getBoundingClientRect();
        flyingImg.style.left = rect.left + "px";
        flyingImg.style.top = rect.top + "px";

        // Posisi tujuan (ikon keranjang)
        const cartRect = document.querySelector(".cart-btn").getBoundingClientRect();

        // Pakai timeout biar animasi jalan
        setTimeout(() => {
            flyingImg.style.left = cartRect.left + "px";
            flyingImg.style.top = cartRect.top + "px";
            flyingImg.style.width = "30px";
            flyingImg.style.height = "30px";
            flyingImg.style.opacity = "0.5";
        }, 100);

        // Hapus gambar setelah animasi selesai
        flyingImg.addEventListener("transitionend", () => {
            flyingImg.remove();
        });

        // Tambah jumlah keranjang
        count++;
        cartCount.textContent = count;
        localStorage.setItem("cartCount", count);
    });
});

// Tombol reset keranjang
const resetBtn = document.createElement("button");
resetBtn.textContent = "Reset Keranjang";
resetBtn.style.cssText = `
  position: fixed;
  bottom: 20px;
  right: 20px;
  background: #f472b6;
  color: white;
  border: none;
  padding: 10px 15px;
  border-radius: 8px;
  cursor: pointer;
`;
document.body.appendChild(resetBtn);

// Fungsi reset
resetBtn.addEventListener("click", () => {
    count = 0;
    cartCount.textContent = count;
    localStorage.removeItem("cartCount");
});
