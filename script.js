// Array untuk menyimpan data keranjang
let cart = [];

// Fungsi untuk scroll ke section products
function scrollToProducts() {
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

// Fungsi untuk toggle cart modal
function toggleCart() {
    const cartModal = document.getElementById('cartModal');
    const cartOverlay = document.getElementById('cartOverlay');
    
    cartModal.classList.toggle('active');
    cartOverlay.classList.toggle('active');
}

// Fungsi untuk format rupiah
function formatRupiah(number) {
    return 'Rp' + number.toLocaleString('id-ID');
}

// Fungsi untuk mendapatkan warna yang dipilih
function getSelectedColor(colorPickerId) {
    const colorPicker = document.getElementById(colorPickerId);
    const selectedColor = colorPicker.querySelector('.color-option.selected');
    
    if (selectedColor) {
        return selectedColor.getAttribute('data-color');
    }
    
    // Jika tidak ada yang dipilih, pilih warna pertama secara default
    const firstColor = colorPicker.querySelector('.color-option');
    if (firstColor) {
        firstColor.classList.add('selected');
        return firstColor.getAttribute('data-color');
    }
    return 'Default';
}

// Fungsi untuk mendapatkan hex color dari nama warna
function getColorHex(colorName) {
    const colorMap = {
        'Hitam': '#000000',
        'Putih': '#FFFFFF',
        'Merah': '#FF0000',
        'Biru': '#0000FF',
        'Hijau': '#00FF00',
        'Cokelat': '#8B4513',
        'Abu-abu': '#808080',
        'Cokelat Tua': '#654321',
        'Biru Dongker': '#000080',
        'Tan': '#D2B48C',
        'Krem': '#F5DEB3',
        'Pink': '#FFC0CB',
        'Kuning': '#FFD700',
        'Oranye': '#FF8C00',
        'Hitam-Hijau': '#000000',
        'Abu-abu-Biru': '#808080',
        'Pasir': '#E4C6A0',
        'Hijau Army': '#4B5320',
        'Emas': '#FFD700',
        'Perak': '#C0C0C0'
    };
    return colorMap[colorName] || '#000000';
}

// Fungsi untuk menambah produk ke keranjang
function addToCart(name, price, sizeId, colorPickerId, imageUrl) {
    const size = document.getElementById(sizeId).value;
    const color = getSelectedColor(colorPickerId);
    const colorHex = getColorHex(color);
    
    // Cek apakah produk dengan ukuran dan warna yang sama sudah ada di keranjang
    const existingItemIndex = cart.findIndex(item => 
        item.name === name && item.size === size && item.color === color
    );
    
    if (existingItemIndex !== -1) {
        // Jika sudah ada, tambahkan quantity
        cart[existingItemIndex].quantity += 1;
    } else {
        // Jika belum ada, tambahkan produk baru
        cart.push({
            name: name,
            price: price,
            size: size,
            color: color,
            colorHex: colorHex,
            quantity: 1,
            imageUrl: imageUrl
        });
    }
    
    // Update tampilan keranjang
    updateCartDisplay();
    
    // Tampilkan notifikasi
    alert(`✓ ${name} (${color}, Ukuran ${size}) berhasil ditambahkan ke keranjang!`);
}

// Fungsi untuk update tampilan keranjang
function updateCartDisplay() {
    const cartItems = document.getElementById('cartItems');
    const cartBadge = document.getElementById('cartBadge');
    const cartFooter = document.getElementById('cartFooter');
    const cartTotal = document.getElementById('cartTotal');
    
    // Update badge
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartBadge.textContent = totalItems;
    
    // Jika keranjang kosong
    if (cart.length === 0) {
        cartItems.innerHTML = '<div class="cart-empty">Keranjang masih kosong</div>';
        cartFooter.style.display = 'none';
        return;
    }
    
    // Tampilkan footer
    cartFooter.style.display = 'block';
    
    // Generate HTML untuk setiap item
    let html = '';
    cart.forEach((item, index) => {
        const borderStyle = item.colorHex === '#FFFFFF' ? 'border: 1px solid #ddd;' : '';
        html += `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${item.imageUrl}" alt="${item.name}">
                </div>
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-variant">
                        <span>Ukuran: ${item.size}</span>
                        <div class="cart-item-color-display">
                            <span>Warna:</span>
                            <div class="cart-color-circle" style="background: ${item.colorHex}; ${borderStyle}"></div>
                            <span class="cart-color-name">${item.color}</span>
                        </div>
                    </div>
                    <div class="cart-item-price">${formatRupiah(item.price)}</div>
                    <div class="cart-item-controls">
                        <button class="qty-btn" onclick="decreaseQuantity(${index})">-</button>
                        <span class="qty-display">${item.quantity}</span>
                        <button class="qty-btn" onclick="increaseQuantity(${index})">+</button>
                        <button class="remove-btn" onclick="removeItem(${index})">Hapus</button>
                    </div>
                </div>
            </div>
        `;
    });
    
    cartItems.innerHTML = html;
    
    // Update total harga
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = formatRupiah(total);
}

// Fungsi untuk menambah quantity
function increaseQuantity(index) {
    cart[index].quantity += 1;
    updateCartDisplay();
}

// Fungsi untuk mengurangi quantity
function decreaseQuantity(index) {
    if (cart[index].quantity > 1) {
        cart[index].quantity -= 1;
    } else {
        // Jika quantity = 1, hapus item
        removeItem(index);
        return;
    }
    updateCartDisplay();
}

// Fungsi untuk menghapus item dari keranjang
function removeItem(index) {
    if (confirm('Apakah Anda yakin ingin menghapus produk ini dari keranjang?')) {
        cart.splice(index, 1);
        updateCartDisplay();
    }
}

// Fungsi untuk checkout
function checkout() {
    if (cart.length === 0) {
        alert('Keranjang masih kosong!');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const itemList = cart.map(item => 
        `${item.name} (Ukuran: ${item.size}, Warna: ${item.color}) x${item.quantity} = ${formatRupiah(item.price * item.quantity)}`
    ).join('\n');
    
    alert(`✓ Checkout Berhasil!\n\n${itemList}\n\nTotal: ${formatRupiah(total)}\n\nTerima kasih telah berbelanja di EVOLUXE!`);
    
    // Kosongkan keranjang
    cart = [];
    updateCartDisplay();
    toggleCart();
}

// Fungsi untuk handle klik color picker
function initColorPickers() {
    const colorPickers = document.querySelectorAll('.color-picker');
    
    colorPickers.forEach(picker => {
        const colorOptions = picker.querySelectorAll('.color-option');
        
        // Set warna pertama sebagai default
        if (colorOptions.length > 0) {
            colorOptions[0].classList.add('selected');
        }
        
        colorOptions.forEach(option => {
            option.addEventListener('click', function() {
                // Hapus selected dari semua warna di picker ini
                colorOptions.forEach(opt => opt.classList.remove('selected'));
                
                // Tambahkan selected ke warna yang diklik
                this.classList.add('selected');
            });
        });
    });
}

// Inisialisasi saat halaman dimuat
document.addEventListener('DOMContentLoaded', function() {
    updateCartDisplay();
    initColorPickers();
});