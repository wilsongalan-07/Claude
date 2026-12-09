/**
 * Datos de Ikorart — Estudio Floral.
 * Para cambiar un dato de pago, edita su valor en PAGOS. Un valor vacío ('') se muestra
 * como "Por completar" y desactiva el botón de copiar.
 */

import normRose from './assets/ramos/norm-rose.webp'
import selenRose from './assets/ramos/selen-rose.webp'
import bigGerbera from './assets/ramos/big-gerbera.webp'
import mediumGirasol from './assets/ramos/medium-girasol.webp'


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

/** Colección de ramos. Precio en dólares; edita aquí nombres, textos y precios. */
export type Ramo = {
  id: string
  nombre: string
  flores: string
  descripcion: string
  precio: number
  foto: string
  alt: string
}

export const RAMOS: Ramo[] = [
  {
    id: 'norm-rose',
    nombre: 'Norm Rose',
    flores: '6 rosas',
    descripcion: 'Ramillete floral de 6 rosas con follaje complementario, color a preferencia.',
    precio: 20,
    foto: normRose,
    alt: 'Ramo Norm Rose: seis rosas rojas con follaje, envueltas en papel negro con lazo rojo.',
  },
  {
    id: 'medium-girasol',
    nombre: 'Médium Girasol',
    flores: '5 girasoles',
    descripcion: 'Ramillete de 5 girasoles con follaje complementario, color a preferencia.',
    precio: 45,
    foto: mediumGirasol,
    alt: 'Ramo Médium Girasol: cinco girasoles con hypericum, en papel blanco con perlas.',
  },
  {
    id: 'selen-rose',
    nombre: 'Selen Rose',
    flores: '24 rosas',
    descripcion: 'Ramillete de 24 rosas con follaje complementario, color a preferencia.',
    precio: 60,
    foto: selenRose,
    alt: 'Ramo Selen Rose: veinticuatro rosas fucsia con follaje, en papel negro con perlas.',
  },
  {
    id: 'big-gerbera',
    nombre: 'Big Gerbera',
    flores: '10 gerberas',
    descripcion: 'Ramillete de 10 gerberas con follaje complementario, color a preferencia.',
    precio: 80,
    foto: bigGerbera,
    alt: 'Ramo Big Gerbera: diez gerberas fucsia con nube y crisantemos, en papel de periódico.',
  },
]

export const precio = (n: number) => `${n}$`

/** Otros servicios que se cotizan por WhatsApp. */
export const SERVICIOS = ['Arreglos en caja', 'Bodas y eventos', 'Fechas especiales'] as const
