// Generates responsive portrait variants from the original photograph.
// Only cropping and resizing — the photograph is never retouched or upscaled.
// To replace the portrait: overwrite assets/kayla-burton-portrait.png, adjust
// CROP_4X5 if the framing differs, then run `npm run images`.
import { mkdir } from 'node:fs/promises'
import sharp from 'sharp'

const SOURCE = 'assets/kayla-burton-portrait.png'
const OUT = 'public/images'
const CROP_4X5 = { left: 72, top: 0, width: 640, height: 800 }

const variants = [
  { name: 'portrait-4x5', crop: CROP_4X5, widths: [400, 640], ratio: 5 / 4 },
]

await mkdir(OUT, { recursive: true })
for (const v of variants) {
  for (const w of v.widths) {
    let img = sharp(SOURCE)
    if (v.crop) img = img.extract(v.crop)
    img = img.resize(w, Math.round(w * v.ratio))
    await img.clone().webp({ quality: 82 }).toFile(`${OUT}/${v.name}-${w}.webp`)
    await img.clone().jpeg({ quality: 84, mozjpeg: true }).toFile(`${OUT}/${v.name}-${w}.jpg`)
  }
}
console.log('Portrait variants written to', OUT)
