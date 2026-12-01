# Verificación de entrega

Fecha de última revisión: 27 de noviembre de 2026.

- Generación: 36 páginas HTML (18 por idioma).
- Revisión estática: 1.482 rutas locales, anclas, metadatos, idioma, imágenes y catálogo M1/S70 correctos.
- Sintaxis PHP: archivos propios y biblioteca PHPMailer sin errores.
- Pruebas unitarias: 31 comprobaciones de validación, destinatarios, remitente, Reply-To y adjunto MIME.
- Prueba integrada: navegador HTTP de prueba → PHP real → servidor SMTP exclusivamente local. Contacto entregado al destino de ventas y empleo al destino de RRHH, ambos capturados localmente; sin correos externos.
- Rechazos verificados: CSRF inválido, origen distinto, producto inválido, honeypot, PDF falso, PDF demasiado grande y límite de intentos.
- Revisión visual en navegador: escritorio y móvil de 390 × 844; portada sin desbordamiento horizontal. Producto M1 completo, navegación y botones legibles.
- Flujo de aplicaciones: conserva producto y material en el formulario, incluso al cambiar de idioma.

Pruebas reproducibles:

```sh
node scripts/build.mjs
node scripts/check.mjs
php tests/forms.php
node tests/http.mjs
```

`tests/http.mjs` requiere PHP en PATH, o la variable `PHP_EXECUTABLE` con su ruta. Abre puertos exclusivamente en `127.0.0.1`, usa datos sintéticos y elimina su copia temporal de pruebas dentro de `work/`.

Pendiente únicamente en el hosting definitivo: configurar/verificar el transporte de correo de cPanel y comprobar la llegada real a ambos buzones. No se dispuso de una sesión de cPanel ni de credenciales SMTP. La aceptación local por SMTP no demuestra la entrega a los buzones comerciales.


## Revisión visual solicitada

- Fuente Poppins Black cargada (peso real 900) y párrafos Inter Medium (500), verificados en estilos calculados del navegador.
- Logotipo del encabezado sin palabra México ni separador. Selector regional con México primero.
- Tres panorámicas y seis materiales del RAR incorporados; indicadores, selección manual y teclado comprobados.
- La selección de imágenes de materiales mantiene idéntico el titular y el párrafo y conserva el material en la consulta.
- Portada con altura estable entre diapositivas: 540 px en escritorio y 682 px en la vista móvil probada de 390 px.
- Versión inglesa, mapas SVG renderizados y directorio con México primero y `rigelsa.com/mx/` comprobados.
- El backend PHP de empleo valida CV PDF/DOC/DOCX y el portafolio PDF obligatorio para Marketing.


## Revisión del 23 de noviembre

- Eliminados todos los controles de pausa de portada y materiales. La selección manual ya no detiene permanentemente la rotación.
- Portada configurada a 6.000 ms (antes 7.000 ms); materiales conservan 5.500 ms. Avance automático comprobado en navegador.
- Indicadores de portada con `border-radius: 50%`, comprobado en estilos calculados.
- Empleo visible en el menú principal; título, texto, áreas y campos equivalentes a Colombia, sin campo extra de mensaje.
- Portafolio visible y obligatorio al elegir Marketing; oculto, desactivado y no obligatorio al cambiar a otra área.
- 31 comprobaciones PHP y prueba HTTP → PHP → SMTP local correctas: tres mensajes capturados localmente (contacto, empleo normal y Marketing con CV y portafolio), sin envío a buzones externos. Se verifican From ventasmexico@rigelsa.com y To rrhh@rigelsa.com para empleo.
- Rechazo de Marketing sin portafolio, archivos falsos, formatos incorrectos y archivos de más de 5 MB. DOCX validado por la estructura del contenedor Word.
- Imagen de servicio técnico integrada con transparencia y tamaños responsive. Vista móvil de 390 px sin desbordamiento y formulario bilingüe.

## Correcciones de CTA, header y blog

- Un único CTA blanco por slide: «Conoce la M1» → `m1.html`; se conservan 6 segundos y círculos sin controles de pausa.
- «Solicitar» en servicio técnico → `contacto.html?producto=soporte`, sin enlace circular ni WhatsApp adicional.
- Ocho botones del directorio con icono SVG blanco y nombre de ciudad; sin texto WhatsApp ni punto separador.
- Selector de país en el header y eliminación de la franja descriptiva superior. Tipografía del menú contrastada con Ecuador en estilos calculados.
- Eliminados avisos estáticos de implementación; se conservan errores honestos al intentar enviar sin backend.
- Tres artículos originales, bilingües, con seis secciones, tablas, índice, dos fotografías, FAQ, artículos relacionados y JSON-LD por página. Enlaces de GS1 aportan la referencia técnica sobre calidad de códigos.
- Fotografías aportadas por el propietario: cinco imágenes en dos tamaños WebP.
- Validación: 36 páginas y 1.446 rutas; 31 comprobaciones PHP; prueba integrada con tres mensajes capturados solo por SMTP local.
- Revisión visual en escritorio y 390 × 844: header, selector regional, portada, blog y directorio sin desbordamiento.

## Correcciones del 26 de noviembre

- Títulos Poppins Bold 700 y textos pequeños superiores Poppins Regular 400; pesos comprobados en estilos calculados. Archivos TTF verificados con sus nombres de familia y estilo.
- Mérida fuera de la silueta, encima del pin, sin recuadro. Seis países con etiquetas negras exteriores, líneas guía y coordenadas comunes con el mapa.
- Bloque de soluciones y sus textos centrados; footer con mensaje de experiencia internacional y atención cercana; selector «Ecuador».
- Portada y catálogo con cuatro características por producto. Detalles y ficha imprimible M1 comparten 17 filas; S70 tiene tabla de cuatro filas, en ambos idiomas.
- Verificación de escritorio y móvil 390 × 844 sin desbordamiento. Se revisan las etiquetas SVG al reducir el ancho de la página.
- Generación y revisión estática: 36 páginas y 1.446 rutas locales correctas. No hay cambios en PHP ni en el flujo de correo.

## Ajuste de mapa y portada

- Eliminadas todas las líneas guía de los mapas de Latinoamérica y México. Los países conservan sus nombres negros dentro del SVG, más cerca de las siluetas y sin recuadros.
- Solo «Soluciones para México» se centra. Los nombres, descripciones breves y enlaces M1/S70 se alinean a la izquierda, con Poppins Bold e Inter Medium.
- Retiradas las listas de características de la portada; se conservan en el catálogo y las fichas de producto.

## WhatsApp global y espaciado de contacto

- Botón flotante en las 36 páginas: contacto de México, icono local, etiqueta accesible en el idioma correspondiente y apertura con `noopener noreferrer`. Se oculta al imprimir.
- Eliminado «Tu siguiente paso» y su equivalente inglés del bloque de cotización. Separación título/párrafo de 10 px e interlineado de párrafo de 1.5.
- Título de soluciones centrado; nombres, párrafos y enlaces de producto alineados a la izquierda.

## Regresión del carrusel con CSP de cPanel

- Reproducido en `https://rigelsa.com/mx/` y en localhost sirviendo la CSP exacta de `.htaccess`: al seleccionar la primera diapositiva, quedaba con `visibility:hidden` y `position:absolute`, y el hero medía 0 px. El script servido en producción y el local tenían SHA256 idéntico.
- Eliminada la medición JavaScript y todos sus estilos temporales. CSS Grid reserva el espacio de los tres slides; los inactivos usan `visibility:hidden`, `hidden` e `inert`.
- Dos ciclos automáticos completos 1→2→0→1→2→0: seis muestras con altura 540 px, contenido visible y cero estilos inline.
- Selección manual de los tres slides a 1732 y 1406 px: altura 540 px. A 760 px: 661.78 px. A 390 px: 681.53 px. Altura estable en cada ancho y sin desbordamiento.
- Inglés móvil: tres selecciones correctas, 681.53 px. El carrusel de materiales conserva selección y enlace de consulta con el material correspondiente.
- Se mantienen 6 segundos, indicadores circulares y ausencia de controles de pausa. Los recursos del carrusel llevan versión de caché.
- Las comprobaciones se realizaron con la política de cPanel activa, sin permitir estilos inline.


## Panorámicas y contacto, 27 de noviembre de 2026

- Nuevas fotos de champú y pouch comprobadas visualmente en la portada. Párrafo del primer slide: «Ingresa la información e imprime en tu envase.»; el segundo habla de fechas y lotes claros y legibles. Ambos traducidos al inglés.
- Las 36 páginas incluyen un único botón flotante de WhatsApp. Todos los bloques compartidos de cotización enlazan al número 529996351998 y abren con `noopener noreferrer`.
- Animación CSS `whatsapp-nudge` y halo `whatsapp-halo`, ciclo de 7 segundos, pausa al hover/focus y desactivación con movimiento reducido. Estilos calculados comprobados en escritorio y móvil inglés.
- SVG validado: seis países con fill-opacity 0.6, etiquetas negras de 25.2 unidades y ninguna línea guía. Comprobación visual en Quiénes somos.
- Hero de escritorio: 540 px, tres slides comparten espacio, solo el activo visible y cero estilos inline. Vista móvil inglesa de 390 × 844: 651.22 px, sin desbordamiento horizontal. Se conserva la CSP de cPanel y la corrección del carrusel.
- Build y comprobación: 36 páginas, 1.470 rutas locales correctas, JavaScript y git diff --check sin errores. No cambia el backend PHP.


## Peso de títulos, 30 de noviembre de 2026

- Poppins SemiBold real, OS/2 usWeightClass 600 verificado en el archivo TTF; títulos e índice/tablas usan 600.
- Estilos calculados de portada: familia Poppins y peso 600 en hero, aplicaciones, presencia, productos, soporte y cotización; párrafos Inter 500.
- Vista móvil inglesa 390 × 844: Poppins 600, sin desbordamiento horizontal; hero estable de 651.22 px.
- Las 36 páginas precargan SemiBold y enlazan rigel.css?v=20261130-semibold. Build, JavaScript y 1.470 rutas locales correctos.


## Directorio y mapas, 30 de noviembre de 2026

- Seis SVG individuales con fill-opacity 0.6, sin atenuación adicional por CSS. Tamaño calculado en escritorio: 216 × 230.39 px, 20% más que 180 × 192.
- Directorio en ambos idiomas con dl/dt/dd y campos en orden: dirección, teléfono, correo, horario, sitio web; datos ausentes omitidos. Colombia muestra Bogotá y Barranquilla; Ecuador conserva Guayaquil y Quito.
- Ocho enlaces por ciudad con destino wa.me correcto, fondo transparente, icono y texto verde #087c2f. Se conserva el contacto flotante global animado.
- Etiqueta de Mérida visualmente separada del contorno en Inicio; posición vinculada al mismo SVG al hacer zoom.
- Build de 36 páginas, 1.470 rutas locales y JavaScript correctos. Vista móvil inglesa sin desbordamiento en documento ni en cuerpos de las seis tarjetas. Se conserva Poppins SemiBold 600.


## Catálogo de productos, 30 de noviembre de 2026

- Catálogo con dos tarjetas HTML, M1 y S70, precategorías Codificadora/Tintas y altura 12.7 mm. Filtro de texto sin sensibilidad a tildes; contador singular/plural y estado vacío con restablecimiento, en ES/EN.
- Prueba de interacción en navegador: Tintas → 1 S70; texto sin coincidencias → 0 y estado vacío; restablecer → 2; portatil → 1 M1; altura 12.7 → 2. Inglés solvent → 1 S70.
- Clic en cada tarjeta abre m1.html y s70.html respectivamente. Páginas de detalle conservadas sin cambios.
- Foco de teclado en M1: transform matrix con desplazamiento Y=-3 y transición 0.35 s. Hover usa la misma regla; movimiento reducido desactiva desplazamiento y transición.
- Móvil inglés 390 × 844: una columna, ancho de documento 375 px sin desbordamiento, Poppins 600 en título; filtros y contador operativos.
- Catálogo y controles compatibles con CSP de cPanel: sin estilos inline ni código insertado por eval. Controles ocultos sin JavaScript, tarjetas siempre disponibles en HTML.
- Build y revisión: 36 páginas, 1.468 rutas locales correctas, sintaxis de catalog.js añadida al check existente.


## Tercer slide y pulso de WhatsApp, 30 de noviembre de 2026

- Tercer slide con hero-tienda-1920.webp cargado, imagen completa y altura estable de 540 px en escritorio bajo la CSP de cPanel.
- Botón con whatsapp-breathe, duración 2.4 s, iteración infinita y estado running. Dos muestras de transform de escala: 1.03368 y 1.00686; se comprueba el cambio real de tamaño, sin los intervalos inmóviles de la animación anterior. Halo sincronizado cada 2.4 s.
- Contacto inglés en móvil 390 × 844: animación running, duración 2.4 s y escala 1.00208, sin desbordamiento (documento de 375 px).
- Las 36 páginas incluyen exactamente un botón flotante y la nueva versión de CSS 20261130-pulse. Las dos portadas usan la imagen nueva en el tercer slide; los otros slides mantienen sus imágenes.
- Build: 36 páginas, 1.468 rutas locales y JavaScript correctos; git diff --check sin errores.


## Revisión editorial de M1 y soporte, 30 de noviembre de 2026

- Revisadas las descripciones comerciales de M1/S70 y los mensajes de Inicio, catálogo, aplicaciones, soporte y contacto, con traducción inglesa correspondiente. Se conserva el párrafo exacto solicitado anteriormente para el slide de champú.
- Servicio técnico adaptado al enfoque de Colombia: mantenimiento preventivo/correctivo, evaluación de síntomas y pasos para restablecer operación; solo M1. Solicitar conserva contacto.html?producto=soporte. El formulario no cambia ni exige adjuntos.
- Segundo slide con hero-conservas-1920.webp cargado y altura estable de 540 px en escritorio. Móvil inglés 390 × 844: hero de 681.53 px, versión hero-conservas-960.webp y documento de 375 px sin desbordamiento.
- Página inglesa de soporte revisada en móvil: texto completo, CTA correcto y pulso whatsapp-breathe activo. Bloque de servicio revisado visualmente en escritorio.
- Las tablas técnicas de src/products.mjs y la ficha M1 permanecen sin cambios. Solo se actualiza la redacción comercial; no se incorporan modelos, garantías o prestaciones no autorizados.
- Build: 36 páginas y 1.468 rutas locales correctas, JavaScript y git diff --check sin errores.

## Directorio compacto, 1 de diciembre de 2026

- Orden del directorio en ambos idiomas: México, Ecuador, Colombia, Brasil, Venezuela y Chile. Se mantienen los datos y enlaces de cada país.
- Mapas colocados al lateral del contenido, sin reservar un encabezado de 230 px. Separación calculada entre el título del país y el primer campo: 12 px en las seis tarjetas.
- Cada tarjeta usa su propia altura; campos separados por 12 px. Ecuador conserva las direcciones de Guayaquil y Quito en lectura vertical.
- Revisión visual en escritorio bajo la CSP de cPanel. Móvil inglés a 390 × 844: seis tarjetas y documento sin desbordamiento; mapa reducido para dar prioridad al ancho del texto.
- Build: 36 páginas, 1.468 rutas locales y JavaScript correctos; git diff --check sin errores.

## Tarjetas del mismo tamaño, 1 de diciembre de 2026

- Directorio con filas de igual altura mediante CSS Grid (grid-auto-rows: 1fr) y tarjetas estiradas. Las seis comparten la altura requerida por el contenido más extenso, sin cortar datos y conservando espacios vacíos donde hay menos información.
- Escritorio a 1258 px: seis tarjetas de 547.5 × 672.53 px. Móvil inglés a 390 × 844: seis tarjetas de 339 × 665.09 px. Sin desbordamiento del contenido o documento.
- Se conserva la separación de 12 px entre título y primer campo, así como México primero y Ecuador segundo.
- Build de 36 páginas, 1.468 rutas locales y JavaScript correctos; git diff --check sin errores.

## WhatsApp alineado al pie, 1 de diciembre de 2026

- Tarjetas con contenido superior independiente y fila de enlaces de ciudad empujada al pie mediante Flexbox y margin-top: auto. Se conservan las alturas iguales del directorio y el mapa lateral.
- Escritorio: seis tarjetas de 682.53 px; fila de enlaces a 612.53 px del inicio de cada tarjeta y a 28 px del borde inferior.
- Móvil inglés a 390 × 844: seis tarjetas de 675.09 px; enlaces a 24 px del borde inferior en todas. Sin desbordamiento.
- Los ocho destinos de WhatsApp y el orden México/Ecuador permanecen intactos. Build: 36 páginas, 1.468 rutas locales y JavaScript correctos; git diff --check sin errores.
