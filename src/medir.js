const { generarVentas } = require("./generador");
const {
  primeraVenta,
  totalVendidoContado,
  ventaMayorContado,
  totalPorCiudadContado,
} = require("./analitica");

const tamanios = [100, 1000, 10000, 100000];
const tablaOperaciones = [];

for (const n of tamanios) {
  const ventas = generarVentas(n);

  const contPrimera = { operaciones: 0 };
  primeraVenta(ventas, contPrimera);

  const contTotal = { operaciones: 0 };
  totalVendidoContado(ventas, contTotal);

  const contMayor = { operaciones: 0 };
  ventaMayorContado(ventas, contMayor);

  const contCiudad = { operaciones: 0 };
  totalPorCiudadContado(ventas, contCiudad);

  tablaOperaciones.push({
    n,
    primeraVenta: contPrimera.operaciones,
    totalVendido: contTotal.operaciones,
    ventaMayor: contMayor.operaciones,
    totalPorCiudad: contCiudad.operaciones,
  });
}

console.log("=== MEDICIÓN DE OPERACIONES (MINIRRETO 5) ===");
console.table(tablaOperaciones);
