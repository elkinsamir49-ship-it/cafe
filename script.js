// Carrito de compras
let cart = [];
let currentUser = null;

// Elementos del DOM
const cartBtn = document.getElementById('cartBtn');
const cartModal = document.getElementById('cartModal');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartCount = document.querySelector('.cart-count');
const totalPrice = document.querySelector('.total-price');
const checkoutBtn = document.getElementById('checkoutBtn');

// Elementos de Checkout
const checkoutModal = document.getElementById('checkoutModal');
const closeCheckout = document.getElementById('closeCheckout');
const backToCart = document.getElementById('backToCart');
const checkoutForm = document.getElementById('checkoutForm');
const successModal = document.getElementById('successModal');

// Elementos de Login
const loginBtn = document.getElementById('loginBtn');
const loginModal = document.getElementById('loginModal');
const closeLogin = document.getElementById('closeLogin');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const showRegister = document.getElementById('showRegister');
const showLogin = document.getElementById('showLogin');

// Cargar usuario guardado, productos y carrito
window.addEventListener('load', () => {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateLoginButton();
    }
    loadProductsFromStorage();
    loadCartFromStorage();
});

// Cargar productos desde localStorage
function loadProductsFromStorage() {
    const products = JSON.parse(localStorage.getItem('products') || '[]');
    
    if (products.length === 0) return; // Usar productos del HTML por defecto
    
    const productosGrid = document.querySelector('.productos-grid');
    productosGrid.innerHTML = products.map(product => `
        <div class="producto-card">
            <div class="producto-img" style="background-image: url('${product.image}')"></div>
            <div class="producto-info">
                <h3>${product.name}</h3>
                <p class="producto-desc">${product.description}</p>
                <div class="peso-selector">
                    <label>Selecciona el peso:</label>
                    <div class="peso-options">
                        <button class="peso-btn active" data-peso="250" data-precio="${product.prices['250']}">250g</button>
                        <button class="peso-btn" data-peso="500" data-precio="${product.prices['500']}">500g</button>
                        <button class="peso-btn" data-peso="454" data-precio="${product.prices['454']}">1 lb</button>
                    </div>
                </div>
                <div class="precio-container">
                    <span class="precio">$${product.prices['250']}</span>
                </div>
                <button class="add-to-cart-btn" data-producto="${product.name}">Agregar al Carrito</button>
            </div>
        </div>
    `).join('');
    
    initializeProductCards();
}

// Inicializar selectores de peso
function initializeProductCards() {
    document.querySelectorAll('.producto-card').forEach(card => {
    const pesoButtons = card.querySelectorAll('.peso-btn');
    const precioDisplay = card.querySelector('.precio');
    const addToCartBtn = card.querySelector('.add-to-cart-btn');
    
    let selectedPeso = '250';
    let selectedPrecio = pesoButtons[0].dataset.precio;
    
    // Manejar selección de peso
    pesoButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            pesoButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedPeso = btn.dataset.peso;
            selectedPrecio = btn.dataset.precio;
            precioDisplay.textContent = `$${selectedPrecio}`;
        });
    });
    
    // Agregar al carrito
    addToCartBtn.addEventListener('click', () => {
        const producto = {
            nombre: addToCartBtn.dataset.producto,
            peso: selectedPeso,
            precio: parseFloat(selectedPrecio),
            cantidad: 1,
            id: `${addToCartBtn.dataset.producto}-${selectedPeso}`
        };
        
        addToCart(producto);
        showNotification('Producto agregado al carrito');
    });
    });
}

// Función para agregar al carrito
function addToCart(producto) {
    const existingItem = cart.find(item => item.id === producto.id);
    
    if (existingItem) {
        existingItem.cantidad++;
    } else {
        cart.push(producto);
    }
    
    saveCartToStorage();
    updateCart();
}

// Guardar carrito en localStorage
function saveCartToStorage() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Cargar carrito desde localStorage
function loadCartFromStorage() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCart();
    }
}

// Inicializar productos del HTML
initializeProductCards();

// Abrir/Cerrar carrito
cartBtn.addEventListener('click', () => {
    cartModal.classList.add('active');
});

closeCart.addEventListener('click', () => {
    cartModal.classList.remove('active');
});

cartModal.addEventListener('click', (e) => {
    if (e.target === cartModal) {
        cartModal.classList.remove('active');
    }
});

// Actualizar carrito
function updateCart() {
    const totalItems = cart.reduce((sum, item) => sum + item.cantidad, 0);
    cartCount.textContent = totalItems;
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Tu carrito está vacío</p>';
        totalPrice.textContent = '$0.00';
        return;
    }
    
    let html = '';
    let total = 0;
    
    cart.forEach(item => {
        const subtotal = item.precio * item.cantidad;
        total += subtotal;
        const pesoLabel = item.peso === '454' ? '1 lb' : `${item.peso}g`;
        
        html += `
            <div class="cart-item">
                <div class="cart-item-info">
                    <h4>${item.nombre}</h4>
                    <p>${pesoLabel} - $${item.precio.toFixed(2)} c/u</p>
                    <div class="cart-item-controls">
                        <button class="qty-btn" onclick="decreaseQuantity('${item.id}')">-</button>
                        <span class="qty-display">${item.cantidad}</span>
                        <button class="qty-btn" onclick="increaseQuantity('${item.id}')">+</button>
                    </div>
                </div>
                <div style="display: flex; flex-direction: column; align-items: flex-end; gap: 0.5rem;">
                    <span class="cart-item-price">$${subtotal.toFixed(2)}</span>
                    <button class="remove-item" onclick="removeItem('${item.id}')">🗑️</button>
                </div>
            </div>
        `;
    });
    
    cartItems.innerHTML = html;
    totalPrice.textContent = `$${total.toFixed(2)}`;
}

// Aumentar cantidad
function increaseQuantity(id) {
    const item = cart.find(item => item.id === id);
    if (item) {
        item.cantidad++;
        saveCartToStorage();
        updateCart();
    }
}

// Disminuir cantidad
function decreaseQuantity(id) {
    const item = cart.find(item => item.id === id);
    if (item) {
        if (item.cantidad > 1) {
            item.cantidad--;
            saveCartToStorage();
            updateCart();
        } else {
            removeItem(id);
        }
    }
}

// Eliminar item del carrito
function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    saveCartToStorage();
    updateCart();
    showNotification('Producto eliminado');
}

// Proceder al pago
checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        showNotification('Tu carrito está vacío');
        return;
    }
    
    if (!currentUser) {
        showNotification('Debes iniciar sesión para comprar');
        cartModal.classList.remove('active');
        loginModal.classList.add('active');
        return;
    }
    
    // Mostrar modal de checkout
    cartModal.classList.remove('active');
    showCheckoutModal();
});

// Mostrar modal de checkout
function showCheckoutModal() {
    // Llenar resumen del pedido
    const checkoutSummary = document.getElementById('checkoutSummary');
    let html = '';
    let total = 0;
    
    cart.forEach(item => {
        const subtotal = item.precio * item.cantidad;
        total += subtotal;
        const pesoLabel = item.peso === '454' ? '1 lb' : `${item.peso}g`;
        
        html += `
            <div class="summary-item">
                <div class="summary-item-info">
                    <div class="summary-item-name">${item.nombre}</div>
                    <div class="summary-item-details">${pesoLabel} × ${item.cantidad}</div>
                </div>
                <div class="summary-item-price">$${subtotal.toFixed(2)}</div>
            </div>
        `;
    });
    
    checkoutSummary.innerHTML = html;
    document.querySelector('.checkout-total-price').textContent = `$${total.toFixed(2)}`;
    
    // Pre-llenar datos del usuario
    if (currentUser) {
        document.getElementById('customerName').value = currentUser.name || '';
    }
    
    checkoutModal.classList.add('active');
}

// Cerrar checkout
closeCheckout.addEventListener('click', () => {
    checkoutModal.classList.remove('active');
});

backToCart.addEventListener('click', () => {
    checkoutModal.classList.remove('active');
    cartModal.classList.add('active');
});

// Preview de archivo
document.getElementById('paymentProof').addEventListener('change', function(e) {
    const file = e.target.files[0];
    const preview = document.getElementById('filePreview');
    
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            preview.innerHTML = `
                <img src="${e.target.result}" alt="Comprobante">
                <p class="file-preview-name">📎 ${file.name}</p>
            `;
            preview.classList.add('active');
        };
        reader.readAsDataURL(file);
    }
});

// Copiar número de Nequi
function copyNequiNumber() {
    const number = '3212798668';
    navigator.clipboard.writeText(number).then(() => {
        showNotification('✅ Número copiado al portapapeles');
    }).catch(() => {
        showNotification('⚠️ No se pudo copiar. Número: 321 279 8668');
    });
}

// Enviar formulario de checkout
checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = {
        customerName: document.getElementById('customerName').value,
        customerPhone: document.getElementById('customerPhone').value,
        customerAddress: document.getElementById('customerAddress').value,
        orderNotes: document.getElementById('orderNotes').value,
        paymentProof: document.getElementById('paymentProof').files[0]?.name || 'comprobante.jpg'
    };
    
    const total = cart.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
    
    // Guardar pedido
    const order = {
        id: Date.now(),
        customerName: formData.customerName,
        customerEmail: currentUser.email,
        customerPhone: formData.customerPhone,
        customerAddress: formData.customerAddress,
        orderNotes: formData.orderNotes,
        paymentProof: formData.paymentProof,
        paymentMethod: 'Nequi - 321 279 8668',
        items: cart.map(item => ({
            nombre: item.nombre,
            peso: item.peso,
            precio: item.precio,
            cantidad: item.cantidad,
            subtotal: item.precio * item.cantidad
        })),
        total: total,
        date: new Date().toISOString(),
        status: 'pending'
    };
    
    // Guardar en localStorage
    const sales = JSON.parse(localStorage.getItem('sales') || '[]');
    sales.push(order);
    localStorage.setItem('sales', JSON.stringify(sales));
    
    // Limpiar carrito
    cart = [];
    saveCartToStorage();
    updateCart();
    
    // Cerrar checkout y mostrar éxito
    checkoutModal.classList.remove('active');
    checkoutForm.reset();
    document.getElementById('filePreview').classList.remove('active');
    
    // Mostrar modal de éxito
    document.getElementById('orderNumber').textContent = `#${order.id}`;
    successModal.classList.add('active');
});

// Cerrar modal de éxito
function closeSuccessModal() {
    successModal.classList.remove('active');
}

// Login/Register Modal
loginBtn.addEventListener('click', () => {
    if (currentUser) {
        // Si ya está logueado, mostrar opciones
        const logout = confirm(`Hola ${currentUser.name}!\n\n¿Deseas cerrar sesión?`);
        if (logout) {
            currentUser = null;
            localStorage.removeItem('currentUser');
            updateLoginButton();
            showNotification('Sesión cerrada');
        }
    } else {
        loginModal.classList.add('active');
    }
});

closeLogin.addEventListener('click', () => {
    loginModal.classList.remove('active');
});

loginModal.addEventListener('click', (e) => {
    if (e.target === loginModal) {
        loginModal.classList.remove('active');
    }
});

// Cambiar entre login y registro
showRegister.addEventListener('click', (e) => {
    e.preventDefault();
    loginForm.style.display = 'none';
    registerForm.style.display = 'flex';
});

showLogin.addEventListener('click', (e) => {
    e.preventDefault();
    registerForm.style.display = 'none';
    loginForm.style.display = 'flex';
});

// Manejar Login
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // Buscar usuario en localStorage
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        currentUser = { name: user.name, email: user.email };
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        updateLoginButton();
        loginModal.classList.remove('active');
        showNotification(`¡Bienvenido ${user.name}!`);
        loginForm.reset();
    } else {
        showNotification('Email o contraseña incorrectos');
    }
});

// Manejar Registro
registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const passwordConfirm = document.getElementById('registerPasswordConfirm').value;
    
    if (password !== passwordConfirm) {
        showNotification('Las contraseñas no coinciden');
        return;
    }
    
    // Guardar usuario
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    // Verificar si el email ya existe
    if (users.find(u => u.email === email)) {
        showNotification('Este email ya está registrado');
        return;
    }
    
    users.push({ 
        name, 
        email, 
        password,
        registeredDate: new Date().toISOString()
    });
    localStorage.setItem('users', JSON.stringify(users));
    
    // Auto-login
    currentUser = { name, email };
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    updateLoginButton();
    loginModal.classList.remove('active');
    showNotification(`¡Cuenta creada! Bienvenido ${name}`);
    registerForm.reset();
    registerForm.style.display = 'none';
    loginForm.style.display = 'flex';
});

// Actualizar botón de login
function updateLoginButton() {
    if (currentUser) {
        loginBtn.textContent = `👤 ${currentUser.name}`;
        loginBtn.classList.add('logged-in');
    } else {
        loginBtn.textContent = '👤 Iniciar Sesión';
        loginBtn.classList.remove('logged-in');
    }
}

// Notificación
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #3e2723;
        color: white;
        padding: 1rem 2rem;
        border-radius: 8px;
        box-shadow: 0 5px 20px rgba(0,0,0,0.3);
        z-index: 3000;
        animation: slideInRight 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Animaciones para notificaciones
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Smooth scroll para navegación
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Animación al hacer scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
        }
    });
}, observerOptions);

document.querySelectorAll('.producto-card, .beneficio-card').forEach(el => {
    observer.observe(el);
});
