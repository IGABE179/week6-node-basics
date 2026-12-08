// A mini notes app stored in notes.json (next to this file)
//   node notes.js add "Buy airtime"
//   node notes.js list
//   node notes.js remove 2
//   node notes.js clear
import { readFile, writeFile } from "node:fs/promises"
import path from "node:path"

// import.meta.dirname: the folder of THIS file, so it works from any folder
const NOTES_FILE = path.join(import.meta.dirname, "notes.json")

async function loadJSON(file, fallback) {
  try {
    return JSON.parse(await readFile(file, "utf8"))
  } catch (error) {
    if (error.code === "ENOENT") return fallback // the file doesn't exist yet
    throw error
  }
}

const saveNotes = (notes) => writeFile(NOTES_FILE, JSON.stringify(notes, null, 2))

function showHelp() {
  console.log(`Usage:
  node notes.js add "<text>"   Add a note
  node notes.js list           Show all notes
  node notes.js remove <n>     Remove note number n
  node notes.js clear          Remove all notes`)
}

async function addNote(text) {
  if (!text) {
    console.error('Please give the note text, e.g. node notes.js add "Buy airtime"')
    process.exit(1)
  }
  const notes = await loadJSON(NOTES_FILE, [])
  const updated = [...notes, { text, createdAt: new Date().toISOString() }]
  await saveNotes(updated)
  console.log(`Added note ${updated.length}: ${text}`)
}

async function listNotes() {
  const notes = await loadJSON(NOTES_FILE, [])
  if (notes.length === 0) {
    console.log("No notes yet.")
    return
  }
  notes.forEach(({ text }, i) => console.log(`${i + 1}. ${text}`))
}

async function removeNote(numberText) {
  const notes = await loadJSON(NOTES_FILE, [])
  const number = Number(numberText)
  if (!Number.isInteger(number) || number < 1 || number > notes.length) {
    console.error(`Please give a note number between 1 and ${notes.length}.`)
    process.exit(1)
  }
  const removed = notes[number - 1]
  await saveNotes(notes.filter((_, i) => i !== number - 1))
  console.log(`Removed note ${number}: ${removed.text}`)
}

async function clearNotes() {
  await saveNotes([])
  console.log("All notes cleared.")
}

const [command, ...args] = process.argv.slice(2)

switch (command) {
  case "add":
    await addNote(args.join(" ").trim())
    break
  case "list":
    await listNotes()
    break
  case "remove":
    await removeNote(args[0])
    break
  case "clear":
    await clearNotes()
    break
  default:
    if (command) console.error(`Unknown command "${command}".\n`)
    showHelp()
    process.exit(1)
}