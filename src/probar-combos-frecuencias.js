const { ventas } = require("./datos");
const { catalogo } = require("./catalogo");
const {
  comboRegaloBruto,
  comboRegalo,
  productoEstrellaPorCiudad,
  primerClienteUnico,
} = require("./analitica");

console.log("=== PRUEBAS COMBO REGALO (MINIRRETO 10) ===");
for (const valor of [87000, 61000, 50000]) {
  const bruto = comboRegaloBruto(catalogo, valor);
  const opt = comboRegalo(catalogo, valor);
  const formato = (par) =>
    par
      ? `${par[0].producto} ($${par[0].precio.toLocaleString("es-CO")}) + ${par[1].producto} ($${par[1].precio.toLocaleString("es-CO")})`
      : "null (sin combinación)";
  console.log(`Valor $${valor.toLocaleString("es-CO")}:`);
  console.log("  Bruto:     ", formato(bruto));
  console.log("  Optimizado:", formato(opt));
}

console.log("\n=== PRODUCTO ESTRELLA POR CIUDAD (DÍA 1) ===");
console.table(productoEstrellaPorCiudad(ventas));

console.log("\n=== PRIMER CLIENTE ÚNICO ===");
console.log("Datos Día 1:", primerClienteUnico(ventas));
console.log("Arreglo vacío:", primerClienteUnico([]));
