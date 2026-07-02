import path from 'path'
import fs from 'fs'
import ffmpegPath from 'ffmpeg-static'
import ffmpeg from 'fluent-ffmpeg'

ffmpeg.setFfmpegPath(ffmpegPath)

const input = path.resolve('public/hero.mp4')
const output = path.resolve('public/hero-compressed.mp4')

if (!fs.existsSync(input)) {
  console.error('Input file not found:', input)
  process.exit(1)
}

console.log('Compressing', input)

ffmpeg(input)
  .outputOptions([
    '-c:v libx264',
    '-crf 28',
    '-preset veryfast',
    '-c:a aac',
    '-b:a 128k',
    '-movflags +faststart'
  ])
  .on('progress', p => {
    if (p.percent) process.stdout.write(`Progress: ${p.percent.toFixed(1)}%\r`)
  })
  .on('end', () => console.log('\nCompression completed ->', output))
  .on('error', err => { console.error('\nCompression error:', err); process.exit(1) })
  .save(output)
