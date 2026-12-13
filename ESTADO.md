# Estado Ikorart — guía para retomar tras /clear

**Responder siempre en español.** El usuario trabaja desde un iPad (Termius por SSH, Chrome) y un teléfono.
Yo no tengo acceso al servidor: le doy los comandos y él manda capturas.
Actualizado: 13 dic 2026. Último commit web: `bcc18ed` (ficha con foto a todo lo ancho, tarjeta de 9 × 5 cm actualizada y nítida, días en el florero).

## Reglas del usuario (siempre)
- Nada de credenciales en el repo, en los logs ni en el chat. Nunca pedir ni mostrar contraseñas o códigos,
  ni `/root/supabase-acceso.txt` ni `/etc/ikorart/*.env`.
- Pushear a main y a dominio-ikorart lo que él pida (ya autorizado para cambios pedidos). Si no lo pidió, confirmar.
- No actuar en el servidor sin confirmación (de todos modos lo ejecuta él).
- Bots: solo responder a quien escribe, nada masivo. Conexión NO oficial autorizada por él en sus cuentas
- Grupo de WhatsApp del equipo «Bot Registro Ikorart»: el bot publica comandas, pagos y estados, y LEE solo las órdenes del equipo (pagado, entregado… respondiendo a la comanda o con #código) para cambiar el pedido. Pedido por él (dic 2026).
- Excepciones a «nunca inicia», pedidas por él (dic 2026): bienvenida con el enlace de la web a quien escribe por primera vez (aunque sea fuera de horario) ; confirmación al quedar pagado y, al marcar entregado, agradecimiento con enlace de reseña, ambos a cualquier hora (solo a quien ya escribió por WhatsApp). Siempre con pausas y límite por hora. En el grupo, a cualquier hora, responde consultas del panel (ventas, visitas, inventario, finanzas, pedidos, clientes); es el ÚNICO lugar donde da información interna.
  (WhatsApp por QR o código, Instagram por sesión); ya está avisado del riesgo; ir con cuidado anti-baneo.
- No inventar reseñas.

## Repos y ramas
- **Web y bot**: `/home/user/ikorart-web` = github.com/wilsongalan-07/Ikorart-web.
  - Se trabaja en `main`. Después: `git push origin main` y `git push origin main:dominio-ikorart`
    (dominio-ikorart es una copia idéntica de main).
- **Este archivo**: `/home/user/Claude` = wilsongalan-07/Claude, rama `claude/epic-cerf-fzzmve`.
  `/home/user/Claude/ikorart` es una copia vieja de la web: NO usar.
- Commits terminan con:
  ```
  Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
  Claude-Session: https://claude.ai/code/session_01T5WbcFMisFifDGdtNwu6SG
  ```
- Si se pierde el clon: `git clone https://github.com/wilsongalan-07/Ikorart-web /home/user/ikorart-web`.
  Antes de probar el bot localmente: `npm ci`, `node scripts/datos-bot.mjs` (genera `dist/.bot/datos.json`)
  y `cd bot/whatsapp && npm ci`.

## Web (React + Vite, ikorart.com)
- Floristería Ikorart Estudio Floral, Valencia (Carabobo, Venezuela). WhatsApp +58 422-643 5674, Instagram @ikorart.
- Datos en `src/ikorart.config.ts`: MARCA, ZONAS de delivery ($2–$5), PAGOS (Binance, Bolívares por Pago
  Móvil, Zelle), 15 RAMOS ($5–$110), horario 9:30 a. m.–6:00 p. m., 1 día de anticipación.
- Otros datos:
  - Preguntas frecuentes: `src/preguntas-datos.ts`.
  - Cuidados: `src/cuidados-datos.ts` (con min/max de días para la gráfica «Días en el florero»).
  - Tarjeta de dedicatoria: máx. 120 caracteres; vista previa con el diseño impreso de 9 × 5 cm
    (`src/assets/tarjeta-dorso.webp` y `tarjeta-frente.webp`, sacados del PDF de Canva).
  - Tasa euro del BCV: `src/tasa.ts`.
  - El panel cambia el catálogo en la tabla `ramos_web`.
- Páginas: /, /catalogo (ficha con `#ramo-<id>`), /pagos, /preguntas, /cuidados, /resenas, /panel.
- Reseñas abiertas sin cuenta; los logins de clientes están desactivados. El panel admin usa login + `es_admin()`.
- `npm run build` = tsc + vite build + `scripts/datos-bot.mjs` (escribe `dist/.bot/datos.json` para el bot,
  que nginx no sirve).

## Servidor VPS (Contabo)
- 85.208.159.174, Ubuntu 24.04, hostname vmi3835041, 11 GB de RAM, 6 núcleos.
- Root solo entra con la clave «Ipad» de Termius.
- Repo en `/opt/ikorart`, propiedad del usuario `ikorart`. Git siempre como ese usuario
  (si no: «dubious ownership»):
  ```
  sudo -u ikorart git -C /opt/ikorart fetch -q origin main
  sudo -u ikorart git -C /opt/ikorart reset -q --hard origin/main
  ```
- Web publicada en `/var/www/ikorart/actual`. `ikorart-revisar.timer` publica sola desde GitHub cada 5 min;
  `ikorart-deploy publicar | volver | estado`.
- HTTPS de Let's Encrypt, se renueva solo (caduca 2027-03-11). Scripts en `scripts/`: setup.sh, deploy.sh,
  supabase-vps.sh, vpn-vps.sh, bot-vps.sh, negocio-vps.sh y LEEME-VPS.md (guía completa).
- **Supabase propio** (self-hosted v0.8.6) en `/opt/supabase`, puertos solo en 127.0.0.1.
  - La web lo usa por `https://ikorart.com/{rest,auth,storage}/v1`.
  - Copia diaria a las 3:40 en /var/backups/ikorart.
  - Studio por túnel de Termius.
  - SQL en `supabase/*.sql` (seguridad, reseñas abiertas, catálogo, bot…).
- **VPN** (`scripts/vpn-vps.sh`):
  - Túnel SSH para HTTP Injector: FUNCIONA.
  - IKEv2 en iPad: NO conecta (tenía Turbo VPN activa); falta revisar `journalctl -u strongswan -f`.
  - WireGuard: sin probar.

## Bot de WhatsApp e Instagram (sin IA, sin API de Meta) — último commit `77e8b22`
- **Partes:**
  - Núcleo: `bot/ikorart-bot.mjs`, servicio `ikorart-bot`, escucha en 127.0.0.1:8787 y pide la cabecera
    `X-Clave` = BOT_CLAVE.
  - Motor de conversación: `bot/respuestas.mjs` (función `atender`, sin efectos: recibe el estado y
    devuelve la respuesta y el estado nuevo).
  - WhatsApp: `bot/whatsapp/whatsapp.mjs`, Baileys 7.2.1, servicio `ikorart-bot-whatsapp`.
  - Instagram: `bot/instagram/instagram.py`, instagrapi 3.2.26 en el venv `/opt/ikorart-bot/venv`, servicio
    `ikorart-bot-instagram`.
  - Configuración en `/etc/ikorart/bot.env`; sesiones y estado en `/var/lib/ikorart-bot`.
  - `ikorart-bot-codigo.path` reinicia los servicios cuando cambia el código.
- **Vinculados:** WhatsApp +58 422-643 5674 (por código de 8 letras) e Instagram (con un código de respaldo;
  «elige un número» no funciona con instagrapi).
- **Qué hace:**
  - Saluda según la hora y por el nombre, y muestra el menú numerado del 1 al 9.
  - Catálogo con tarjeta «Ver catálogo»: linkPreview hecho a mano con la miniatura
    `public/bot/catalogo-mini.jpg`.
  - Foto de cada ramo (`public/bot/ramos/<id>.jpg` y `-mini.jpg`; se regeneran con
    `python3 scripts/fotos-bot.py`).
  - Recomienda por ocasión o presupuesto. Da delivery por zona, pagos con sus datos, tasa euro del BCV
    (DolarAPI → bcv.today → AllRatesToday → bcv.org.ve; caché de 30 min, guardada en
    `/var/lib/ikorart-bot/tasa.json`) y cuidados.
  - Comandas: ramo → color → entrega → zona → dirección → fecha → tarjeta → nombre → recibe → pago →
    resumen → confirmar, con un código de 4 caracteres. El comprobante pasa la comanda a «pago_enviado».
  - Lo que no sabe se lo pasa a una persona: queda en el panel en «Esperan a una persona» y llega un aviso
    al chat «Tú» del WhatsApp del negocio (`WA_AVISOS=0` lo apaga).
  - Las «Respuestas del equipo» del panel («palabras: respuesta»; una línea sin «:» es un aviso) tienen
    prioridad.
- **Tablas:**
  - `bot_ajustes`: activo, desde, hasta, conocimiento, whatsapp, instagram, conexiones.
  - `bot_mensajes`.
  - `bot_conversaciones` (estado jsonb, atencion, motivo).
  - `bot_comandas` (codigo, estado nueva / pago_enviado / confirmada / entregada / cancelada, datos, total,
    total_bs, resumen, nota).
  - El SQL está en `supabase/bot.sql`. Si faltan las tablas nuevas, el núcleo guarda el estado en memoria.
- **Horario:** el del panel, en hora de Venezuela; si «Desde» y «Hasta» son iguales, responde todo el día.
  El equipo atiende de 9:30 a 18:00.
- **Anti-baneo:**
  - WhatsApp: espera 2–4 s, responde en unos 5–9 s, deja 8 s entre respuestas, máximo 60 por hora.
  - Por cliente: máximo 60 respuestas en 12 h.
  - Si alguien del equipo escribe desde el teléfono, el bot se calla 12 h en ese chat.
  - Instagram: revisa cada 2–5 min (cada 40–75 s con una conversación activa), máximo 25 por hora.
- **Botones reales:** solo con la API oficial de Meta (descartada); por eso el menú va numerado.
- **Comandos** (`bash /opt/ikorart/scripts/bot-vps.sh …`):
  - sin argumentos: instala o actualiza (actualiza el repo, publica la web, SQL, conectores y servicios).
  - `whatsapp [numero]`, `instagram`, `desvincular`, `proxy-instagram`.
  - `probar "hola" "1" "marquesa"`: una charla de prueba, cada texto es un mensaje.
  - `estado`, `registro`, `quitar-ia`, `quitar-swap`.
- **Pruebas locales** (scratchpad, se pueden perder):
  - Núcleo y WhatsApp simulados: 28/28 OK.
  - Sin tablas nuevas: OK.
  - Instagram con un cliente falso: OK.
  - SQL en PG16: OK.
  - Panel con Playwright: OK.

## Negocio en el panel (`cc0668b`, `39fb232`, `608a8e5`)
- `supabase/negocio.sql` (lo aplica `scripts/negocio-vps.sh`, idempotente): pedidos, insumos (códigos ROS-ROJ,
  GIR-AMA…), recetas por ramo (Granate = 6 rosas), movimientos, vista inventario, cuentas, gastos, flores y
  semillas. Triggers: al pasar a pagado o más descuenta el inventario por receta y color; cancelar/borrar
  devuelve; comandas del bot ↔ pedidos sincronizados; cada pedido y cliente nuevo del bot siembra una palabra.
- Panel → Negocio (`src/negocio/`): Pedidos (tabla + editor lateral), Clientes (por teléfono), Inventario
  (entradas, mermas, conteos, recetas), Finanzas (semana/mes/año/rango, por método, gastos, en tablas,
  cuentas, cierre mensual, tarjeta «Copia en Google Drive» con botón «Copiar el script»). CSV en todo.
- Drive: `drive/ikorart-drive.gs` (Apps Script; `instalar()` crea la CLAVE y la hoja) + `scripts/drive-sync.mjs`
  (servicio `ikorart-drive.timer` cada 2 min, usuario `ikorart-negocio`, claves en `/etc/ikorart/negocio.env`).
  Pestañas «Pedidos sin web» y «Gastos sin web» se importan solas. `negocio-vps.sh drive | drive-ahora | estado`.
- Portada: la flor ya no tiene formulario; crece con `semillas/meta` (500), estalla al completarse y pasa a
  «Flores que crecieron» (`src/FloresCrecidas.tsx`); 12 flores = un ramo = nuevo comienzo. Panel → Jardín:
  sembrar a mano, borrar, meta y flores por ramo (`jardin_cambiar_meta`).
- Probado en local (PG16 + PostgREST + Playwright): SQL, triggers, permisos anon/admin, sync con hoja simulada.
- Ojo: `vite build` sin VITE_SUPABASE_URL elimina el panel (normal); en el VPS sí se incluye.

## Comanda web y DNS de la VPN (`c2178a3`, `caf4b6d`, `1eece02`)
- Ficha del catálogo: pide «Pedido a nombre de», forma de pago (placas), dirección exacta y quién recibe.
  Envía a WhatsApp «🌸 *NUEVA ORDEN WEB · IKORART*» con todo el detalle (`mensajeComanda` en `src/pedido.tsx`;
  también la usa Pagos).
- Bot (`pedidoWeb` → `ordenWeb` en `bot/respuestas.mjs`): la reconoce, da número de orden, resumen y datos de
  pago (espera_pago; cotizar → humano). El pedido queda pendiente en el sistema con origen «web» y `para_fecha`
  (PATCH en `ikorart-bot.mjs`; también en `pedido_desde_comanda` de negocio.sql). El formato viejo sigue entendido.
- `caf4b6d` sacó del repo `.agents/`, `.claude/` y `skills-lock.json` (se habían colado; sin claves).
- VPN: unbound en 10.53.53.53 (interfaz dummy `ikdns`), lista Hagezi Pro semanal (timer
  `ikorart-dns-lista`), DoT a Quad9/Cloudflare 1.1.1.2, puerto 53 de la VPN redirigido. Órdenes `dns`,
  `dns-lista`, `permitir`, `quitar-permiso`. Probado en local: bloqueo, permitidos y checkconf; la
  resolución cifrada no se pudo probar aquí (puerto 853 cerrado en el sandbox).
- Después (`b5c6b5a`, `0da75aa`, `5789200`): se corta DoT/DoH externo en la VPN; el túnel SSH (el iPad usa una
  app de túnel SSH) también se redirige al DNS. unbound acepta la IP pública como origen, porque sin eso el
  túnel se quedaba sin internet. `vpn-vps.sh dns` incluye «Prueba túnel SSH».
  VERIFICADO por el usuario 12-dic: browserleaks muestra WoodyNet (Quad9) y Cloudflare, IP del VPS.

## Pendiente del usuario
0. Comanda web: confirmar que corrió `negocio-vps.sh` (origen web y fecha en la agenda). VPN/DNS ya instalado y verificado.
1. Instalar lo nuevo: fetch y reset como ikorart (arriba), luego `bash /opt/ikorart/scripts/bot-vps.sh` (bot `77e8b22`)
   y `bash /opt/ikorart/scripts/negocio-vps.sh` (negocio + flor). En Panel → Negocio → Inventario hacer un
   «Conteo» del stock real antes de vender. Después la copia en Drive (LEEME-VPS.md «Copia en Google Drive»).
2. Probarlo:
   - Con `probar` y desde otro teléfono: «Hola», el menú, un pedido completo, el panel y el chat «Tú».
   - En el panel, «Responder automáticamente» debe estar marcado (una vez salió `activo: false`).
   - Si quiere solo de noche, volver el horario a 10 p. m. → 6 a. m.
3. Opcional: `bot-vps.sh quitar-swap` (sin punto al final).
4. DNS: registro A `panel` → 85.208.159.174 y luego ejecutar setup.sh. El panel pasa a
   https://panel.ikorart.com y queda activa la redirección 301 de .html.
5. GitHub: Settings → Pages → Unpublish y borrar la rama gh-pages. Volver a enviar sitemap.xml en Search Console.
6. VPN: IKEv2 en el iPad (ver arriba); WireGuard sin probar.
7. Opcional: borrar el proyecto viejo de supabase.com. supabase/LEEME.md aún lo menciona (solo es
   documentación).

## Historia corta
- Se pasó de GitHub Pages a un VPS propio con Supabase propio, publicación automática y HTTPS.
- Bot:
  1. Primero con la API de Meta.
  2. Luego conexión no oficial con IA (Ollama/qwen3: demasiado lento, unos 3 min).
  3. Luego respuestas sin IA (`2430113`).
  4. Después respuestas más rápidas en WhatsApp (`c4758af`).
  5. Ahora asistente completo con comandas (`cde474a`).

- Notas de voz: `bot/voz.mjs` transcribe con whisper.cpp (modelo base q5_1, español) y ffmpeg, en el servidor y sin servicios de pago. Se instala con `scripts/voz-vps.sh` (apagar: `voz-vps.sh quitar`). Si tarda, el bot avisa «estoy escuchando». Si no está instalado, la nota se pasa al equipo como antes.
