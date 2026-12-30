# CMD Systems – sitio web

HTML, CSS y JavaScript puro. No necesita instalar ni compilar nada.

## Estructura
- `public/index.html`: contenido y secciones
- `public/css/`: `base.css`, `theme.css`, `animations.css`
- `public/js/config.js`: **tus datos de contacto**
- `public/js/data.js`: servicios y diferenciadores
- `public/js/i18n.js`: traducciones ES/EN
- `public/js/main.js`: menú, formulario, idiomas
- `public/assets/`: favicon e ilustraciones de fondo
- `render.yaml`: configuración para Render

## Probar en tu computadora
Abre `public/index.html`, o ejecuta `python -m http.server 8000 --directory public`
y entra a http://localhost:8000

## Publicar en Render
1. Crea un repositorio en GitHub y sube el contenido de esta carpeta (`render.yaml` debe quedar en la raíz).

       git init
       git add .
       git commit -m "Sitio CMD Systems"
       git branch -M main
       git remote add origin https://github.com/TU_USUARIO/cmd-systems.git
       git push -u origin main

2. En https://dashboard.render.com elige **New > Blueprint**, conecta el repositorio y confirma.
3. Cada `git push` vuelve a desplegar el sitio.

Sin Blueprint: **New > Static Site**, Build Command vacío y Publish Directory `public`.

## Antes de lanzar
- Completa `public/js/config.js`.
- El formulario no envía por sí solo: abre WhatsApp o el correo con el mensaje escrito.
- Revisa la política de privacidad.
