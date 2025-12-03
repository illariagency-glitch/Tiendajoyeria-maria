# Tema Shopify — SSTEEL COLLECTION

Tema base creado para SSTEEL COLLECTION, boutique de joyería en acero y bañada en oro 24K.

Características incluidas:
- Diseño elegante, minimalista y orientado al lujo (negro, dorado, blanco).
- Estructura de `layout`, `templates`, `sections`, `snippets`, `assets` y `config`.
- CSS con variables de color, tipografías recomendadas y animaciones suaves.
- Plantillas para `home`, `collection`, `product` y `page.contact`.

Pasos rápidos para usar localmente:

1. Instala Shopify CLI: https://shopify.dev/cli
2. Entra al directorio del tema:

```bash
cd shopify-theme-ssteel
```

3. Para previsualizar necesitas una tienda Shopify y autenticación con Shopify CLI:

```bash
shopify login --store your-store.myshopify.com
shopify theme serve
```

4. Para subir el tema al store (usar con cuidado):

```bash
shopify theme push --theme "nombre-tema" --store your-store.myshopify.com
```

Recomendaciones de personalización:
- Reemplaza `assets/logo.png` por tu logo en PNG/SVG.
- Crea colecciones con los handles: `oro-24k`, `acero-premium`, `minimal-gold`, `sets-kits`, `best-sellers`.
- Crea páginas estáticas: `Nosotros`, `Contacto`, `Políticas`, `FAQ` y un `Blog`.
- Añade fotografías premium (fondo negro, luz suave, reflejos dorados).

Si quieres, puedo:
- Subir este tema a tu repositorio remoto.
- Desplegar directamente a tu tienda Shopify (necesitaré acceso o que ejecutes comandos).

---
Creado como plantilla inicial. Requiere agregar productos/colecciones en el Admin de Shopify.
