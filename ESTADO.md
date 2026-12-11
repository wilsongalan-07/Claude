# Estado Ikorart (para retomar tras /clear) — responder siempre en español

## Web
- Fuente: /home/user/Claude/ikorart (repo wilsongalan-07/Claude, rama claude/epic-cerf-fzzmve).
- Publicada: /home/user/ikorart-web (repo wilsongalan-07/Ikorart-web). Main → GitHub Pages.
- Cuentas de clientes, reseñas, chat y panel (con comprobación es_admin) están hechos y publicados.
- `supabase/seguridad.sql` (tabla administradores, constraints de métricas, quitar la policy "ver publicadas clientes"): no se sabe si el usuario ya la ejecutó.

## VPS Contabo (85.208.159.174, Ubuntu)
- Rama `dominio-ikorart` en Ikorart-web, ya subida. Tiene:
  - scripts/setup.sh, deploy.sh, cloud-init.yaml y LEEME-VPS.md.
  - .github/workflows/deploy-vps.yml.
  - pages.yml se apaga si PUBLICAR_EN_VPS=true.
- Probado: nginx -t (HTTP y HTTPS), deploy.sh (publicar, volver, estado) y shellcheck.
- Pendiente:
  - Que el usuario reinstale con cloud-init y su clave pública de Termius, y apunte el DNS.
  - Secrets VPS_DEPLOY_KEY y VPS_KNOWN_HOSTS; variables VPS_HOST y PUBLICAR_EN_VPS.
  - Unir dominio-ikorart a main (pedir confirmación).
  - Cambiar las URLs github.io a ikorart.com (config, sitemap, robots, canonical/og).
  - Supabase: Site URL y Redirect a https://ikorart.com/cuenta.html.
- Fases siguientes, con confirmación:
  - C: bots de WhatsApp (Meta Cloud API) e Instagram (Graph API) en Docker, con secretos en /etc/ikorart/.env.
  - D: WireGuard.

## Reglas del usuario
- Nada de credenciales en el repo, logs ni chat.
- No pushear a main sin confirmación.
- No actuar en el servidor sin confirmación.
- Bots: solo APIs oficiales, solo responder a quien escribe, nada masivo.
- No inventar reseñas.
