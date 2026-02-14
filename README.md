# Video con Música Sincronizada

Proyecto web para reproducir un video con música sincronizada que comienza en el segundo 21.

## Archivos necesarios

Antes de publicar, asegúrate de tener estos archivos en la carpeta:

- `tu-video.mp4` - Tu archivo de video
- `tu-cancion.mp3` - Primera canción (comienza en el segundo 21)
- `tu-cancion2.mp3` - Segunda canción (comienza cuando termina la primera)

## Cómo publicar en GitHub Pages

1. **Renombra tus archivos:**
   - Renombra tu video a `tu-video.mp4`
   - Renombra tu primera canción a `tu-cancion.mp3`
   - Renombra tu segunda canción a `tu-cancion2.mp3`

2. **Sube el proyecto a GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Primer commit"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/TU-REPOSITORIO.git
   git push -u origin main
   ```

3. **Activa GitHub Pages:**
   - Ve a tu repositorio en GitHub
   - Click en "Settings"
   - Click en "Pages" en el menú lateral
   - En "Source" selecciona "main" branch
   - Click en "Save"
   - Espera unos minutos y tu sitio estará en: `https://TU-USUARIO.github.io/TU-REPOSITORIO`

## Características

- La primera canción comienza automáticamente en el segundo 21 del video
- Cuando termina la primera canción, comienza la segunda automáticamente
- Todo se mantiene sincronizado al pausar, adelantar o retroceder el video
