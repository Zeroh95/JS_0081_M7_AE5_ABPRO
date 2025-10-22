

const sequelize = require('./db');
const Producto = require('./models/producto');

async function main() {
  try {
    await sequelize.authenticate();
    console.log('Conexión establecida con la base de datos.');
    await sequelize.sync(); // Crea la tabla si no existe

    // CREATE
    const nuevoProducto = await Producto.create({
      nombre: 'Audífonos Bluetooth',
      descripcion: 'Con cancelación de ruido',
      precio: 45000,
      cantidad: 30,
    });
    console.log('Producto creado:', nuevoProducto.toJSON());
    
    const nuevoProducto2 = await Producto.create({
      nombre: 'Teclado Mecánico',
      descripcion: 'Switch azul, retroiluminado',
      precio: 35000,
      cantidad: 15,
    });
    console.log('Producto creado:', nuevoProducto2.toJSON());

    // READ
    const productos = await Producto.findAll();
    console.log('Todos los productos:', productos.map(p => p.toJSON()));

    // READ por ID
    const producto = await Producto.findByPk(1);
    if (producto) console.log('Producto encontrado:', producto.toJSON());
    else console.log('Producto no encontrado.');

    // UPDATE
    const [actualizados] = await Producto.update(
      { precio: 50000 },
      { where: { id: 1 } }
    );
    console.log(actualizados ? 'Producto actualizado.' : 'Producto no encontrado.');

    // DELETE
    const eliminados = await Producto.destroy({ where: { id: 2 } });
    console.log(eliminados ? 'Producto eliminado.' : 'No se encontró el producto.');

  } catch (error) {
    console.error('Error en la operación:', error.message);
  } finally {
    await sequelize.close();
  }
}

main();