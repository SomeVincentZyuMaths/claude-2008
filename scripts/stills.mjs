import { execFileSync } from 'node:child_process'
import { mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const video = process.argv[2]
if (!video) throw new Error('用法：node scripts/stills.mjs "原片.mp4"')
const output = fileURLToPath(new URL('../docs/public/stills/', import.meta.url))
mkdirSync(output, { recursive: true })

// 本地原片长 19:48.736。所有坐标均以缩放后的 1280 × 720 画面为准。
// box 为 [左, 上, 宽, 高]，crop 为 [宽, 高, 左, 上]。先标注再裁切。
const shots = [
  { name: 'sky', second: 1177 },
  { name: 'news', second: 1185, box: [842, 447, 427, 91], crop: [800, 450, 480, 270] },
  { name: 'record', second: 1002 },
  { name: 'bank', second: 854, box: [870, 78, 240, 80] },
  { name: 'ban', second: 1169, box: [368, 331, 550, 110] },
  { name: 'paths', second: 1122, box: [870, 107, 240, 108] },
  { name: 'truth', second: 1066, box: [271, 386, 650, 161] },
  { name: 'call', second: 789 },
  { name: 'quota', second: 799, box: [302, 342, 970, 118] },
  { name: 'parents', second: 1165 },
  { name: 'delete', second: 1179 }
]

for (const { name, second, box, crop } of shots) {
  const filters = ['scale=1280:720']
  if (box) filters.push('drawbox=' + box.join(':') + ':color=0xf97332:t=4')
  if (crop) filters.push('crop=' + crop.join(':'))
  execFileSync('ffmpeg', [
    '-loglevel', 'error', '-y', '-ss', String(second), '-i', video,
    '-frames:v', '1', '-vf', filters.join(','), '-quality', '87',
    output + name + '.webp'
  ], { stdio: 'inherit' })
}
