# Informe de Rendimiento — Motor de Analítica Café Origen (v1.0)

Este documento técnico presenta el análisis de complejidad temporal y espacial de todas las funciones del motor de analítica de **Café Origen**, respaldado por mediciones reales en Node.js (`v22.22.1`) con el generador de datos sintéticos (`src/generador.js`), proyecciones a `1.000.000` de ventas, evaluación de riesgos, plan de optimización y comparativa real **v0.1 vs. v1.0**.

---

## 1. Clasificación de funciones del motor (medición con `n = 10.000` ventas)

> Notación: $n$ = número de ventas (o días en `mejorSemana`), $c$ = ciudades distintas, $p$ = productos distintos en ventas, $m$ = productos en el catálogo, $k$ = tamaño de ventana.

### 1.1 Funciones base y de medición (Día 1 y Día 2)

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
| `ventasPorCiudadM` | Total de una ciudad usando `filter` + `map` + `reduce` | $O(n)$ | $O(n)$ | Tres pasadas lineales; en el peor caso crea arreglos de tamaño $n$. | `1.082 ms` |
| `totalPorCiudad` | Agrupa el dinero vendido por ciudad normalizada | $O(n)$ | $O(n)$ ($O(c)$ en salida) | `filter` crea un arreglo intermedio $O(n)$ y `reduce` recorre una vez insertando en diccionario de $c$ claves. | `1.532 ms` (20.000 ops) |
| `unidadesPorProducto` | Agrupa unidades vendidas por producto | $O(n)$ | $O(n)$ ($O(p)$ en salida) | `filter` crea un arreglo intermedio $O(n)$ y `reduce` acumula en un diccionario de $p$ productos. | `0.836 ms` |
| `topProductosPorValor` | Devuelve los `k` productos con mayor ingreso | $O(n + p \log p)$ | $O(n + p)$ | Recorre `ventas` ($O(n)$), convierte $p$ claves con `Object.entries`, ordena con `sort` ($O(p \log p)$) y corta con `slice(0, k)`. | `1.087 ms` |
| `ventasDelDia` | Filtra ventas válidas de una fecha específica | $O(n)$ | $O(n)$ | Un recorrido con `filter`; en el peor caso devuelve un arreglo proporcional a $n$. | `0.311 ms` |
| `totalCiudadCadena` | Total por ciudad con `map` → `filter` → `map` → `reduce` | $O(n)$ | $O(n)$ | Cuatro recorridos completos ($O(4n) = O(n)$) y 3 arreglos intermedios más copias de objetos (`...venta`). | `1.252 ms` |
| `totalCiudadUnaPasada` | Total por ciudad en un solo ciclo sin arreglos intermedios | $O(n)$ | $O(1)$ | Un único `for...of` con acumulador escalar, sin asignaciones intermedias en memoria. | `0.853 ms` |
| `clientesRecurrentes` *(obsoleta v0.1)* | Identifica clientes recurrentes con ciclos anidados | $O(n^2)$ (peor caso $O(n^3)$) | $O(n)$ | Dos ciclos anidados `i`/`j` más búsqueda lineal `recurrentes.includes(...)`. Reemplazada en v1.0. | `319.661 ms` (~50M comparaciones) |

### 1.2 Funciones optimizadas y nuevos análisis comerciales (Día 3 — v1.0)

| Función | Qué hace | Complejidad temporal | Complejidad espacial | Justificación basada en el código | Medición real |
| :--- | :--- | :---: | :---: | :--- | :--- |
| `clientesRecurrentesSet` | Clientes con > 1 compra usando dos `Set` | $O(n)$ | $O(n)$ | Un solo `for...of` con `Set.has` y `Set.add` en $O(1)$ promedio. | `2.371 ms` (`n=10.000`) / `16.51 ms` (`n=100.000`) |
| `comprasPorCliente` | Devuelve un `Map` con el total de compras por cliente | $O(n)$ | $O(n)$ | Un solo `for...of` actualizando `Map.get`/`Map.set` en $O(1)$ promedio. | `1.537 ms` (`n=10.000`) |
| `clientesRecurrentesMap` | Extrae recurrentes a partir de `comprasPorCliente` | $O(n)$ | $O(n)$ | Construye el `Map` en $O(n)$ y recorre a lo sumo $n$ claves únicas ($O(2n) = O(n)$). | `1.519 ms` (`n=10.000`) / `18.69 ms` (`n=100.000`) |
| `comboRegaloBruto` *(referencia)* | Busca 2 productos que sumen `valor` probando todos los pares | $O(m^2)$ | $O(1)$ | Dos ciclos anidados sobre los $m$ productos del catálogo. | `0.060 ms` (`m=8`) |
| `comboRegalo` | Busca 2 productos que sumen `valor` usando `Map` de complementos | $O(m)$ | $O(m)$ | Un único recorrido consultando `valor - precio` en un `Map` en $O(1)$ promedio. | `0.070 ms` (`m=8`) |
| `productoEstrellaPorCiudad` | Producto más frecuente en ventas válidas por cada ciudad | $O(n)$ | $O(c \cdot p) \le O(n)$ | Un recorrido acumulando frecuencias en `Map` anidados + barrido de a lo sumo $c \cdot p$ entradas. | `1.893 ms` (`n=10.000`) |
| `primerClienteUnico` | Primer cliente en orden cronológico con una sola compra válida | $O(n)$ | $O(n)$ | Dos recorridos secuenciales sobre `ventas` con un `Map` de frecuencias ($O(2n) = O(n)$). | `1.237 ms` (`n=10.000`) |
| `mejorSemanaBruta` *(referencia)* | Mejor bloque consecutivo de $k$ días sumando desde cero | $O(n \cdot k)$ | $O(1)$ | Recalcula $k$ sumas en cada una de las $n - k + 1$ posiciones. | `0.103 ms` (`30 días, k=7`) / `21.923 ms` (`100k, k=365`) |
| `mejorSemana` | Mejor racha de $k$ días consecutivos con ventana deslizante | $O(n)$ | $O(1)$ | Suma la primera ventana en $O(k)$ y luego avanza con 1 suma y 1 resta por día ($O(n)$). | `0.131 ms` (`30 días, k=7`) / `0.145 ms` (`100k, k=365`) |
| `parMasCercano` | Par de productos cuya suma es máxima sin superar `presupuesto` | $O(m \log m)$ | $O(m)$ | Copia inmutable + `sort` numérico ($O(m \log m)$) seguido de dos punteros desde extremos ($O(m)$). | `0.115 ms` (`m=8`) |

---

## 2. Proyección para `1.000.000` de ventas

Para proyectar de `n = 10.000` a `n = 1.000.000`, el tamaño de entrada crece por un factor de **100**:
- Las funciones **$O(1)$** mantienen su tiempo constante ($\times 1$).
- Las funciones **$O(n)$** escalan linealmente ($\times 100$).
- La función original **$O(n^2)$** (`clientesRecurrentes`) escala al menos cuadráticamente ($\times 100^2 = \times 10.000$).

| Reporte / Función | Tiempo medido (`10.000`) | Factor estimado (`1.000.000`) | Tiempo proyectado (`1.000.000`) | ¿Cumple < 1 s? |
| :--- | ---: | :---: | ---: | :---: |
| `primeraVenta` | `0.028 ms` | $\times 1$ | `< 0.05 ms` | Sí |
| `totalVendido` | `0.951 ms` | $\times 100$ | `~95 ms` (`0.10 s`) | Sí |
| `unidadesVendidas` | `0.412 ms` | $\times 100$ | `~41 ms` (`0.04 s`) | Sí |
| `ventaMayor` | `0.453 ms` | $\times 100$ | `~45 ms` (`0.05 s`) | Sí |
| `ticketPromedio` | `0.523 ms` | $\times 100$ | `~52 ms` (`0.05 s`) | Sí |
| `totalCiudadUnaPasada` | `0.853 ms` | $\times 100$ | `~85 ms` (`0.09 s`) | Sí |
| `totalPorCiudad` | `1.532 ms` | $\times 100$ | `~153 ms` (`0.15 s`) | Sí |
| `unidadesPorProducto` | `0.836 ms` | $\times 100$ | `~84 ms` (`0.08 s`) | Sí |
| `topProductosPorValor` | `1.087 ms` | $\times 100$ | `~109 ms` (`0.11 s`) | Sí |
| `ventasDelDia` | `0.311 ms` | $\times 100$ | `~31 ms` (`0.03 s`) | Sí |
| `clientesRecurrentesSet` *(v1.0)* | `2.371 ms` | $\times 100$ | `~165–237 ms` (`~0.20 s`) | **Sí** |
| `productoEstrellaPorCiudad` *(v1.0)* | `1.893 ms` | $\times 100$ | `~189 ms` (`0.19 s`) | **Sí** |
| `primerClienteUnico` *(v1.0)* | `1.237 ms` | $\times 100$ | `~124 ms` (`0.12 s`) | **Sí** |
| `clientesRecurrentes` *(v0.1, descartada)* | `319.661 ms` | $\times 10.000$ (mínimo) | `~53.3 min` a `~72.6 min` | NO (reemplazada) |

---

## 3. Riesgos (de mayor a menor prioridad en v0.2 y estado en v1.0)

Criterio de ordenamiento: impacto combinado del **orden de crecimiento temporal** y la **presión sobre la memoria RAM** en un servidor con recursos limitados.

1. **Riesgo CRÍTICO (RESUELTO en v1.0) — `clientesRecurrentes` ($O(n^2)$ / $O(n^3)$)**:
   - Era el único cuello de botella no lineal (`43.58 s` con `100.000` ventas). En **v1.0** fue reemplazada en el reporte por `clientesRecurrentesSet` ($O(n)$), bajando a **`16.51 ms`**.
2. **Riesgo MEDIO (MITIGADO en v1.0) — `totalCiudadCadena` y cadenas de métodos ($O(n)$ espacio)**:
   - Creaban múltiples arreglos intermedios y clones de objetos. En **v1.0**, el reporte usa `totalCiudadUnaPasada` ($O(1)$ en memoria).
3. **Riesgo BAJO — `totalPorCiudad`, `unidadesPorProducto`, `topProductosPorValor`, `ventasDelDia` ($O(n)$ tiempo)**:
   - Responden en ~100–150 ms incluso con un millón de ventas.
4. **Riesgo MÍNIMO — Indicadores de una pasada con `for...of`, ventana deslizante y funciones $O(1)$**:
   - Escalables de forma lineal o constante con memoria adicional mínima.

---

## 4. Plan de optimización ejecutado (de v0.2 a v1.0)

- **Trabajo repetido eliminado**: Se eliminaron las comparaciones cuadráticas de pares `(i, j)` y las búsquedas lineales con `includes` dentro de `clientesRecurrentes`, así como las múltiples pasadas con arreglos intermedios de `totalCiudadCadena`, el cálculo repetido de sumas de ventana en `mejorSemanaBruta` y los pares cuadráticos en `comboRegaloBruto`.
- **Información almacenada en estructuras óptimas**:
  - `Set` (`vistos` y `recurrentes`) y `Map` (`comprasPorCliente`, frecuencias por ciudad, complementos de precio) para consultas $O(1)$ promedio.
  - Acumulador deslizante en `mejorSemana` ($O(1)$ por paso) y dos punteros en `parMasCercano` sobre el catálogo ordenado.
- **Resultado**: Ninguna función ejecutada en el reporte final **v1.0** es $O(n^2)$.

---

## 5. Comparación real: Reporte v0.1 vs. Reporte v1.0

Medición ejecutada en Node.js `v22.22.1` sobre el mismo conjunto generado para `10.000` y `100.000` ventas:
- **v0.1**: Indicadores base + `totalCiudadCadena` + `clientesRecurrentes` ($O(n^2)$).
- **v1.0**: Indicadores base + `totalCiudadUnaPasada` + `clientesRecurrentesSet` ($O(n)$) + **todos los nuevos análisis del Día 3** (`productoEstrellaPorCiudad`, `primerClienteUnico`, `comboRegalo`, `parMasCercano`, `mejorSemana`).

| Volumen de ventas | Reporte v0.1 (con $O(n^2)$) | Reporte v1.0 (optimizado + 5 reportes nuevos) | Aceleración | ¿Cumple < 5 s? |
| ---: | ---: | ---: | :---: | :---: |
| **10.000** | `321.34 ms` | **`7.38 ms`** | **43.5× más rápido** | Sí |
| **100.000** | `41.49 s` (`41.489 ms`) | **`87.86 ms`** (`0.088 s`) | **472.2× más rápido** | **Sí** (< 0.1 s) |

Al ejecutar `node src/reporte.js 100000` de principio a fin (incluyendo generación de datos y formateo de tablas en consola), el cálculo del motor completo tarda **~80–88 ms** (menos de una décima de segundo), superando con amplio margen el requisito de responder en menos de 5 segundos.
