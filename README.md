# CAFE LOS HERMANOS - Tienda de Café Puro ☕

Una página web moderna, elegante y minimalista para vender café puro en grano con selector de peso dinámico y sistema de inicio de sesión.

## 🎨 Características

- **Carrito de Compras Completo**: Agregar, aumentar, disminuir y eliminar productos
- **Persistencia del Carrito**: Se mantiene aunque recargues la página
- **Control de Cantidades**: Aumenta o disminuye unidades de cada producto
- **Pago por Nequi**: Único método de pago configurado (321 279 8668)
- **Comprobante de Pago**: Sistema para adjuntar imagen del comprobante
- **Datos de Envío**: Formulario completo con validación
- **Panel de Administración Completo**: Gestiona productos, pedidos, ventas y usuarios
- **Sistema de Autenticación Seguro**: Login con contraseñas encriptadas
- **Control de Sesión**: Sesiones con expiración automática
- **Gestión de Pedidos**: Ver, completar y eliminar pedidos
- **Estados de Pedidos**: Pendiente / Completado
- **Sistema de Login/Registro**: Los usuarios pueden crear cuenta e iniciar sesión
- **Autenticación Requerida**: Debes estar logueado para comprar
- **Diseño Responsive**: Se adapta perfectamente a móviles, tablets y desktop
- **Selector de Peso Dinámico**: Los clientes pueden elegir entre 250g, 500g o 1 libra
- **Precios Dinámicos**: Los precios cambian automáticamente según el peso seleccionado
- **Historial de Ventas**: Registro completo de todas las transacciones
- **Gestión de Usuarios**: Ver y administrar usuarios registrados
- **Estadísticas**: Dashboard con métricas de ventas y productos
- **Notificaciones**: Sistema de notificaciones elegante y profesional
- **Animaciones Suaves**: Transiciones elegantes y profesionales
- **Estilo Premium**: Colores café, beige y diseño artesanal
- **Café Puro**: Solo vendemos café en grano, 100% puro

## 📁 Estructura del Proyecto

```
los-hermanos-cafe/
├── index.html          # Página principal (tienda)
├── admin.html          # Panel de administración
├── styles.css          # Estilos de la tienda
├── admin-styles.css    # Estilos del panel admin
├── script.js           # Funcionalidad de la tienda
├── admin.js            # Funcionalidad del panel admin
└── README.md           # Este archivo
```

## 🚀 Cómo Usar

1. **Abrir el sitio**: Simplemente abre `index.html` en tu navegador
2. **Crear cuenta**: Haz clic en "Iniciar Sesión" y luego en "Regístrate aquí"
3. **Navegar**: Usa el menú superior o desplázate por las secciones
4. **Comprar**: 
   - Selecciona el peso deseado (250g, 500g o 1 lb)
   - El precio se actualiza automáticamente
   - Haz clic en "Agregar al Carrito"
   - Puedes aumentar/disminuir cantidades en el carrito
5. **Ver Carrito**: Haz clic en el botón del carrito en la esquina superior derecha
6. **Finalizar Compra**: 
   - Debes estar logueado
   - Revisa tus productos
   - Haz clic en "Proceder al Pago"
   - Realiza el pago por Nequi al número: **321 279 8668**
   - Adjunta el comprobante de pago
   - Completa tus datos de envío
   - Confirma el pedido

## 💳 Método de Pago

**Único método disponible: Nequi**
- Número Nequi: **321 279 8668**
- Debes adjuntar comprobante de pago
- El pedido se verifica manualmente
- Recibirás confirmación por email/teléfono

## 🔐 Sistema de Login

- Los usuarios pueden registrarse con nombre, email y contraseña
- Los datos se guardan en localStorage del navegador
- Debes iniciar sesión para poder comprar
- El sistema recuerda tu sesión al recargar la página
- Puedes cerrar sesión haciendo clic en tu nombre

## 👨‍💼 Panel de Administración

### Acceso al Panel
- URL: `admin.html`
- Usuario: `elkin`
- Contraseña: `hermanosomos`
- También puedes acceder desde el footer de la tienda (enlace "🔐 Panel Admin")

### Funcionalidades del Admin

**📦 Gestión de Productos**
- Ver todos los productos
- Agregar nuevos productos con nombre, descripción, imagen y precios
- Editar productos existentes
- Eliminar productos
- Los cambios se reflejan automáticamente en la tienda

**🛍️ Gestión de Pedidos**
- Ver todos los pedidos realizados
- Información detallada de cada pedido
- Estados: Pendiente / Completado
- Marcar pedidos como completados
- Ver detalles completos del pedido
- Eliminar pedidos
- Contador de pedidos pendientes y completados

**💰 Historial de Ventas**
- Ver todas las ventas realizadas
- Información de cliente, productos comprados y total
- Fecha de cada transacción
- Total de ventas acumuladas
- Número total de pedidos

**👥 Usuarios Registrados**
- Lista completa de usuarios
- Información: nombre, email, fecha de registro
- Eliminar usuarios si es necesario
- Contador de usuarios totales

**📈 Estadísticas**
- Dashboard con métricas generales
- Productos activos
- Total de usuarios
- Ventas totales en dinero
- Número de pedidos
- Productos más vendidos (top 5)

### Seguridad
- El panel requiere autenticación
- Contraseñas encriptadas con hash
- Control de sesión con expiración (8 horas)
- Sesión se destruye al cerrar sesión
- Validación de credenciales en cada acceso
- Protección contra acceso no autorizado
- En producción, esto debería conectarse a un backend seguro con JWT y bcrypt

## 🎯 Secciones

1. **Hero Section**: Imagen impactante con llamado a la acción
2. **Productos**: 3 variedades de café con selector de peso
3. **Beneficios**: Por qué elegir Los Hermanos
4. **Footer**: Contacto, redes sociales y políticas

## 🛠️ Personalización

### Cambiar Productos

Edita en `index.html` las tarjetas de producto:
- Cambia las imágenes en `style="background-image: url('...')"`
- Modifica nombres, descripciones y precios
- Ajusta los precios en `data-precio`

### Cambiar Colores

Edita las variables CSS en `styles.css`:
```css
:root {
    --color-primary: #3e2723;    /* Marrón café */
    --color-secondary: #8d6e63;  /* Marrón claro */
    --color-accent: #d7ccc8;     /* Beige */
}
```

### Agregar Más Productos

Copia una tarjeta `.producto-card` completa en `index.html` y modifica los datos.

## 💳 Integración de Pagos

Para integrar pagos reales, puedes usar:

### Stripe
```javascript
// En script.js, reemplaza la función checkout
const stripe = Stripe('tu_clave_publica');
// Implementar checkout de Stripe
```

### PayPal
```html
<!-- Agregar botón de PayPal -->
<div id="paypal-button-container"></div>
```

## 📱 Responsive

El sitio es completamente responsive:
- Desktop: 3 columnas de productos
- Tablet: 2 columnas
- Móvil: 1 columna

## 🌐 Imágenes

Las imágenes actuales son de Unsplash (gratuitas). Para producción:
1. Toma fotos profesionales de tus productos
2. Guárdalas en una carpeta `images/`
3. Actualiza las URLs en el HTML

## 🚀 Próximos Pasos

Para llevar esto a producción:

1. **Hosting**: Sube a Netlify, Vercel o GitHub Pages (gratis)
2. **Dominio**: Compra un dominio personalizado
3. **Pagos**: Integra Stripe o PayPal
4. **Backend**: Agrega Node.js/Express para procesar pedidos y autenticación segura
5. **Base de Datos**: Migra de localStorage a MongoDB o PostgreSQL
6. **Email**: Envía confirmaciones con SendGrid o Mailgun
7. **Seguridad**: Implementa JWT para autenticación, hash de contraseñas con bcrypt
8. **API REST**: Crea endpoints para productos, usuarios y ventas
9. **Panel Admin Seguro**: Mueve el panel admin a un subdominio protegido

## 📞 Soporte

Contacto: 320 936 6274
Email: info@cafeloshermanos.com

Para personalizar o agregar funcionalidades, puedes:
- Modificar el código directamente
- Agregar más productos
- Cambiar estilos y colores
- Integrar con plataformas de e-commerce

## ✨ Características Técnicas

- HTML5 semántico
- CSS3 con variables y Grid/Flexbox
- JavaScript vanilla (sin dependencias)
- Animaciones CSS
- LocalStorage ready (para persistir carrito)
- SEO friendly

---

**¡Disfruta vendiendo café con estilo! ☕**
