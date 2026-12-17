/**
 * Generador de datos sintéticos para Café Origen (MiniReto 5).
 * Produce arreglos de `n` ventas válidas con la misma estructura del Día 1.
 */

const PRODUCTOS = [
  { producto: "Origen Huila 500 g", precio: 42000 },
  { producto: "Origen Nariño 250 g", precio: 26000 },
  { producto: "Origen Sierra 500 g", precio: 45000 },
  { producto: "Prensa francesa", precio: 95000 },
  { producto: "Molino manual", precio: 120000 },
];

const CIUDADES = ["Medellín", "Bogotá", "Cali", "Pereira", "medellín"];

/**
 * Genera un arreglo de `n` ventas válidas con valores aleatorios realistas.
 * @param {number} n - Cantidad de ventas a generar.
 * @returns {Array<Object>} Arreglo de ventas con estructura del Día 1.
 */
function generarVentas(n) {
  const ventas = [];
  const maxClientes = Math.max(1, Math.floor(n / 3));

  for (let i = 1; i <= n; i++) {
    const dia = Math.floor(Math.random() * 30) + 1;
    const fecha = `2026-09-${String(dia).padStart(2, "0")}`;
    const numCliente = Math.floor(Math.random() * maxClientes) + 1;
    const cliente = `C${String(numCliente).padStart(2, "0")}`;
    const item = PRODUCTOS[Math.floor(Math.random() * PRODUCTOS.length)];
    const ciudad = CIUDADES[Math.floor(Math.random() * CIUDADES.length)];
    const cantidad = Math.floor(Math.random() * 5) + 1;

    ventas.push({
      id: i,
      fecha,
      cliente,
      producto: item.producto,
      ciudad,
      cantidad,
      precio: item.precio,
    });
  }

  return ventas;
}

module.exports = {
  generarVentas,
  PRODUCTOS,
  CIUDADES,
};
