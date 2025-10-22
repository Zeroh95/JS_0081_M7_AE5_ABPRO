

const Producto = class {
  constructor(nombre, descripcion, precio, cantidad) {
    this.nombre = nombre;
    this.descripcion = descripcion;
    this.precio = precio;
    this.cantidad = cantidad;
  }

  mostrarInfo() {
    console.log(`Producto: ${this.nombre}, Precio: $${this.precio}, Cantidad: ${this.cantidad}`);
  }
};

const producto1 = new Producto('Silla ergonómica', 'Silla de oficina con soporte lumbar', 60000, 5);
producto1.mostrarInfo();