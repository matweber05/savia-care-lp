// Gera os arquivos de marca a partir da arte aprovada (brand/savia-care-original.png).
import sharp from 'sharp'

const SRC = 'brand/savia-care-original.png'
const meta = await sharp(SRC).metadata()
const k = meta.width / 1346

async function keyed(box, out, width, ignore = () => false) {
  const region = { left: Math.round(box[0] * k), top: Math.round(box[1] * k), width: Math.round(box[2] * k), height: Math.round(box[3] * k) }
  const { data, info } = await sharp(SRC).extract(region).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  for (let i = 0; i < data.length; i += 4) {
    // O fundo é azul-marinho escuro: o canal mais forte fica baixo nele.
    const g = data[i + 1], v = Math.max(data[i], g, data[i + 2])
    const a = Math.min(1, Math.max(0, (Math.max(v - 90, (g - 50) * 1.4)) / 60))
    const x = box[0] + ((i / 4) % info.width) / k, y = box[1] + Math.floor(i / 4 / info.width) / k
    data[i + 3] = ignore(x, y) ? 0 : Math.round(a * 255)
  }
  await sharp(data, { raw: info }).resize({ width, withoutEnlargement: true }).webp({ quality: 92 }).toFile(out)
  return sharp(out)
}

await keyed([505, 108, 315, 252], 'public/logo-symbol.webp', 240)
await keyed([330, 108, 690, 540], 'public/logo-full.webp', 560,
  // descarta as ondas de fundo que entram nos cantos do recorte
  (x, y) => (y < 362 && (x < 500 || x > 830)) || (y > 520 && x > 975))
await sharp('public/logo-symbol.webp').resize(180, 180, { fit: 'contain', background: '#0d1633' }).flatten({ background: '#0d1633' }).png().toFile('public/apple-touch-icon.png')
await sharp('public/logo-symbol.webp').resize(64, 64, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toFile('public/favicon.png')
await sharp(SRC).resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 86 }).toFile('public/og.jpg')
