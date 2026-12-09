/**
 * Datos de Ikorart — Estudio Floral.
 * Para cambiar un dato de pago, edita su valor en PAGOS. Un valor vacío ('') se muestra
 * como "Por completar" y desactiva el botón de copiar.
 */

export const MARCA = {
  nombre: 'Ikorart',
  lema: 'Estudio Floral',
  ciudad: 'Valencia, Carabobo',
  pais: 'Venezuela',
  instagram: 'ikorart',
  whatsapp: '584226435674', // solo dígitos, con código de país (58 = Venezuela)
  whatsappVisible: '+58 422-643 5674',
}

export const waLink = (texto: string) =>
  `https://wa.me/${MARCA.whatsapp}?text=${encodeURIComponent(texto)}`

export const igLink = `https://instagram.com/${MARCA.instagram}`

export type Dato = { etiqueta: string; valor: string }
export type MetodoPago = {
  id: 'binance' | 'bolivares' | 'zelle'
  nombre: string
  moneda: string
  resumen: string
  datos: Dato[]
  pasos: string[]
}

export const PAGOS: MetodoPago[] = [
  {
    id: 'binance',
    nombre: 'Binance Pay',
    moneda: 'USDT',
    resumen: 'Paga en USDT desde tu app de Binance con Binance Pay.',
    datos: [
      { etiqueta: 'Binance Pay ID', valor: '1154239491' },
      { etiqueta: 'Usuario', valor: 'Ikorart - Estudio Floral' },
    ],
    pasos: [
      'Abre Binance y entra en Pay → Enviar.',
      'Pega nuestro Pay ID y el monto acordado en USDT.',
      'Envíanos la captura del pago por WhatsApp.',
    ],
  },
  {
    id: 'bolivares',
    nombre: 'Bolívares',
    moneda: 'Bs.',
    resumen: 'Pago Móvil al Banco de Venezuela. Te confirmamos el monto en bolívares antes de pagar.',
    datos: [
      { etiqueta: 'Banco', valor: 'Banco de Venezuela (0102)' },
      { etiqueta: 'Teléfono (Pago Móvil)', valor: '04226435674' },
      { etiqueta: 'Cédula', valor: '32685282' },
      { etiqueta: 'Titular', valor: 'Wilson Galan' },
    ],
    pasos: [
      'Escríbenos para confirmar el monto en bolívares.',
      'Haz el Pago Móvil con estos datos.',
      'Envíanos el número de referencia por WhatsApp.',
    ],
  },
  {
    id: 'zelle',
    nombre: 'Zelle',
    moneda: 'USD',
    resumen: 'Transfiere en dólares desde tu banco en EE. UU. con Zelle.',
    datos: [
      { etiqueta: 'Correo Zelle', valor: 'ikorart@outlook.com' },
      { etiqueta: 'Titular', valor: 'Ikorart' },
    ],
    pasos: [
      'En tu banco, elige Zelle y agrega nuestro correo.',
      'Verifica que el titular coincida y envía el monto.',
      'Envíanos el comprobante por WhatsApp.',
    ],
  },
]

export const ARREGLOS = [
  {
    nombre: 'Ramos',
    texto: 'Rosas, tulipanes o flores de temporada, armadas y envueltas a mano.',
    tono: 'a',
  },
  {
    nombre: 'Arreglos en caja',
    texto: 'Flores frescas en una caja lista para sorprender en la puerta de alguien.',
    tono: 'b',
  },
  {
    nombre: 'Bodas y eventos',
    texto: 'Ramo de novia, centros de mesa y decoración floral para tu día.',
    tono: 'c',
  },
  {
    nombre: 'Fechas especiales',
    texto: 'Cumpleaños, aniversarios y “lo siento”: flores con tu dedicatoria.',
    tono: 'd',
  },
] as const
