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

/** Colección de ramos, de menor a mayor precio (en dólares). Edita aquí nombres, textos y precios.
 *  Para poner la foto de un modelo: guárdala en src/assets/ramos/ e impórtala arriba en `foto`.
 *  Sin foto, la tarjeta muestra el isotipo sobre fondo vino. */
export type Categoria = 'Rosas' | 'Girasoles' | 'Gerberas' | 'Lirios' | 'Mixto'
export type Ramo = {
  id: string
  nombre: string
  categoria: Categoria
  flores: string
  descripcion: string
  precio: number
  foto?: string
  alt?: string
}

export const CATEGORIAS: Categoria[] = ['Rosas', 'Girasoles', 'Gerberas', 'Lirios', 'Mixto']

const COLECCION: Ramo[] = [
  { id: 'terciopelo', nombre: 'Terciopelo', categoria: 'Rosas', flores: '1 rosa', precio: 5,
    descripcion: 'Bouquet de 1 rosa con follaje complementario, color a preferencia.' },
  { id: 'dicha', nombre: 'Dicha', categoria: 'Gerberas', flores: '1 gerbera', precio: 8,
    descripcion: 'Bouquet de 1 gerbera con follaje complementario, color a preferencia.' },
  { id: 'sol-de-oro', nombre: 'Sol de Oro', categoria: 'Girasoles', flores: '1 girasol', precio: 8,
    descripcion: 'Bouquet de 1 girasol con follaje complementario, color a preferencia.' },
  { id: 'brindis', nombre: 'Brindis', categoria: 'Rosas', flores: '3 rosas', precio: 15,
    descripcion: 'Bouquet de 3 rosas con follaje complementario, color a preferencia.' },
  { id: 'granate', nombre: 'Granate', categoria: 'Rosas', flores: '6 rosas', precio: 20,
    descripcion: 'Ramillete floral de 6 rosas con follaje complementario, color a preferencia.',
    foto: normRose, alt: 'Ramo Granate: seis rosas rojas con follaje, envueltas en papel negro con lazo rojo.' },
  { id: 'trilogia-dorada', nombre: 'Trilogía Dorada', categoria: 'Girasoles', flores: '3 girasoles', precio: 25,
    descripcion: 'Bouquet de 3 girasoles con follaje complementario, color a preferencia.' },
  { id: 'flor-de-lis', nombre: 'Flor de Lis', categoria: 'Lirios', flores: '1 lirio', precio: 30,
    descripcion: 'Bouquet de 1 lirio con follaje complementario, color a preferencia.' },
  { id: 'marquesa', nombre: 'Marquesa', categoria: 'Rosas', flores: '12 rosas', precio: 40,
    descripcion: 'Ramillete de 12 rosas con follaje complementario, color a preferencia.' },
  { id: 'aurea', nombre: 'Áurea', categoria: 'Girasoles', flores: '5 girasoles', precio: 45,
    descripcion: 'Ramillete de 5 girasoles con follaje complementario, color a preferencia.',
    foto: mediumGirasol, alt: 'Ramo Áurea: cinco girasoles con hypericum, en papel blanco con perlas.' },
  { id: 'jubilo', nombre: 'Júbilo', categoria: 'Gerberas', flores: '5 gerberas', precio: 45,
    descripcion: 'Ramillete de 5 gerberas con follaje complementario, color a preferencia.' },
  { id: 'vendimia', nombre: 'Vendimia', categoria: 'Mixto', flores: '12 rosas + 3 girasoles', precio: 50,
    descripcion: 'Bouquet de 12 rosas y 3 girasoles con follaje complementario, color a preferencia.' },
  { id: 'duquesa', nombre: 'Duquesa', categoria: 'Rosas', flores: '24 rosas', precio: 60,
    descripcion: 'Ramillete de 24 rosas con follaje complementario, color a preferencia.',
    foto: selenRose, alt: 'Ramo Duquesa: veinticuatro rosas fucsia con follaje, en papel negro con perlas.' },
  { id: 'gran-jubilo', nombre: 'Gran Júbilo', categoria: 'Gerberas', flores: '10 gerberas', precio: 80,
    descripcion: 'Ramillete de 10 gerberas con follaje complementario, color a preferencia.',
    foto: bigGerbera, alt: 'Ramo Gran Júbilo: diez gerberas fucsia con nube y crisantemos, en papel de periódico.' },
  { id: 'lis-imperial', nombre: 'Lis Imperial', categoria: 'Lirios', flores: '4 lirios', precio: 90,
    descripcion: 'Bouquet de 4 lirios con follaje complementario, color a preferencia.' },
  { id: 'majestad', nombre: 'Majestad', categoria: 'Rosas', flores: '50 rosas', precio: 110,
    descripcion: 'Ramillete de 50 rosas con follaje complementario, color a preferencia.' },
]

/** Siempre de menor a mayor precio, aunque se edite el orden de arriba. */
export const RAMOS: Ramo[] = [...COLECCION].sort((a, b) => a.precio - b.precio)

export const precio = (n: number) => `${n}$`

/** Otros servicios que se cotizan por WhatsApp. */
export const SERVICIOS = ['Arreglos en caja', 'Bodas y eventos', 'Fechas especiales'] as const
