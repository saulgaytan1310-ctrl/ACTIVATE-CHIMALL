# Deportivo Tepalcates — sitio web

Sitio web estático multipágina con diseño Liquid Glass, pensado para presentarse en escritorio, tablet y celular.

## Páginas incluidas

- `index.html` — Inicio.
- `conocenos.html` — Presentación e historia documentada.
- `instalaciones.html` — Instalaciones deportivas.
- `deportes.html` — Disciplinas asociadas al complejo y a la oferta municipal.
- `beneficios.html` — Beneficios generales de las disciplinas.
- `galeria.html` — Galería con filtros y ampliación de fotografías.
- `activate-chimal.html` — Actívate Más Chimal, seis funciones principales, seis espacios para capturas y botón APK.
- `fitnova.html` — Apartado de Fit Nova, con credenciales de los ocho integrantes y QR integrado.
- `ubicacion.html` — Mapa y rutas desde Nezahualcóyotl, Pantitlán, Chicoloapan y Texcoco.
- `fuentes.html` — Fuentes y créditos de fotografías.

## Cómo abrirlo

1. Descomprime el ZIP.
2. Abre `index.html` en un navegador.
3. Para una experiencia más estable, sirve la carpeta mediante un servidor local. Por ejemplo, con Python:

   ```bash
   python -m http.server 8000
   ```

   Después abre `http://localhost:8000`.

No requiere Node.js, instalación de paquetes ni base de datos.

## Cómo agregar tu APK

Copia tu archivo APK a `assets/apk/` y nómbralo exactamente:

`Activa-te-Chimal.apk`

El botón de descarga de `activate-chimal.html` revisa si el archivo está presente. Mientras no exista, muestra un mensaje con la ruta donde debes colocarlo.

## Cómo agregar las seis capturas de Actívate Más Chimal

Coloca las capturas en `assets/activa/screens/` con estos nombres:

- `funcion-1.jpg` — contador de pasos GPS.
- `funcion-2.jpg` — mapa integrado con GPS.
- `funcion-3.jpg` — personalización de menús.
- `funcion-4.jpg` — inicio de sesión.
- `funcion-5.jpg` — entrenamientos personalizados.
- `funcion-6.jpg` — rachas.

Los espacios de `activate-chimal.html` detectan las imágenes automáticamente. Basta con agregar los seis archivos en la carpeta y recargar la página. Revisa `assets/activa/screens/LEEME.txt`.

## Cómo agregar el QR y las fotos de Fit Nova

- QR: ya está integrado en `assets/fitnova/qr-fitnova.png`; el botón abre el documento codificado en el QR.
- Fotos: coloca `integrante-1.jpg`, `integrante-2.jpg`, etc. en `assets/fitnova/team/`.
- Las ocho credenciales y el QR de Fit Nova ya están incluidos. Puedes reemplazarlos manteniendo las rutas correspondientes y editar las descripciones de cada integrante en `fitnova.html`.

## Fotografías reales del deportivo

La galería utiliza fotografías remotas de publicaciones que documentan el complejo o eventos realizados allí (2013, 2014, 2018, 2021 y 2026). Los enlaces de crédito aparecen junto a las fotos y en `fuentes.html`.

**Importante:** las imágenes se cargan desde sus sitios originales; por eso el navegador requiere conexión a Internet y el propietario del sitio de origen puede cambiar o retirar la imagen. No se pudieron empaquetar copias locales de estas imágenes desde el entorno de creación. Para una publicación final, conviene solicitar permiso a los titulares y reemplazarlas por fotografías autorizadas o propias si es necesario.

## Rutas y tiempos

La página de ubicación abre Google Maps con los cuatro orígenes solicitados y permite elegir transporte público o automóvil. Los tiempos mostrados son rangos orientativos de planificación, no estimaciones en tiempo real. Confirma la ruta y los transbordos en Google Maps antes de salir.

## Créditos y alcance

El sitio es un proyecto informativo independiente; no es el sitio oficial del Ayuntamiento ni del IMCUFIDECH. Algunas disciplinas se documentan a nivel municipal y no se garantiza que todas tengan grupos activos simultáneamente dentro del deportivo. Horarios, costos, inscripciones y disponibilidad se deben confirmar directamente.

Consulta `fuentes.html` para los enlaces utilizados.


Actualización de Fit Nova: se integraron las ocho credenciales recibidas y se añadieron los nombres con sus tildes correctas; también se integró el QR de presentación en `assets/fitnova/team/` (integrante-1.jpg a integrante-8.jpg). La galería tiene efecto de elevación, brillo y zoom accesible. La página Actívate Más Chimal ahora usa una fotografía del Deportivo como fondo y una paleta más viva.


Actualización visual: el footer de `index.html` se replica en las diez páginas. El fondo fotográfico del Deportivo y la paleta azul eléctrico, cian, morado y amarillo se aplican de forma global.
