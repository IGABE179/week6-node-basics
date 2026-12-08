// node greet.js Aline --lang=rw   ->  Muraho Aline!
// node greet.js Aline --lang=en   ->  Hello Aline!
import { parseArgs } from "node:util"

const greetings = { rw: "Muraho", en: "Hello", fr: "Bonjour" }

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    lang: { type: "string", short: "l", default: "en" },
  },
})

const [name] = positionals

if (!name) {
  console.error("Usage: node greet.js <name> [--lang=rw|en|fr]")
  process.exit(1)
}

const greeting = greetings[values.lang]
if (!greeting) {
  console.error(`Unknown language "${values.lang}". Use one of: ${Object.keys(greetings).join(", ")}`)
  process.exit(1)
}

console.log(`${greeting} ${name}!`)