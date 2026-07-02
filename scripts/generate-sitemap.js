import fs from 'fs/promises'
import path from 'path'

const baseUrl = process.env.SITE_URL || 'https://www.ecolanta.fr'
const pagesDir = path.resolve('app/pages')
const outSitemap = path.resolve('sitemap.xml')
const outImages = path.resolve('sitemap-images.xml')

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true })
  const files = []
  for (const ent of entries) {
    const res = path.resolve(dir, ent.name)
    if (ent.isDirectory()) {
      files.push(...(await walk(res)))
    } else if (ent.isFile() && res.endsWith('.vue')) {
      files.push(res)
    }
  }
  return files
}

function fileToUrl(file) {
  // file is absolute path like /.../app/pages/a-propos.vue
  const rel = path.relative(pagesDir, file).replace(/\\\\/g, '/')
  let url = rel.replace(/\.vue$/, '')
  // ignore files starting with _ or [ (dynamic)
  if (url.split('/').some(p => p.startsWith('_') || p.startsWith('['))) return null
  if (url.endsWith('/index')) url = url.replace(/\/index$/, '')
  if (url === 'index') url = ''
  return `/${url}`.replace(/\/+/g, '/')
}

async function collectImagesFromFile(file) {
  const content = await fs.readFile(file, 'utf8')
  const imgs = new Set()
  const re = /src\s*=\s*"(\/[^"'>]+\.(?:png|jpg|jpeg|webp|gif|svg))"/gi
  let m
  while ((m = re.exec(content))) imgs.add(m[1])
  return Array.from(imgs)
}

async function main() {
  const files = await walk(pagesDir)
  const pages = []
  const imagesMap = {}
  for (const f of files) {
    const url = fileToUrl(f)
    if (!url) continue
    pages.push(url)
    const imgs = await collectImagesFromFile(f)
    if (imgs.length) imagesMap[url] = imgs
  }

  // also include root-level static images in public if exist
  try {
    const pub = await fs.readdir('public')
    for (const name of pub) {
      if (/\.(png|jpe?g|webp|gif|svg)$/i.test(name)) {
        const rootUrl = '/' + name
        if (!pages.includes('/')) pages.unshift('/')
        imagesMap['/'] = imagesMap['/'] || []
        if (!imagesMap['/'].includes(rootUrl)) imagesMap['/'].push(rootUrl)
      }
    }
  } catch (e) {
    // ignore
  }

  const today = new Date().toISOString().split('T')[0]
  // build sitemap.xml
  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n'
  xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n'
  for (const p of pages) {
    xml += '  <url>\n'
    xml += `    <loc>${baseUrl.replace(/\/$/, '')}${p}</loc>\n`
    xml += `    <lastmod>${today}</lastmod>\n`
    xml += `    <changefreq>monthly</changefreq>\n`
    xml += `    <priority>${p === '/' ? '1.0' : '0.8'}</priority>\n`
    const imgs = imagesMap[p] || []
    for (const img of imgs) {
      xml += '    <image:image>\n'
      xml += `      <image:loc>${baseUrl.replace(/\/$/, '')}${img}</image:loc>\n`
      xml += `      <image:caption>${path.basename(img)}</image:caption>\n`
      xml += '    </image:image>\n'
    }
    xml += '  </url>\n'
  }
  xml += '</urlset>\n'
  await fs.writeFile(outSitemap, xml, 'utf8')
  console.log('Wrote', outSitemap)

  // build sitemap-images.xml (flat list)
  let xmlImg = '<?xml version="1.0" encoding="UTF-8"?>\n'
  xmlImg += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n'
  for (const [p, imgs] of Object.entries(imagesMap)) {
    xmlImg += '  <url>\n'
    xmlImg += `    <loc>${baseUrl.replace(/\/$/, '')}${p}</loc>\n`
    for (const img of imgs) {
      xmlImg += '    <image:image>\n'
      xmlImg += `      <image:loc>${baseUrl.replace(/\/$/, '')}${img}</image:loc>\n`
      xmlImg += `      <image:caption>${path.basename(img)}</image:caption>\n`
      xmlImg += '    </image:image>\n'
    }
    xmlImg += '  </url>\n'
  }
  xmlImg += '</urlset>\n'
  await fs.writeFile(outImages, xmlImg, 'utf8')
  console.log('Wrote', outImages)
}

main().catch(err => { console.error(err); process.exit(1) })
