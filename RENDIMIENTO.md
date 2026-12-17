# Informe de Rendimiento — Motor de Analítica Café Origen (v0.2)

Este documento técnico presenta el análisis de complejidad temporal y espacial de todas las funciones del motor de analítica de **Café Origen**, respaldado por mediciones reales en Node.js (`v22.22.1`) con el generador de datos sintéticos (`src/generador.js`), proyecciones a `1.000.000` de ventas, evaluación de riesgos y plan de optimización.

---

## 1. Clasificación de funciones del motor (medición con `n = 10.000` ventas)

> Notación: $n$ = número total de ventas, $c$ = número de ciudades distintas, $p$ = número de productos distintos.

| Función | Qué hace | Complejidad temporal | Complejidad espacial | Justificación basada en el código | Medición con `n = 10.000` |
| :--- | :--- | :---: | :---: | :--- | :--- |
| `valorVenta` | Calcula `cantidad * precio` de una venta | $O(1)$ | $O(1)$ | Una sola multiplicación aritmética sin ciclos ni estructuras auxiliares. | `0.011 ms` (1 op) |
| `primeraVenta` | Devuelve el primer registro del arreglo | $O(1)$ | $O(1)$ | Acceso directo por índice `ventas[0]` sin recorridos ni copias. | `0.028 ms` (1 op) |
| `totalVendido` | Suma el dinero total de ventas válidas (`for...of`) | $O(n)$ | $O(1)$ | Un único ciclo `for...of` sobre `ventas` con un acumulador escalar `total`. | `0.951 ms` (20.000 ops) |
| `unidadesVendidas` | Suma total de unidades de ventas válidas (`for...of`) | $O(n)$ | $O(1)$ | Un único ciclo `for...of` acumulando `venta.cantidad` en una variable numérica. | `0.412 ms` |
| `ventaMayor` | Encuentra el objeto de la venta de mayor valor | $O(n)$ | $O(1)$ | Un ciclo `for...of` que mantiene solo una referencia `mayor` y compara con `valorVenta`. | `0.453 ms` (30.000 ops) |
| `ticketPromedio` | Calcula el valor promedio por venta válida | $O(n)$ | $O(1)$ | Un ciclo `for...of` con dos variables escalares (`total` y `cantidadVentas`) y una división final. | `0.523 ms` |
| `ventasPorCiudad` | Total vendido en una ciudad normalizada (`for...of`) | $O(n)$ | $O(1)$ | Un ciclo `for...of` normalizando la ciudad de cada registro y acumulando en un escalar. | `1.107 ms` |
| `totalVendidoM` | Total vendido usando `filter` + `map` + `reduce` | $O(n)$ | $O(n)$ | Tres recorridos lineales ($O(3n) = O(n)$) y dos arreglos intermedios de hasta $n$ elementos. | `0.962 ms` |
| `unidadesVendidasM` | Unidades vendidas usando `filter` + `map` + `reduce` | $O(n)$ | $O(n)$ | Tres pasadas lineales sobre los datos; `filter` y `map` asignan arreglos intermedios $O(n)$. | `0.714 ms` |
| `ventasPorCiudadM` | Total de una ciudad usando `filter` + `map` + `reduce` | $O(n)$ | $O(n)$ | Tres pasadas lineales; en el peor caso (todas las ventas en esa ciudad) crea arreglos de tamaño $n$. | `1.082 ms` |
| `totalPorCiudad` | Agrupa el dinero vendido por ciudad normalizada | $O(n)$ | $O(n)$ ($O(c)$ en salida) | `filter` crea un arreglo intermedio $O(n)$ y `reduce` recorre una vez insertando en diccionario de $c$ claves. | `1.532 ms` (20.000 ops) |
| `unidadesPorProducto` | Agrupa unidades vendidas por producto | $O(n)$ | $O(n)$ ($O(p)$ en salida) | `filter` crea un arreglo intermedio $O(n)$ y `reduce` acumula en un diccionario de $p$ productos. | `0.836 ms` |
| `topProductosPorValor` | Devuelve los `k` productos con mayor ingreso | $O(n + p \log p)$ | $O(n + p)$ | Recorre `ventas` ($O(n)$ con `filter` + `reduce`), convierte $p$ claves con `Object.entries`, ordena con `sort` ($O(p \log p)$) y corta con `slice(0, k)`. Como $p \ll n$, domina $O(n)$. | `1.087 ms` |
| `ventasDelDia` | Filtra ventas válidas de una fecha específica | $O(n)$ | $O(n)$ | Un recorrido con `filter`; en el peor caso devuelve un arreglo de tamaño proporcional a $n$. | `0.311 ms` |
| `totalCiudadCadena` | Total por ciudad con `map` → `filter` → `map` → `reduce` | $O(n)$ | $O(n)$ | Cuatro recorridos completos ($O(4n) = O(n)$) y 3 arreglos intermedios más copias de objetos (`...venta`). | `1.252 ms` |
| `totalCiudadUnaPasada` | Total por ciudad en un solo ciclo sin arreglos intermedios | $O(n)$ | $O(1)$ | Un único `for...of` con un acumulador escalar, sin asignaciones intermedias en memoria. | `0.853 ms` |
| `clientesRecurrentes` | Identifica clientes que compraron más de una vez | $O(n^2)$ (peor caso $O(n^3)$) | $O(n)$ | Dos ciclos anidados `i`/`j` ($\frac{n(n-1)}{2}$ pares) más búsqueda lineal `recurrentes.includes(...)` dentro del ciclo interno. | `319.661 ms` (~50M comparaciones) |

---

## 2. Proyección para `1.000.000` de ventas

Para proyectar de `n = 10.000` a `n = 1.000.000`, el tamaño de entrada crece por un factor de **100**:
- Las funciones **$O(1)$** mantienen su tiempo constante ($\times 1$).
- Las funciones **$O(n)$** escalan linealmente ($\times 100$).
- La función **$O(n^2)$** (`clientesRecurrentes`) escala al menos cuadráticamente ($\times 100^2 = \times 10.000$), y aún más por el crecimiento de `includes`.

| Reporte / Función | Tiempo medido (`10.000`) | Factor estimado (`1.000.000`) | Tiempo proyectado (`1.000.000`) | ¿Cumple < 1 s? |
| :--- | ---: | :---: | ---: | :---: |
| `primeraVenta` | `0.028 ms` | $\times 1$ | `< 0.05 ms` | Sí |
| `totalVendido` | `0.951 ms` | $\times 100$ | `~95 ms` (`0.10 s`) | Sí |
| `unidadesVendidas` | `0.412 ms` | $\times 100$ | `~41 ms` (`0.04 s`) | Sí |
| `ventaMayor` | `0.453 ms` | $\times 100$ | `~45 ms` (`0.05 s`) | Sí |
| `ticketPromedio` | `0.523 ms` | $\times 100$ | `~52 ms` (`0.05 s`) | Sí |
| `totalCiudadUnaPasada` | `0.853 ms` | $\times 100$ | `~85 ms` (`0.09 s`) | Sí |
| `totalCiudadCadena` | `1.252 ms` | $\times 100$ | `~125 ms` (`0.13 s`) + alta presión GC | Sí (con alto uso de RAM) |
| `totalPorCiudad` | `1.532 ms` | $\times 100$ | `~153 ms` (`0.15 s`) | Sí |
| `unidadesPorProducto` | `0.836 ms` | $\times 100$ | `~84 ms` (`0.08 s`) | Sí |
| `topProductosPorValor` | `1.087 ms` | $\times 100$ | `~109 ms` (`0.11 s`) | Sí |
| `ventasDelDia` | `0.311 ms` | $\times 100$ | `~31 ms` (`0.03 s`) | Sí |
| **`clientesRecurrentes`** | **`319.661 ms`** | **$\times 10.000$ (mínimo)** | **`~3.197 s` (~53.3 min) a `~72.6 min`*** | **NO (crítico)** |

*\*Nota: Con la medición real de `n = 100.000` (`43.58 s`), la proyección cuadrática $\times 100$ eleva la estimación para `1.000.000` a `~72.6 minutos` debido al costo lineal acumulado de `recurrentes.includes()`.*

---

## 3. Riesgos (de mayor a menor prioridad)

Criterio de ordenamiento: impacto combinado del **orden de crecimiento temporal** (qué tan rápido se vuelve inutilizable al crecer $n$) y la **presión sobre la memoria RAM** en un servidor con recursos limitados.

1. **Riesgo CRÍTICO — `clientesRecurrentes` ($O(n^2)$ / peor caso $O(n^3)$ en tiempo, $O(n)$ en espacio)**:
   - Es el único cuello de botella no lineal del motor. Con `100.000` ventas tarda `43.58 segundos`, incumpliendo el SLA del marketplace (< 1 segundo) por más de 40 veces, y con `1.000.000` bloquearía el proceso más de una hora.
2. **Riesgo MEDIO — `totalCiudadCadena` y versiones encadenadas (`totalVendidoM`, `unidadesVendidasM`, `ventasPorCiudadM`) ($O(n)$ tiempo, $O(n)$ espacio)**:
   - Aunque son lineales en tiempo, crean entre 2 y 3 arreglos intermedios por ejecución (y clones completos de objetos en `totalCiudadCadena`). Con cientos de miles de ventas bajo tráfico concurrente pueden provocar picos de memoria y pausas del *garbage collector*.
3. **Riesgo BAJO — `totalPorCiudad`, `unidadesPorProducto`, `topProductosPorValor` y `ventasDelDia` ($O(n)$ tiempo, $O(n)$ espacio por `filter`)**:
   - Su crecimiento temporal es estable y responden en ~100–150 ms incluso con un millón de registros. Como mejora menor de memoria, se podría evitar el `.filter()` previo para reducir su espacio auxiliar a $O(c)$ o $O(p)$.
4. **Riesgo MÍNIMO — Indicadores de una pasada con `for...of` (`totalVendido`, `unidadesVendidas`, `ventaMayor`, `ticketPromedio`, `ventasPorCiudad`, `totalCiudadUnaPasada`) y funciones $O(1)$ (`valorVenta`, `primeraVenta`)**:
   - Tiempo lineal o constante y memoria adicional $O(1)$. Están listos para escalar sin cambios.

---

## 4. Plan de optimización (función de mayor riesgo: `clientesRecurrentes`)

### ¿Qué trabajo se repite innecesariamente?

1. **Comparaciones cuadráticas de pares**: Para comprobar si `ventas[i].cliente` aparece otra vez, el algoritmo recorre todo el resto del arreglo con un segundo ciclo `j = i + 1 ... n - 1`, repitiendo búsquedas sobre clientes que ya fueron procesados.
2. **Verificación lineal de duplicados en el resultado**: Cada vez que encuentra una coincidencia, ejecuta `recurrentes.includes(cliente)`, recorriendo el arreglo de resultados desde el principio para saber si ya fue agregado.

### ¿Qué información se podría guardar para no buscarla de nuevo?

En lugar de volver a recorrer el historial para cada venta, podemos **recordar los clientes ya vistos durante un único recorrido** usando una estructura de acceso en tiempo constante $O(1)$ promedio:

- **Opción A (dos `Set`)**: Mantener un conjunto `vistos` y un conjunto `recurrentes`. Por cada venta:
  - Si el cliente ya está en `vistos`, agregarlo a `recurrentes` (`O(1)` promedio, además evita duplicados automáticamente sin `includes`).
  - Si no está en `vistos`, agregarlo a `vistos`.
- **Opción B (`Map` de conteos)**: Guardar un mapa `cliente -> cantidadDeCompras` en un solo recorrido y luego extraer los clientes con conteo `> 1`. Esto además permite reutilizar el conteo exacto de compras por cliente.

Con cualquiera de las dos estrategias se intercambia memoria adicional $O(n)$ por una reducción drástica de tiempo: de **$O(n^2)$ / $O(n^3)$** a **$O(n)$**, permitiendo procesar `100.000` ventas en **menos de un segundo**.
