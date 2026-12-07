document.addEventListener("DOMContentLoaded", function () {

    // ========================================================
    // 1. FITUR KERANJANG BELANJA (DENGAN TOMBOL TAMBAH/KURANG QTY)
    // ========================================================
    let cart = [];

    const addToCartButtons = document.querySelectorAll(".add-to-cart");
    const cartCount = document.getElementById("cartCount");
    const cartCountMobile = document.getElementById("cartCountMobile");
    const cartItemsList = document.getElementById("cartItemsList");
    const cartTotalPrice = document.getElementById("cartTotalPrice");
    const btnCheckoutWA = document.getElementById("btnCheckoutWA");

    addToCartButtons.forEach(button => {
        button.addEventListener("click", function () {
            const name = this.getAttribute("data-name");
            const price = parseInt(this.getAttribute("data-price"));

            const existingItem = cart.find(item => item.name === name);
            if (existingItem) {
                existingItem.qty += 1;
            } else {
                cart.push({ name, price, qty: 1 });
            }

            updateCartUI();
            alert(`☕ Berhasil menambahkan "${name}" ke keranjang!`);
        });
    });

    function updateCartUI() {
        let totalCount = 0;
        let totalPrice = 0;
        let htmlContent = "";

        if (cart.length === 0) {
            cartItemsList.innerHTML = `<p class="text-muted text-center mb-0">Keranjang kamu masih kosong.</p>`;
        } else {
            htmlContent = `<ul class="list-group list-group-flush bg-transparent">`;
            cart.forEach((item, index) => {
                totalCount += item.qty;
                totalPrice += item.price * item.qty;
                htmlContent += `
                    <li class="list-group-item d-flex justify-content-between align-items-center px-0 bg-transparent">
                        <div>
                            <h6 class="mb-0 fw-bold">${item.name}</h6>
                            <small class="text-muted">Rp ${item.price.toLocaleString()} x ${item.qty}</small>
                        </div>
                        <div class="d-flex align-items-center gap-2">
                            <span class="badge bg-coffee rounded-pill text-white">Rp ${(item.price * item.qty).toLocaleString()}</span>
                            <div class="btn-group btn-group-sm">
                                <button class="btn btn-outline-secondary px-2" onclick="changeQty(${index}, -1)">-</button>
                                <button class="btn btn-outline-secondary px-2" onclick="changeQty(${index}, 1)">+</button>
                            </div>
                            <button class="btn btn-sm btn-outline-danger py-0 px-1" onclick="removeItem(${index})">✕</button>
                        </div>
                    </li>
                `;
            });
            htmlContent += `</ul>`;
            cartItemsList.innerHTML = htmlContent;
        }

        cartCount.textContent = totalCount;
        cartCountMobile.textContent = totalCount;
        cartTotalPrice.textContent = `Rp ${totalPrice.toLocaleString()}`;
    }

    // Fungsi Ubah Kuantitas (+ / -)
    window.changeQty = function(index, amount) {
        cart[index].qty += amount;
        if (cart[index].qty <= 0) {
            cart.splice(index, 1);
        }
        updateCartUI();
    };

    // Fungsi Hapus Item
    window.removeItem = function(index) {
        cart.splice(index, 1);
        updateCartUI();
    };

    // Checkout ke WhatsApp (088905682258)
    btnCheckoutWA.addEventListener("click", function () {
        if (cart.length === 0) {
            alert("Keranjang belanja masih kosong! Silakan pilih menu terlebih dahulu.");
            return;
        }

        const namaPembeli = document.getElementById("namaPembeli").value.trim();
        if (namaPembeli === "") {
            alert("Silakan masukkan nama pemesan terlebih dahulu!");
            document.getElementById("namaPembeli").focus();
            return;
        }

        let pesan = `☕ *PESANAN BARU - IDOO COFFEE SHOP* ☕\n\n`;
        pesan += `👤 *Nama Pemesan:* ${namaPembeli}\n`;
        pesan += `📅 *Waktu:* ${new Date().toLocaleString()}\n\n`;
        pesan += `📋 *Daftar Menu yang Dipesan:*\n`;

        let total = 0;
        cart.forEach((item, i) => {
            let subtotal = item.price * item.qty;
            total += subtotal;
            pesan += `${i + 1}. ${item.name} (${item.qty}x) - Rp ${subtotal.toLocaleString()}\n`;
        });

        pesan += `\n💰 *Total Pembayaran:* Rp ${total.toLocaleString()}\n`;
        pesan += `✨ Mohon segera diproses ya Kak, terima kasih! ☕🥐`;

        const nomorWA = "6288905682258";
        const urlWA = `https://wa.me/${nomorWA}?text=${encodeURIComponent(pesan)}`;
        window.open(urlWA, "_blank");
    });

    // ========================================================
    // 2. SIMULASI AI: REKOMENDASI & DESKRIPSI
    // ========================================================
    const daftarMinuman = [
        "Kopi Susu Senja",
        "Matcha Latte Senja",
        "Roti Bakar Klasik Senja",
        "Es Kopi Aren",
        "Caffè Americano",
        "French Fries Crispy"
    ];

    const btnRekomendasi = document.getElementById("btnRekomendasi");
    const hasilRekomendasi = document.getElementById("hasilRekomendasi");

    if (btnRekomendasi) {
        btnRekomendasi.addEventListener("click", function () {
            const indeksAcak = Math.floor(Math.random() * daftarMinuman.length);
            const minumanTerpilih = daftarMinuman[indeksAcak];

            hasilRekomendasi.className = "alert alert-light border mb-0 fw-bold text-center";
            hasilRekomendasi.innerHTML = `☕ Rekomendasi AI Barista: <span class="text-coffee text-decoration-underline">${minumanTerpilih}</span>`;
        });
    }

    const databaseDeskripsi = {
        "Kopi Susu Senja": "Perpaduan harmonis antara espresso pilihan, susu segar lembut, dan gula aren organik. Pas banget buat nemenin kamu bersantai di sore hari!",
        "Matcha Latte Senja": "Teh hijau matcha premium khas yang dicampur susu segar lembut dan creamy.",
        "Roti Bakar Klasik Senja": "Roti panggang mentega tebal dengan taburan keju dan cokelat lumer yang menggugah selera.",
        "Es Kopi Aren": "Kopi susu dingin dengan manisnya gula aren asli yang menyegarkan dahaga."
    };

    const pilihMenuAI = document.getElementById("pilihMenuAI");
    const btnDeskripsiAI = document.getElementById("btnDeskripsiAI");
    const hasilDeskripsiAI = document.getElementById("hasilDeskripsiAI");

    if (btnDeskripsiAI) {
        btnDeskripsiAI.addEventListener("click", function () {
            const menuDipilih = pilihMenuAI.value;

            if (menuDipilih === "") {
                hasilDeskripsiAI.className = "alert alert-danger mb-0";
                hasilDeskripsiAI.textContent = "Silakan pilih salah satu menu terlebih dahulu ya!";
            } else {
                hasilDeskripsiAI.className = "alert alert-success mb-0";
                hasilDeskripsiAI.innerHTML = `<strong>🤖 AI Barista Analisis (${menuDipilih}):</strong><br>${databaseDeskripsi[menuDipilih] || "Menu pilihan terbaik dengan kualitas premium khas kedai kopi kami."}`;
            }
        });
    }

});