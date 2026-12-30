/* ===================================================================
   CONFIGURACIÓN — editar acá: precios, WhatsApp, redes, sedes, fotos
   (los precios de cada servicio están en services.ts)
   =================================================================== */
import fotoCert1 from '../assets/fotos/cert1.jpg'
import fotoCert1Grande from '../assets/fotos/cert1.full.jpg'
import fotoDuelo from '../assets/fotos/duelo.jpg'

export type PhotoKey = 'equipo' | 'cert1' | 'cert2' | 'aliados' | 'duelo' | 'sedeJara' | 'sedeLuque'
export type GalleryKey = 'urnas' | 'recuerdos' | 'personalizada' | 'camioneta'

export interface Sede {
  n: string
  d: string
  l: string[]
  addr: string
  tel: string
  maps: string
  img: PhotoKey
}

export interface Config {
  wa: string
  phone: string
  mail: string
  promoUntil: string
  promoLabel: string
  social: Record<string, string>
  contratoUrl: string
  desde: string
  sedes: Sede[]
  img: Record<PhotoKey, string>
  imgFull: Partial<Record<PhotoKey, string>>
  gal: Record<GalleryKey, string[]>
  ga: string
}

export const CFG: Config = {
  wa: '595994781200',
  phone: '+595 994 781 200',
  mail: 'pet@foreverfp.com.py', /* correo oficial */
  promoUntil: '2026-11-30',
  promoLabel: '30% de descuento hasta el 30/11/2026',
  social: {
    Instagram: 'https://www.instagram.com/foreverpet_py',
    Facebook: 'https://www.facebook.com/share/1WgRYVAWPu/',
    TikTok: 'https://www.tiktok.com/@foreverfp_py',
    'Google Maps': 'https://maps.app.goo.gl/LJoEHqhNmEPYhZyg6',
  },
  contratoUrl: '', /* enlace al PDF del contrato preventivo. Si queda vacío, "Ver contrato" lo pide por WhatsApp. */
  desde: 'Desde Gs. 36.000 por mes',
  sedes: [
    {
      n: 'Sede Barrio Jara – Asunción',
      d: 'Nuestra sede de atención al cliente y ceremonial.',
      l: ['Ceremonias de despedida', 'Ceremonias de entrega de recuerdos y cenizas', 'Cenizario para guarda de urnas y cofres', 'Atención y contención a familias y tutores'],
      addr: 'Luis de Granada 264, Asunción',
      tel: '',
      maps: 'https://maps.app.goo.gl/Gvo3LLAqj2fTdTJv8?g_st=iw',
      img: 'sedeJara',
    },
    {
      n: 'Sede Barrio Campo Grande – Luque',
      d: 'Nuestra sede de atención al cliente, ceremonial y crematorio.',
      l: ['Ceremonias de despedida', 'Ceremonias de entrega de recuerdos y cenizas', 'Cremaciones individuales y colectivas', 'Atención y contención a familias y tutores'],
      addr: 'Leonismo Luqueño entre Nanawa y Adela Speratti, Barrio Campo Grande, Luque', /* dirección: vacío = no se muestra esa línea */
      tel: '',
      maps: 'https://maps.app.goo.gl/UrV6PwWkdjhEdwh89?g_st=ic',
      img: 'sedeLuque',
    },
  ],
  /* FOTOS: las imágenes están en src/assets/fotos/ (JPG 4:3, ~1200×900).
     Para cambiar una: reemplazar el archivo con el mismo nombre, o importar uno nuevo arriba
     (import fotoX from '../assets/fotos/x.jpg') y ponerlo acá; luego volver a compilar (./deploy.sh).
     También se puede pegar la dirección (URL) de una imagen entre las comillas.
     Vacío = no se muestra ningún recuadro (la sección se acomoda sola); al cargar la foto y recompilar, aparece.
     Las fotos de las tarjetas de "Recuerdos y adicionales" se editan más abajo, en GALERÍAS. */
  img: {
    equipo: '',
    cert1: fotoCert1,
    cert2: '', /* falta: el PDF de CERTIFICADOS solo trae certificados preventivos, no uno de cremación */
    aliados: '',
    duelo: fotoDuelo,
    sedeJara: '',
    sedeLuque: '',
  },
  /* FOTOS QUE SE AMPLÍAN: si una foto de arriba tiene acá una versión grande, tocarla la abre en pantalla completa
     (entera, sin recortar). Para que una foto no se amplíe, borrar su línea. */
  imgFull: {
    cert1: fotoCert1Grande, /* página 2 del PDF de CERTIFICADOS (Forever Superior), ~2000 px, para que se lea la letra chica */
  },
  /* GALERÍAS de "Recuerdos y adicionales": una lista de fotos por tarjeta, en el orden en que se ven.
     La PRIMERA foto de cada lista es la portada de la tarjeta. Tocar una foto la abre en pantalla completa
     y las flechas recorren solo las fotos de esa misma tarjeta.
     - Cada nombre es un archivo de la carpeta src/assets/fotos/<tarjeta>/ (sin el ".jpg").
       El número del nombre (01-, 02-…) es solo parte del nombre: el orden lo da esta lista.
     - Por cada foto hay tres archivos: nombre.jpg (tarjeta, 4:3 ~640×480), nombre.full.jpg (pantalla completa,
       sin recortar, ~1600 px de lado mayor) y nombre.thumb.jpg (miniatura 4:3 ~160×120).
       Si solo existe nombre.jpg, se usa ese mismo para los tres.
     - Para quitar una foto: borrar su línea Y también borrar sus tres archivos de la carpeta: todo lo que esté en
       la carpeta se incluye en el sitio (y pesa en el zip) aunque no figure en la lista.
       Para cambiar el orden: mover las líneas. Para agregar: copiar los archivos a la carpeta y escribir el nombre
       acá. También se puede pegar la dirección (URL) de una imagen.
     - Lista vacía [] = la tarjeta se muestra sin recuadro de foto. Con una sola foto no hay flechas ni miniaturas.
     Luego volver a compilar (./deploy.sh). */
  gal: {
    urnas: [
      '01-urnas-negras-huella-estante',
      '02-cofre-madera-dog-marron',
      '03-urna-corazon-blanco-huella-dorada',
      '04-urna-gato-dorado-mono',
      '05-cofre-turquesa-gato',
      '06-urna-cobre-infinito',
      '07-urna-faro-luz',
      '08-urna-gato-siena-blanco',
      '09-cofre-madera-alas',
      '10-urna-ondas-azul',
      '11-urna-perro-cobre',
      '12-urna-tubo-carton-gato',
    ],
    recuerdos: [
      '01-cuadro-recuerdo-gato',
      '02-collar-corazon-dorado',
      '03-collar-hueso-plateado',
      '04-rincon-del-recuerdo-frente',
      '05-rincon-del-recuerdo-diagonal',
      '06-rincon-del-recuerdo-lateral',
      '07-rincon-del-recuerdo-escalera',
    ],
    personalizada: [
      '01-urna-personalizada',
      '02-urna-personalizada-caniche-detalle',
      '03-urna-personalizada-caniche',
    ],
    camioneta: [
      '01-camioneta-lateral',
      '02-camioneta-frente',
      '03-camioneta-detras',
    ],
  },
  ga: '', /* ID de Google Analytics, ej. G-XXXXXXX */
}
