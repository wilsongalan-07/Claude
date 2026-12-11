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
  - D: VPN → HECHO scripts/vpn-vps.sh (main). 3 formas: IKEv2 usuario/contraseña (Ajustes iOS/Android, servidor ikorart.com,
    strongSwan swanctl, cert Let's Encrypt + gancho de renovación, pool 10.77.77.0/24), SSH-túnel con contraseña para
    HTTP Injector (grupo ikorart-tunel, sin shell, firewall owner-match les cierra 127/172/10/192.168), WireGuard QR (10.66.66.0/24).
    Reglas NAT/FORWARD en servicio ikorart-vpn-red. Puerto 22 ya siempre abierto (setup.sh); ssh-solo-vpn ahora limita solo a root (Match en sshd).
    Probado en contenedor: sshd Match, túnel -D con contraseña, bloqueo interno, IKEv2 cert+EAP+IP virtual, contraseña vieja rechazada
    (ESP no probable aquí: kernel sin esp4). Ejecutado por el usuario (usuario wilsong). Túnel SSH con HTTP Injector: FUNCIONA (11 dic). IKEv2 en iPad: NO conecta (vuelve a «Sin conexión»; tenía Turbo VPN activa) → pendiente journalctl -u strongswan -f. WireGuard: sin probar.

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
- Bots: solo responder a quien escribe, nada masivo. (11 dic: el usuario pidió quitar la API de Meta y usar conexión no oficial —QR WhatsApp, sesión Instagram— en sus propias cuentas, con cuidado anti-baneo; ya avisado del riesgo.)
- No inventar reseñas.

## Confirmado por el usuario (11 dic)
- Web ikorart.com OK, reseñas sin cuenta OK, panel /panel.html entra y carga OK.
- Pendiente: IKEv2 en iPad (journalctl -u strongswan -f), WireGuard sin probar, borrar proyecto supabase.com (opcional).
- GitHub Pages: flujo pages.yml borrado y 404 sin github.io (commit dd4d77e en main). Falta (usuario, el proxy no deja): Settings → Pages → Unpublish y borrar rama gh-pages.
- Direcciones limpias (/catalogo, /panel): enlaces/sitemap/canonical cambiados y auto-publicados; redirección 301 de .html en nginx requiere que el usuario ejecute setup.sh una vez.
- Panel movido a https://panel.ikorart.com (setup.sh: snippets base/sitio/panel, cert ampliado al detectar DNS; panel-api usa location.origin en panel.*; fotos con JARDIN.url). Pendiente usuario: registro A panel → 85.208.159.174 y luego ejecutar setup.sh. Hasta entonces el panel sigue en ikorart.com/panel (código viejo de nginx).
- Bot nocturno WhatsApp + Instagram, SIN Meta y SIN IA (main 2430113): el usuario pidió quitar la IA (Ollama era lento: ~3 min en frío, 14 s en caliente).
  Núcleo bot/ikorart-bot.mjs + bot/respuestas.mjs (palabras clave → datos exactos de datos.json + ramos_web; tasa euro BCV: DolarAPI→bcv.today→AllRatesToday→bcv.org.ve, caché 30 min, /var/lib/ikorart-bot/tasa.json).
  Panel «Respuestas del equipo»: líneas «palabras: respuesta» (prioridad) y avisos sin «:». bot-vps.sh quita Ollama (quitar_ia) y ofrece quitar-swap.
  Conectores sin cambios: WhatsApp vinculado (+58 422-643 5674, por código), Instagram vinculado (código de respaldo; número a elegir no sirve con instagrapi).
  Hecho por el usuario: IA borrada, tasa OK (1014.04). WhatsApp más rápido: 5-9 s por respuesta (c4758af).
- Asistente tipo floristería (main cde474a): saludo por hora y nombre, menú numerado 1-9, catálogo con tarjeta «Ver catálogo»
  (linkPreview propio de Baileys, miniatura public/bot/catalogo-mini.jpg), foto de cada ramo (public/bot/ramos/*.jpg, scripts/fotos-bot.py),
  recomendaciones por ocasión/presupuesto, comandas paso a paso (ramo→color→entrega→zona→dirección→fecha→tarjeta→nombre→recibe→pago→resumen→código),
  comprobante → «pago por verificar», lo que no sabe → persona (panel «Esperan a una persona» + aviso al chat «Tú» de WhatsApp, WA_AVISOS=0 apaga).
  Tablas nuevas bot_conversaciones y bot_comandas (supabase/bot.sql); sin ellas el núcleo guarda el estado en memoria.
  El estado se guarda solo al confirmar el envío (/enviado con ticket). Botones reales: solo con API oficial de Meta (no se usan).
  Límites: WhatsApp 60/h, 60 por cliente en 12 h; Instagram 25/h, revisa cada 40-75 s con conversación activa.
  Pendiente usuario: actualizar repo y ejecutar bot-vps.sh (crea las tablas nuevas), probar, volver horario a 22→6 si quiere solo de noche.
