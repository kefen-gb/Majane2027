# KEFEN · Majane 2027

## Archivos
- index.html / styles.css / app.js: la web.
- config.js: links de Drive, Spotify, texto de la carta, apertura de la máquina y datos de Supabase.
- storage.js: conexión con Supabase.
- supabase.sql: crea la tabla de momentos y sus permisos.

## Pasos
1. Crear proyecto en supabase.com y ejecutar supabase.sql en el SQL Editor.
2. Copiar la URL y la anon key (Settings > API) en config.js.
3. Pegar los links de Spotify y el texto de la carta en config.js.
4. Hostear la carpeta en Netlify, Vercel o GitHub Pages (no funciona dentro de un artifact de claude.ai).
5. Generar el QR con la URL pública.

## Máquina de recuerdos
- Con `abiertaParaTodos: false`, cada persona abre la máquina después de mandar su momento (se recuerda en su dispositivo).
- Con `abiertaParaTodos: true`, la máquina está abierta para todos desde el principio.
- Para borrar un momento, usar Table Editor en Supabase.
