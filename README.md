# CSA Argentina Inspection

Sitio estático de CSA Argentina Inspection, reconstruido a partir del proyecto de Webflow (`csaargentinainspection`).
HTML, CSS y JS puros, sin build.

## Estructura

```
index.html        Página única: Inicio, Nosotros (Misión, Visión, Valores), Servicios, Contacto
css/base.css      Reset y navbar responsive (reemplaza webflow.css)
css/styles.css    Clases del sitio generadas desde los estilos de Webflow (desktop, 991px, 767px, 479px)
css/global.css    Contenido del componente "Styles"
js/main.js        Menú mobile y aviso cuando no hay cliente de correo (mismo código que en Webflow)
```

## Verlo en local

```bash
python3 -m http.server 8000
```

## Diferencias con el sitio de Webflow

- **WhatsApp**: en Webflow el botón y la burbuja abrían `wa.me/1124895001` (sin código de país, no abre el chat)
  y el WhatsApp del footer apuntaba a otro número (`1158009215`). Ahora los tres abren `wa.me/5491124895001`,
  que es el número que muestra el sitio.
- **Email del footer**: no tenía link; ahora abre `mailto:info@csainspection.com`.
- **"Buenos Aires, Argentina"** en el footer estaba enlazado a un teléfono; ahora es texto.
- Se dejaron afuera dos bloques que en Webflow estaban ocultos: la sección de preguntas "¿Dudas?"
  (era contenido de otro sitio) y un modal de la Política de Imparcialidad. El link a la política
  sigue abriendo el PDF.
- **Tipografía**: Droid Sans/Serif ya no está en Google Fonts; se usa Noto Sans/Serif.
- **Imágenes y PDFs**: se cargan desde el CDN de Webflow.
- La página **Styleguide** (borrador) no se exportó.
