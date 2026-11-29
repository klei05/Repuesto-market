# Ingeniería inversa · <Sitio de referencia>

Ingeniería inversa · Mercado Libre Venezuela (mercadolibre.com.ve)

> Historia H1.1. Estudia el sitio con las DevTools del navegador (F12) y documenta al menos
> 10 hallazgos con capturas. Guarda las capturas en `docs/img/`.
>
> Reglas: se recrea la experiencia, no la marca. No descargues sus archivos; no recrees
> pantallas de inicio de sesión ni de pago.

## 1. Estructura (pestaña Elements)

- ¿Qué etiquetas semánticas usa (`header`, `nav`, `main`, `article`…)? ¿Cuáles faltan?
- ¿Cómo está organizado el layout (Flexbox, Grid)?

- Etiquetas observadas: `header` con el rol `banner` y `main` con el rol `main` e identificador `root-app`.
- Fondo del contenedor principal: `rgb(235, 235, 235)` (#ebebeb).
- También se observó un ancho mínimo de `920px` en una regla CSS del documento.
- No se confirmó si el diseño general utiliza Flexbox o Grid; queda pendiente inspeccionar los contenedores.
- No se confirmó la ausencia de etiquetas `article` o `footer`.

## 2. Sistema de diseño (pestaña Elements → Computed)

| Elemento | Valor |
| --- | --- |
| Color principal | |
| Color de fondo | |
| Tipografía de títulos | |
| Tipografía de texto | |
| Tamaño base del texto | |
| Espaciado típico | |
| Radio de bordes | |

Elemento               Valor
Color principal Pendiente de confirmar
Color de fondo #ebebeb en el contenedor principal
Tipografía de títulos Pendiente de confirmar
Tipografía de texto Proxima Nova, con alternativas del sistema, Roboto y Arial
Tamaño base del texto Se observaron 13 px y 14 px en elementos diferentes
Espaciado típico 16px de margen lateral (--new-home-inline-margin)
Radio de bordes Pendiente de confirmar


## 3. Red (pestaña Network → Fetch/XHR)

- ¿Qué peticiones hace al cargar? ¿A qué URL?
- ¿Qué formato tienen los datos (JSON)? Pega un ejemplo resumido.
- ¿Qué pasa en la red cuando filtras o buscas?

- Al cargar la página se observaron numerosas solicitudes en la categoría Fetch/XHR.
- Las solicitudes se realizan a diferentes direcciones del sitio y sus servicios. No se registró la URL completa de cada petición.
- Las respuestas observadas contienen datos con palabras y números. Una de las respuestas mostró `ok` y otra presentó información diferente.
- - Formato de datos: se observó una respuesta estructurada en JSON. Ejemplo resumido:
  `{"records":[{"status":200}],"failed_record_count":0}`
- No se pudo probar la búsqueda ni los filtros porque la página solicitó iniciar sesión. No se inició sesión, respetando las reglas del proyecto.

## 4. Estado (pestaña Application)

- ¿Qué guarda en la URL (parámetros)?
- ¿Qué guarda en cookies y localStorage?

- URL: la dirección observada fue `mercadolibre.com.ve`. No se observaron parámetros de consulta (`?`) en la página principal.
- LocalStorage: se encontraron dos claves: `GCL` y `grecaptcha`.
- Cookies: se observó una tabla con varios registros y columnas de nombre y valor.
- Conclusión: el sitio utiliza almacenamiento local y cookies para conservar información técnica.

## 5. Rendimiento y accesibilidad (pestaña Lighthouse)

| Métrica | Sitio original | Mi versión |
| --- | --- | --- |
| Rendimiento | | |
| Accesibilidad | | |
| Buenas prácticas | | |

Métrica       Sitio original         Mi versión
Rendimiento         70                  100
Accesibilidad       90                  100
Buenas prácticas    73                  96
SEO                 100                 90

## 6. Hallazgos

| # | Hallazgo | Captura |
| --- | --- | --- |
| 1 | | |

| # | Hallazgo | Captura |
|---|---|---|
| 1 | El sitio utiliza la etiqueta `header` con el rol `banner`. | estructura-main.png |
| 2 | El contenido principal utiliza `main` con el identificador `root-app`. | estructura-main.png |
| 3 | El contenedor principal tiene fondo `#ebebeb`. | estructura-main.png |
| 4 | Se observó una regla CSS con ancho mínimo de `920px`. | estructura-main.png |
| 5 | La tipografía observada incluye Proxima Nova y alternativas como Roboto y Arial. | Estructura-main.png|
| 6 | Se observaron tamaños de texto de 13 px y 14 px. | Estructura-main.png |
| 7 | El margen lateral definido en una variable CSS es de 16 px. 
| Estructura-main.png|
| 8 | La pestaña Fetch/XHR muestra numerosas solicitudes y respuestas diferentes. | network-solicitudes.png |
| 9 | Una respuesta presenta datos estructurados en JSON con `records` y `status: 200`. | network-json.png |
| 10 | El almacenamiento local muestra las claves GCL y grecaptcha; también se observaron cookies. | application-storage.png |

## 7. Tres mejoras que hice en mi versión (H1.3)

1. **Adaptación a dispositivos móviles:** se implementó un diseño adaptable mediante CSS Grid y una regla media query para pantallas de hasta 480 px. Se comprobó su funcionamiento en 375 px y 1280 px.

2. **Buscador y filtros:** se implementó un buscador funcional con JavaScript que permite encontrar repuestos por nombre y filtrar productos por categorías como baterías, frenos y luces.

3. **Accesibilidad y claridad visual:** se agregó una etiqueta al campo de búsqueda, indicadores visibles al navegar con el teclado, mejor contraste visual y mayor legibilidad en los textos.


8. Tres pantallas recreadas (H1.2)

1. Pantalla de inicio y catálogo: muestra el nombre RepuestoMarket, el buscador, las categorías y los repuestos disponibles. Captura: repuestomarket-desktop.png.
2. Pantalla de categorías: permite filtrar los repuestos por baterías, frenos y luces. Se comprobó el funcionamiento del filtro de categorías.
3. Pantalla de detalle del producto: muestra el nombre y la descripción del repuesto seleccionado, con un botón para volver al catálogo. Captura: repuestomarket-detalle.png.

La recreación utiliza HTML, CSS y JavaScript propios, con una identidad visual diferente a la del sitio de referencia. Se comprobó su visualización en dispositivos de 375 px y 1280 px.
