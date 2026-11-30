import { createHash } from "node:crypto"
import { readFileSync, readdirSync } from "node:fs"

const directory = new URL("../content/", import.meta.url)
const approved = JSON.parse(readFileSync(new URL("../approvazioni.json", import.meta.url)))
const found = new Set()

function check(folder, prefix = "") {
  for (const entry of readdirSync(folder, { withFileTypes: true })) {
    const relative = prefix + entry.name
    if (entry.isSymbolicLink()) throw new Error(`Collegamento simbolico vietato: ${relative}`)
    const url = new URL(encodeURIComponent(entry.name) + (entry.isDirectory() ? "/" : ""), folder)
    if (entry.isDirectory()) {
      check(url, relative + "/")
      continue
    }
    if (!entry.isFile()) throw new Error(`Tipo di file non supportato: ${relative}`)
    const hash = createHash("sha256").update(readFileSync(url)).digest("hex")
    if (!Object.hasOwn(approved, relative) || approved[relative].sha256 !== hash) {
      throw new Error(`File senza approvazione per questa versione: ${relative}`)
    }
    found.add(relative)
  }
}
check(directory)
for (const name of Object.keys(approved)) {
  if (!found.has(name)) throw new Error(`File registrato ma assente: ${name}`)
}
console.log(`Verificati ${found.size} file destinati al sito.`)
