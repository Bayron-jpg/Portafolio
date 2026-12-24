import { createLogger, defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const logger = createLogger()
const registrarInfoOriginal = logger.info.bind(logger)

function centrar(texto) {
  const ancho = process.stdout.columns || 80
  const espacios = Math.max(0, Math.floor((ancho - texto.length) / 2))
  return `${' '.repeat(espacios)}${texto}`
}

logger.info = (mensaje, opciones) => {
  const codigoEscape = String.fromCharCode(27)
  const secuenciaColor = new RegExp(`${codigoEscape}\\[[0-9;]*m`, 'g')
  const mensajeLimpio = mensaje.replace(secuenciaColor, '').trim()
  const urlLocal = mensajeLimpio.match(/Local:\s*(https?:\/\/\S+)/)

  if (urlLocal) {
    const titulo = '֍--=| Portafolio - Bayron Urrutia |=--֎'
    const tituloConColor =
      '\u001b[38;2;108;180;217m֍--=|\u001b[39m' +
      '\u001b[1;38;2;108;180;217m Portafolio - Bayron Urrutia \u001b[22;39m' +
      '\u001b[38;2;108;180;217m|=--֎\u001b[39m'
    const paginaWeb = `Página web: ${urlLocal[1]}`
    const redesSociales = [
      ['GitHub', 'https://github.com/Bayron-jpg', '203;166;247'],
      ['LinkedIn', 'https://www.linkedin.com/in/bayurrut/', '189;235;255'],
      ['Facebook', 'https://www.facebook.com/Xeciao', '24;119;242'],
    ]
      .map(([nombre, url, color]) => {
        const texto = `${nombre}: ${url}`
        const etiquetaConColor = `\u001b[1;38;2;${color}m${nombre}:\u001b[22m`
        const urlConColor = ` \u001b[38;2;${color}m${url}\u001b[39m`
        return centrar(texto).replace(texto, `${etiquetaConColor}${urlConColor}`)
      })
      .join('\n')

    registrarInfoOriginal(
      `${centrar(titulo).replace(
        titulo,
        tituloConColor,
      )}\n\n${paginaWeb.replace(
        paginaWeb,
        `\u001b[1;32mPágina web:\u001b[22;39m \u001b[37m${urlLocal[1]}\u001b[39m`,
      )}\n\n${redesSociales}`,
      opciones,
    )
    return
  }

  if (
    /^VITE v.+ ready in \d+ ms$/.test(mensajeLimpio) ||
    /Network:\s*use --host to expose/.test(mensajeLimpio) ||
    /press h \+ enter to show help/.test(mensajeLimpio)
  ) {
    return
  }

  registrarInfoOriginal(mensaje, opciones)
}

export default defineConfig({
  customLogger: logger,
  clearScreen: true,
  plugins: [react()],
  base: '/Portafolio/',
})