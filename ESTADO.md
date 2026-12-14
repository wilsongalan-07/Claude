# Estado Ikorart — guía para retomar tras /clear

**Responder siempre en español.** El usuario trabaja desde un iPad (Termius por SSH, Chrome) y un teléfono.
Yo no tengo acceso al servidor: le doy los comandos y él manda capturas.
Actualizado: 13 dic 2026. Último commit del repo web: `5789200` (DNS de la VPN). Último cambio de la web en sí: `c2178a3`
(comanda web profesional y agendada por el bot).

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
- No mostrar en el chat ni en demos su teléfono personal, cédula ni nombre real; tampoco los datos de pago reales
  que salen del config (Pago Móvil, cédula, titulares). En pruebas usar datos ficticios.
- Artefactos de diseño: assets generados con código (SVG/Canvas/Three.js) + fotos reales de los ramos;
  nada de Kie.ai ni APIs de imagen/video.
- VPN, servidor y web son temas separados: al explicar, no mezclar (él preguntó «¿qué tiene que ver la VPN con
  la web?»). Los scripts del VPS viven en `scripts/` del repo web, pero no afectan lo publicado. Si lo pide,
  moverlos al repo privado `Claude`.
- Nunca `git add -A` en ikorart-web sin revisar `git status`: ahí hay carpetas locales de skills (ignoradas en .gitignore).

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
- **Ficha de pedido** (`src/Catalogo.tsx` + `src/pedido.tsx`, commits `be65fc0`, `bcc18ed`, `c2178a3`):
  - Foto a todo lo ancho arriba (al usuario NO le gustó el marco en arco; quedó la foto como antes).
  - En móvil es una hoja que se cierra arrastrando hacia abajo (`useArrastre`).
  - Entrega (pick-up / zona con precio / dirección fuera de la lista «por cotizar»), dirección exacta y quién
    recibe, fecha, color, tarjeta, «Pedido a nombre de», forma de pago (placas `ElegirPago`), total y botón
    dorado «Pedir por WhatsApp».
  - Tarjeta: vista previa con el diseño impreso (PDF v4 de Canva → webp), letra Great Vibes, máx. 120
    caracteres, ajuste de tamaño por búsqueda binaria, giro 2D (el 3D se veía borroso y daba lag).
  - Mensaje a WhatsApp: `mensajeComanda()` → «🌸 *NUEVA ORDEN WEB · IKORART*» con ramo, color, entrega,
    dirección, recibe, fecha, tarjeta, nombre, pago, referencia y total en $ y Bs. Pagos.tsx usa el mismo.
- Cuidados: gráfica «Días en el florero» (`DiasFlorero`, `.ik-vida`) con min/max por flor.
- Artefactos de rediseño (privados, solo referencia): «L'Entrée» Art Nouveau Métro
  https://claude.ai/artifact/MdMG8LfugJwWgRNwEcSRaD (de ahí salieron la ficha, la tarjeta y la gráfica).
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
- **VPN** (`scripts/vpn-vps.sh`, usuario `wilsong`):
  - Túnel SSH (el iPad usa una app de túnel SSH, estilo HTTP Injector): FUNCIONA, es lo que usa a diario.
  - IKEv2 en iPad: NO conectaba (tenía Turbo VPN activa); sin revisar `journalctl -u strongswan -f`.
  - WireGuard: perfil `ipad` creado, sin probar.
  - **DNS propio** 10.53.53.53 (unbound, interfaz dummy `ikdns`): bloquea publicidad con Hagezi Pro (~233 mil
    dominios, timer semanal `ikorart-dns-lista`), resuelve por DoT con Quad9 y Cloudflare 1.1.1.2. El puerto 53
    de la VPN y del túnel SSH se redirige a él; DoT/DoH externo (Google, Cloudflare, Quad9, OpenDNS, AdGuard…)
    se corta. unbound acepta la IP pública como origen (si no, el túnel SSH se queda sin internet: pasó una vez).
    Órdenes: `dns` (estado + pruebas publicidad/normal/túnel), `dns-lista`, `permitir DOMINIO`, `quitar-permiso`.
    VERIFICADO 12-dic: browserleaks muestra WoodyNet (Quad9) y Cloudflare con la IP del VPS.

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
  - Instagram: revisa cada 15–22 s (cada 10–15 s con una conversación activa) para responder en ~20 s, 8 s entre
    respuestas, máximo 40 por hora (13-dic, pedido por él: de madrugada no respondió). Más riesgo de bloqueo;
    para volver a ir despacio: `IG_REVISAR_MIN_S=120` e `IG_REVISAR_MAX_S=300` en /etc/ikorart/bot.env.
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

## Comanda web → bot → sistema y DNS de la VPN (`c2178a3`, `caf4b6d`, `1eece02` … `5789200`)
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

## Paquetes y Costos (13-dic)
- `supabase/negocio.sql`: insumos con `por_paquete` y `costo_paquete`; un trigger calcula `costo` por unidad
  (numeric 12,4; rosa 13 $/24 = 0,5417). Siembra PAP-COR (papel coreano, 20 pliegos a 3,5 $), RUS-VER (rusco,
  16 varas a 7 $), rosas a 24 por 13 $ (solo si no tenían paquete), y la receta de Granate + 3 papel + 8 rusco.
  Probado en PG16: migración desde la versión vieja, dos veces seguidas y en una base vacía.
- Inventario: stock en unidades con «1 paq + 6», compras, mermas y conteos por paquetes + sueltas.
- Panel → Negocio → **Costos** (`src/negocio/Costos.tsx`): materiales (paquete, precio, costo c/u) y ramos con
  receta editable, costo, precio, ganancia y margen. Si falta un precio, ganancia/margen salen «—».
  Las recetas se movieron aquí desde Inventario. El bot (grupo, «inventario») también muestra paquetes.
- Granate: 7,28 $ de costo, se vende en 20 $, gana 12,72 $, margen 63,6 %.
- Faltan los precios por paquete de gerberas, girasoles y lirios (él los pone en Costos → Materiales).
- Todo subido a main (`519a14f`, `60873f6`, `46501f3`, `e1bd1d0`, `b4a0792`, `6ff6f11`). Los push a main a veces
  los bloquea el sistema de permisos: el usuario los aprueba con el comando exacto.
- `b4a0792`: **Costos es pestaña propia** del panel (`#costos/ramos|flores|articulos|cotizar`), `PanelNegocio fija="costos"`.
  Insumos con `tipo` flor/articulo; artículos sembrados: PAP-COR, CINTA (20 a 4 $), LAZO (0,40), CAJA (4), DIJE (40 a 8).
  Aviso rojo si el servidor no corrió negocio-vps.sh (`datos.faltaActualizar`).
- `e1bd1d0`: 20 flores de la hoja (aster, anturio, azucena, astromelia, agapanto, clavellinas, clavel, estrellas de
  Belén, gypsophila GYPS, eucalipto, margarita, pinopio, pompón, rosa bebé, soliester, statis, boca de dragón SIN
  PRECIO, green ball, hortensia, cala). Girasol 10 a 8 $, gerbera 10 a 9 $, lirio 5 a 16 $.
- `6ff6f11`: recetas completas de los 15 ramos desde la hoja «Precio costo» del Numbers (Ikorart_3.numbers), una
  sola vez (`negocio_ajustes.recetas_hoja`). Ej.: Granate = 6 rosas + 9 rusco + 2 papel + 1 lazo = 7,94 $.
  Estimados (no están en la hoja): Trilogía Dorada, Vendimia, Lis Imperial; Gran Júbilo con 10 gerberas (la hoja
  «Gerbera com» tiene 18). Papel a 3,5 $/20 (la hoja dice 4 $). PENDIENTE que él confirme eso.
- Bot, grupo del equipo: **cotizar** (`bot/consultas.mjs`, `leerCotizacion`): «cotiza 24 rosas rojas, 5 papeles
  coreanos y 15 varas de rusco», «cotiza el granate + 1 caja y lo vendo en 25$», «2 paquetes de rosas», «media
  docena», notas de voz. Costo por línea, total, ganancia/margen y precio sugerido (50/60/70 %).
- `c9f2412`: el bot de WhatsApp no contestaba en el grupo tras reiniciarse: solo reconocía el grupo si la
  búsqueda al conectar salía bien. Ahora reintenta (5 s → 15 min) y lo busca al llegar un mensaje de grupo.
  Si sigue sin responder: `bash /opt/ikorart/scripts/bot-vps.sh registro` (buscar «grupo de registro» / «no encontré el grupo»).
- `5313aa6`: cotizar **sugiere** follaje, papel y lazo («sugiéreme un ramo de 40 gerberas», o solo flores sin más):
  usa los ramos del catálogo de esa flor más cercanos en tamaño (entre dos: proporcional; más grande: papel ∝ √, follaje ∝ ^0,8);
  si no hay ramos de esa flor, los de rosas. Precio recomendado = mismo margen del ramo de referencia, redondeado a 5 $.
  «solo flores» lo apaga. Color de papel («papel crema») se muestra en la línea.
- `b83971e`: el reinicio automático (`ikorart-bot-codigo.path`) no vigilaba `consultas.mjs` ni `voz.mjs`: los cambios del
  grupo no entraban hasta correr `bot-vps.sh`. Ya los vigila (hay que correr `bot-vps.sh` una vez para instalarlo).
- Semana 7–13 dic cargada a mano en el servidor (pedidos #P006–#P015 y 14 gastos, saldos: Pago Móvil 40 $, efectivo 70 $).
- `7d7e59c`: pestaña **Capital** del panel: tabla `aportes` (socio por defecto «Chrystian»), cuenta `capital`;
  «Inyectar dinero» y «Pagar un gasto con capital» (gasto con cuenta capital: no toca el dinero de ventas, sí cuenta
  como gasto en Finanzas). Bot y Drive suman aportes al saldo del capital. Requiere `negocio-vps.sh`.
- `cdfec28`: **panel de floristas** en pedidos.ikorart.com (`pedidos.html`, `src/Floristas.tsx`): cada florista entra con
  su cuenta y ve solo sus ramos cobrados del mes, su comisión (8 %, ajuste `comision_florista`) y los totales de la
  empresa (ventas y ganancia). SQL `supabase/floristas.sql` (lo corre `negocio-vps.sh`). Pendiente del dueño: crear la
  cuenta de Wilson en Supabase, insertarla en `floristas` (id = su usuario, nombre «Wilson»), DNS «pedidos» → IP del
  servidor y volver a correr `setup.sh`. Ramos anteriores a diciembre no se asignan.
- `05b7d36`: `setup.sh` ya no se cae si «pedidos» aún no tiene DNS (getent/ip con `|| true`).
- `963a479`: `negocio-vps.sh florista` crea (o cambia la contraseña de) la cuenta de un florista y la registra en
  `floristas`; pide correo, nombre y contraseña sin mostrarla.
- `ecb9b4c`: **Instagram da la bienvenida fuera de horario** como WhatsApp: fuera del horario el conector revisa la
  bandeja cada 15-22 s (como en horario) sin marcar visto, guarda los mensajes (`/guardar`) y a quien escribe por primera vez le manda
  una sola vez el saludo del asistente con el enlace de la web (sin asteriscos, sin usar el @ como nombre). Acepta la
  solicitud de mensaje solo para saludar. Con el bot o el canal apagados no toca Instagram. `BIENVENIDA=0` lo apaga.
- `e7aa45c`: **Finanzas**: los gastos pagados con capital (cuenta `capital`) ya no entran en «Gastado» ni en la
  ganancia/margen del periodo (se ven aparte); igual en la consulta *finanzas* del grupo. En «Gastos del periodo» la
  cuenta de cada gasto es un selector para corregirla. Caso real: el gasto de $100 de flores se anotó en Efectivo $
  (el efectivo quedó en −$30); se corrige cambiándolo a «Capital» desde la tabla.
- `7b7f937`: en el teléfono los gastos del periodo son tarjetas con «Pagado con» a la vista.
- `be053bf`: «Dónde está el dinero» → **Ajustar saldo**: se escribe lo que hay hoy en la cuenta y se calcula el
  saldo inicial (puede quedar negativo). Caso real: Pago Móvil marcaba Bs 60.842,24 pero el banco está en 0 (el
  dinero pasó a Binance $40 y efectivo $70, ya puestos como saldo inicial).

## Pendiente del usuario
0. Comanda web: confirmar que corrió `bash /opt/ikorart/scripts/negocio-vps.sh` (origen «web» y fecha en la
   agenda) y probar un pedido real desde el catálogo. VPN/DNS: instalado y verificado.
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
6. VPN: IKEv2 en el iPad (ver arriba) y WireGuard sin probar; el túnel SSH sí funciona.
7. Opcional: borrar el proyecto viejo de supabase.com. supabase/LEEME.md aún lo menciona (solo es
   documentación).

## Historia corta
- Se pasó de GitHub Pages a un VPS propio con Supabase propio, publicación automática y HTTPS.
- Bot:
  1. Primero con la API de Meta.
  2. Luego conexión no oficial con IA (Ollama/qwen3: demasiado lento, unos 3 min).
  3. Luego respuestas sin IA (`2430113`).
  4. Después respuestas más rápidas en WhatsApp (`c4758af`).
  5. Asistente completo con comandas (`cde474a`).
  6. Reconoce el pedido de la web (`145300c`) y desde `c2178a3` el formato nuevo «NUEVA ORDEN WEB»,
     con número de orden, datos de pago y pedido pendiente en el sistema.
- Video «la historia de un pedido» (`6ab1d90`, `9cd74f9`, `64a9227`): chat simulado y grabación con datos ficticios.
- Diciembre: rediseño en artefacto, ficha/tarjeta/gráfica en la web real, comanda web, DNS sin publicidad en la VPN.

- Notas de voz: `bot/voz.mjs` transcribe con whisper.cpp (modelo base q5_1, español) y ffmpeg, en el servidor y sin servicios de pago. Se instala con `scripts/voz-vps.sh` (apagar: `voz-vps.sh quitar`). Si tarda, el bot avisa «estoy escuchando». Si no está instalado, la nota se pasa al equipo como antes.
