const { ventas: ventasDia1 } = require("./datos");
const { catalogo, ventasDiarias } = require("./catalogo");
const { generarVentas } = require("./generador");
const {
  totalVendido,
  unidadesVendidas,
  ventaMayor,
  ticketPromedio,
  totalPorCiudad,
  totalCiudadUnaPasada,
  unidadesPorProducto,
  topProductosPorValor,
  ventasDelDia,
  clientesRecurrentesSet,
  productoEstrellaPorCiudad,
  primerClienteUnico,
  comboRegalo,
  mejorSemana,
  parMasCercano,
} = require("./analitica");

function pesos(valor) {
  return `$${Math.round(valor).toLocaleString("es-CO")}`;
}

function mostrarResumenDia(ventas, fecha) {
  const ventasDia = ventasDelDia(ventas, fecha);

  console.log(`\nResumen del día ${fecha}`);

  if (ventasDia.length === 0) {
    console.log("  No hay ventas registradas para este día.");
    console.log("  Total vendido:     $0");
    console.log("  Unidades vendidas: 0");
    console.log("  Ticket promedio:   $0");
    return;
  }

  console.log("  Ventas registradas:", ventasDia.length.toLocaleString("es-CO"));
  console.log("  Total vendido:    ", pesos(totalVendido(ventasDia)));
  console.log("  Unidades vendidas:", unidadesVendidas(ventasDia).toLocaleString("es-CO"));
  console.log("  Ticket promedio:  ", pesos(ticketPromedio(ventasDia)));
}

const argumentoN = process.argv[2];
let ventas = ventasDia1;
let origenDatos = "Muestra real Día 1 (12 ventas)";

if (argumentoN !== undefined) {
  const n = Number(argumentoN);
  if (!Number.isInteger(n) || n <= 0) {
    console.error("Uso: node src/reporte.js [cantidad_ventas_entero_positivo]");
    process.exit(1);
  }
  ventas = generarVentas(n);
  origenDatos = `Datos generados (${n.toLocaleString("es-CO")} ventas)`;
}

const inicioEjecucion = process.hrtime.bigint();

const totalGeneral = totalVendido(ventas);
const totalUnids = unidadesVendidas(ventas);
const promedio = ticketPromedio(ventas);
const mayorVenta = ventaMayor(ventas);
const porCiudad = totalPorCiudad(ventas);
const totalMedellin = totalCiudadUnaPasada(ventas, "Medellín");
const porProducto = unidadesPorProducto(ventas);
const top3 = topProductosPorValor(ventas, 3);
const recurrentes = clientesRecurrentesSet(ventas);
const estrellas = productoEstrellaPorCiudad(ventas);
const clienteCupon = primerClienteUnico(ventas);
const combo87k = comboRegalo(catalogo, 87000);
const comboCorp100k = parMasCercano(catalogo, 100000);
const racha = mejorSemana(ventasDiarias, 7);

const finEjecucion = process.hrtime.bigint();
const duracionMs = Number(finEjecucion - inicioEjecucion) / 1e6;

console.log("===================================================================");
console.log("            MOTOR DE ANALÍTICA — CAFÉ ORIGEN v1.0");
console.log(`            Fuente: ${origenDatos}`);
console.log("===================================================================");

console.log("\n1. RESUMEN GENERAL");
console.log("  Registros analizados:", ventas.length.toLocaleString("es-CO"));
console.log("  Total vendido:       ", pesos(totalGeneral));
console.log("  Unidades vendidas:   ", totalUnids.toLocaleString("es-CO"));
console.log("  Ticket promedio:     ", pesos(promedio));
console.log(
  "  Venta mayor:         ",
  mayorVenta
    ? `ID ${mayorVenta.id} - ${mayorVenta.producto} (${pesos(mayorVenta.cantidad * mayorVenta.precio)})`
    : "Sin ventas"
);
console.log("  Verificación Medellín (una pasada):", pesos(totalMedellin));

console.log("\n2. VENTAS POR CIUDAD");
console.table(
  Object.entries(porCiudad).map(([ciudad, total]) => ({
    ciudad,
    total: pesos(total),
  }))
);

console.log("\n3. UNIDADES POR PRODUCTO");
console.table(
  Object.entries(porProducto).map(([producto, unidades]) => ({
    producto,
    unidades: unidades.toLocaleString("es-CO"),
  }))
);

console.log("\n4. TOP 3 PRODUCTOS POR VALOR");
top3.forEach((producto, indice) => {
  console.log(`  ${indice + 1}. ${producto}`);
});

console.log("\n5. RESUMEN POR FECHA");
mostrarResumenDia(ventas, "2026-09-01");
mostrarResumenDia(ventas, "2026-09-31");

console.log("\n6. CLIENTES RECURRENTES (O(n) con Set)");
console.log(
  "  Total de clientes recurrentes:",
  recurrentes.length.toLocaleString("es-CO")
);
if (recurrentes.length <= 15) {
  console.log("  Códigos:", recurrentes.join(", ") || "Ninguno");
} else {
  console.log(
    "  Muestra (primeros 10):",
    `${recurrentes.slice(0, 10).join(", ")} ...`
  );
}

console.log("\n7. PRODUCTO ESTRELLA POR CIUDAD (O(n) con Map)");
console.table(estrellas);

console.log("\n8. RECOMENDACIONES COMERCIALES");
console.log(
  "  Combo tarjeta regalo ($87.000):",
  combo87k
    ? `${combo87k[0].producto} (${pesos(combo87k[0].precio)}) + ${combo87k[1].producto} (${pesos(combo87k[1].precio)})`
    : "Sin combinación disponible"
);
console.log(
  "  Combo corporativo (presupuesto $100.000):",
  comboCorp100k
    ? `${comboCorp100k[0].producto} (${pesos(comboCorp100k[0].precio)}) + ${comboCorp100k[1].producto} (${pesos(comboCorp100k[1].precio)}) = ${pesos(comboCorp100k[0].precio + comboCorp100k[1].precio)}`
    : "Sin combinación disponible"
);
console.log(
  "  Primer cliente único (cupón de regreso):",
  clienteCupon || "Ninguno encontrado"
);

console.log("\n9. MEJOR SEMANA DE VENTAS (Septiembre — Ventana deslizante O(n))");
if (racha) {
  console.log(
    `  Inicia el día ${racha.diaInicio} (días ${racha.diaInicio} al ${racha.diaInicio + 6}) con un total de ${pesos(racha.total * 1000)}`
  );
}

console.log("\n===================================================================");
console.log(`  Tiempo de cálculo del motor v1.0: ${duracionMs.toFixed(2)} ms`);
console.log("===================================================================");
