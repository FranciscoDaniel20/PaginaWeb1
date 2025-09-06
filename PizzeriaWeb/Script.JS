let pedidosRealizados = [];
let pizzasMenu = [
    { nombre: 'Pizza Margherita', ingredientes: 'Tomate, mozzarella, albahaca', precio: 20.00 },
    { nombre: 'Pizza Volcánica', ingredientes: 'Pepperoni, jalapeños, salsa picante', precio: 25.00 },
    { nombre: 'Pizza Hawaiana', ingredientes: 'Jamón, piña, mozzarella', precio: 30.00 }
];

// Función para mostrar secciones
function mostrarSeccion(seccion) {
    // Ocultar todas las secciones
    const secciones = document.querySelectorAll('.seccion');
    secciones.forEach(elemento => elemento.classList.remove('activa'));
    
    // Mostrar la sección seleccionada
    const seccionElemento = document.getElementById(seccion);
    if (seccionElemento) {
        seccionElemento.classList.add('activa');
    }
    
    // Actualizar contenido según la sección
    if (seccion === 'ver-pedidos') {
        mostrarPedidos();
    } else if (seccion === 'pedidos') {
        actualizarSelectPizzas();
    }
}

// Función para enviar pedido
function enviarPedido() {
    const nombre = document.getElementById('nombre-cliente').value.trim();
    const telefono = document.getElementById('telefono-cliente').value.trim();
    const pizza = document.getElementById('select-pizza').value;
    
    // Validar campos
    if (nombre === '' || telefono === '' || pizza === '') {
        alert(' Por favor completa todos los campos');
        return;
    }
    
    // Crear nuevo pedido
    const nuevoPedido = {
        id: Date.now(),
        nombre: nombre,
        telefono: telefono,
        pizza: pizza,
        fecha: new Date().toLocaleString('es-GT', {
            day: '2-digit',
            month: '2-digit', 
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        }),
        estado: 'Pendiente'
    };
    
    // Agregar al array
    pedidosRealizados.push(nuevoPedido);
    
    // Mostrar confirmación
    alert(` ¡Gracias ${nombre}! 
    
Tu pedido ha sido recibido:
 ${pizza}
 Te llamaremos al ${telefono}

Pedido #${nuevoPedido.id}`);
    
    // Limpiar formulario
    document.getElementById('nombre-cliente').value = '';
    document.getElementById('telefono-cliente').value = '';
    document.getElementById('select-pizza').value = '';
}

// Función para mostrar pedidos
function mostrarPedidos() {
    const listaPedidos = document.getElementById('lista-pedidos');
    
    if (pedidosRealizados.length === 0) {
        listaPedidos.innerHTML = '<p style="text-align: center; font-style: italic;">📋 No hay pedidos registrados aún.</p>';
        return;
    }
    
    let html = '';
    pedidosRealizados.forEach((pedido, index) => {
        html += `
            <div class="pizza-item">
                <h3> Pedido #${pedido.id}</h3>
                <p><strong> Cliente:</strong> ${pedido.nombre}</p>
                <p><strong> Teléfono:</strong> ${pedido.telefono}</p>
                <p><strong> Pizza:</strong> ${pedido.pizza}</p>
                <p><strong> Fecha:</strong> ${pedido.fecha}</p>
                <p><strong> Estado:</strong> <span style="color: #ffaa00;">${pedido.estado}</span></p>
                <button onclick="eliminarPedido(${index})" style="background-color: #d32f2f; color: white; border: none; padding: 8px 15px; border-radius: 5px; cursor: pointer; margin-top: 10px;">
                     Eliminar
                </button>
            </div>
        `;
    });
    
    listaPedidos.innerHTML = html;
}

// Función para eliminar un pedido específico
function eliminarPedido(index) {
    if (confirm('¿Estás seguro de eliminar este pedido?')) {
        pedidosRealizados.splice(index, 1);
        mostrarPedidos();
        alert(' Pedido eliminado correctamente');
    }
}

// Función para limpiar todos los pedidos
function limpiarPedidos() {
    if (pedidosRealizados.length === 0) {
        alert('ℹ No hay pedidos para limpiar');
        return;
    }
    
    if (confirm(`¿Estás seguro de eliminar todos los ${pedidosRealizados.length} pedidos?`)) {
        pedidosRealizados = [];
        mostrarPedidos();
        alert(' Todos los pedidos han sido eliminados');
    }
}

// Función para agregar nueva pizza
function agregarPizza() {
    const nombre = document.getElementById('nombre-pizza').value.trim();
    const ingredientes = document.getElementById('ingredientes-pizza').value.trim();
    const precio = parseFloat(document.getElementById('precio-pizza').value);
    
    // Validaciones
    if (nombre === '') {
        alert(' Por favor ingresa el nombre de la pizza');
        document.getElementById('nombre-pizza').focus();
        return;
    }
    
    if (ingredientes === '') {
        alert(' Por favor ingresa los ingredientes');
        document.getElementById('ingredientes-pizza').focus();
        return;
    }
    
    if (isNaN(precio) || precio <= 0) {
        alert(' Por favor ingresa un precio válido');
        document.getElementById('precio-pizza').focus();
        return;
    }
    
    // Verificar si ya existe una pizza con el mismo nombre
    if (pizzasMenu.some(pizza => pizza.nombre.toLowerCase() === nombre.toLowerCase())) {
        alert(' Ya existe una pizza con ese nombre');
        return;
    }
    
    // Crear nueva pizza
    const nuevaPizza = {
        nombre: nombre,
        ingredientes: ingredientes,
        precio: precio
    };
    
    // Agregar al array
    pizzasMenu.push(nuevaPizza);
    
    // Actualizar las vistas
    actualizarMenuHTML();
    actualizarSelectPizzas();
    
    // Mostrar confirmación
    alert(`✅ ¡Pizza "${nombre}" agregada exitosamente al menú!
    
 Precio: Q.${precio.toFixed(2)}
 Ingredientes: ${ingredientes}`);
    
    // Limpiar formulario
    document.getElementById('nombre-pizza').value = '';
    document.getElementById('ingredientes-pizza').value = '';
    document.getElementById('precio-pizza').value = '';
}

// Función para actualizar el HTML del menú
function actualizarMenuHTML() {
    const listaMenu = document.getElementById('lista-menu');
    
    let html = '';
    pizzasMenu.forEach(pizza => {
        html += `
            <div class="pizza-item">
                <h3> ${pizza.nombre}</h3>
                <p> ${pizza.ingredientes}</p>
                <p><strong>Q.${pizza.precio.toFixed(2)}</strong></p>
            </div>
        `;
    });
    
    listaMenu.innerHTML = html;
}

// Función para actualizar el select de pizzas
function actualizarSelectPizzas() { 
    const select = document.getElementById('select-pizza');
    
    let html = '<option value="">Selecciona tu pizza</option>';
    pizzasMenu.forEach(pizza => {
        html += `<option value="${pizza.nombre}">${pizza.nombre} - Q.${pizza.precio.toFixed(2)}</option>`;
    });
    
    select.innerHTML = html;
}

// Inicializar cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
    console.log(' Pizzería El Volcán de Sabor - Sistema iniciado');
    
    // Actualizar select inicial
    actualizarSelectPizzas();
    
    // Mensaje de bienvenida
    setTimeout(() => {
        console.log('✅ Todas las funciones están listas');
    }, 500);
});

// Función adicional para estadísticas rápidas
function mostrarEstadisticas() {
    const totalPedidos = pedidosRealizados.length;
    const totalPizzas = pizzasMenu.length;
    
    alert(` Estadísticas de la Pizzería:
    
 Total de pizzas en menú: ${totalPizzas}
 Total de pedidos realizados: ${totalPedidos}
 Pizzas disponibles: ${pizzasMenu.map(p => p.nombre).join(', ')}`);
}