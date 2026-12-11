# Estado Ikorart (para retomar tras /clear) — responder siempre en español

## Web
- Fuente: /home/user/Claude/ikorart (repo wilsongalan-07/Claude, rama claude/epic-cerf-fzzmve).
- Publicada: /home/user/ikorart-web (repo wilsongalan-07/Ikorart-web). Main → GitHub Pages.
- Cuentas de clientes, reseñas, chat y panel (con comprobación es_admin) estaban hechos.
- 11 dic: el usuario pidió DESACTIVAR los logins de clientes y reseñas abiertas sin cuenta, publicadas al instante.
  Hecho en la rama dominio-ikorart (commit 411774f), sin unir aún a main. Usuario debe: ejecutar supabase/resenas-abiertas.sql
  y desactivar «Allow new users to sign up». Panel admin sigue con login. Datos de clientes/chat se conservan.
- `supabase/seguridad.sql`: ya ejecutada por el usuario.

## VPS Contabo (85.208.159.174, Ubuntu)
- Rama `dominio-ikorart` en Ikorart-web, ya subida. Tiene:
  - scripts/setup.sh, deploy.sh, cloud-init.yaml y LEEME-VPS.md.
  - .github/workflows/deploy-vps.yml.
  - pages.yml se apaga si PUBLICAR_EN_VPS=true.
- Probado: nginx -t (HTTP y HTTPS), deploy.sh (publicar, volver, estado) y shellcheck.
- HECHO (11 dic): VPS reinstalado con cloud-init (clave Termius «Ipad», root solo con clave), DNS apuntando,
  setup.sh completo: web publicada en /var/www/ikorart/actual, HTTPS Let's Encrypt (caduca 2027-03-11, renovación automática).
  Arreglos subidos a dominio-ikorart: /run/sshd antes de sshd -t; enlace de la web en carpeta del usuario ikorart.
  Ojo: raw.githubusercontent cachea ~5 min; para bajar scripts recién cambiados usar la URL con el SHA del commit.
- Pendiente:
  - Usuario: comprobar 2ª sesión SSH con clave y reboot.
  - Secrets VPS_DEPLOY_KEY y VPS_KNOWN_HOSTS; variables VPS_HOST y PUBLICAR_EN_VPS.
  - Unir dominio-ikorart a main (pedir confirmación). Después, en el VPS: SCRIPTS_REF=main en /etc/ikorart/setup.env.
  - Cambiar las URLs github.io a ikorart.com (config, sitemap, robots, canonical/og).
  - Supabase: Site URL y Redirect a https://ikorart.com/cuenta.html.
- Fases siguientes, con confirmación:
  - C: bots de WhatsApp (Meta Cloud API) e Instagram (Graph API) en Docker, con secretos en /etc/ikorart/.env.
  - D: WireGuard → HECHO scripts/vpn-vps.sh (commit en main). Pendiente: usuario lo ejecuta y prueba; luego opcional ssh-solo-vpn.

## Supabase propio en el VPS (11 dic)
- Ramas unificadas: TODO va en main de Ikorart-web (dominio-ikorart = copia de main). /home/user/Claude/ikorart es copia vieja: no usar.
- scripts/supabase-vps.sh (en main, commit fb685d9): Supabase self-hosted v0.8.6 en /opt/supabase, puertos solo 127.0.0.1,
  DESDE CERO (usuario pidió no exportar nada): carga los 7 SQL, crea admin (pide correo+contraseña),
  /etc/ikorart/web.env (VITE_SUPABASE_URL/ANON) → web usa https://ikorart.com/{rest,auth,storage}/v1 vía Nginx,
  copia diaria 3:40 en /var/backups/ikorart, Studio por túnel Termius (cat /root/supabase-acceso.txt).
- Publicación automática: ikorart-revisar.timer cada 5 min (deploy.sh revisar), no depende de secrets de Actions.
- Probado aquí: SQL en orden, migración (2 Postgres locales), nginx, puertos Docker, deploy revisar. NO probado: arranque real
  de Supabase (Docker Hub limitado desde la sesión).
- HECHO 11 dic 13:42: script ejecutado OK en el VPS (web 7bb8475, /rest/v1 → 200, copia y timers activos).
- c3b7184: quitado supabase.com del código (sin fallback). Sirve de prueba del auto-deploy (debe aparecer en `ikorart-deploy estado`).
- Pendiente: usuario prueba reseña + panel; desactivar GitHub Pages; borrar proyecto supabase.com; supabase/LEEME.md aún habla de supabase.com (solo docs).

## Reglas del usuario
- Nada de credenciales en el repo, logs ni chat.
- No pushear a main sin confirmación.
- No actuar en el servidor sin confirmación.
- Bots: solo APIs oficiales, solo responder a quien escribe, nada masivo.
- No inventar reseñas.
