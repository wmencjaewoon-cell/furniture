import { copyFile, mkdir } from 'node:fs/promises'
import { resolve } from 'node:path'

const routes = ['home', 'portfolio', 'brand', 'contact']
const output = resolve('dist')
const entry = resolve(output, 'index.html')

await Promise.all(routes.map(async route => {
  const directory = resolve(output, route)
  await mkdir(directory, { recursive: true })
  await copyFile(entry, resolve(directory, 'index.html'))
}))

await copyFile(entry, resolve(output, '404.html'))
