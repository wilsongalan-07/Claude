// Graba el recorrido móvil del sitio para el reel: frames (jpeg + tiempo) y eventos (clic / tecla).
const { chromium } = require('playwright')
const fs = require('fs')
const path = require('path')

const DIR = path.join(__dirname, 'frames')
fs.rmSync(DIR, { recursive: true, force: true })
fs.mkdirSync(DIR, { recursive: true })
const BASE = 'http://localhost:4197'
const LOGO = 'data:image/png;base64,' + fs.readFileSync('/home/user/Claude/ikorart/src/assets/logo-crema.png').toString('base64')

const ahora = () => Date.now() / 1000
const eventos = []
const frames = []

// Capas para el video: toque, rótulos de escena y cierre. Se inyectan en cada página.
const LENTO = 0.4
const reloj = (S) => {
  const pn = performance.now.bind(performance), v0 = pn()
  performance.now = () => v0 + (pn() - v0) * S
  const dn = Date.now, d0 = dn()
  Date.now = () => d0 + (dn() - d0) * S
  const raf = window.requestAnimationFrame.bind(window)
  window.requestAnimationFrame = (cb) => raf(() => cb(performance.now()))
  const st = window.setTimeout, si = window.setInterval
  window.setTimeout = (f, ms, ...a) => st(f, (ms || 0) / S, ...a)
  window.setInterval = (f, ms, ...a) => si(f, (ms || 0) / S, ...a)
}
const capas = (logo) => {
  const css = `
  #rl-root{position:fixed;inset:0;pointer-events:none;z-index:2147483647;font-family:'Instrument Serif',Georgia,serif}
  .rl-tap{position:fixed;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;
    background:rgba(248,230,210,.38);border:2px solid rgba(248,230,210,.9);box-shadow:0 0 0 1px rgba(42,0,17,.35);
    animation:rl-tap .55s cubic-bezier(.2,.7,.2,1) forwards}
  .rl-tap::after{content:'';position:absolute;inset:-2px;border-radius:50%;border:2px solid rgba(230,207,160,.85);
    animation:rl-ring .6s cubic-bezier(.2,.7,.2,1) forwards}
  @keyframes rl-tap{0%{transform:scale(.5);opacity:0}25%{transform:scale(1);opacity:1}70%{opacity:1}100%{transform:scale(.85);opacity:0}}
  @keyframes rl-ring{0%{transform:scale(.8);opacity:.9}100%{transform:scale(2.1);opacity:0}}
  *{-webkit-tap-highlight-color:transparent!important}
  .rl-capa{position:fixed;inset:0;background:rgba(31,0,12,.62);backdrop-filter:blur(5px);-webkit-backdrop-filter:blur(5px);
    animation:rl-fade .45s ease both}
  .rl-capa.rl-out{animation:rl-fadeo .45s ease forwards}
  .rl-cap{position:fixed;left:0;right:0;top:50%;transform:translateY(-50%);text-align:center;color:#f8e6d2;
    animation:rl-in .7s cubic-bezier(.2,.8,.2,1) both}
  .rl-cap b{display:block;font-weight:400;font-size:52px;line-height:1;letter-spacing:-.005em}
  .rl-cap em{color:#e6cfa0}
  .rl-cap small{display:block;font-family:system-ui,sans-serif;font-size:11.5px;letter-spacing:.3em;text-transform:uppercase;color:#e6cfa0;margin-bottom:16px}
  .rl-cap i.rl-l{display:block;width:0;height:1px;background:#e6cfa0;margin:20px auto 0;animation:rl-line .8s .25s ease forwards}
  .rl-cap.rl-out{animation:rl-out .45s ease forwards}
  @keyframes rl-in{from{opacity:0;transform:translateY(calc(-50% + 18px));filter:blur(6px)}to{opacity:1;transform:translateY(-50%);filter:none}}
  @keyframes rl-out{to{opacity:0;transform:translateY(calc(-50% - 12px));filter:blur(5px)}}
  @keyframes rl-fadeo{to{opacity:0}}
  .rl-fin{position:fixed;inset:0;background:radial-gradient(120% 80% at 50% 30%,#3d0019 0%,#2a0011 45%,#1f000c 100%);
    display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0;color:#f8e6d2;text-align:center;
    animation:rl-fade .9s ease both}
  .rl-fin img{width:62%;max-width:250px;opacity:0;animation:rl-up 1s .35s cubic-bezier(.2,.8,.2,1) forwards}
  .rl-fin h2{font-weight:400;font-size:40px;line-height:1.05;margin:34px 0 0;opacity:0;animation:rl-up 1s .75s cubic-bezier(.2,.8,.2,1) forwards}
  .rl-fin h2 em{color:#e6cfa0}
  .rl-fin .rl-l{width:0;height:1px;background:#e6cfa0;margin:26px auto;animation:rl-line .9s 1.1s ease forwards}
  .rl-fin p{font-family:system-ui,sans-serif;font-size:14px;letter-spacing:.16em;text-transform:uppercase;margin:6px 0;opacity:0;animation:rl-up .9s cubic-bezier(.2,.8,.2,1) forwards}
  .rl-fin p b{color:#e6cfa0;font-weight:500}
  @keyframes rl-fade{from{opacity:0}to{opacity:1}}
  @keyframes rl-up{from{opacity:0;transform:translateY(16px);filter:blur(3px)}to{opacity:1;transform:none;filter:none}}
  @keyframes rl-line{to{width:120px}}
  `
  const montar = () => {
    if (document.getElementById('rl-root')) return
    const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st)
    const r = document.createElement('div'); r.id = 'rl-root'; document.body.appendChild(r)
  }
  window.__tap = (x, y) => {
    montar()
    const d = document.createElement('div'); d.className = 'rl-tap'; d.style.left = x + 'px'; d.style.top = y + 'px'
    document.getElementById('rl-root').appendChild(d); setTimeout(() => d.remove(), 800)
  }
  window.__cap = (html, sub) => {
    montar()
    const root = document.getElementById('rl-root')
    root.querySelectorAll('.rl-cap,.rl-capa').forEach((c) => { c.classList.add('rl-out'); setTimeout(() => c.remove(), 500) })
    if (!html) return
    const a = document.createElement('div'); a.className = 'rl-capa'; root.appendChild(a)
    const c = document.createElement('div'); c.className = 'rl-cap'
    c.innerHTML = (sub ? `<small>${sub}</small>` : '') + `<b>${html}</b><i class="rl-l"></i>`
    root.appendChild(c)
  }
  window.__fin = () => {
    montar()
    window.__cap(null)
    const f = document.createElement('div'); f.className = 'rl-fin'
    f.innerHTML = `<img src="${logo}" alt=""><h2>Tu ramo,<br><em>a un mensaje</em></h2><div class="rl-l"></div>
      <p style="animation-delay:1.5s">Pide por WhatsApp</p><p style="animation-delay:1.7s"><b>+58 422-643 5674</b></p>
      <p style="animation-delay:2.0s;margin-top:18px">Síguenos <b>@ikorart</b></p>
      <p style="animation-delay:2.2s;font-size:11px;opacity:.8">Valencia · Carabobo</p>`
    document.getElementById('rl-root').appendChild(f)
  }
  // un scroll suave y propio, independiente de la librería de la página
  window.__scroll = (y, ms, el) => new Promise((ok) => {
    const t = el || document.scrollingElement
    const y0 = t.scrollTop, t0 = performance.now()
    const ease = (p) => p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2
    const paso = (n) => {
      const p = Math.min(1, (n - t0) / ms)
      const v = y0 + (y - y0) * ease(p)
      if (el) el.scrollTop = v; else window.scrollTo(0, v)
      p < 1 ? requestAnimationFrame(paso) : ok()
    }
    requestAnimationFrame(paso)
  })
  // WhatsApp no se abre durante la grabación
  window.open = () => ({ closed: false, focus() {} })
}

;(async () => {
  const b = await chromium.launch({ args: ['--enable-gpu-rasterization', '--font-render-hinting=none', '--lang=es-419', '--force-device-scale-factor=2.6666667'], env: { ...process.env, LANG: 'es_ES.UTF-8', LANGUAGE: 'es_ES:es', LC_ALL: 'es_ES.UTF-8' } })
  const ctx = await b.newContext({
    viewport: { width: 405, height: 720 }, deviceScaleFactor: 1080 / 405, isMobile: true, hasTouch: true,
    locale: 'es-VE', timezoneId: 'America/Caracas',
  })
  await ctx.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: BASE })
  await ctx.route(/supabase\.co/, (r) => {
    const m = r.request().method()
    if (m === 'GET') return r.fulfill({ status: 200, contentType: 'application/json', body: '[]' })
    return r.fulfill({ status: 201, contentType: 'application/json', body: '[]' })
  })
  await ctx.route(/dolarapi|bcv|allrates/, (r) => r.abort())
  await ctx.addInitScript(`(${reloj.toString()})(${LENTO});(${capas.toString()})(${JSON.stringify(LOGO)})`)

  const p = await ctx.newPage()
  const cdp = await ctx.newCDPSession(p)
  let n = 0
  cdp.on('Page.screencastFrame', async (f) => {
    const i = n++
    const file = path.join(DIR, `f${String(i).padStart(5, '0')}.jpg`)
    fs.writeFileSync(file, Buffer.from(f.data, 'base64'))
    frames.push({ file, t: f.metadata.timestamp })
    cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {})
  })
  const grabar = () => cdp.send('Animation.setPlaybackRate', { playbackRate: LENTO }).catch(() => {}).then(() => cdp.send('Page.startScreencast', { format: 'jpeg', quality: 88, maxWidth: 1080, maxHeight: 1920, everyNthFrame: 1 }))
  p.on('framenavigated', (fr) => { if (fr === p.mainFrame()) grabar().catch(() => {}) })

  const w = (ms) => p.waitForTimeout(ms / LENTO)
  const cap = (html, sub) => p.evaluate(([h, s]) => window.__cap(h, s), [html, sub ?? null])
  const scroll = (y, ms) => p.evaluate(([y, ms]) => window.__scroll(y, ms), [y, ms])

  // toque con indicador y sonido de clic
  const tocar = async (loc, { pausa = 380 } = {}) => {
    await loc.scrollIntoViewIfNeeded()
    const bb = await loc.boundingBox()
    const x = bb.x + bb.width / 2, y = bb.y + bb.height / 2
    await p.evaluate(([x, y]) => window.__tap(x, y), [x, y])
    await w(130)
    eventos.push({ t: ahora(), tipo: 'clic' })
    await p.touchscreen.tap(x, y)
    await w(pausa)
  }
  // escritura letra por letra, con su sonido
  const escribir = async (loc, texto, ritmo = 95) => {
    for (const ch of texto) {
      eventos.push({ t: ahora(), tipo: ch === ' ' ? 'espacio' : 'tecla' })
      await loc.press(ch === ' ' ? 'Space' : ch).catch(async () => { await p.keyboard.insertText(ch) })
      await w(ritmo * (0.65 + Math.random() * 0.7) + (/[,.]/.test(ch) ? 140 : 0))
    }
  }

  await grabar()
  const inicio = ahora()

  // 1 · inicio: animación de carga + portada
  await p.goto(BASE + '/', { waitUntil: 'commit' })
  await w(5600)
  const alto = await p.evaluate(() => innerHeight)
  await scroll(alto * 1.1, 2600)
  await w(900)
  await scroll(alto * 2.2, 2400)
  await w(900)

  // 2 · menú → catálogo
  await tocar(p.locator('.ik-menu-btn--flota'), { pausa: 1300 })
  await tocar(p.locator('.ik-menu__nav a', { hasText: 'Catálogo' }), { pausa: 0 })
  await p.waitForURL(/catalogo/)
  await w(1300)
  await cap('Elige tu <em>ramo</em>', 'Paso 1')
  await w(1700)
  await cap(null)
  await w(450)
  const col = await p.locator('.ik-filtros').evaluate((e) => e.getBoundingClientRect().top + scrollY - 150)
  await scroll(col, 1800)
  await w(350)
  await tocar(p.locator('.ik-filtro', { hasText: 'Rosas' }), { pausa: 900 })
  const card = p.locator('.ik-card', { hasText: 'Granate' }).first()
  const cy = await card.evaluate((e) => e.getBoundingClientRect().top + scrollY - 120)
  await scroll(cy, 1500)
  await w(500)
  await tocar(card.locator('.ik-card__art'), { pausa: 1800 })

  // 3 · ficha del ramo
  const ficha = p.locator('dialog.ik-ficha')
  const panel = await ficha.evaluateHandle((d) => {
    const els = [d, ...d.querySelectorAll('*')]
    return els.find((e) => e.scrollHeight > e.clientHeight + 20 && /auto|scroll/.test(getComputedStyle(e).overflowY)) || d
  })
  await p.evaluate(([el]) => window.__scroll((el.scrollHeight - el.clientHeight) * 0.42, 2100, el), [panel])
  await w(900)
  await p.evaluate(([el]) => window.__scroll(el.scrollHeight - el.clientHeight, 2000, el), [panel])
  await w(500)
  await tocar(ficha.locator('.ik-ficha__hint a'), { pausa: 0 })
  await p.waitForURL(/pagos/)
  await w(1300)

  // 4 · pagos: Zelle
  await cap('Paga con <em>Zelle</em>', 'Paso 2')
  await w(1700)
  await cap(null)
  await w(450)
  const py = await p.locator('#pagos').evaluate((e) => e.getBoundingClientRect().top + scrollY - 90)
  await scroll(py, 2000)
  await w(400)
  await tocar(p.locator('.ik-tab', { hasText: 'Zelle' }), { pausa: 1000 })
  const datos = await p.locator('.ik-datos').evaluate((e) => e.getBoundingClientRect().top + scrollY - 260)
  await scroll(datos, 1200)
  await w(500)
  await tocar(p.locator('.ik-copy').first(), { pausa: 1500 })

  // 5 · confirmar el pedido
  const fy = await p.locator('.ik-order').evaluate((e) => e.getBoundingClientRect().top + scrollY - 110)
  await scroll(fy, 1800)
  await cap('Completa tu <em>pedido</em>', 'Paso 3')
  await w(1700)
  await cap(null)
  await w(450)
  const nombre = p.locator('.ik-order input[autocomplete="name"]')
  await tocar(nombre, { pausa: 200 })
  await escribir(nombre, 'Andrea')
  await w(400)
  const fecha = p.locator('.ik-order input[type="date"]')
  await tocar(fecha, { pausa: 300 })
  const dia = await fecha.evaluate((e) => { const d = new Date(e.min + 'T12:00'); d.setDate(d.getDate() + 2); return d.toISOString().slice(0, 10) })
  await fecha.fill(dia)
  await p.evaluate(() => document.activeElement && document.activeElement.blur())
  await w(700)
  const ref = p.locator('.ik-order input[placeholder="ej. 004512"]')
  await tocar(ref, { pausa: 200 })
  await escribir(ref, 'ZL 7Q84M2', 110)
  await w(500)
  const tar = p.locator('.ik-order .ik-tarjeta textarea')
  const tbox = await p.locator('.ik-order .ik-tarjeta').evaluate((e) => e.getBoundingClientRect().top + scrollY - 200)
  await scroll(tbox, 1000)
  await tocar(tar, { pausa: 200 })
  await escribir(tar, 'Feliz aniversario, mi amor. Gracias por cada día.', 72)
  await w(600)
  const ey = await p.locator('.ik-order .ik-entrega').evaluate((e) => e.getBoundingClientRect().top + scrollY - 160)
  await scroll(ey, 1100)
  await tocar(p.locator('.ik-order .ik-entrega .ik-tab', { hasText: 'Delivery' }), { pausa: 700 })
  const bus = p.locator('.ik-order .ik-entrega__buscar input')
  await tocar(bus, { pausa: 200 })
  await escribir(bus, 'Naranjal', 105)
  await w(700)
  await tocar(p.locator('.ik-order .ik-chip').first(), { pausa: 900 })
  await p.evaluate(() => document.activeElement && document.activeElement.blur())
  const ty = await p.locator('.ik-order button[type="submit"]').evaluate((e) => e.getBoundingClientRect().bottom + scrollY - innerHeight + 140)
  await scroll(ty, 1600)
  await w(1600)
  await tocar(p.locator('.ik-order button[type="submit"]'), { pausa: 700 })

  // 6 · cierre
  await p.evaluate(() => window.__fin())
  await w(5200)

  await cdp.send('Page.stopScreencast')
  await w(300)
  fs.writeFileSync(path.join(__dirname, 'grabacion.json'), JSON.stringify({ lento: LENTO, inicio, fin: ahora(), frames, eventos }, null, 1))
  console.log('frames', frames.length, 'eventos', eventos.length, 'duración', (frames.at(-1).t - frames[0].t).toFixed(1))
  await b.close()
})().catch((e) => { console.error(e); process.exit(1) })
