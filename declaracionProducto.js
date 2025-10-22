

class Producto {
  constructor(nombre, descripcion, precio, cantidad) {
    this.nombre = nombre;
    this.descripcion = descripcion;
    this.precio = precio;
    this.cantidad = cantidad;
  }

  // Getters
  get nombre() { return this.nombre; }
  get descripcion() { return this.descripcion; }
  get precio() { return this.precio; }
  get cantidad() { return this.cantidad; }

  // Setters
  set nombre(valor) { this.nombre = valor; }
  set descripcion(valor) { this.descripcion = valor; }
  set precio(valor) { 
    if (valor < 0) throw new Error('El precio no puede ser negativo');
    this.precio = valor;
  }
  set cantidad(valor) { 
    if (valor < 0) throw new Error('La cantidad no puede ser negativa');
    this.cantidad = valor;
  }

  mostrarInfo() {
    console.log(`Producto: ${this.nombre}
Descripción: ${this.descripcion}
Precio: $${this.precio}
Cantidad: ${this.cantidad}`);
  }
}

// Instancias
const p1 = new Producto('Mouse Gamer', 'Mouse con luces RGB', 15000, 20);
const p2 = new Producto('Teclado Mecánico', 'Switch azul, retroiluminado', 35000, 15);
const p3 = new Producto('Monitor 24"', 'Full HD, 144Hz', 120000, 10);

p1.mostrarInfo();
p2.mostrarInfo();
p3.mostrarInfo();