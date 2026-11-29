# kipo-web

Sitio de Kipo (app para iPhone de AMOXTLI): landing, aviso de privacidad y términos.

- Next.js (App Router) + TypeScript + Tailwind, exportado como sitio estático (`out/`).
- Misma tipografía (Bricolage Grotesque), paleta y personaje que la app.
- Netlify: `netlify.toml` ya trae el comando (`npm run build`) y la carpeta (`out`).

```bash
npm install
npm run dev
```

Datos por confirmar en `src/lib/site.ts`: correo de contacto, dominio final y enlace de la App Store.
