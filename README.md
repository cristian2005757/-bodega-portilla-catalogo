# Bodega Portilla — Catálogo mayorista

> Catálogo web estático para Bodega Portilla (cliente real). Optimizado para acceso rápido a PDFs y distribución por WhatsApp.

![Preview del catálogo](assets/og-image.png)

---

## Trabajo real / Alcance

**Proyecto realizado para un cliente real.** Publicado como muestra de portafolio con permiso del cliente.

Bodega Portilla es un mayorista de suplementos, aceites naturales y cremas en Cúcuta. Necesitaban un catálogo digital que sus comerciales pudieran compartir por WhatsApp e Instagram, que cargara rápido en móvil y permitiera a los compradores revisar productos antes de cotizar.

### Qué entregué

| Entregable | Descripción |
|------------|-------------|
| **Landing comercial** | Hero con CTAs claros, sección de categorías y bloque de última actualización |
| **Buscador sin backend** | Búsqueda por términos (proteína, omega, colágeno...) y filtros por categoría |
| **Vista previa PDF** | Modal con preview antes de descargar; fallback para móviles |
| **PWA ligera** | Modo offline para ventas en zonas con mala señal |
| **SEO y Open Graph** | Preview bonito al compartir en WhatsApp, con título e imagen |
| **Versionado visible** | Fecha de actualización y changelog para trazabilidad |
| **Tracking opcional** | Eventos por catálogo para decisiones de negocio |

### Qué resolví

- **Carga lenta en móvil** → CSS preload, assets externos, fuentes fluidas
- **PDFs “a ciegas”** → Preview en modal + descarga directa
- **Dificultad para encontrar productos** → JSON con tags + búsqueda normalizada (incluye tildes)
- **Mala señal en campo** → Service Worker cacheando la app
- **Enlaces feos al compartir** → Meta tags Open Graph y Twitter Card
- **“¿Cuándo actualizaron el catálogo?”** → `version.json` + CHANGELOG

---

## Stack

| Tecnología | Uso |
|------------|-----|
| HTML5 | Semántico, accesible (WCAG AA) |
| CSS3 | Variables, Grid, `clamp()`, `:focus-visible` |
| Vanilla JS | Sin frameworks; fetch, filtros, búsqueda |
| JSON local | `data/catalogo.json`, `data/version.json` |
| PWA | manifest.json + Service Worker |
| CI | GitHub Actions (validación de JSON) |

---

## Demo

**URL:** [bodega-portilla-catalogo.vercel.app](https://bodega-portilla-catalogo.vercel.app)

---

## Uso local

```bash
npm start   # http://localhost:3000
```

---

## Actualizar el catálogo

### 1. Productos

Edita `data/catalogo.json`:

```json
{
  "items": [
    {
      "id": "nuevo-id",
      "title": "Nombre del catálogo",
      "category": "categoria-id",
      "categoryLabel": "Etiqueta visible",
      "description": "Descripción corta",
      "pdf": "pdfsportilla/archivo.pdf",
      "tags": ["proteina", "omega", "colageno"]
    }
  ]
}
```

### 2. Versión

Edita `data/version.json`:

```json
{
  "date": "2025-02-20",
  "version": "1.1.0",
  "changelog": "Descripción del cambio"
}
```

### 3. Changelog

Añade la entrada correspondiente en `CHANGELOG.md`.

### 4. PDFs

Coloca los PDFs en `pdfsportilla/` y actualiza las rutas en `catalogo.json`.

---

## Deploy

- **Vercel / Netlify:** Conecta el repo y despliega. No requiere build.
- **GitHub Pages:** Publica la carpeta raíz como sitio estático.

---

## Analytics (opcional)

Para medir qué catálogos se usan más:

1. Edita `js/config.js` y activa `analyticsId` (GA4) o `plausibleDomain`.
2. Añade el script de Google Analytics o Plausible en el `<head>` de `index.html`.

Se emiten eventos `catalog_preview` y `catalog_download` con el nombre del PDF.

---

## Estructura del proyecto

```
├── index.html
├── manifest.json
├── sw.js
├── css/main.css
├── js/
│   ├── app.js
│   └── config.js
├── data/
│   ├── catalogo.json
│   └── version.json
├── pdfsportilla/          # PDFs aquí
├── assets/
│   └── og-image.png
├── CHANGELOG.md
└── .github/workflows/ci.yml
```

---

## Licencia

Uso interno Bodega Portilla.

---

### Para GitHub

**Nombre del repo:** `bodega-portilla-catalogo`  

**Descripción (About):**
```
Catálogo web estático para Bodega Portilla (cliente real). Optimizado para acceso rápido a PDFs y distribución por WhatsApp.
```
