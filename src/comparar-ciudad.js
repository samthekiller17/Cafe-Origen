const { generarVentas } = require("./generador");
const {
  totalCiudadCadena,
  totalCiudadUnaPasada,
} = require("./analitica");

const ventas10k = generarVentas(10000);
const ciudadObjetivo = "Medellín";

const t1 = process.hrtime.bigint();
const resCadena = totalCiudadCadena(ventas10k, ciudadObjetivo);
const t2 = process.hrtime.bigint();
const resUnaPasada = totalCiudadUnaPasada(ventas10k, ciudadObjetivo);
const t3 = process.hrtime.bigint();

const msCadena = Number(t2 - t1) / 1e6;
const msUnaPasada = Number(t3 - t2) / 1e6;

console.log("=== COMPARACIÓN totalCiudad (10.000 ventas) ===");
console.log("Ciudad:", ciudadObjetivo);
console.log("totalCiudadCadena:   ", resCadena, `(${msCadena.toFixed(3)} ms)`);
console.log("totalCiudadUnaPasada:", resUnaPasada, `(${msUnaPasada.toFixed(3)} ms)`);
console.log("¿Coinciden exactamente?:", resCadena === resUnaPasada ? "OK" : "DIFERENTE");
