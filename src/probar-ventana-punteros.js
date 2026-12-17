const { catalogo, ventasDiarias } = require("./catalogo");
const {
  mejorSemanaBruta,
  mejorSemana,
  parMasCercano,
} = require("./analitica");

function medirMs(fn) {
  const t0 = process.hrtime.bigint();
  const res = fn();
  const t1 = process.hrtime.bigint();
  return { res, ms: Number(t1 - t0) / 1e6 };
}

console.log("=== MEJOR SEMANA DE SEPTIEMBRE (k = 7) ===");
const sepBruta = mejorSemanaBruta(ventasDiarias, 7);
const sepVentana = mejorSemana(ventasDiarias, 7);
console.log("Fuerza bruta:", sepBruta);
console.log("Ventana:     ", sepVentana);
console.log(
  "¿Coinciden?:",
  sepBruta.total === sepVentana.total &&
    sepBruta.diaInicio === sepVentana.diaInicio
    ? "OK"
    : "DIFERENTE"
);
console.log("Caso borde k > días:", mejorSemana(ventasDiarias, 50));

console.log("\n=== COMPARATIVA CON 100.000 DÍAS ALEATORIOS ===");
const dias100k = Array.from(
  { length: 100000 },
  () => Math.floor(Math.random() * 500) + 250
);

for (const k of [7, 365]) {
  const mBruta = medirMs(() => mejorSemanaBruta(dias100k, k));
  const mVentana = medirMs(() => mejorSemana(dias100k, k));
  const ok =
    mBruta.res.total === mVentana.res.total &&
    mBruta.res.diaInicio === mVentana.res.diaInicio;
  console.log(
    `k=${k} -> Coinciden: ${ok ? "OK" : "DIFERENTE"} | Bruta: ${mBruta.ms.toFixed(3)} ms | Ventana: ${mVentana.ms.toFixed(3)} ms`
  );
}

console.log("\n=== PAR MÁS CERCANO AL PRESUPUESTO (DOS PUNTEROS) ===");
for (const presupuesto of [100000, 140000, 40000]) {
  const par = parMasCercano(catalogo, presupuesto);
  if (par) {
    const suma = par[0].precio + par[1].precio;
    console.log(
      `Presupuesto $${presupuesto.toLocaleString("es-CO")}: ${par[0].producto} ($${par[0].precio.toLocaleString("es-CO")}) + ${par[1].producto} ($${par[1].precio.toLocaleString("es-CO")}) = $${suma.toLocaleString("es-CO")}`
    );
  } else {
    console.log(
      `Presupuesto $${presupuesto.toLocaleString("es-CO")}: null (presupuesto insuficiente)`
    );
  }
}
