class Producto {
    constructor(codigo, nombre, marca, cantidad, costo) {
        this.codigo = codigo;
        this.nombre = nombre;
        this.marca = marca;
        this.cantidad = cantidad;
        this.costo = costo;
    }
}

class Inventario {
    constructor() {
        this.productos = new Map();
    }

    agregarProducto(producto) {
        if (this.productos.has(producto.codigo)) {
            return { exito: false, mensaje: "El código del producto ya está repetido." };
        }
        
        this.productos.set(producto.codigo, producto);
        return { exito: true, mensaje: "Todo salió bien." };
    }
}

const miInventario = new Inventario();

document.getElementById('product-form').addEventListener('submit', function(e) {
    e.preventDefault();

    const codigo = document.getElementById('codigo').value;
    const nombre = document.getElementById('nombre').value;
    const marca = document.getElementById('marca').value;
    const cantidad = parseInt(document.getElementById('cantidad').value);
    const costo = parseFloat(document.getElementById('costo').value);

    if (cantidad <= 0) {
        mostrarMensaje("La cantidad debe ser mayor a 0", "error");
        return;
    }
    if (costo <= 0) {
        mostrarMensaje("El costo debe ser mayor a 0", "error");
        return;
    }

    const nuevoProducto = new Producto(codigo, nombre, marca, cantidad, costo);
    const resultado = miInventario.agregarProducto(nuevoProducto);

    if (resultado.exito) {
        mostrarMensaje(resultado.mensaje, "success");
        this.reset();
    } else {
        mostrarMensaje(resultado.mensaje, "error");
    }
});

function mostrarMensaje(texto, tipo) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    
    toast.className = `toast ${tipo}`;
    toast.textContent = texto;
    
    container.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('fade-out');
        setTimeout(() => {
            toast.remove();
        }, 500);
    }, 3000);
}