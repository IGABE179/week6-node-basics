# Node Basics

Week 6 · Day 4 classwork (SheCanCode): Node.js warm-ups and a notes CLI. No npm packages are needed.

## Scripts

| Command | What it does |
| --- | --- |
| `node sysinfo.js` | Platform, CPUs, free memory in MB, home folder and Node version |
| `node greet.js Aline --lang=rw` | "Muraho Aline!" (`--lang=en` → "Hello Aline!"); no name → usage + exit code 1 |
| `node wordcount.js essay.txt` | Lines, words and characters, with a friendly error if the file doesn't exist |
| `node notes.js add "Buy airtime"` / `list` / `remove 2` / `clear` | A notes app saved in `notes.json`; unknown commands show help + exit code 1 |
| `node kigali-weather.js` | Current Kigali temperature and wind from Open-Meteo, with network-error handling |

`notes.json` is in `.gitignore` because it is user data.

## Self-check answers

1. **Node.js:** a program that runs JavaScript outside the browser. It is Chrome's **V8 engine** plus **system APIs** (files, processes, network, OS).
2. **Node yes, browser no:** read and write files, read command-line arguments, read environment variables. **Node can't** use the DOM (`document`), `localStorage` or `alert`.
3. **`process.argv.slice(2)`:** only the arguments typed after the script name (the first two items are the path to `node` and to the script).
4. **`path.join()`:** it uses the right separator for the operating system (`\` on Windows, `/` elsewhere) and cleans up extra slashes.
5. **Exit code 1:** the program failed. Scripts, CI pipelines and other programs check it (0 means success).
6. **`.env` in `.gitignore`:** it holds secrets like API keys that must never be on GitHub. `.env.example` lists the variable names without real values, so teammates know what to set.
7. **npm vs npx:** `npm` installs and manages packages; `npx` runs a package's command without installing it globally.