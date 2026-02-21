# 🔐 Guía del Panel de Administración
## CAFE LOS HERMANOS

---

## 🚀 Acceso Rápido

**URL:** `admin.html`

**Credenciales:**
- Usuario: `elkin`
- Contraseña: `hermanosomos`

> ⚠️ **Importante:** En producción, cambia estas credenciales y usa un sistema de autenticación seguro con backend.

---

## 📋 Funcionalidades Principales

### 1️⃣ Gestión de Productos

**Ver Productos**
- Al entrar al panel, verás todos los productos activos
- Cada tarjeta muestra: imagen, nombre, descripción y precios

**Agregar Producto**
1. Haz clic en "+ Agregar Producto"
2. Completa el formulario:
   - Nombre del producto
   - Descripción (características del café)
   - URL de imagen (usa Unsplash o sube tu imagen)
   - Precio para 250g
   - Precio para 500g
   - Precio para 1 libra (454g)
3. Haz clic en "Guardar Producto"
4. El producto aparecerá inmediatamente en la tienda

**Editar Producto**
1. Haz clic en "✏️ Editar" en la tarjeta del producto
2. Modifica los campos necesarios
3. Guarda los cambios

**Eliminar Producto**
1. Haz clic en "🗑️ Eliminar"
2. Confirma la eliminación
3. El producto se eliminará de la tienda

---

### 2️⃣ Gestión de Pedidos

**Ver Pedidos**
- Accede desde el menú "🛍️ Pedidos"
- Verás todos los pedidos con su estado

**Estados de Pedidos:**
- ⏳ Pendiente: Pedido recién realizado
- ✅ Completado: Pedido procesado y entregado

**Información Disponible:**
- ID del pedido
- Nombre y email del cliente
- Productos comprados (con peso)
- Total del pedido
- Estado actual
- Fecha y hora del pedido

**Acciones:**
- **Completar Pedido**: Marca un pedido pendiente como completado
- **Ver Detalles**: Muestra información completa del pedido
- **Eliminar**: Elimina el pedido del sistema

**Métricas:**
- Pedidos pendientes
- Pedidos completados
- Total de pedidos

---

### 3️⃣ Historial de Ventas

**Ver Ventas**
- Accede desde el menú "💰 Historial de Ventas"
- Verás una tabla con todas las transacciones

**Información Disponible:**
- ID del pedido
- Nombre del cliente
- Email del cliente
- Productos comprados (con peso)
- Total de la venta
- Fecha de compra

**Métricas:**
- Total de ventas en dinero
- Número total de pedidos

---

### 3️⃣ Usuarios Registrados

**Ver Usuarios**
- Accede desde "👥 Usuarios Registrados"
- Lista completa de clientes registrados

**Información:**
- Nombre completo
- Email
- Fecha de registro

**Gestión:**
- Puedes eliminar usuarios si es necesario
- Útil para gestionar cuentas spam o duplicadas

---

### 4️⃣ Estadísticas

**Dashboard General**
- Productos activos
- Total de usuarios
- Ventas totales ($)
- Número de pedidos

**Productos Más Vendidos**
- Top 5 de productos con más ventas
- Útil para saber qué café prefieren tus clientes

---

## 💡 Consejos de Uso

### Para Imágenes de Productos
Usa URLs de imágenes de alta calidad:
- **Unsplash:** `https://images.unsplash.com/photo-XXXXXX?w=500`
- **Tu servidor:** Sube imágenes a tu hosting
- **Recomendación:** Imágenes de 500x500px mínimo

### Para Precios
- Usa precios coherentes (500g debe costar más que 250g)
- Formato: números con hasta 2 decimales (ej: 8.99)
- Considera el costo de producción + margen de ganancia

### Para Descripciones
Incluye:
- Tipo de tostado (claro, medio, oscuro)
- Notas de sabor (chocolate, caramelo, cítricos, etc.)
- Origen del café (si aplica)
- Características especiales (orgánico, premium, etc.)

---

## 🔒 Seguridad

### Sistema de Autenticación

**Contraseñas Encriptadas**
- Las contraseñas se almacenan con hash (encriptadas)
- No se guardan contraseñas en texto plano
- Función de hash personalizada (en producción usar bcrypt)

**Control de Sesión**
- Sesión segura con ID único
- Expiración automática después de 8 horas
- Validación en cada acceso
- Destrucción completa al cerrar sesión

**Protección de Acceso**
- No se puede acceder al panel sin login
- Validación de credenciales en cada intento
- Mensaje de error sin revelar información sensible
- Limpieza de formularios por seguridad

### Actual (Demo)
- Autenticación con hash simple
- Datos en localStorage del navegador
- Control de sesión con sessionStorage
- Solo para desarrollo/demo

### Para Producción
Debes implementar:
1. **Backend seguro** (Node.js + Express)
2. **Base de datos** (MongoDB, PostgreSQL)
3. **Autenticación JWT** con tokens
4. **Hash de contraseñas** (bcrypt)
5. **HTTPS** obligatorio
6. **Variables de entorno** para credenciales
7. **Rate limiting** para prevenir ataques
8. **Validación de datos** en servidor

---

## 🐛 Solución de Problemas

**Los productos no aparecen en la tienda**
- Recarga la página principal (index.html)
- Verifica que guardaste correctamente el producto
- Revisa la consola del navegador (F12)

**No puedo iniciar sesión**
- Verifica usuario: `elkin`
- Verifica contraseña: `hermanosomos`
- Distingue mayúsculas y minúsculas
- Asegúrate de no tener espacios extra

**La sesión se cerró sola**
- Las sesiones expiran después de 8 horas
- Vuelve a iniciar sesión
- Esto es por seguridad

**Las ventas no se registran**
- Los clientes deben estar logueados para comprar
- Verifica que completaron el checkout
- Revisa localStorage en DevTools

**Los cambios no se guardan**
- Asegúrate de hacer clic en "Guardar"
- No cierres el modal antes de guardar
- Verifica que todos los campos estén completos

---

## 📊 Flujo de Trabajo Recomendado

### Inicio del Día
1. Inicia sesión en el panel admin
2. Revisa pedidos pendientes en "Pedidos"
3. Completa pedidos procesados
4. Verifica nuevos usuarios registrados
5. Revisa estadísticas del día anterior

### Gestión de Pedidos
1. Marca pedidos como completados cuando se entreguen
2. Revisa pedidos pendientes diariamente
3. Contacta clientes si hay problemas
4. Mantén actualizado el estado de cada pedido

### Gestión de Productos
1. Actualiza precios según costos
2. Agrega nuevos productos de temporada
3. Elimina productos descontinuados
4. Actualiza descripciones según feedback

### Análisis
1. Revisa estadísticas semanalmente
2. Identifica productos más vendidos
3. Ajusta inventario según demanda
4. Analiza tendencias de compra

---

## 🎯 Mejores Prácticas

✅ **Hacer:**
- Mantén descripciones claras y atractivas
- Usa imágenes de alta calidad
- Actualiza precios regularmente
- Revisa pedidos diariamente
- Marca pedidos completados a tiempo
- Responde a clientes rápidamente
- Cierra sesión al terminar

❌ **Evitar:**
- Eliminar productos con ventas activas
- Usar imágenes de baja calidad
- Dejar campos vacíos
- Ignorar pedidos pendientes
- Dejar la sesión abierta en computadoras públicas
- Compartir las credenciales de acceso
- Precios inconsistentes

---

## 📞 Soporte Técnico

Si necesitas ayuda:
1. Revisa esta guía primero
2. Verifica la consola del navegador (F12)
3. Contacta al desarrollador
4. Documenta el error con capturas

---

## 🔄 Actualizaciones Futuras

Funcionalidades planeadas:
- [ ] Gestión de inventario con stock
- [ ] Notificaciones push de nuevos pedidos
- [ ] Exportar ventas a Excel/PDF
- [ ] Cupones de descuento
- [ ] Categorías de productos
- [ ] Múltiples imágenes por producto
- [ ] Sistema de reseñas
- [ ] Chat con clientes
- [ ] Seguimiento de envíos
- [ ] Reportes avanzados
- [ ] Autenticación de dos factores (2FA)

---

**¡Éxito con tu tienda de café! ☕**

*CAFE LOS HERMANOS - Panel de Administración v1.0*
