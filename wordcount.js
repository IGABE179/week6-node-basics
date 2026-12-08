// node wordcount.js essay.txt
import { readFile } from "node:fs/promises"

const [file] = process.argv.slice(2)

if (!file) {
  console.error("Usage: node wordcount.js <file>")
  process.exit(1)
}

try {
  const text = await readFile(file, "utf8")
  const lines = text.split(/\r?\n/).filter((line) => line.trim() !== "").length
  const words = text.split(/\s+/).filter(Boolean).length
  const characters = text.length

  console.log(`File:       ${file}`)
  console.log(`Lines:      ${lines}`)
  console.log(`Words:      ${words}`)
  console.log(`Characters: ${characters}`)
} catch (error) {
  if (error.code === "ENOENT") {
    console.error(`Sorry, I couldn't find "${file}". Check the name and the folder you are in.`)
  } else {
    console.error(`Could not read "${file}": ${error.message}`)
  }
  process.exit(1)
}