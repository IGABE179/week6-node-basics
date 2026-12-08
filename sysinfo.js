// node sysinfo.js
import os from "node:os"

const freeMemoryMB = Math.round(os.freemem() / 1024 / 1024)

console.log("Platform:     ", os.platform())
console.log("CPUs:         ", os.cpus().length)
console.log("Free memory:  ", `${freeMemoryMB.toLocaleString("en-US")} MB`)
console.log("Home folder:  ", os.homedir())
console.log("Node version: ", process.version)