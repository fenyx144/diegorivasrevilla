## Portafolio personal (1 página)

Esta es una **web 1‑página** (sin frameworks) tipo portafolio/blog, con:
- Secciones: Perfil, Habilidades, Experiencia, Proyectos, Fotos, Contacto
- **Switch de idioma**: ES / EN / RU
- **Tema**: claro/oscuro
- Diseño moderno y responsive

### Cómo usar

1) Recomendado: levanta un servidor estático (mejor que abrir el archivo directo).

**Opción A (Python):**

```bash
python -m http.server 5500
```

Luego abre `http://localhost:5500/`.

**Opción B (VS Code / Live Server):** abre la carpeta y usa Live Server.

2) Personaliza `index.html` (opcional):
- LinkedIn (si lo usas)
- Link a tu CV PDF (si lo tienes)

3) Coloca tus fotos en la carpeta `assets/` con estos nombres (JPG o PNG):
- `assets/tu-foto-1.jpg` (retrato, foto principal)
- `assets/tu-foto-2.jpg` (casual)
- `assets/tu-foto-3.jpg` (actividad/voluntariado o naturaleza)
- `assets/tu-foto-4.jpg` (opcional)

**Galería de naturaleza (hobby):**
- `assets/galeria-1.jpg`
- `assets/galeria-2.jpg`
- `assets/galeria-3.jpg`

Si un archivo no existe, verás un placeholder en la página (no se rompe el diseño).

### Fotos de apoyo (legales y “humanas”)

En el “hero” hay **imágenes de apoyo** (matemática / física / running), un avatar humano y 3 imágenes “Rusia” que son **SVG locales**:

- `assets/support-math.svg`
- `assets/support-physics.svg`
- `assets/support-running.svg`
- `assets/support-human.svg`
- `assets/support-russia-1.svg`
- `assets/support-russia-2.svg`
- `assets/support-russia-3.svg`

Opciones recomendadas:
- Descarga imágenes con licencia gratuita desde Unsplash o Pexels y guárdalas en `assets/`.
- Luego reemplaza los `<img src="...">` por rutas locales (ej. `./assets/support-math.jpg`).

Consejo: usa imágenes con personas reales (humanas, carismáticas) pero que no distraigan; mejor fondos “limpios” y luz natural.

### Publicar (opciones rápidas)

- **GitHub Pages**: sube estos archivos a un repo y activa Pages.
- **Netlify / Vercel**: arrastra la carpeta o conecta el repo.
- **Heroku** (si lo necesitas): sirve como sitio estático, pero GitHub Pages/Netlify suele ser más directo para HTML/CSS/JS.

Si me pasas tu **nombre, edad (opcional), email, GitHub, y 1–2 logros** (por ejemplo: olimpiadas, proyectos, notas, cursos), te lo dejo con texto final más sólido.

