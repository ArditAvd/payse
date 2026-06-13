// Generates the BarakahPay extension icons (rounded sage square + beige crescent)
// as PNGs, with no external dependencies. Run: node scripts/gen-icons.mjs
import { deflateSync } from 'node:zlib'
import { writeFileSync, mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const here = dirname(fileURLToPath(import.meta.url))
const outDir = join(here, '..', 'icons')
mkdirSync(outDir, { recursive: true })

// ---- tiny PNG (RGBA) encoder -------------------------------------------
const crcTable = (() => {
  const t = new Uint32Array(256)
  for (let n = 0; n < 256; n++) {
    let c = n
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    t[n] = c >>> 0
  }
  return t
})()
const crc32 = (buf) => {
  let c = 0xffffffff
  for (let i = 0; i < buf.length; i++) c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8)
  return (c ^ 0xffffffff) >>> 0
}
const chunk = (type, data) => {
  const len = Buffer.alloc(4)
  len.writeUInt32BE(data.length, 0)
  const t = Buffer.from(type, 'ascii')
  const crc = Buffer.alloc(4)
  crc.writeUInt32BE(crc32(Buffer.concat([t, data])), 0)
  return Buffer.concat([len, t, data, crc])
}
function encodePNG(width, height, rgba) {
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])
  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(width, 0)
  ihdr.writeUInt32BE(height, 4)
  ihdr[8] = 8 // bit depth
  ihdr[9] = 6 // color type RGBA
  // 10..12 already 0 (compression/filter/interlace)
  const raw = Buffer.alloc((width * 4 + 1) * height)
  for (let y = 0; y < height; y++) {
    raw[y * (width * 4 + 1)] = 0 // filter: none
    rgba.copy(raw, y * (width * 4 + 1) + 1, y * width * 4, (y + 1) * width * 4)
  }
  return Buffer.concat([
    sig,
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ])
}

// ---- emblem renderer (supersampled) ------------------------------------
const SAGE = [58, 104, 67]
const BEIGE = [246, 241, 231]

function roundedBox(x, y, r) {
  const qx = Math.abs(x - 0.5) - (0.5 - r)
  const qy = Math.abs(y - 0.5) - (0.5 - r)
  const ox = Math.max(qx, 0)
  const oy = Math.max(qy, 0)
  return ox * ox + oy * oy <= r * r
}
// Vertical capsule (rounded bar) from (cx,y0) to (cx,y1) with radius r.
function inCapsule(x, y, cx, y0, y1, r) {
  const cy = Math.max(y0, Math.min(y1, y))
  return (x - cx) ** 2 + (y - cy) ** 2 <= r * r
}

function sampleColor(x, y) {
  // "Payse" = pay + pause → a pause mark: two rounded beige bars on sage.
  const bar1 = inCapsule(x, y, 0.39, 0.34, 0.66, 0.075)
  const bar2 = inCapsule(x, y, 0.61, 0.34, 0.66, 0.075)
  if (bar1 || bar2) return [...BEIGE, 255]
  if (roundedBox(x, y, 0.24)) return [...SAGE, 255]
  return [0, 0, 0, 0]
}

function render(size) {
  const SS = 4 // supersample factor
  const out = Buffer.alloc(size * size * 4)
  for (let py = 0; py < size; py++) {
    for (let px = 0; px < size; px++) {
      let sr = 0, sg = 0, sb = 0, sa = 0
      for (let sy = 0; sy < SS; sy++) {
        for (let sx = 0; sx < SS; sx++) {
          const x = (px + (sx + 0.5) / SS) / size
          const y = (py + (sy + 0.5) / SS) / size
          const [r, g, b, a] = sampleColor(x, y)
          const af = a / 255
          sr += r * af
          sg += g * af
          sb += b * af
          sa += af
        }
      }
      const n = SS * SS
      const a = sa / n
      const i = (py * size + px) * 4
      if (a > 0) {
        out[i] = Math.round(sr / n / a)
        out[i + 1] = Math.round(sg / n / a)
        out[i + 2] = Math.round(sb / n / a)
        out[i + 3] = Math.round(a * 255)
      }
    }
  }
  return encodePNG(size, size, out)
}

for (const size of [16, 32, 48, 128]) {
  writeFileSync(join(outDir, `icon${size}.png`), render(size))
  console.log(`wrote icon${size}.png`)
}
