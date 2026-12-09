> Proyecto interno: el proveedor y el cliente son la misma persona. Muestra preparada para documentar el proceso.

# Entrega y Aceptación: Rediseño del sitio portafolio v5 (DevGio)

Desarrollador: DevGio (Geovany Cardoza) · Cliente: Geovany Cardoza (interno) · Fecha de entrega: [al entregar] · SOW-2026-0001-INT

## Entregado
- Código fuente: github.com/Geovany87/geovany-portfolio, rama **`redesign-v5`** (no fusionada a `main`, no publicada)
- Archivos de marca: `public/brand/` (logo, ícono, favicons), `docs/brand/logo-blueprint.md`, `docs/brand/licensing-check.md`
- Plan: `docs/redesign-v5/plan.md`
- Paquete de documentos: `docs/client-package/` (esta carpeta)
- Manifiesto de hashes: `hash-manifest.txt`, generado al entregar · SHA-256 del manifiesto: `[al entregar]`

## Cuentas (del dueño, a su nombre)
| Servicio | Cuenta | Estado |
|---|---|---|
| Repositorio GitHub | Geovany87 | Cuenta del dueño |
| Hosting (por ejemplo Vercel) | Dueño | Fuera de este proyecto (no se publica) |
| Registrador de dominio | Dueño | Fuera de este proyecto (no se compra) |

No se escriben contraseñas, llaves ni tokens en este documento ni en el repositorio. MFA activo en: [ ] GitHub [ ] hosting [ ] registrador.

## Cómo ejecutarlo
Requiere Node.js 20 o más reciente (el CI usa Node 22).

```bash
git clone https://github.com/Geovany87/geovany-portfolio.git
cd geovany-portfolio
git checkout redesign-v5
npm ci            # instala las versiones exactas de package-lock.json
npm run dev       # sitio local con recarga automática (Vite muestra la dirección)
npm run check     # lint + pruebas + build completo; antes de cada push
npm run build     # sitio estático en dist/ (páginas EN y ES prerenderizadas)
npm run preview   # sirve el sitio construido localmente
```

## Cómo editar el contenido
- Todo el texto está en **`src/content/en.js`** (inglés) y **`src/content/es.js`** (español). Cambie el texto en ambos archivos.
- Los dos archivos deben tener **las mismas claves, las mismas longitudes de lista y ningún texto vacío**. `src/content/content.test.js` falla si no coinciden; ejecute `npm run check` después de editar.
- Los datos iguales en ambos idiomas (correo, enlaces, foto, PDF del currículum, tecnologías y medios de cada proyecto) están en `src/utils/data.js`.
- El currículum descargable es `public/Geovany-Cardoza-Resume.pdf`; reemplace el archivo para actualizarlo.

## Cómo añadir un proyecto
1. **Imágenes:** añada dos WebP en `public/images/`: `<nombre>-720.webp` y `<nombre>-1280.webp`. Los videos (opcionales) van en `public/videos/` con una imagen de portada.
2. **Datos:** añada una entrada al arreglo `projects` en `src/utils/data.js` con `slug`, `stack`, `live`, `repo`, `image: "/images/<nombre>"` y, si hay, `media` (cada uno con `key`, `src`, `poster`, `shape`). Use `forClient: true` para trabajo pagado de clientes (aparece en la portada) u `openSource: true` para código abierto.
3. **Texto:** añada `projects.<slug>` en **ambos** `src/content/en.js` y `src/content/es.js`, con las mismas claves que los proyectos existentes (`title`, `client`, `status`, `summary`, `goal`, `built`, `imageAlt`, `media.<key>.label` y `.note`, etc.).
4. **Páginas:** no hay que añadir nada. La ruta `/portfolio/<slug>` y `/es/portfolio/<slug>` y su HTML prerenderizado salen del arreglo `projects` (`src/routes.jsx`).
5. Ejecute `npm run check` y revise la página nueva en ambos idiomas a 390 px y 1440 px.
6. Si es el sitio de un cliente, confirme que su contrato permite usarlo en el portafolio y que las capturas no muestran datos personales ni pantallas de administración.

## Verificación en la entrega
[ ] `npm run check` pasa · [ ] CI en verde en el pull request · [ ] escritorio 1440 px y móvil 390 px revisados, EN y ES · [ ] alternativa sin movimiento y sin WebGL revisada · [ ] el formulario abre la aplicación de correo · [ ] hallazgos de accesibilidad corregidos o listados · [ ] manifiesto de hashes generado y su hash copiado en `07-certificate-of-authorship.md`

## No realizado (requiere aprobación del dueño)
Fusionar `redesign-v5` a `main`, publicar en producción, comprar dominio, pagar hosting.

## Aceptación
El dueño revisó los entregables y los acepta conforme a SOW-2026-0001-INT.

Cliente: ____________________ (pendiente de firma) Geovany Cardoza Fecha: ________
Desarrollador: ____________________ (pendiente de firma) Geovany Cardoza, DevGio Fecha: ________
