/**
 * Motor de analítica de Café Origen v0.1 (Plantilla Base)
 *
 * Instrucciones:
 * - Implementa el cuerpo de cada función siguiendo su descripción.
 * - Apóyate en los archivos de la carpeta `patrones/` para ver ejemplos de cada técnica.
 * - Recuerda NO modificar (mutar) el arreglo `ventas` original.
 */

/**
 * Calcula el valor total de una venta individual (cantidad * precio).
 * @param {Object} venta - Objeto que representa una venta.
 * @returns {number} Valor monetario de la venta.
 */
function valorVenta(venta) {
  // Tu código aquí
  return venta.cantidad * venta.precio;
}

function normalizarCiudad(ciudad) {
  return ciudad.trim().toLowerCase();
}

// ============================================================================
// MINIRRETO 2: Indicadores básicos con ciclos manuales (for ... of)
// Requisito: Resolver usando un ciclo `for ... of` (sin .reduce, .filter, .map)
// Guía recomendada: patrones/01-contadores-y-acumuladores.js y 02-extremos-maximo-minimo.js
// ============================================================================

/**
 * Suma el valor total (cantidad * precio) de todas las ventas válidas (cantidad > 0).
 * Patrón sugerido: Acumulador con filtro manual.
 * @param {Array} ventas - Arreglo de objetos de ventas.
 * @returns {number} Dinero total vendido.
 */
function totalVendido(ventas) {
  // Tu código aquí
  let total = 0;

  for (const venta of ventas) {
    if (venta.cantidad > 0) {
      total += valorVenta(venta);
    }
  }

  return total;
}

function unidadesVendidas(ventas) {
  let total = 0;

  for (const venta of ventas) {
    if (venta.cantidad > 0) {
      total += venta.cantidad;
    }
  }

  return total;
}

function ventaMayor(ventas) {
  let mayor = null;

  for (const venta of ventas) {
    if (
      venta.cantidad > 0 &&
      (mayor === null || valorVenta(venta) > valorVenta(mayor))
    ) {
      mayor = venta;
    }
  }

  return mayor;
}

function ticketPromedio(ventas) {
  let total = 0;
  let cantidadVentas = 0;

  for (const venta of ventas) {
    if (venta.cantidad > 0) {
      total += valorVenta(venta);
      cantidadVentas += 1;
    }
  }

  return cantidadVentas === 0 ? 0 : total / cantidadVentas;
}
function ventasPorCiudad(ventas, ciudad) {
  let total = 0;
  const ciudadBuscada = normalizarCiudad(ciudad);

  for (const venta of ventas) {
    if (
      venta.cantidad > 0 &&
      normalizarCiudad(venta.ciudad) === ciudadBuscada
    ) {
      total += valorVenta(venta);
    }
  }

  return total;
}

function totalVendidoM(ventas) {
  return ventas
    .filter((venta) => venta.cantidad > 0)
    .map((venta) => valorVenta(venta))
    .reduce((total, valor) => total + valor, 0);
}

function unidadesVendidasM(ventas) {
  return ventas
    .filter((venta) => venta.cantidad > 0)
    .map((venta) => venta.cantidad)
    .reduce((total, cantidad) => total + cantidad, 0);
}

function ventasPorCiudadM(ventas, ciudad) {
  const ciudadBuscada = normalizarCiudad(ciudad);

  return ventas
    .filter(
      (venta) =>
        venta.cantidad > 0 &&
        normalizarCiudad(venta.ciudad) === ciudadBuscada
    )
    .map((venta) => valorVenta(venta))
    .reduce((total, valor) => total + valor, 0);
}

/**
 * Suma todas las unidades vendidas en las órdenes válidas (cantidad > 0).
 * Patrón sugerido: Acumulador.
 * @param {Array} ventas - Arreglo de objetos de ventas.
 * @returns {number} Total de unidades vendidas.
 */
function totalUnidades(ventas) {
  // Tu código aquí
  let total = 0;

  for (const venta of ventas) {
    if (venta.cantidad > 0) {
      total += venta.cantidad;
    }
  }

  return total;
}

/**
 * Devuelve el objeto completo de la venta con mayor valor total (cantidad * precio).
 * Patrón sugerido: Búsqueda de extremo (máximo).
 * @param {Array} ventas - Arreglo de objetos de ventas.
 * @returns {Object|null} El objeto de la venta más alta.
 */
function ventaMayorValor(ventas) {
  // Tu código aquí
  let mayorVenta = null;

  for (const venta of ventas) {
    if (
      venta.cantidad > 0 &&
      (mayorVenta === null || valorVenta(venta) > valorVenta(mayorVenta))
    ) {
      mayorVenta = venta;
    }
  }

  return mayorVenta;
}

/**
 * Devuelve un nuevo arreglo con las ventas válidas de una ciudad específica,
 * sin importar diferencias de mayúsculas/minúsculas (ej. "Medellín" vs "medellín").
 * Patrón sugerido: Filtro manual con normalización de texto (.trim().toLowerCase()).
 * @param {Array} ventas - Arreglo de objetos de ventas.
 * @param {string} ciudad - Nombre de la ciudad a buscar.
 * @returns {Array} Nuevo arreglo con las ventas de esa ciudad.
 */
function ventasDeCiudad(ventas, ciudad) {
  // Tu código aquí
  const resultado = [];
  const ciudadBuscada = ciudad.trim().toLowerCase();

  for (const venta of ventas) {
    const ciudadVenta = venta.ciudad.trim().toLowerCase();

    if (venta.cantidad > 0 && ciudadVenta === ciudadBuscada) {
      resultado.push(venta);
    }
  }

  return resultado;
}

/**
 * Calcula el promedio de dinero por venta, dividiendo el total vendido
 * únicamente entre la cantidad de ventas válidas (cantidad > 0).
 * Patrón sugerido: Acumulador + Contador combinados.
 * @param {Array} ventas - Arreglo de objetos de ventas.
 * @returns {number} Promedio por venta válida.
 */
function promedioPorVenta(ventas) {
  // Tu código aquí
  let total = 0;
  let cantidadVentas = 0;

  for (const venta of ventas) {
    if (venta.cantidad > 0) {
      total += valorVenta(venta);
      cantidadVentas++;
    }
  }

  return cantidadVentas === 0 ? 0 : total / cantidadVentas;
}

// ============================================================================
// MINIRRETO 3: Métodos de arreglo (.filter, .map, .reduce, .sort) y Top K
// Requisito: Resolver usando métodos de arreglos sin mutar el arreglo original.
// Guía recomendada: patrones/03-filter-map-reduce.js, 04-objetos-como-diccionarios.js
//                   y 05-ordenar-inmutable-y-top-k.js
// ============================================================================

/**
 * Devuelve un nuevo arreglo únicamente con las ventas cuya cantidad sea mayor a 0.
 * Método sugerido: .filter()
 * @param {Array} ventas - Arreglo de objetos de ventas.
 * @returns {Array} Ventas con cantidad > 0.
 */
function ventasValidas(ventas) {
  // Tu código aquí
  return ventas.filter((venta) => venta.cantidad > 0);
}

/**
 * Transforma cada venta válida en un objeto resumido con la estructura:
 * { id, producto, ciudad, total } donde `ciudad` esté normalizada en minúsculas.
 * Método sugerido: .filter() seguido de .map()
 * @param {Array} ventas - Arreglo de objetos de ventas.
 * @returns {Array} Arreglo de objetos resumidos.
 */
function resumenVentas(ventas) {
  // Tu código aquí
  return ventas
    .filter((venta) => venta.cantidad > 0)
    .map((venta) => ({
      id: venta.id,
      producto: venta.producto,
      ciudad: venta.ciudad.trim().toLowerCase(),
      total: valorVenta(venta),
    }));
}

/**
 * Agrupa y suma el valor total vendido por cada ciudad normalizada en minúsculas.
 * Ejemplo de salida: { medellín: 356000, bogotá: 276000, ... }
 * Patrón sugerido: Objeto como diccionario con .reduce()
 * @param {Array} ventas - Arreglo de objetos de ventas.
 * @returns {Object} Diccionario { [ciudadNormalizada]: totalVendido }.
 */
function totalPorCiudad(ventas) {
  // Tu código aquí
  return ventas
    .filter((venta) => venta.cantidad > 0)
    .reduce((totales, venta) => {
      const ciudad = normalizarCiudad(venta.ciudad);

      totales[ciudad] = (totales[ciudad] || 0) + valorVenta(venta);

      return totales;
    }, {});
}

/**
 * Agrupa y suma el total de unidades vendidas por cada producto.
 * Ejemplo de salida: { "Origen Huila 500 g": 7, "Origen Nariño 250 g": 6, ... }
 * Patrón sugerido: Objeto como diccionario con .reduce()
 * @param {Array} ventas - Arreglo de objetos de ventas.
 * @returns {Object} Diccionario { [producto]: totalUnidades }.
 */
function unidadesPorProducto(ventas) {
  // Tu código aquí
  return ventas
    .filter((venta) => venta.cantidad > 0)
    .reduce((totales, venta) => {
      totales[venta.producto] = (totales[venta.producto] || 0) + venta.cantidad;

      return totales;
    }, {});
}

/**
 * Devuelve un arreglo con los nombres de los `k` productos que más dinero generaron,
 * ordenados de mayor a menor valor vendido.
 * Ejemplo con k = 3: [ "Origen Huila 500 g", "Origen Sierra 500 g", "Prensa francesa" ]
 * Patrón sugerido: Diccionario con .reduce() -> Object.entries() -> .sort() -> .slice(0, k) -> .map()
 * @param {Array} ventas - Arreglo de objetos de ventas.
 * @param {number} k - Cantidad de productos a incluir en el ranking.
 * @returns {Array<string>} Nombres de los k productos con mayor valor vendido.
 */
function topProductosPorValor(ventas, k) {

  // Tu código aquí
  const totales = ventas
    .filter((venta) => venta.cantidad > 0)
    .reduce((resultado, venta) => {
      resultado[venta.producto] =
        (resultado[venta.producto] || 0) + valorVenta(venta);

      return resultado;
    }, {});

  return Object.entries(totales)
    .sort((a, b) => b[1] - a[1])
    .slice(0, k)
    .map(([producto]) => producto);
}

function ventasDelDia(ventas, fecha) {
  return ventas.filter(
    (venta) => venta.fecha === fecha && venta.cantidad > 0
  );
}

// ============================================================================
// MINIRRETO 5: Función O(1) y versiones instrumentadas con contador
// ============================================================================

function primeraVenta(ventas, contador) {
  if (contador) contador.operaciones++;
  return ventas.length > 0 ? ventas[0] : null;
}

function totalVendidoContado(ventas, contador) {
  let total = 0;

  for (const venta of ventas) {
    if (contador) contador.operaciones++; // visita al elemento
    if (contador) contador.operaciones++; // comparación cantidad > 0
    if (venta.cantidad > 0) {
      total += valorVenta(venta);
    }
  }

  return total;
}

function ventaMayorContado(ventas, contador) {
  let mayor = null;

  for (const venta of ventas) {
    if (contador) contador.operaciones++; // visita al elemento
    if (contador) contador.operaciones++; // comparación cantidad > 0
    if (venta.cantidad > 0) {
      if (contador) contador.operaciones++; // comparación con mayor actual
      if (mayor === null || valorVenta(venta) > valorVenta(mayor)) {
        mayor = venta;
      }
    }
  }

  return mayor;
}

function totalPorCiudadContado(ventas, contador) {
  const totales = {};

  for (const venta of ventas) {
    if (contador) contador.operaciones++; // visita al elemento
    if (contador) contador.operaciones++; // comparación cantidad > 0
    if (venta.cantidad > 0) {
      const ciudad = normalizarCiudad(venta.ciudad);
      totales[ciudad] = (totales[ciudad] || 0) + valorVenta(venta);
    }
  }

  return totales;
}

// ============================================================================
// MINIRRETO 6: Clientes recurrentes (versión original O(n²) con ciclos anidados)
// ============================================================================

function clientesRecurrentes(ventas) {
  const recurrentes = [];
  for (let i = 0; i < ventas.length; i++) {
    for (let j = i + 1; j < ventas.length; j++) {
      if (
        ventas[i].cliente === ventas[j].cliente &&
        !recurrentes.includes(ventas[i].cliente)
      ) {
        recurrentes.push(ventas[i].cliente);
      }
    }
  }
  return recurrentes;
}

// ============================================================================
// MINIRRETO 7: Cadena de métodos vs. recorrido único (tiempo y espacio)
// ============================================================================

function totalCiudadCadena(ventas, ciudad) {
  const ciudadBuscada = normalizarCiudad(ciudad);

  return ventas
    .map((venta) => ({
      ...venta,
      ciudad: normalizarCiudad(venta.ciudad),
    }))
    .filter(
      (venta) => venta.cantidad > 0 && venta.ciudad === ciudadBuscada
    )
    .map((venta) => valorVenta(venta))
    .reduce((total, valor) => total + valor, 0);
}

function totalCiudadUnaPasada(ventas, ciudad) {
  const ciudadBuscada = normalizarCiudad(ciudad);
  let total = 0;

  for (const venta of ventas) {
    if (
      venta.cantidad > 0 &&
      normalizarCiudad(venta.ciudad) === ciudadBuscada
    ) {
      total += valorVenta(venta);
    }
  }

  return total;
}

// ============================================================================
// MINIRRETO 9: Clientes recurrentes en tiempo lineal O(n) con Set y Map
// ============================================================================

function clientesRecurrentesSet(ventas) {
  const vistos = new Set();
  const recurrentes = new Set();

  for (const venta of ventas) {
    if (vistos.has(venta.cliente)) {
      recurrentes.add(venta.cliente);
    } else {
      vistos.add(venta.cliente);
    }
  }

  return [...recurrentes];
}

function comprasPorCliente(ventas) {
  const conteo = new Map();

  for (const venta of ventas) {
    conteo.set(venta.cliente, (conteo.get(venta.cliente) || 0) + 1);
  }

  return conteo;
}

function clientesRecurrentesMap(ventas) {
  const conteo = comprasPorCliente(ventas);
  const recurrentes = [];

  for (const [cliente, compras] of conteo) {
    if (compras > 1) {
      recurrentes.push(cliente);
    }
  }

  return recurrentes;
}

// ============================================================================
// MINIRRETO 10: Combos de regalo (complementos) y frecuencias con Map
// ============================================================================

function comboRegaloBruto(catalogo, valor) {
  for (let i = 0; i < catalogo.length; i++) {
    for (let j = i + 1; j < catalogo.length; j++) {
      if (catalogo[i].precio + catalogo[j].precio === valor) {
        return [catalogo[i], catalogo[j]];
      }
    }
  }
  return null;
}

function comboRegalo(catalogo, valor) {
  const vistosPorPrecio = new Map();

  for (const item of catalogo) {
    const complemento = valor - item.precio;
    if (vistosPorPrecio.has(complemento)) {
      return [vistosPorPrecio.get(complemento), item];
    }
    if (!vistosPorPrecio.has(item.precio)) {
      vistosPorPrecio.set(item.precio, item);
    }
  }

  return null;
}

function productoEstrellaPorCiudad(ventas) {
  const frecuenciasPorCiudad = new Map();

  for (const venta of ventas) {
    if (venta.cantidad <= 0) continue;
    const ciudad = normalizarCiudad(venta.ciudad);

    if (!frecuenciasPorCiudad.has(ciudad)) {
      frecuenciasPorCiudad.set(ciudad, new Map());
    }

    const conteoProductos = frecuenciasPorCiudad.get(ciudad);
    conteoProductos.set(
      venta.producto,
      (conteoProductos.get(venta.producto) || 0) + 1
    );
  }

  const resultado = {};
  for (const [ciudad, conteoProductos] of frecuenciasPorCiudad) {
    let estrella = null;
    let maxApariciones = 0;

    // Regla de desempate: comparación estricta (>), conserva el primer producto
    // que alcanzó la frecuencia máxima en esa ciudad.
    for (const [producto, apariciones] of conteoProductos) {
      if (apariciones > maxApariciones) {
        maxApariciones = apariciones;
        estrella = producto;
      }
    }

    resultado[ciudad] = { producto: estrella, apariciones: maxApariciones };
  }

  return resultado;
}

function primerClienteUnico(ventas) {
  const conteo = new Map();

  for (const venta of ventas) {
    if (venta.cantidad <= 0) continue;
    conteo.set(venta.cliente, (conteo.get(venta.cliente) || 0) + 1);
  }

  for (const venta of ventas) {
    if (venta.cantidad <= 0) continue;
    if (conteo.get(venta.cliente) === 1) {
      return venta.cliente;
    }
  }

  return null;
}

// ============================================================================
// MINIRRETO 11: Ventana deslizante (mejorSemana) y dos punteros (parMasCercano)
// ============================================================================

function mejorSemanaBruta(dias, k) {
  if (!Array.isArray(dias) || k <= 0 || k > dias.length) {
    return null;
  }

  let mejorTotal = -Infinity;
  let mejorIndice = 0;

  for (let i = 0; i <= dias.length - k; i++) {
    let suma = 0;
    for (let j = i; j < i + k; j++) {
      suma += dias[j];
    }
    if (suma > mejorTotal) {
      mejorTotal = suma;
      mejorIndice = i;
    }
  }

  return {
    indiceInicio: mejorIndice,
    diaInicio: mejorIndice + 1,
    total: mejorTotal,
  };
}

function mejorSemana(dias, k) {
  if (!Array.isArray(dias) || k <= 0 || k > dias.length) {
    return null;
  }

  let sumaVentana = 0;
  for (let i = 0; i < k; i++) {
    sumaVentana += dias[i];
  }

  let mejorTotal = sumaVentana;
  let mejorIndice = 0;

  for (let i = k; i < dias.length; i++) {
    sumaVentana = sumaVentana + dias[i] - dias[i - k];
    if (sumaVentana > mejorTotal) {
      mejorTotal = sumaVentana;
      mejorIndice = i - k + 1;
    }
  }

  return {
    indiceInicio: mejorIndice,
    diaInicio: mejorIndice + 1,
    total: mejorTotal,
  };
}

function parMasCercano(precios, presupuesto) {
  if (!Array.isArray(precios) || precios.length < 2) {
    return null;
  }

  const esObjeto = typeof precios[0] === "object" && precios[0] !== null;
  const valorDe = (item) => (esObjeto ? item.precio : item);

  const ordenados = [...precios].sort((a, b) => valorDe(a) - valorDe(b));

  let izquierda = 0;
  let derecha = ordenados.length - 1;
  let mejorSuma = -1;
  let mejorPar = null;

  while (izquierda < derecha) {
    const suma = valorDe(ordenados[izquierda]) + valorDe(ordenados[derecha]);

    if (suma <= presupuesto) {
      if (suma > mejorSuma) {
        mejorSuma = suma;
        mejorPar = [ordenados[izquierda], ordenados[derecha]];
      }
      izquierda++;
    } else {
      derecha--;
    }
  }

  return mejorPar;
}

module.exports = {
  valorVenta,
  totalVendido,
  unidadesVendidas,
  ventaMayor,
  ticketPromedio,
  ventasPorCiudad,
  totalVendidoM,
  unidadesVendidasM,
  ventasPorCiudadM,
  totalPorCiudad,
  unidadesPorProducto,
  topProductosPorValor,
  ventasDelDia,
  primeraVenta,
  totalVendidoContado,
  ventaMayorContado,
  totalPorCiudadContado,
  clientesRecurrentes,
  totalCiudadCadena,
  totalCiudadUnaPasada,
  clientesRecurrentesSet,
  comprasPorCliente,
  clientesRecurrentesMap,
  comboRegaloBruto,
  comboRegalo,
  productoEstrellaPorCiudad,
  primerClienteUnico,
  mejorSemanaBruta,
  mejorSemana,
  parMasCercano,
};
