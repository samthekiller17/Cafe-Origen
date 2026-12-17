# Bitácora de Análisis - Café Origen

## Diccionario de datos

| Propiedad | Tipo | Significado |
| :--- | :--- | :--- |
| `id` | number | Identificador único de la venta. |
| `fecha` | string | Fecha en la que se realizó la venta. |
| `cliente` | string | Código que identifica al cliente. |
| `producto` | string | Nombre del producto vendido. |
| `ciudad` | string | Ciudad donde se registró la venta. |
| `cantidad` | number | Número de unidades vendidas. |
| `precio` | number | Precio de una unidad del producto. |

## Casos borde detectados

| Caso | Decisión |
| :--- | :--- |
| La ciudad Medellín aparece como `Medellín` y `medellín`. | Normalizar cada ciudad con `trim().toLowerCase()` antes de comparar o agrupar. |
| La venta con ID 8 tiene cantidad igual a `0`. | Excluirla de totales, unidades, promedio, agrupaciones y rankings. |
| Los clientes están representados por códigos como `C01` y no por nombres completos. | Mantener el código original porque no existe información adicional para modificarlo. |

## Pseudocódigo de indicadores

### valorVenta

1. Recibir una venta.
2. Multiplicar cantidad por precio.
3. Devolver el resultado.

### totalVendido

1. Iniciar un acumulador en `0`.
2. Recorrer todas las ventas.
3. Si la cantidad es mayor que `0`, sumar cantidad por precio.
4. Devolver el acumulador.

### unidadesVendidas

1. Iniciar un acumulador en `0`.
2. Recorrer todas las ventas.
3. Si la cantidad es mayor que `0`, sumar la cantidad.
4. Devolver el acumulador.

### ventaMayor

1. Iniciar la venta mayor en `null`.
2. Recorrer todas las ventas válidas.
3. Comparar el valor de la venta actual con la venta mayor.
4. Guardar la venta actual si su valor es superior.
5. Devolver la venta mayor o `null` si no hay ventas válidas.

### ticketPromedio

1. Iniciar el total en `0`.
2. Iniciar el contador de ventas válidas en `0`.
3. Recorrer las ventas.
4. Sumar el valor y aumentar el contador solo si la cantidad es mayor que `0`.
5. Si el contador es `0`, devolver `0`.
6. Dividir el total entre el contador.

### ventasPorCiudad

1. Normalizar la ciudad solicitada.
2. Iniciar un acumulador en `0`.
3. Recorrer las ventas.
4. Normalizar la ciudad de cada venta.
5. Si la ciudad coincide y la venta es válida, sumar su valor.
6. Devolver el acumulador.

## Comportamiento con arreglos vacíos

| Función | Resultado con `[]` |
| :--- | :--- |
| `totalVendido` | `0` |
| `unidadesVendidas` | `0` |
| `ventaMayor` | `null` |
| `ticketPromedio` | `0` |
| `ventasPorCiudad` | `0` |

## Trazas manuales

### Traza de totalVendido

| ID | Cantidad | Precio | Valor | Acumulado |
| :--- | ---: | ---: | ---: | ---: |
| 1 | 2 | 42000 | 84000 | 84000 |
| 2 | 1 | 26000 | 26000 | 110000 |
| 3 | 1 | 95000 | 95000 | 205000 |
| 4 | 1 | 42000 | 42000 | 247000 |
| 5 | 3 | 45000 | 135000 | 382000 |
| 6 | 2 | 26000 | 52000 | 434000 |
| 7 | 1 | 120000 | 120000 | 554000 |
| 8 | 0 | 42000 | 0 (omitida) | 554000 |
| 9 | 2 | 45000 | 90000 | 644000 |
| 10 | 4 | 42000 | 168000 | 812000 |
| 11 | 1 | 95000 | 95000 | 907000 |
| 12 | 3 | 26000 | 78000 | 985000 |

Resultado final: `$985.000`.

### Traza de ventaMayor

| ID | Producto | Valor | Venta mayor actual |
| :--- | :--- | ---: | :--- |
| 1 | Origen Huila 500 g | 84000 | ID 1 |
| 3 | Prensa francesa | 95000 | ID 3 |
| 5 | Origen Sierra 500 g | 135000 | ID 5 |
| 10 | Origen Huila 500 g | 168000 | ID 10 |

Resultado final: la venta mayor es la ID 10, por `$168.000`.

## Funciones con métodos de arreglo

| Función | ¿Qué recorro? | ¿Qué filtro? | ¿Qué transformo? | ¿Qué acumulo o agrupo? |
| :--- | :--- | :--- | :--- | :--- |
| `totalVendidoM` | Ventas | Cantidad mayor que 0 | Cada venta en su valor | Suma total de dinero |
| `unidadesVendidasM` | Ventas | Cantidad mayor que 0 | Cada venta en su cantidad | Suma total de unidades |
| `ventasPorCiudadM` | Ventas | Ciudad solicitada y cantidad mayor que 0 | Cada venta en su valor | Suma por ciudad |
| `totalPorCiudad` | Ventas | Cantidad mayor que 0 | Ciudad normalizada | Total monetario por ciudad |
| `unidadesPorProducto` | Ventas | Cantidad mayor que 0 | Producto | Unidades por producto |
| `topProductosPorValor` | Ventas | Cantidad mayor que 0 | Pares producto y total | Dinero por producto y ranking |

Para ordenar el ranking se usa `Object.entries()` para convertir el diccionario en un arreglo, `sort()` para ordenar de mayor a menor, `slice()` para tomar los primeros resultados y `map()` para extraer los nombres. El arreglo original no se modifica.

## Depuración de errores

### Error: Bogotá aparece dos veces

- **Síntoma**: El reporte podría mostrar grupos separados para `Bogotá` y `Bogotá `.
- **Entrada que lo produce**: Dos ventas con ciudades que solo se diferencian por espacios o mayúsculas.
- **Hipótesis**: La agrupación usa el texto original sin normalizar.
- **Prueba realizada**: Comparar los resultados antes y después de aplicar `trim().toLowerCase()`.
- **Causa**: Las cadenas de texto no eran idénticas.
- **Corrección**: Normalizar la ciudad antes de comparar y usarla como clave del diccionario.

### Error: Ticket promedio muestra NaN

- **Síntoma**: El promedio puede aparecer como `NaN` en un día sin ventas.
- **Entrada que lo produce**: Un arreglo vacío obtenido al filtrar una fecha sin registros.
- **Hipótesis**: Se está dividiendo `0` entre `0`.
- **Prueba realizada**: Ejecutar `ticketPromedio([])`.
- **Causa**: No se validaba que existieran ventas válidas antes de dividir.
- **Corrección**: Si la cantidad de ventas válidas es `0`, la función devuelve `0`.


---

# Día 2: Medición y Análisis de Rendimiento

## MiniReto 5: ¿Cuánto cuesta cada reporte?

### Predicciones antes de medir

Si el tamaño de entrada `n` se multiplica por 10:

- **`primeraVenta(ventas)`**: El número de operaciones **no cambia** (se mantiene en 1), porque accede directamente al índice `0` sin recorrer el arreglo.
- **`totalVendido(ventas)`**: El número de operaciones se **multiplica por 10**, ya que recorre cada venta una vez para validarla y acumular su valor.
- **`ventaMayor(ventas)`**: El número de operaciones se **multiplica por 10**, porque recorre todo el arreglo comparando cada venta válida contra el máximo actual.
- **`totalPorCiudad(ventas)`**: El número de operaciones se **multiplica por 10**, ya que recorre cada registro una sola vez y actualiza el acumulador en un objeto diccionario en tiempo constante.

### Resultados medidos (`node src/medir.js`)

| `n` | `primeraVenta` | `totalVendido` | `ventaMayor` | `totalPorCiudad` |
| ---: | ---: | ---: | ---: | ---: |
| 100 | 1 | 200 | 300 | 200 |
| 1.000 | 1 | 2.000 | 3.000 | 2.000 |
| 10.000 | 1 | 20.000 | 30.000 | 20.000 |
| 100.000 | 1 | 200.000 | 300.000 | 200.000 |

### Comparación con predicciones y clasificación Big O

Las mediciones confirman exactamente las predicciones: al pasar de `100` a `1.000`, luego a `10.000` y a `100.000` (cada paso $\times 10$), las funciones con ciclo multiplican sus operaciones exactamente por 10, mientras que `primeraVenta` permanece constante en `1`.

| Función | Fórmula aproximada | Complejidad | Justificación (código y números) |
| :--- | :--- | :---: | :--- |
| `primeraVenta` | $1$ | **O(1)** | Accede directo a `ventas[0]`; hizo `1` operación tanto con `100` como con `100.000` registros. |
| `totalVendido` | $2n$ | **O(n)** | Un solo ciclo `for...of` (visita + validación por elemento). Creció exactamente $\times 10$ en cada salto (`200` → `2.000` → `20.000` → `200.000`). |
| `ventaMayor` | $3n$ | **O(n)** | Un solo ciclo `for...of` (visita + validación + comparación de máximo). Creció $\times 10$ en cada salto (`300` → `3.000` → `30.000` → `300.000`). |
| `totalPorCiudad` | $2n$ | **O(n)** | Un solo recorrido sobre las ventas con actualización en diccionario por clave. Creció $\times 10$ en cada salto (`200` → `2.000` → `20.000` → `200.000`). |


---

## MiniReto 6: El reporte que se volvió lento

### Verificación con los datos del Día 1

Al ejecutar `clientesRecurrentes(ventas)` con las 12 ventas iniciales de Café Origen devuelve:

`[ 'C01', 'C02', 'C03' ]`

### Traza manual con 5 ventas y generalización

Tomando las primeras 5 ventas (`[C01, C02, C03, C01, C04]`):

| Iteración externa (`i`) | Valores de `j` (`i + 1` hasta `4`) | Comparaciones | Coincidencia |
| :---: | :--- | :---: | :--- |
| `i = 0` (`C01`) | `j = 1, 2, 3, 4` | 4 | Sí en `j = 3` → agrega `C01` |
| `i = 1` (`C02`) | `j = 2, 3, 4` | 3 | No |
| `i = 2` (`C03`) | `j = 3, 4` | 2 | No |
| `i = 3` (`C01`) | `j = 4` | 1 | No |
| `i = 4` (`C04`) | — | 0 | No |

- **Total con $n = 5$**: $4 + 3 + 2 + 1 = 10$ comparaciones.
- **Generalización para $n$ ventas**:
  $$\text{Comparaciones} = (n - 1) + (n - 2) + \dots + 1 = \frac{n(n - 1)}{2} = \frac{n^2 - n}{2}$$
  Al eliminar constantes y términos de menor orden, la complejidad base de los ciclos anidados es **$O(n^2)$**.

### Medición de tiempos reales (`node src/medir-recurrentes.js`)

| `n` | Recurrentes encontrados | Tiempo medido (`console.time`) | Factor respecto al anterior |
| ---: | ---: | ---: | :---: |
| 1.000 | 263 | 4.97 ms | — |
| 2.000 | 525 | 14.15 ms | $\times 2.85$ |
| 4.000 | 1.056 | 49.72 ms | $\times 3.51$ |
| 8.000 | 2.152 | 201.06 ms | $\times 4.04$ |
| 16.000 | 4.309 | 808.31 ms | $\times 4.02$ |

**Análisis**: A partir de `4.000` ventas (cuando el tiempo de cómputo domina sobre el calentamiento inicial de V8), cada vez que `n` se duplica ($\times 2$), el tiempo se multiplica aproximadamente por **4** ($2^2 = 4$), comportamiento característico de **$O(n^2)$**.

### Estimaciones para 100.000 y 1.000.000 de ventas

Tomando como base la medición de $n = 16.000$ ($808.31\text{ ms}$):

- **Para `n = 100.000`**:
  $$\text{Factor} = \left(\frac{100.000}{16.000}\right)^2 = 6.25^2 = 39.0625 \implies 808.31\text{ ms} \times 39.0625 \approx 31.575\text{ ms} \approx \mathbf{31.6\text{ segundos}}$$
  Como la estimación fue menor a 2 minutos, se ejecutó la prueba real y tardó **43.58 segundos** (encontrando `26.676` clientes recurrentes). Fue incluso mayor a la estimación puramente cuadrática debido al costo creciente de `includes`.
- **Para `n = 1.000.000`**:
  - Con proyección cuadrática desde `n = 16.000`: $808.31\text{ ms} \times (1.000.000 / 16.000)^2 = 808.31\text{ ms} \times 3.906.25 \approx 3.157\text{ s} \approx \mathbf{52.6\text{ minutos}}$.
  - Con proyección desde la medición real de `n = 100.000` ($43.58\text{ s} \times 100$): $\approx 4.358\text{ s} \approx \mathbf{72.6\text{ minutos}}$ (más de una hora).

### Costo oculto: `recurrentes.includes(...)`

Dentro del doble ciclo, cada vez que dos ventas coinciden en `cliente`, se ejecuta `!recurrentes.includes(ventas[i].cliente)`. El método `includes` hace una búsqueda lineal sobre el arreglo `recurrentes`. En el **peor caso** (por ejemplo, muchos clientes distintos que compran varias veces, de modo que `recurrentes` crece proporcionalmente a $n$), `includes` cuesta hasta $O(n)$ por coincidencia, lo que puede degradar la complejidad global de peor caso a **$O(n^3)$**. Esto explica por qué con `100.000` ventas (`26.676` recurrentes) el tiempo real superó la estimación puramente cuadrática.

### Conclusión para la gerente (lenguaje de negocio)

El reporte de clientes recurrentes se vuelve muy lento porque la forma en que busca repetidos es como tomar cada factura del año y compararla, una por una, contra todas las demás facturas del archivo. Con 12 facturas eso implica solo 66 comparaciones y es instantáneo; pero con 100.000 facturas implica casi 5.000 millones de comparaciones (tardando más de 43 segundos), y con un millón de ventas tomaría más de una hora. El problema no es la computadora ni el tamaño de los datos, sino el método de comparación manual; podemos cambiar la estrategia para revisar cada factura una sola vez y obtener el mismo resultado en menos de un segundo.


---

## MiniReto 7: Tiempo, memoria y cadenas de métodos

### Verificación con 10.000 ventas (`node src/comparar-ciudad.js`)

Al probar ambas versiones con el mismo arreglo generado de `10.000` ventas para `"Medellín"`:

- `totalCiudadCadena`: `$780.866.000` (`2.129 ms`)
- `totalCiudadUnaPasada`: `$780.866.000` (`0.748 ms`)
- **Resultado**: `OK` (ambas producen exactamente el mismo valor).

### Comparación de recorridos y arreglos intermedios

| Versión | Recorridos completos | Arreglos nuevos creados | Complejidad temporal | Complejidad espacial |
| :--- | :---: | :---: | :---: | :---: |
| `totalCiudadCadena` | **4** (`map`, `filter`, `map`, `reduce`) | **3** (uno por el primer `map` + copias de objetos, uno por `filter` y uno por el segundo `map`) | **$O(n)$** | **$O(n)$** |
| `totalCiudadUnaPasada` | **1** (`for...of`) | **0** (solo acumulador numérico y cadena normalizada) | **$O(n)$** | **$O(1)$** |

### ¿Por qué ambas son $O(n)$ en tiempo si una recorre 4 veces?

En la notación Big O se mide cómo crece el trabajo a medida que $n \to \infty$ y, por las **reglas de simplificación**, se eliminan los factores constantes multiplicativos:

$$O(4n) = O(n)$$

Tanto recorrer `n` elementos una vez como recorrerlos cuatro veces crecen de forma lineal (si `n` se multiplica por 10, ambas se multiplican por 10). Sin embargo, en la práctica el factor constante y la asignación de 3 arreglos intermedios sí impactan en la memoria (presionan al recolector de basura) y hacen que la cadena tarde casi 3 veces más.

### Clasificación de complejidad espacial de todas las funciones del motor

| Función | Espacio adicional | Justificación |
| :--- | :---: | :--- |
| `valorVenta` | **$O(1)$** | Solo realiza una multiplicación y devuelve un número. |
| `primeraVenta` | **$O(1)$** | Devuelve una referencia al primer elemento sin copiar el arreglo. |
| `totalVendido` | **$O(1)$** | Un único acumulador numérico `total`. |
| `unidadesVendidas` | **$O(1)$** | Un único acumulador numérico `total`. |
| `ventaMayor` | **$O(1)$** | Solo guarda una referencia al objeto con mayor valor (`mayor`). |
| `ticketPromedio` | **$O(1)$** | Dos variables escalares (`total` y `cantidadVentas`). |
| `ventasPorCiudad` | **$O(1)$** | Un acumulador numérico y una cadena normalizada. |
| `totalCiudadUnaPasada` | **$O(1)$** | Un solo ciclo con acumulador escalar, sin arreglos intermedios. |
| `totalVendidoM` | **$O(n)$** | `filter` y `map` crean arreglos intermedios de hasta $n$ elementos. |
| `unidadesVendidasM` | **$O(n)$** | `filter` y `map` crean arreglos intermedios proporcionales a $n$. |
| `ventasPorCiudadM` | **$O(n)$** | `filter` y `map` crean arreglos intermedios (hasta $n$ en el peor caso si todas las ventas son de la misma ciudad). |
| `totalCiudadCadena` | **$O(n)$** | Crea 3 arreglos intermedios y clones de cada venta en el primer `map`. |
| `ventasDelDia` | **$O(n)$** | `filter` devuelve un nuevo arreglo de hasta $n$ ventas en el peor caso. |
| `totalPorCiudad` | **$O(n)$** en la implementación actual ($O(c)$ en el diccionario final) | La versión actual usa `ventas.filter(...)`, lo que crea un arreglo intermedio de hasta $n$ elementos ($O(n)$). El diccionario de salida guarda $c$ ciudades distintas ($O(c)$, acotado por un número pequeño de ciudades si se hace sin `filter` previo, o $O(n)$ si las ciudades fueran todas distintas). |
| `unidadesPorProducto` | **$O(n)$** en la implementación actual ($O(p)$ en el diccionario final) | Usa `ventas.filter(...)` creando un arreglo intermedio de hasta $n$ ventas; el diccionario final tiene $p$ productos distintos ($O(p)$). |
| `topProductosPorValor` | **$O(n)$** en la implementación actual ($O(p)$ en diccionario + arreglo de entradas) | Usa `ventas.filter(...)` ($O(n)$), luego un diccionario de $p$ productos y `Object.entries()` + `sort()` + `slice()` + `map()` de tamaño $p$ ($O(p)$). Si el catálogo de productos es fijo, el costo del ranking es pequeño, pero el `filter` previo consume $O(n)$. |
| `clientesRecurrentes` | **$O(n)$** | El arreglo `recurrentes` puede almacenar hasta $n / 2$ clientes en el peor caso ($O(n)$). |

### Decisión de diseño

Se decide mantener **`totalCiudadUnaPasada`** como la implementación principal del motor para el cálculo por ciudad:

- **Recursos**: En un servidor con memoria limitada como el del marketplace, evitar 3 arreglos intermedios y copias de objetos con `...venta` reduce la memoria adicional de $O(n)$ a $O(1)$ y casi triplica la velocidad (`0.75 ms` frente a `2.13 ms` con 10.000 ventas).
- **Legibilidad**: Un `for...of` de 10 líneas con una condición clara sigue siendo muy fácil de leer y mantener, logrando un balance superior entre claridad y eficiencia en memoria.


---

## MiniReto 8: Revisión de pares del informe de rendimiento (v0.2)

- **Observación recibida**: *“En la tabla de `RENDIMIENTO.md`, `topProductosPorValor` aparece como $O(n + p \log p)$, ¿no debería ser simplemente $O(n \log n)$ si ordena con `sort`?”*
- **Respuesta documentada**: No es $O(n \log n)$ porque el `.sort()` **no ordena las `n` ventas**, sino las entradas del diccionario de productos únicos (`Object.entries(totales)`), cuyo tamaño es $p$ (la cantidad de productos distintos del catálogo, por ejemplo 5 u 8 productos). Por eso el recorrido de ventas cuesta $O(n)$ y el ordenamiento solo cuesta $O(p \log p)$. Como en Café Origen $p$ es muy pequeño y fijo respecto a $n$, en la práctica domina $O(n)$; solo llegaría a $O(n \log n)$ en un caso extremo teórico donde cada venta tuviera un producto completamente distinto ($p = n$). Se dejó explícito el desglose $O(n + p \log p)$ en `RENDIMIENTO.md` para mayor precisión técnica.


---

# Día 3: Estructuras Óptimas, Patrones Algorítmicos y v1.0

## MiniReto 9: Clientes recurrentes en tiempo lineal (`Set` y `Map`)

### Método de resolución en 6 fases

1. **Entender el problema**:
   - **Entrada**: Arreglo `ventas` de objetos con la propiedad `cliente` (string).
   - **Salida**: Arreglo con los códigos únicos de clientes que aparecen **más de una vez** en `ventas` (sin repetir códigos en el resultado).
   - **Restricción**: Procesar `100.000` ventas en menos de **1 segundo** (requisito del marketplace) sin mutar el arreglo original.
2. **Ejemplos y casos borde**:
   - Muestra del Día 1 (12 ventas) → `["C01", "C02", "C03"]`.
   - Arreglo vacío `[]` → `[]`.
   - Un solo registro `[{ cliente: "C01" }]` → `[]`.
   - Todos los clientes distintos → `[]`.
   - Un mismo cliente aparece 3 o más veces (`C01, C01, C01`) → `["C01"]` (no debe aparecer duplicado).
3. **Fuerza bruta y su complejidad**:
   - `clientesRecurrentes(ventas)` compara todos los pares `(i, j)` con dos ciclos anidados y usa `recurrentes.includes()` para evitar duplicados.
   - **Complejidad**: $O(n^2)$ por los ciclos anidados (hasta $O(n^3)$ en el peor caso por `includes`), $O(n)$ en memoria. Con `100.000` ventas tardó `43.58 s`.
4. **Idea de optimización**:
   - Eliminar el segundo ciclo y `includes` usando tablas hash nativas (`Set` y `Map`), cuyas operaciones `has`, `add`, `get` y `set` cuestan **$O(1)$ promedio**.
   - Con `Set`: llevar un conjunto `vistos` y un conjunto `recurrentes` en una sola pasada.
   - Con `Map`: contar las compras por cliente en una pasada (`comprasPorCliente`) y filtrar los que tienen `compras > 1` en una segunda pasada sobre las claves únicas.
5. **Implementación**:
   - Se implementaron `clientesRecurrentesSet(ventas)`, `comprasPorCliente(ventas)` y `clientesRecurrentesMap(ventas)` en `src/analitica.js`.
6. **Pruebas y medición (`node src/comparar-recurrentes.js`)**:
   - Equivalencia comparando arreglos ordenados con Día 1 (12 ventas): **`OK`** (`['C01', 'C02', 'C03']`).
   - Equivalencia comparando arreglos ordenados con `5.000` ventas generadas (`1.353` recurrentes): **`OK`**.

### Comparativa de tiempos reales

| `n` | Recurrentes | Original ($O(n^2)$) | `clientesRecurrentesSet` ($O(n)$) | `clientesRecurrentesMap` ($O(n)$) |
| ---: | ---: | ---: | ---: | ---: |
| 1.000 | 271 | `2.52 ms` | `0.13 ms` | `0.14 ms` |
| 10.000 | 2.671 | `309.49 ms` | `1.54 ms` | `2.26 ms` |
| 100.000 | 26.651 | `43.580 ms` (`43.58 s`) | `16.51 ms` | `18.69 ms` |

- Al multiplicar `n` por 10 (`1.000` → `10.000` → `100.000`), las versiones con `Set` y `Map` crecen de forma **lineal** (~10× por salto), mientras la original creció de forma cuadrática (>120× entre 1.000 y 10.000).
- Con `100.000` ventas, `Set` (`16.51 ms`) y `Map` (`18.69 ms`) son más de **2.300 veces más rápidas** y cumplen ampliamente el objetivo de menos de `1 segundo`.

### Intercambio tiempo vs. memoria (*time–space tradeoff*)

La optimización cambia tiempo de CPU por memoria adicional **$O(n)$**: tanto `Set` (`vistos` + `recurrentes`) como `Map` (`conteo`) almacenan en RAM una entrada por cada cliente distinto (en el peor caso, hasta $n$ clientes). Este uso de memoria es completamente asumible y muy inferior a bloquear el procesador durante decenas de segundos o minutos; además, `comprasPorCliente(ventas)` aporta valor adicional al permitir consultar cuántas compras hizo cada cliente sin recalcular.


---

## MiniReto 10: Combos de regalo y frecuencias con `Map`

### Catálogo y combos de regalo (`comboRegaloBruto` vs. `comboRegalo`)

- **Fuerza bruta (`comboRegaloBruto`)**: Prueba todos los pares `(i, j)` con `j = i + 1`, haciendo hasta $\frac{m(m-1)}{2}$ comparaciones → **$O(m^2)$** en tiempo y **$O(1)$** en espacio (siendo $m$ el tamaño del catálogo).
- **Optimizada (`comboRegalo`)**: Recorre el catálogo **una sola vez** guardando `precio -> producto` en un `Map` y consultando en $O(1)$ promedio si existe el complemento `valor - item.precio`.

#### Resultados de prueba (`node src/probar-combos-frecuencias.js`)

- **`$87.000`**: `Origen Huila 500 g ($42.000) + Origen Sierra 500 g ($45.000)`
- **`$61.000`**: `Origen Nariño 250 g ($26.000) + Taza de cerámica ($35.000)`
- **`$50.000`** (sin solución): `null`

#### Traza de `comboRegalo(catalogo, 87000)`

| Paso | Producto actual | Precio | Complemento (`87000 - precio`) | ¿Existe en `Map`? | Estado de `vistosPorPrecio` después del paso |
| :---: | :--- | ---: | ---: | :---: | :--- |
| 1 | Origen Nariño 250 g | 26.000 | 61.000 | No | `{ 26000 → Nariño 250 g }` |
| 2 | Origen Huila 500 g | 42.000 | 45.000 | No | `{ 26000 → Nariño 250 g, 42000 → Huila 500 g }` |
| 3 | Origen Sierra 500 g | 45.000 | 42.000 | **Sí** (`Huila 500 g`) | Retorna `[Origen Huila 500 g, Origen Sierra 500 g]` |

### Producto estrella por ciudad (`productoEstrellaPorCiudad`)

- Construye un `Map` externo por ciudad normalizada, donde cada valor es un `Map` interno `producto -> apariciones` (ignorando ventas con `cantidad <= 0`).
- **Regla de desempate**: Se usa comparación estricta (`apariciones > maxApariciones`). En caso de empate (como ocurre en **Cali**, donde `Prensa francesa` y `Origen Sierra 500 g` tienen 1 venta válida cada uno), se conserva el **primer producto que apareció en el historial** (`Prensa francesa`).
- Resultados con los datos del Día 1:
  - `medellín`: `Origen Huila 500 g` (2 apariciones)
  - `bogotá`: `Origen Nariño 250 g` (3 apariciones)
  - `cali`: `Prensa francesa` (1 aparición — empate con `Origen Sierra 500 g`)
  - `pereira`: `Origen Huila 500 g` (1 aparición)

### Primer cliente único (`primerClienteUnico`)

- Usa dos recorridos lineales y un `Map`: el primero cuenta cuántas compras válidas hizo cada cliente; el segundo vuelve a recorrer `ventas` en su orden original y devuelve el primer cliente cuyo conteo sea exactamente `1` (o `null` si no existe / arreglo vacío).
- Resultado con los datos del Día 1: **`C04`** (venta ID 5; `C01`, `C02` y `C03` compraron más de una vez).

### Clasificación de complejidad

| Función | Tiempo | Espacio | Justificación |
| :--- | :---: | :---: | :--- |
| `comboRegaloBruto` | **$O(m^2)$** | **$O(1)$** | Doble ciclo sobre los $m$ productos del catálogo. |
| `comboRegalo` | **$O(m)$** (lineal en el catálogo) | **$O(m)$** | Recorre el catálogo una sola vez con búsquedas e inserciones $O(1)$ en un `Map`. |
| `productoEstrellaPorCiudad` | **$O(n)$** | **$O(c \cdot p)$** (acotado por $O(n)$) | Recorre las $n$ ventas una vez actualizando mapas en $O(1)$, y luego recorre a lo sumo $c \cdot p \le n$ pares ciudad-producto para hallar el máximo de cada ciudad. |
| `primerClienteUnico` | **$O(n)$** | **$O(n)$** | Dos recorridos secuenciales sobre las $n$ ventas ($O(2n) = O(n)$) usando un `Map` con a lo sumo $n$ clientes distintos. |


---

## MiniReto 11: La mejor racha y el presupuesto exacto

### Ventana deslizante (`mejorSemanaBruta` vs. `mejorSemana`)

#### Dibujo de las tres primeras posiciones de la ventana ($k = 7$ en septiembre)

```text
Posición 1 (días 1..7, índice 0):
[320, 410, 280, 390, 510, 620, 700] 300, 290, ...
Total = 320 + 410 + 280 + 390 + 510 + 620 + 700 = 3.230 (miles = $3.230.000)

Posición 2 (días 2..8, índice 1):  sale 320, entra 300
 320 [410, 280, 390, 510, 620, 700, 300] 290, ...
Total = 3.230 - 320 + 300 = 3.210 (miles = $3.210.000)

Posición 3 (días 3..9, índice 2):  sale 410, entra 290
 320, 410 [280, 390, 510, 620, 700, 300, 290] ...
Total = 3.210 - 410 + 290 = 3.090 (miles = $3.090.000)
```

#### Resultados y tiempos (`node src/probar-ventana-punteros.js`)

- **Mejor semana de septiembre ($k = 7$)**:
  - **Día de inicio**: **Día 24** (índice `23`, días 24 al 30: `[440, 500, 590, 650, 720, 400, 370]`).
  - **Total máximo**: **`3.670`** miles de pesos (**`$3.670.000`**).
  - Coincidencia entre `mejorSemanaBruta` y `mejorSemana`: **`OK`**.
  - Caso borde `k > días`: devuelve `null`.
- **Comparación con `100.000` días aleatorios**:
  - Con `k = 7`: Bruta `1.982 ms` vs. Ventana `1.368 ms` (`OK`).
  - Con `k = 365`: Bruta `21.923 ms` vs. Ventana **`0.145 ms`** (`OK`, ~151× más rápida porque la ventana no depende de `k`).

### Dos punteros (`parMasCercano`)

Primero se ordena una copia del catálogo de menor a mayor precio (sin mutar `catalogo`):

`[0: Filtros (18k), 1: Nariño (26k), 2: Taza (35k), 3: Huila 500g (42k), 4: Sierra (45k), 5: Huila 1kg (79k), 6: Prensa (95k), 7: Molino (120k)]`

#### Traza de punteros para presupuesto = `$100.000`

| Paso | `izq` (producto / precio) | `der` (producto / precio) | Suma | ¿`<= 100.000`? | Mejor suma | Movimiento y razón |
| :---: | :--- | :--- | ---: | :---: | ---: | :--- |
| 1 | `0` (Filtros, `18.000`) | `7` (Molino, `120.000`) | `138.000` | No | — | `der--` (suma excede el presupuesto; hay que reducirla) |
| 2 | `0` (Filtros, `18.000`) | `6` (Prensa, `95.000`) | `113.000` | No | — | `der--` (suma aún excede `$100.000`) |
| 3 | `0` (Filtros, `18.000`) | `5` (Huila 1 kg, `79.000`) | `97.000` | **Sí** | **`97.000`** | Guarda mejor par; `izq++` para intentar acercarse más a `$100.000` |
| 4 | `1` (Nariño, `26.000`) | `5` (Huila 1 kg, `79.000`) | `105.000` | No | `97.000` | `der--` (suma supera `$100.000`) |
| 5 | `1` (Nariño, `26.000`) | `4` (Sierra, `45.000`) | `71.000` | Sí | `97.000` | No supera `97.000`; `izq++` para aumentar la suma |
| 6 | `2` (Taza, `35.000`) | `4` (Sierra, `45.000`) | `80.000` | Sí | `97.000` | No supera `97.000`; `izq++` para aumentar la suma |
| 7 | `3` (Huila 500 g, `42.000`) | `4` (Sierra, `45.000`) | `87.000` | Sí | `97.000` | No supera `97.000`; `izq++` → `izq === der` (fin) |

- **Pruebas**:
  - Presupuesto `$100.000` → **`Filtros de papel x100 ($18.000) + Origen Huila 1 kg ($79.000) = $97.000`**.
  - Presupuesto `$140.000` → **`Origen Sierra 500 g ($45.000) + Prensa francesa ($95.000) = $140.000`**.
  - Presupuesto `$40.000` → **`null`** (el par más barato cuesta `$44.000`).

### Clasificación de complejidad

| Función | Tiempo | Espacio | Justificación |
| :--- | :---: | :---: | :--- |
| `mejorSemanaBruta` | **$O(n \cdot k)$** | **$O(1)$** | Para cada una de las $n - k + 1$ posiciones recalcula la suma completa de $k$ elementos. |
| `mejorSemana` | **$O(n)$** | **$O(1)$** | Calcula la primera ventana en $O(k)$ y luego avanza $n - k$ pasos con solo 1 suma y 1 resta por paso ($O(k + n - k) = O(n)$). |
| `parMasCercano` | **$O(n \log n)$** | **$O(n)$** | Copia y ordena el arreglo con `.sort()` en $O(n \log n)$ (espacio $O(n)$ por la copia inmutable), y luego el barrido con dos punteros recorre como máximo $n - 1$ pasos ($O(n)$). Domina el término mayor: $O(n \log n + n) = O(n \log n)$. |


---

## MiniReto 12: Cierre de la semana — Lanzamiento Café Origen v1.0

### Resumen de los 12 MiniRetos y estrategias aplicadas

| MiniReto | Qué se construyó | Estrategia / Técnica aplicada |
| :---: | :--- | :--- |
| **1** | Repositorio, `src/datos.js`, `src/explorar.js`, diccionario de datos y casos borde | Análisis exploratorio previo al cálculo; preservar los datos originales y documentar decisiones de limpieza. |
| **2** | `valorVenta`, `totalVendido`, `unidadesVendidas`, `ventaMayor`, `ticketPromedio`, `ventasPorCiudad` | Ciclos manuales `for...of`, patrones contador/acumulador/máximo, normalización (`trim().toLowerCase()`) y protección ante `[]`. |
| **3** | `totalVendidoM`, `unidadesVendidasM`, `ventasPorCiudadM`, `totalPorCiudad`, `unidadesPorProducto`, `topProductosPorValor` y `src/verificar.js` | Métodos declarativos (`filter`, `map`, `reduce`), diccionarios, ordenamiento inmutable (`Object.entries` + `sort` + `slice`) y verificación automatizada ciclo vs. método. |
| **4** | `src/reporte.js` v0.1, `ventasDelDia`, depuración de `Bogotá` duplicada y `NaN` en `ticketPromedio` | Integración modular, formateo COP (`toLocaleString("es-CO")`) y depuración sistemática (síntoma → hipótesis → prueba → causa → corrección). |
| **5** | `src/generador.js`, `primeraVenta`, funciones instrumentadas con contador y `src/medir.js` | Generación sintética de `n` ventas y conteo empírico de operaciones para validar `O(1)` vs. `O(n)`. |
| **6** | `clientesRecurrentes` ($O(n^2)$) y `src/medir-recurrentes.js` | Medición real con tamaños que se duplican (`1.000` a `16.000` y `100.000`), detección del costo oculto de `includes` ($O(n^3)$ peor caso) y proyección matemática. |
| **7** | `totalCiudadCadena`, `totalCiudadUnaPasada` y `src/comparar-ciudad.js` | Análisis de complejidad espacial y simplificación $O(4n) = O(n)$; eliminación de 3 arreglos intermedios para bajar a espacio $O(1)$. |
| **8** | `RENDIMIENTO.md` v0.2 y respuesta de revisión de pares | Documentación basada en evidencia medida, proyección a `1.000.000`, priorización de riesgos y diseño del plan de optimización antes de codificar. |
| **9** | `clientesRecurrentesSet`, `comprasPorCliente`, `clientesRecurrentesMap` y `src/comparar-recurrentes.js` | Método de resolución en 6 fases; intercambio tiempo-memoria con `Set` y `Map` ($O(1)$ promedio) reduciendo `100.000` ventas de `43.58 s` a `16.51 ms`. |
| **10** | `src/catalogo.js`, `comboRegaloBruto`, `comboRegalo`, `productoEstrellaPorCiudad`, `primerClienteUnico` y `src/probar-combos-frecuencias.js` | Patrón de complementos (`valor - precio`) en una pasada con `Map` ($O(m)$) y conteo de frecuencias con `Map` ($O(n)$). |
| **11** | `ventasDiarias`, `mejorSemanaBruta`, `mejorSemana`, `parMasCercano` y `src/probar-ventana-punteros.js` | Ventana deslizante de tamaño fijo ($O(n)$, eliminando dependencia de $k$) y dos punteros desde extremos sobre arreglo ordenado ($O(n \log n)$). |
| **12** | `src/reporte.js` v1.0 con `process.argv`, comparativa v0.1 vs. v1.0 en `RENDIMIENTO.md`, `README.md` de producto y cierre de bitácora | Integración sin ninguna función $O(n^2)$: el reporte completo con `100.000` ventas bajó de `41.49 s` (v0.1) a **`87.86 ms`** (v1.0), **472× más rápido**. |
