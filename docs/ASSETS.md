# Recursos

Recursos descargados el 19 de noviembre de 2026 para la web autorizada de Rigel México:

| Archivo local | Fuente |
| --- | --- |
| `rigel-logo.png` | https://rigelsa.com/co/assets/brand/rigel-horizontal.png |
| `favicon.png` | https://rigelsa.com/co/assets/brand/rigel-favicon.png |
| `m1-700.webp`, `m1-1300.webp` | https://rigelsa.com/co/assets/productos/m1/principal.webp (recorte de margen transparente y redimensionado, sin cambiar el equipo) |
| `s70.webp` | https://rigelsa.com/co/assets/productos/s70/principal.webp |
| `application-food.webp` | https://rigelsa.com/co/assets/aplicaciones/materiales/empaques-flexibles.png |
| `application-cosmetics.webp` | https://rigelsa.com/co/assets/aplicaciones/materiales/frascos-cosmeticos.png |
| `application-packaging.webp` | https://rigelsa.com/co/assets/aplicaciones/materiales/tapas.png |
| `Inter.ttf` | https://rigelsa.com/co/assets/fonts/Inter-Variable.ttf |
| `og-rigel.jpg` | Composición gráfica con logotipo y fotografía M1 anteriores |

Las imágenes de aplicación se presentan como **ilustrativas**. No constituyen testimonios, clientes reales ni ensayos certificados por Rigel México. En esta revisión se incorporaron las imágenes del archivo `F:/Rigel/web_mexico.rar`, suministradas por el propietario.

Inter: fuente de Rasmus Andersson, SIL Open Font License 1.1 (incluida en `public/assets/Inter-LICENSE.txt`). PHPMailer 7.2.0: https://github.com/PHPMailer/PHPMailer/releases/tag/v7.2.0, licencia LGPL 2.1 incluida junto al código. Solo se usa el núcleo PHPMailer/SMTP/Exception; no se integra autenticación OAuth ni un servicio de terceros.


## Imágenes suministradas en web_mexico.rar

- `slide.jpg` → `hero-cosmetica-{960,1920}.webp`.
- `Codificación de productos en supermercado copia.jpg` → `hero-productos-{960,1920}.webp`.
- `Lata de atún invertida en supermercado.png` → `hero-alimentos-{960,1920}.webp`.
- `MATERIALES/a0233412-5beb-453d-a096-20d69e15a745.png` → `material-carton-{140,900}.webp`.
- `MATERIALES/d88b1c18-a106-4e26-ab79-abe0f2c9a8b8.png` → `material-plastico-{140,900}.webp`.
- `MATERIALES/d963fc5e-6c45-482f-b412-d3edda5d85e3.png` → `material-vidrio-{140,900}.webp`.
- `MATERIALES/Etiqueta de salsa sin logotipo ni lima.png` → `material-envases-{140,900}.webp`.
- `MATERIALES/fundas.jpg` → `material-flexible-{140,900}.webp`.
- `MATERIALES/pescaod al vacio.jpg` → `material-vacio-{140,900}.webp`.

Se optimizaron a WebP y tamaños responsive, sin alterar el producto ni incrustar textos comerciales.

## Tipografía y mapas

Poppins Black (peso 900): https://github.com/google/fonts/tree/main/ofl/poppins, licencia SIL OFL incluida como `Poppins-LICENSE.txt`. Inter se usa en peso Medium (500).

Los mapas `map-*.svg` se generaron con contornos geográficos de Natural Earth 1:110m: https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_110m_admin_0_countries.geojson. Natural Earth es de dominio público: https://www.naturalearthdata.com/about/terms-of-use/. Son siluetas de relleno continuo, sin patrones de puntos. El mapa local de México tiene un único pin para Mérida. No se modifica una ubicación a partir del idioma o de la IP.

Directorio y estructura institucional: https://rigelsa.com/co/quienes-somos.html, adaptado con México primero y URL `https://rigelsa.com/mx/`.


## Servicio técnico, 23 de noviembre de 2026

Imagen suministrada por el propietario: `Despiece de impresora industrial azul.png`. Se generaron `servicio-tecnico-despiece-700.webp` y `servicio-tecnico-despiece-1200.webp`, conservando la transparencia y el encuadre completo. Se usa como ilustración del servicio técnico, sin atribuirle un modelo de producto distinto al catálogo.

## Material M1 del ZIP, 23 de noviembre de 2026

Archivo suministrado por el propietario: `drive-download-20261123T195219Z-1-001.zip`. Se incorporan fotografías sin alterar el equipo ni la codificación: `m1.png` → `m1-pantalla`, `m1_1.png` → `m1-caja`, `m1_2.png` → `m1-envase`, `m1_3.png` → `m1-botella`, `m1_4.png` → `m1-detalle`. Cada fotografía se optimiza a WebP de 640 y hasta 1080 px. No se incorporan las infografías del ZIP como especificaciones no verificadas.

Referencia del header: https://rigelsa.com/ (Trebuchet MS, 15 px, peso 600, altura 86 px y marca 178 px en escritorio). El blog contiene redacción original en ambos idiomas; el apartado de lectura y verificación de códigos enlaza las guías oficiales de GS1, sin atribuir ensayos ni certificaciones a la M1.

## Tipografía y fichas, 26 de noviembre de 2026

Poppins Bold 700 y Regular 400 descargadas del repositorio oficial de Google Fonts: https://github.com/google/fonts/tree/main/ofl/poppins. Reutilizan la licencia OFL incluida. Black queda como recurso histórico sin uso en las páginas actuales.

Datos técnicos contrastados con https://rigelsa.com/productos/m1?lang=es y https://rigelsa.com/productos/s70?lang=es el 26 de noviembre. Se incluyen las características físicas de los productos, sin trasladar garantías, colores disponibles ni contenido del kit entre mercados.

Los textos y líneas guía de los mapas se guardan dentro de los SVG, con un único `viewBox` para geometría y etiquetas. Se elimina la etiqueta HTML superpuesta de Mérida.


## Nuevas panorámicas, 27 de noviembre de 2026

Fotografías suministradas por el propietario: `Impresión industrial nítida en botella de champú (1).png` y `Pouch crema con código negro sobre mesa.png`. Se convierten a `hero-shampoo-{960,1920}.webp` y `hero-pouch-{960,1920}.webp` conservando encuadre y proporción, sin modificar el producto ni los códigos. Sustituyen las imágenes de champú y vitamina de los dos primeros slides en ambos idiomas.

El mapa de Latinoamérica mantiene sus contornos y etiquetas negras sin líneas guía: tamaño de etiqueta 25.2 unidades (70% de 36) y opacidad 0.6 exclusivamente en los seis países azules.


## Poppins SemiBold, 30 de noviembre de 2026

`Poppins-SemiBold.ttf` procede del repositorio oficial Google Fonts: https://github.com/google/fonts/blob/main/ofl/poppins/Poppins-SemiBold.ttf. Peso OS/2 verificado: 600. Reutiliza la licencia SIL OFL incluida. Sustituye Bold como fuente activa de títulos y como precarga; Regular 400 e Inter Medium 500 conservan su función.


## Directorio y etiqueta local, 30 de noviembre de 2026

Los SVG individuales de México, Colombia, Ecuador, Brasil, Venezuela y Chile usan fill-opacity 0.6, igual que los países destacados en el mapa general; su opacidad de elemento es 1 para evitar una segunda atenuación. La etiqueta de Mérida permanece en el mismo viewBox, ahora en x=355, y=210, sin línea guía ni superposición HTML.

Orden de campos y teléfonos por ciudad contrastados con el código público de Ecuador: https://rigelsa.com/js/app.js?v=20261110-3 (directorio de sedes). Se conserva la URL México rigelsa.com/mx/, los datos y horarios comerciales ya configurados para este sitio; no se copian los estilos ni el antiguo dominio rigel-mexico.com.


## Catálogo de Ecuador, 30 de noviembre de 2026

Referencia solicitada: https://rigelsa.com/productos.html. Estructura y comportamiento contrastados con https://rigelsa.com/js/app.js?v=20261110-3 (tarjetaProducto/renderProductos) y https://rigelsa.com/css/styles.css?v=20260902-5 (tarjetas, filtros y hover). La animación final de referencia desplaza la imagen 3 px hacia arriba con transición de 0.35 s. Se reutilizan las fotografías originales locales m1-700.webp y s70.webp, sin nuevas descargas ni alteraciones de productos. No se incorporan modelos, disponibilidad o precios de Ecuador.


## Tercer slide de Inicio, 30 de noviembre de 2026

Fotografía suministrada por el propietario: Impresora azul en tienda de barrio.png. Se conserva la composición y se convierte a hero-tienda-960.webp (960 × 399) y hero-tienda-1920.webp (1920 × 799), WebP calidad 92. Se reemplaza la foto anterior de la lata en el tercer slide, en español e inglés. Los nombres nuevos de archivo evitan reutilizar la imagen antigua en caché.


## Conservas y referencia editorial de Colombia, 30 de noviembre de 2026

Imagen suministrada por el propietario: Códigos de lote en conservas artesanales.png. Se convierte sin cambiar su composición a hero-conservas-960.webp (960 × 400) y hero-conservas-1920.webp (1920 × 800), WebP calidad 92. Sustituye únicamente la fotografía del segundo slide de Inicio, en español e inglés.

Referencias de redacción consultadas: https://rigelsa.com/co/js/products.js?v=982bb5be20c58f53 (descripciones de M1/S70) y https://rigelsa.com/co/js/app.js?v=832f8222be13a745 (supportBlock). La versión México adapta la redacción a su catálogo M1/S70, con cambios de vocabulario y tono de tú. No se trasladan las especificaciones numéricas de Colombia ni otros modelos de su catálogo.


## Sustitución del segundo slide por escena en tienda

Imagen del propietario: Tarro, salsa y granola en tienda.png. Se convierte a hero-conservas-tienda-960.webp y hero-conservas-tienda-1920.webp conservando proporción y encuadre, con WebP calidad 92. Reemplaza la fotografía anterior de conservas solo en el segundo slide del bloque principal de Inicio, en ES/EN. Los textos comerciales, el orden del carrusel y las demás imágenes permanecen iguales.
