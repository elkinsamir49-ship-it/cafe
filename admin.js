// Función simple de hash para encriptar contraseñas (en producción usar bcrypt en backend)
function simpleHash(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        const char = str.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash;
    }
    return hash.toString(36);
}

// Inicializar credenciales encriptadas en localStorage si no existen
function initializeAdminCredentials() {
    const adminUsers = localStorage.getItem('adminUsers');
    if (!adminUsers) {
        const defaultAdmin = {
            username: 'elkin',
            passwordHash: simpleHash('hermanosomos'),
            role: 'admin',
            createdAt: new Date().toISOString()
        };
        localStorage.setItem('adminUsers', JSON.stringify([defaultAdmin]));
    }
}

// Inicializar al cargar
initializeAdminCredentials();

// Elementos del DOM
const adminLogin = document.getElementById('adminLogin');
const adminPanel = document.getElementById('adminPanel');
const adminLoginForm = document.getElementById('adminLoginForm');
const logoutBtn = document.getElementById('logoutBtn');

// Navegación
const navButtons = document.querySelectorAll('.admin-nav-btn');
const sections = document.querySelectorAll('.admin-section');

// Modal Producto
const productModal = document.getElementById('productModal');
const addProductBtn = document.getElementById('addProductBtn');
const closeProductModal = document.getElementById('closeProductModal');
const cancelProduct = document.getElementById('cancelProduct');
const productForm = document.getElementById('productForm');

// Verificar si ya está logueado
window.addEventListener('load', () => {
    const sessionData = sessionStorage.getItem('adminSession');
    if (sessionData) {
        try {
            const session = JSON.parse(sessionData);
            // Verificar que la sesión no tenga más de 8 horas
            const loginTime = new Date(session.loginTime);
            const now = new Date();
            const hoursDiff = (now - loginTime) / (1000 * 60 * 60);
            
            if (hoursDiff < 8) {
                showAdminPanel(session.username);
            } else {
                // Sesión expirada
                sessionStorage.removeItem('adminSession');
                showNotification('⏰ Sesión expirada. Por favor, inicia sesión nuevamente.', 'warning');
            }
        } catch (e) {
            sessionStorage.removeItem('adminSession');
        }
    }
});

// Login de administrador
adminLoginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = document.getElementById('adminUser').value.trim();
    const password = document.getElementById('adminPassword').value;
    
    // Validar credenciales
    const adminUsers = JSON.parse(localStorage.getItem('adminUsers') || '[]');
    const passwordHash = simpleHash(password);
    const validUser = adminUsers.find(user => 
        user.username === username && user.passwordHash === passwordHash
    );
    
    if (validUser) {
        // Crear sesión segura
        const sessionData = {
            username: validUser.username,
            role: validUser.role,
            loginTime: new Date().toISOString(),
            sessionId: Date.now().toString(36) + Math.random().toString(36)
        };
        sessionStorage.setItem('adminSession', JSON.stringify(sessionData));
        
        // Limpiar formulario
        adminLoginForm.reset();
        
        // Mostrar panel
        showAdminPanel(validUser.username);
        showNotification('✅ Inicio de sesión exitoso', 'success');
    } else {
        showNotification('❌ Usuario o contraseña incorrectos', 'error');
        // Limpiar contraseña por seguridad
        document.getElementById('adminPassword').value = '';
    }
});

// Mostrar panel de administración
function showAdminPanel(username) {
    adminLogin.style.display = 'none';
    adminPanel.style.display = 'block';
    
    // Actualizar nombre de usuario en el header
    document.querySelector('.admin-user').textContent = `👤 ${username}`;
    
    loadAllData();
}

// Cerrar sesión
logoutBtn.addEventListener('click', () => {
    if (confirm('¿Estás seguro de cerrar sesión?')) {
        // Destruir sesión
        sessionStorage.removeItem('adminSession');
        
        // Limpiar datos sensibles
        adminPanel.style.display = 'none';
        adminLogin.style.display = 'flex';
        adminLoginForm.reset();
        
        // Limpiar formularios
        productForm.reset();
        
        showNotification('👋 Sesión cerrada correctamente', 'success');
    }
});

// Navegación entre secciones
navButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const sectionName = btn.dataset.section;
        
        navButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        sections.forEach(s => s.classList.remove('active'));
        document.getElementById(`section-${sectionName}`).classList.add('active');
        
        // Recargar datos según la sección
        if (sectionName === 'productos') loadProducts();
        if (sectionName === 'pedidos') loadOrders();
        if (sectionName === 'ventas') loadSales();
        if (sectionName === 'usuarios') loadUsers();
        if (sectionName === 'estadisticas') loadStatistics();
    });
});

// Cargar todos los datos
function loadAllData() {
    loadProducts();
    loadOrders();
    loadSales();
    loadUsers();
    loadStatistics();
}

// ==================== GESTIÓN DE PRODUCTOS ====================

function loadProducts() {
    const products = JSON.parse(localStorage.getItem('products') || '[]');
    const productsGrid = document.getElementById('productsGrid');
    
    if (products.length === 0) {
        productsGrid.innerHTML = '<p class="empty-state">No hay productos. Agrega el primer producto.</p>';
        return;
    }
    
    productsGrid.innerHTML = products.map(product => `
        <div class="product-admin-card">
            <div class="product-admin-img" style="background-image: url('${product.image}')"></div>
            <div class="product-admin-info">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <div class="product-prices">
                    <strong>Precios:</strong><br>
                    250g: $${product.prices['250']}<br>
                    500g: $${product.prices['500']}<br>
                    1 lb: $${product.prices['454']}
                </div>
                <div class="product-actions">
                    <button class="btn-edit" onclick="editProduct('${product.id}')">✏️ Editar</button>
                    <button class="btn-delete" onclick="deleteProduct('${product.id}')">🗑️ Eliminar</button>
                </div>
            </div>
        </div>
    `).join('');
}

// Abrir modal para agregar producto
addProductBtn.addEventListener('click', () => {
    document.getElementById('modalTitle').textContent = 'Agregar Producto';
    productForm.reset();
    document.getElementById('productId').value = '';
    productModal.classList.add('active');
});

// Cerrar modal
closeProductModal.addEventListener('click', () => {
    productModal.classList.remove('active');
});

cancelProduct.addEventListener('click', () => {
    productModal.classList.remove('active');
});

// Guardar producto
productForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const productId = document.getElementById('productId').value;
    const product = {
        id: productId || Date.now().toString(),
        name: document.getElementById('productName').value,
        description: document.getElementById('productDesc').value,
        image: document.getElementById('productImage').value,
        prices: {
            '250': document.getElementById('price250').value,
            '500': document.getElementById('price500').value,
            '454': document.getElementById('price454').value
        }
    };
    
    let products = JSON.parse(localStorage.getItem('products') || '[]');
    
    if (productId) {
        // Editar producto existente
        products = products.map(p => p.id === productId ? product : p);
    } else {
        // Agregar nuevo producto
        products.push(product);
    }
    
    localStorage.setItem('products', JSON.stringify(products));
    productModal.classList.remove('active');
    loadProducts();
    alert('✅ Producto guardado exitosamente');
});

// Editar producto
function editProduct(id) {
    const products = JSON.parse(localStorage.getItem('products') || '[]');
    const product = products.find(p => p.id === id);
    
    if (product) {
        document.getElementById('modalTitle').textContent = 'Editar Producto';
        document.getElementById('productId').value = product.id;
        document.getElementById('productName').value = product.name;
        document.getElementById('productDesc').value = product.description;
        document.getElementById('productImage').value = product.image;
        document.getElementById('price250').value = product.prices['250'];
        document.getElementById('price500').value = product.prices['500'];
        document.getElementById('price454').value = product.prices['454'];
        productModal.classList.add('active');
    }
}

// Eliminar producto
function deleteProduct(id) {
    if (confirm('¿Estás seguro de eliminar este producto?')) {
        let products = JSON.parse(localStorage.getItem('products') || '[]');
        products = products.filter(p => p.id !== id);
        localStorage.setItem('products', JSON.stringify(products));
        loadProducts();
        alert('✅ Producto eliminado');
    }
}

// ==================== HISTORIAL DE VENTAS ====================

function loadSales() {
    const sales = JSON.parse(localStorage.getItem('sales') || '[]');
    const salesTable = document.getElementById('salesTable');
    
    if (sales.length === 0) {
        salesTable.innerHTML = '<tr><td colspan="5" class="empty-state">No hay ventas registradas</td></tr>';
        document.getElementById('totalSales').textContent = '$0.00';
        document.getElementById('totalOrders').textContent = '0';
        return;
    }
    
    const totalSales = sales.reduce((sum, sale) => sum + sale.total, 0);
    document.getElementById('totalSales').textContent = `$${totalSales.toFixed(2)}`;
    document.getElementById('totalOrders').textContent = sales.length;
    
    salesTable.innerHTML = sales.map(sale => `
        <tr>
            <td>#${sale.id}</td>
            <td>${sale.customerName}</td>
            <td>${sale.items.map(item => `${item.name} (${item.peso}g)`).join(', ')}</td>
            <td>$${sale.total.toFixed(2)}</td>
            <td>${new Date(sale.date).toLocaleDateString('es-ES')}</td>
        </tr>
    `).join('');
}

// ==================== USUARIOS REGISTRADOS ====================

function loadUsers() {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const usersTable = document.getElementById('usersTable');
    
    document.getElementById('totalUsers').textContent = users.length;
    
    if (users.length === 0) {
        usersTable.innerHTML = '<tr><td colspan="4" class="empty-state">No hay usuarios registrados</td></tr>';
        return;
    }
    
    usersTable.innerHTML = users.map(user => `
        <tr>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${user.registeredDate ? new Date(user.registeredDate).toLocaleDateString('es-ES') : 'N/A'}</td>
            <td>
                <button class="btn-delete" onclick="deleteUser('${user.email}')">🗑️ Eliminar</button>
            </td>
        </tr>
    `).join('');
}

// Eliminar usuario
function deleteUser(email) {
    if (confirm('¿Estás seguro de eliminar este usuario?')) {
        let users = JSON.parse(localStorage.getItem('users') || '[]');
        users = users.filter(u => u.email !== email);
        localStorage.setItem('users', JSON.stringify(users));
        loadUsers();
        alert('✅ Usuario eliminado');
    }
}

// ==================== ESTADÍSTICAS ====================

function loadStatistics() {
    const products = JSON.parse(localStorage.getItem('products') || '[]');
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const sales = JSON.parse(localStorage.getItem('sales') || '[]');
    
    document.getElementById('statProducts').textContent = products.length;
    document.getElementById('statUsers').textContent = users.length;
    document.getElementById('statOrders').textContent = sales.length;
    
    const totalSales = sales.reduce((sum, sale) => sum + sale.total, 0);
    document.getElementById('statSales').textContent = `$${totalSales.toFixed(2)}`;
    
    // Productos más vendidos
    const productSales = {};
    sales.forEach(sale => {
        sale.items.forEach(item => {
            productSales[item.name] = (productSales[item.name] || 0) + 1;
        });
    });
    
    const popularProducts = Object.entries(productSales)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5);
    
    const popularList = document.getElementById('popularProductsList');
    
    if (popularProducts.length === 0) {
        popularList.innerHTML = '<p class="empty-state">No hay datos suficientes</p>';
    } else {
        popularList.innerHTML = popularProducts.map(([name, count]) => `
            <div class="popular-item">
                <span class="popular-item-name">${name}</span>
                <span class="popular-item-count">${count} ventas</span>
            </div>
        `).join('');
    }
}

// Inicializar productos por defecto si no existen
function initializeDefaultProducts() {
    const products = localStorage.getItem('products');
    if (!products) {
        const defaultProducts = [
            {
                id: '1',
                name: 'Café Premium Altura',
                description: 'Café en grano puro. Notas de chocolate, caramelo y frutos rojos. Tostado medio.',
                image: 'https://images.unsplash.com/photo-1587734195503-904fca47e0e9?w=500',
                prices: { '250': '8.99', '500': '15.99', '454': '14.50' }
            },
            {
                id: '2',
                name: 'Café Orgánico Especial',
                description: 'Café en grano 100% orgánico. Sabor suave con notas cítricas y florales. Tostado claro.',
                image: 'https://images.unsplash.com/photo-1611564265120-6dbf0ec0c23c?w=500',
                prices: { '250': '9.99', '500': '17.99', '454': '16.50' }
            },
            {
                id: '3',
                name: 'Café Intenso Oscuro',
                description: 'Café en grano puro. Cuerpo robusto con notas de cacao y nueces. Tostado oscuro.',
                image: 'https://images.unsplash.com/photo-1599639957043-f3aa5c986398?w=500',
                prices: { '250': '8.50', '500': '15.50', '454': '14.00' }
            }
        ];
        localStorage.setItem('products', JSON.stringify(defaultProducts));
    }
}

// Inicializar productos al cargar
initializeDefaultProducts();


// ==================== GESTIÓN DE PEDIDOS ====================

function loadOrders() {
    const sales = JSON.parse(localStorage.getItem('sales') || '[]');
    const ordersTable = document.getElementById('ordersTable');
    
    if (sales.length === 0) {
        ordersTable.innerHTML = '<tr><td colspan="7" class="empty-state">No hay pedidos registrados</td></tr>';
        document.getElementById('pendingOrders').textContent = '0';
        document.getElementById('completedOrders').textContent = '0';
        document.getElementById('totalOrdersCount').textContent = '0';
        return;
    }
    
    // Contar pedidos por estado
    const pending = sales.filter(s => s.status === 'pending' || !s.status).length;
    const completed = sales.filter(s => s.status === 'completed').length;
    
    document.getElementById('pendingOrders').textContent = pending;
    document.getElementById('completedOrders').textContent = completed;
    document.getElementById('totalOrdersCount').textContent = sales.length;
    
    ordersTable.innerHTML = sales.map(sale => {
        const status = sale.status || 'pending';
        const statusText = status === 'completed' ? '✅ Completado' : '⏳ Pendiente';
        const statusClass = status === 'completed' ? 'status-completed' : 'status-pending';
        
        return `
            <tr>
                <td>#${sale.id}</td>
                <td>
                    <strong>${sale.customerName}</strong><br>
                    <small>${sale.customerEmail}</small><br>
                    <small>📱 ${sale.customerPhone || 'N/A'}</small>
                </td>
                <td>${sale.items.map(item => {
                    const qty = item.cantidad || 1;
                    return `${item.nombre} (${item.peso}g) x${qty}`;
                }).join(', ')}</td>
                <td><strong>$${sale.total.toFixed(2)}</strong></td>
                <td><span class="status-badge ${statusClass}">${statusText}</span></td>
                <td>${new Date(sale.date).toLocaleDateString('es-ES', { 
                    year: 'numeric', 
                    month: 'short', 
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                })}</td>
                <td>
                    ${status === 'pending' ? 
                        `<button class="btn-complete" onclick="completeOrder(${sale.id})">✓ Completar</button>` : 
                        `<button class="btn-view" onclick="viewOrderDetails(${sale.id})">👁️ Ver</button>`
                    }
                    <button class="btn-delete" onclick="deleteOrder(${sale.id})">🗑️</button>
                </td>
            </tr>
        `;
    }).join('');
}

// Completar pedido
function completeOrder(orderId) {
    if (confirm('¿Marcar este pedido como completado?')) {
        let sales = JSON.parse(localStorage.getItem('sales') || '[]');
        sales = sales.map(sale => {
            if (sale.id === orderId) {
                sale.status = 'completed';
                sale.completedAt = new Date().toISOString();
            }
            return sale;
        });
        localStorage.setItem('sales', JSON.stringify(sales));
        loadOrders();
        showNotification('✅ Pedido marcado como completado', 'success');
    }
}

// Ver detalles del pedido
function viewOrderDetails(orderId) {
    const sales = JSON.parse(localStorage.getItem('sales') || '[]');
    const order = sales.find(s => s.id === orderId);
    
    if (order) {
        const details = `
📦 DETALLES DEL PEDIDO #${order.id}

👤 CLIENTE:
Nombre: ${order.customerName}
Email: ${order.customerEmail}
Teléfono: ${order.customerPhone || 'N/A'}
Dirección: ${order.customerAddress || 'N/A'}

🛍️ PRODUCTOS:
${order.items.map(item => {
    const qty = item.cantidad || 1;
    const subtotal = item.subtotal || (item.precio * qty);
    return `  • ${item.nombre} - ${item.peso}g × ${qty} = $${subtotal.toFixed(2)}`;
}).join('\n')}

💳 PAGO:
Método: ${order.paymentMethod || 'Nequi'}
Comprobante: ${order.paymentProof || 'N/A'}

💰 Total: $${order.total.toFixed(2)}

📅 Fecha: ${new Date(order.date).toLocaleString('es-ES')}
${order.completedAt ? `✅ Completado: ${new Date(order.completedAt).toLocaleString('es-ES')}` : ''}

📝 Notas: ${order.orderNotes || 'Sin notas adicionales'}
        `;
        alert(details);
    }
}

// Eliminar pedido
function deleteOrder(orderId) {
    if (confirm('¿Estás seguro de eliminar este pedido? Esta acción no se puede deshacer.')) {
        let sales = JSON.parse(localStorage.getItem('sales') || '[]');
        sales = sales.filter(s => s.id !== orderId);
        localStorage.setItem('sales', JSON.stringify(sales));
        loadOrders();
        loadSales();
        loadStatistics();
        showNotification('🗑️ Pedido eliminado', 'success');
    }
}

// ==================== SISTEMA DE NOTIFICACIONES ====================

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `admin-notification ${type}`;
    
    const icons = {
        success: '✅',
        error: '❌',
        warning: '⚠️',
        info: 'ℹ️'
    };
    
    notification.innerHTML = `
        <span class="notification-icon">${icons[type] || icons.info}</span>
        <span class="notification-message">${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    // Animación de entrada
    setTimeout(() => notification.classList.add('show'), 10);
    
    // Remover después de 4 segundos
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}
