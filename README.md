# Recetas para Freidora de Aire

Usa la siguiente página como REFERENCIA para reconstruir su estructura y diseño:

URL DE REFERENCIA:
https://chefluana200airfryer.lovable.app/

IMPORTANTE: realiza todo en UNA SOLA IMPLEMENTACIÓN. Evita iteraciones, análisis adicionales o modificaciones innecesarias para ahorrar recursos.

1. DISEÑO

Reproduce la estructura, secciones, colores, tipografía, espaciados, botones, imágenes y estilo visual general de la página de referencia.

Mantén el diseño responsive para computadora y móvil.

No agregues secciones nuevas ni rediseñes elementos innecesariamente.

2. IDIOMA

Todo el contenido visible debe quedar en español.

Traduce tanto el portugués como las palabras en inglés al español cuando exista una traducción natural.

Ejemplos:

"Air Fryer" → "Freidora de Aire"

"Download" → "Descargar"

"Reviews" → "Opiniones"

"Buy Now" → "Comprar Ahora"

"FAQ" → "Preguntas Frecuentes"

No traduzcas marcas ni nombres propios.

3. PRECIOS

Si existen dos opciones principales de compra:

Opción económica → $6.90

Segunda opción → $9.90

Estos precios deben reemplazar directamente los precios principales originales.

Para cualquier OTRO valor expresado en reales (R$), conviértelo aproximadamente a dólares y redondéalo al número entero más cercano.

No debe quedar ningún precio expresado en R$.

4. IMÁGENES

Reutiliza las imágenes existentes que puedan utilizarse.

NO generes imágenes nuevas innecesariamente.

Si una imagen contiene texto en portugués o inglés y modificarla requiere generar una imagen nueva, déjala temporalmente como está. Prioriza construir correctamente la página y ahorrar recursos.

5. COMPORTAMIENTO DE TODOS LOS BOTONES — MUY IMPORTANTE

La página debe tener UNA sección donde aparezcan las dos opciones de precio:

$6.90 y $9.90

Asigna a esa sección un identificador interno, por ejemplo:

id="precios"

TODOS LOS BOTONES GENERALES DE LA PÁGINA

Todos los botones de llamada a la acción que aparezcan antes o después de la sección de precios deben llevar al usuario hacia la sección de los dos precios.

Ejemplos:

"Comprar ahora"

"Lo quiero"

"Quiero acceder"

"Comenzar ahora"

"Obtener acceso"

"Quiero mis recetas"

Cualquier otro CTA de compra

TODOS deben hacer scroll hacia:

#precios

Preferiblemente utiliza desplazamiento suave (smooth scroll).

Estos botones NO deben abrir el checkout.

Su única función es llevar al usuario hasta la sección donde puede elegir entre $6.90 y $9.90.

6. ÚNICAMENTE DOS BOTONES PUEDEN IR AL CHECKOUT

Los enlaces externos de checkout deben utilizarse EXCLUSIVAMENTE en los botones correspondientes a las dos opciones de precio.

OPCIÓN 1 — $6.90

Botón de compra de $6.90:

https://pay.hotmart.com/U108690363K?off=3clfufs2&checkoutMode=10 

Este botón SÍ debe abrir directamente el checkout correspondiente.

OPCIÓN 2 — $9.90

Botón de compra de $9.90: 

https://pay.hotmart.com/U108690363K?off=i5cx2osq&checkoutMode=10

Este botón SÍ debe abrir directamente el checkout correspondiente.

REGLA DE NAVEGACIÓN

La lógica final debe ser exactamente:

Cualquier CTA general de la página
↓
Sección #precios
↓
El cliente elige una opción
↓
$6.90 → Checkout 1

o

$9.90 → Checkout 2

No coloques enlaces de checkout directamente en ningún otro botón de la página.

7. PRIORIDAD

Prioriza únicamente:

Estructura visual similar a la referencia.

Todo el texto en español.

Precio principal $6.90.

Segundo precio $9.90.

Todos los CTA generales → sección de precios.

Solo botón $6.90 → Checkout 1.

Solo botón $9.90 → Checkout 2.

Correcta visualización en móvil.

No realices tareas adicionales innecesarias.

Implementa directamente la página final procurando realizar la menor cantidad posible de modificaciones e iteraciones.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/d0cb8f07-a376-5a70-8337-0796b4374063).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
