# CV online | Jonatan Canchi

Landing page con mi currículum: Técnico Superior en Desarrollo de Software e Instructor de Formación Profesional, docente de Python, desarrollo web e Inteligencia Artificial.

🔗 **Ver la página:** https://cjonatanemanuel.github.io/cv/

![Vista en desktop, modo claro y oscuro](docs/preview-desktop.png)

## Funcionalidades

- **Mobile first.** Los estilos base son para celular; las media queries amplían el diseño para tablet (600px) y desktop (960px).
- **Modo claro y oscuro.** Si la persona no elige, la página respeta la preferencia del sistema. Si toca el botón, la elección se guarda en `localStorage`.
- **Descarga del CV en PDF** con un solo clic.
- **Formulario de contacto** que envía mails con [EmailJS](https://www.emailjs.com), sin necesidad de un servidor propio. Incluye validación de campos y un campo trampa contra bots.
- **Contacto por WhatsApp** con mensaje inicial ya escrito y botón flotante en mobile.
- **Accesibilidad:** navegación con teclado, foco visible, enlace para saltar al contenido, etiquetas en los campos y respeto por `prefers-reduced-motion`.

<img src="docs/preview-mobile.png" alt="Vista en celular, modo claro y oscuro" width="420">

## Diseño

La identidad visual sale del aula:

- **Modo claro:** una hoja de cuaderno cuadriculado, con la línea roja del margen y los títulos en azul birome.
- **Modo oscuro:** un pizarrón verde, con texto en tiza y detalles en amarillo.

En desktop, las fechas de la experiencia y la formación quedan del lado izquierdo de la línea del margen, como anotaciones en el cuaderno.

Tipografías: **Bricolage Grotesque** para los títulos y **Figtree** para el texto. Las dos están alojadas en el propio repositorio, así que la página no depende de servicios externos para mostrarse.

## Tecnologías

- HTML5 semántico
- CSS3: variables (custom properties), Grid, Flexbox, media queries y `color-mix()`
- JavaScript sin frameworks
- EmailJS para el envío de mails
- GitHub Pages para la publicación

## Estructura del proyecto

```
cv/
├── index.html
├── css/
│   └── styles.css        → estilos, modo claro y oscuro
├── js/
│   ├── config.js         → datos de conexión con EmailJS
│   └── main.js           → botón de modo oscuro y formulario
├── assets/
│   ├── cv/               → CV en PDF
│   └── fonts/            → tipografías
└── docs/                 → capturas para este README
```

## Cómo verlo en tu computadora

1. Cloná el repositorio:
   ```bash
   git clone https://github.com/cjonatanemanuel/cv.git
   ```
2. Abrí la carpeta en VS Code.
3. Hacé clic derecho en `index.html` y elegí **Open with Live Server**.

## Configuración de EmailJS

El archivo `js/config.js` tiene tres datos de la cuenta de EmailJS: `publicKey`, `serviceId` y `templateId`.

- La **Public Key** es pública a propósito y se puede subir al repositorio.
- La **Private Key** nunca se sube.
- La plantilla de EmailJS usa las variables `{{nombre}}`, `{{email}}` y `{{mensaje}}`, que coinciden con los campos del formulario.

## Actualizar el CV en PDF

Reemplazá `assets/cv/CV-Jonatan-Canchi.pdf` por la versión nueva, manteniendo el mismo nombre de archivo.

## Contacto

- 📧 cjonatanemanuel@gmail.com
- 💼 [LinkedIn](https://www.linkedin.com/in/jonatan-canchi/)
