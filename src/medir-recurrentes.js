const { ventas: ventasDia1 } = require("./datos");
const { generarVentas } = require("./generador");
const { clientesRecurrentes } = require("./analitica");

console.log("=== VERIFICACIÓN DÍA 1 (MINIRRETO 6) ===");
console.log("Clientes recurrentes (12 ventas):", clientesRecurrentes(ventasDia1));

console.log("\n=== MEDICIÓN DE TIEMPOS clientesRecurrentes O(n²) ===");
const tamanios = [1000, 2000, 4000, 8000, 16000];
const resumen = [];

for (const n of tamanios) {
  const muestra = generarVentas(n);
  const etiqueta = `clientesRecurrentes (n=${n})`;
  const inicio = process.hrtime.bigint();
  console.time(etiqueta);
  const resultado = clientesRecurrentes(muestra);
  console.timeEnd(etiqueta);
  const fin = process.hrtime.bigint();
  const ms = Number(fin - inicio) / 1e6;

  resumen.push({
    n,
    recurrentesEncontrados: resultado.length,
    tiempoMs: Number(ms.toFixed(2)),
  });
}

console.log("\nResumen de tiempos:");
console.table(resumen);
