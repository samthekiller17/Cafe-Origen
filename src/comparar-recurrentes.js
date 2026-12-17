const { ventas: ventasDia1 } = require("./datos");
const { generarVentas } = require("./generador");
const {
  clientesRecurrentes,
  clientesRecurrentesSet,
  clientesRecurrentesMap,
} = require("./analitica");

function arreglosIgualesOrdenados(a, b) {
  if (a.length !== b.length) return false;
  const ordA = [...a].sort();
  const ordB = [...b].sort();
  for (let i = 0; i < ordA.length; i++) {
    if (ordA[i] !== ordB[i]) return false;
  }
  return true;
}

function medirMs(fn) {
  const t0 = process.hrtime.bigint();
  const res = fn();
  const t1 = process.hrtime.bigint();
  return { res, ms: Number(t1 - t0) / 1e6 };
}

console.log("=== VERIFICACIÓN DE EQUIVALENCIA (MINIRRETO 9) ===");
const orig12 = clientesRecurrentes(ventasDia1);
const set12 = clientesRecurrentesSet(ventasDia1);
const map12 = clientesRecurrentesMap(ventasDia1);
const ok12 =
  arreglosIgualesOrdenados(orig12, set12) &&
  arreglosIgualesOrdenados(orig12, map12);
console.log("Datos Día 1 (12 ventas):", ok12 ? "OK" : "DIFERENTE", "|", [...set12].sort());

const muestra5k = generarVentas(5000);
const orig5k = clientesRecurrentes(muestra5k);
const set5k = clientesRecurrentesSet(muestra5k);
const map5k = clientesRecurrentesMap(muestra5k);
const ok5k =
  arreglosIgualesOrdenados(orig5k, set5k) &&
  arreglosIgualesOrdenados(orig5k, map5k);
console.log(
  `Muestra 5.000 ventas:     ${ok5k ? "OK" : "DIFERENTE"} | Recurrentes: ${set5k.length}`
);

console.log("\n=== COMPARATIVA DE TIEMPOS (original vs Set vs Map) ===");
const tamanios = [1000, 10000, 100000];
const tabla = [];

for (const n of tamanios) {
  const muestra = generarVentas(n);

  let tiempoOriginal = "Omitido (>40s, medido: 43.58s)";
  if (n <= 10000) {
    console.time(`original (n=${n})`);
    const mOrig = medirMs(() => clientesRecurrentes(muestra));
    console.timeEnd(`original (n=${n})`);
    tiempoOriginal = `${mOrig.ms.toFixed(2)} ms`;
  }

  console.time(`Set (n=${n})`);
  const mSet = medirMs(() => clientesRecurrentesSet(muestra));
  console.timeEnd(`Set (n=${n})`);

  console.time(`Map (n=${n})`);
  const mMap = medirMs(() => clientesRecurrentesMap(muestra));
  console.timeEnd(`Map (n=${n})`);

  tabla.push({
    n,
    recurrentes: mSet.res.length,
    original_O_n2: tiempoOriginal,
    set_O_n: `${mSet.ms.toFixed(2)} ms`,
    map_O_n: `${mMap.ms.toFixed(2)} ms`,
  });
}

console.log("\nResumen comparativo:");
console.table(tabla);
