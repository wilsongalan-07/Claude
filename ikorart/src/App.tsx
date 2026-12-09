import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import IkorartHero from './IkorartHero'
import { ARREGLOS, MARCA, PAGOS, igLink, waLink, type MetodoPago } from './ikorart.config'
import isotipoCrema from './assets/isotipo-crema.png'
import logoCrema from './assets/logo-crema.png'

gsap.registerPlugin(ScrollTrigger)

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setReduced(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return reduced
}

/** Tiny generated noise tile for the film-grain overlay (no image asset needed). */
function makeGrain(): string {
  try {
    const c = document.createElement('canvas')
    c.width = c.height = 160
    const g = c.getContext('2d')!
    const img = g.createImageData(160, 160)
    for (let i = 0; i < img.data.length; i += 4) {
      const v = Math.random() > 0.5 ? 255 : 0
      img.data[i] = img.data[i + 1] = img.data[i + 2] = v
      img.data[i + 3] = Math.random() * 22
    }
    g.putImageData(img, 0, 0)
    return `url(${c.toDataURL('image/png')})`
  } catch {
    return 'none'
  }
}

const Flecha = ({ c = '↗' }: { c?: string }) => <span aria-hidden="true">{c}</span>

/* ------------------------------------------------------------- arreglos */
function Arreglos() {
  return (
    <section id="arreglos" className="ik-band" aria-labelledby="arreglos-t">
      <header className="ik-sec-head">
        <p className="ik-label">Arreglos</p>
        <h2 id="arreglos-t">Hechos a mano, <em>para decirlo todo.</em></h2>
        <p className="ik-lead">
          Cada arreglo se arma a mano, con flores frescas y tu dedicatoria. Elige un estilo y
          lo conversamos por WhatsApp: colores, tamaño, fecha y lugar de entrega.
        </p>
      </header>
      <ul className="ik-cards">
        {ARREGLOS.map((a, i) => (
          <li key={a.nombre} className={`ik-card ik-card--${a.tono}`}>
            <div className="ik-card__art" aria-hidden="true">
              <img src={isotipoCrema} alt="" style={{ rotate: `${i * 36}deg` }} />
            </div>
            <h3>{a.nombre}</h3>
            <p>{a.texto}</p>
            <a className="ik-btn ik-btn--line" href={waLink(`Hola Ikorart, quiero pedir: ${a.nombre}.`)} target="_blank" rel="noopener">
              Pedir este arreglo <Flecha />
            </a>
          </li>
        ))}
      </ul>
      <p className="ik-note">
        ¿Tienes otra idea en mente?{' '}
        <a href={waLink('Hola Ikorart, quiero un arreglo personalizado.')} target="_blank" rel="noopener">
          Cuéntanosla y la armamos contigo <Flecha />
        </a>
      </p>
    </section>
  )
}

/* ---------------------------------------------------------------- pagos */
function DatoPago({ etiqueta, valor }: { etiqueta: string; valor: string }) {
  const [copiado, setCopiado] = useState(false)
  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(valor)
      setCopiado(true)
      setTimeout(() => setCopiado(false), 1800)
    } catch {
      /* el navegador no permitió copiar: el dato sigue visible para copiarlo a mano */
    }
  }
  return (
    <div className="ik-dato">
      <dt>{etiqueta}</dt>
      <dd>
        {valor ? <span className="ik-dato__v">{valor}</span> : <span className="ik-dato__pend">Por completar</span>}
        <button type="button" className="ik-copy" onClick={copiar} disabled={!valor} aria-label={`Copiar ${etiqueta}`}>
          {copiado ? 'Copiado' : 'Copiar'}
        </button>
      </dd>
    </div>
  )
}

function Pagos() {
  const [metodo, setMetodo] = useState<MetodoPago['id']>('binance')
  const [nombre, setNombre] = useState('')
  const [arreglo, setArreglo] = useState<string>(ARREGLOS[0].nombre)
  const [fecha, setFecha] = useState('')
  const [referencia, setReferencia] = useState('')
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const actual = PAGOS.find((p) => p.id === metodo)!

  const onKey = (e: KeyboardEvent, i: number) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!d) return
    e.preventDefault()
    const n = (i + d + PAGOS.length) % PAGOS.length
    setMetodo(PAGOS[n].id)
    tabs.current[n]?.focus()
  }

  const enviar = (e: FormEvent) => {
    e.preventDefault()
    const lineas = [
      'Hola Ikorart, quiero confirmar mi pedido.',
      nombre && `Nombre: ${nombre.trim()}`,
      `Arreglo: ${arreglo}`,
      fecha && `Fecha de entrega: ${fecha.split('-').reverse().join('/')}`,
      `Método de pago: ${actual.nombre} (${actual.moneda})`,
      referencia && `Referencia / comprobante: ${referencia.trim()}`,
      'Adjunto la captura del pago.',
    ].filter(Boolean)
    window.open(waLink(lineas.join('\n')), '_blank', 'noopener')
  }

  return (
    <section id="pagos" className="ik-band ik-band--deep" aria-labelledby="pagos-t">
      <header className="ik-sec-head">
        <p className="ik-label">Pagos</p>
        <h2 id="pagos-t">Paga como <em>prefieras.</em></h2>
        <p className="ik-lead">
          Aceptamos Binance Pay, bolívares y Zelle. Confirmamos tu pedido y el monto por WhatsApp, pagas
          con el método que elijas y nos envías el comprobante.
        </p>
      </header>

      <div className="ik-pay">
        <div className="ik-pay__methods">
          <div className="ik-tabs" role="tablist" aria-label="Método de pago">
            {PAGOS.map((p, i) => (
              <button
                key={p.id}
                ref={(el) => { tabs.current[i] = el }}
                role="tab"
                id={`tab-${p.id}`}
                aria-selected={metodo === p.id}
                aria-controls={`panel-${p.id}`}
                tabIndex={metodo === p.id ? 0 : -1}
                className="ik-tab"
                onClick={() => setMetodo(p.id)}
                onKeyDown={(e) => onKey(e, i)}
              >
                <span className="ik-tab__n">{p.nombre}</span>
                <span className="ik-tab__m">{p.moneda}</span>
              </button>
            ))}
          </div>

          <div className="ik-panel" role="tabpanel" id={`panel-${actual.id}`} aria-labelledby={`tab-${actual.id}`}>
            <p className="ik-panel__res">{actual.resumen}</p>
            <dl className="ik-datos">
              {actual.datos.map((d) => <DatoPago key={d.etiqueta} {...d} />)}
            </dl>
            <ol className="ik-pasos">
              {actual.pasos.map((s) => <li key={s}>{s}</li>)}
            </ol>
          </div>
        </div>

        <form className="ik-order" onSubmit={enviar}>
          <h3>Confirma tu pedido</h3>
          <p className="ik-order__hint">Abrimos WhatsApp con tu mensaje listo para enviar.</p>
          <label>
            <span>Tu nombre</span>
            <input value={nombre} onChange={(e) => setNombre(e.target.value)} autoComplete="name" placeholder="ej. Andrea" />
          </label>
          <label>
            <span>Arreglo</span>
            <select value={arreglo} onChange={(e) => setArreglo(e.target.value)}>
              {ARREGLOS.map((a) => <option key={a.nombre}>{a.nombre}</option>)}
              <option>Personalizado</option>
            </select>
          </label>
          <label>
            <span>Fecha de entrega</span>
            <input type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} />
          </label>
          <label>
            <span>Referencia del pago <i>(opcional)</i></span>
            <input value={referencia} onChange={(e) => setReferencia(e.target.value)} placeholder="ej. 004512" />
          </label>
          <p className="ik-order__method">Pagas con <strong>{actual.nombre}</strong></p>
          <button type="submit" className="ik-btn ik-btn--solid ik-btn--wide">
            Enviar comprobante por WhatsApp <Flecha />
          </button>
        </form>
      </div>
    </section>
  )
}

/* -------------------------------------------------------------- cierre */
function Cierre() {
  return (
    <footer className="ik-band ik-close" aria-labelledby="cierre-t">
      <img className="ik-close__mark" src={isotipoCrema} alt="" aria-hidden="true" />
      <h2 id="cierre-t">¿A quién le vas a <em>regalar flores</em> hoy?</h2>
      <div className="ik-cta ik-cta--center">
        <a className="ik-btn ik-btn--solid" href={waLink('Hola Ikorart, quiero regalar flores.')} target="_blank" rel="noopener">
          Escríbenos por WhatsApp <Flecha />
        </a>
        <a className="ik-btn" href={igLink} target="_blank" rel="noopener">
          Síguenos en Instagram <Flecha />
        </a>
      </div>
      <div className="ik-foot">
        <img src={logoCrema} alt={`${MARCA.nombre} — ${MARCA.lema}`} width={1200} height={379} />
        <ul>
          <li><span>WhatsApp</span><a href={waLink('Hola Ikorart')} target="_blank" rel="noopener">{MARCA.whatsappVisible}</a></li>
          <li><span>Instagram</span><a href={igLink} target="_blank" rel="noopener">@{MARCA.instagram}</a></li>
          <li><span>Estamos en</span>{MARCA.ciudad}, {MARCA.pais}</li>
        </ul>
        <p className="ik-foot__c">© {new Date().getFullYear()} {MARCA.nombre} — {MARCA.lema}</p>
      </div>
    </footer>
  )
}

/* ----------------------------------------------------------------- app */
export default function App() {
  const reduced = usePrefersReducedMotion()
  const [grain] = useState(makeGrain)
  const [fab, setFab] = useState(false)

  useEffect(() => {
    if (reduced) return
    const lenis = new Lenis({ lerp: 0.085, anchors: true })
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (t: number) => lenis.raf(t * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
    }
  }, [reduced])

  // floating WhatsApp button appears once the hero story is behind you
  useEffect(() => {
    const target = document.getElementById('arreglos')
    if (!target) return
    const fabObserver = new IntersectionObserver(
      ([e]) => setFab(e.isIntersecting || e.boundingClientRect.top < 0),
      { rootMargin: '0px 0px -40% 0px' },
    )
    fabObserver.observe(target)
    return () => fabObserver.disconnect()
  }, [])

  return (
    <main className="rs-root" style={{ ['--rs-grain' as string]: grain }}>
      <IkorartHero reduced={reduced} />
      <Arreglos />
      <Pagos />
      <Cierre />
      <a
        className={`ik-fab${fab ? ' is-on' : ''}`}
        href={waLink('Hola Ikorart, quiero pedir unas flores.')}
        target="_blank"
        rel="noopener"
        aria-hidden={!fab}
        tabIndex={fab ? 0 : -1}
      >
        <span className="ik-fab__dot" aria-hidden="true" />
        WhatsApp
      </a>
    </main>
  )
}
