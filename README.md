# risc-v-task

The output of the code is hosted at https://riscv-ext-coverage.netlify.app.

## Installation

### 1) Install Bun

Follow the official Bun installation guide for your OS:
https://bun.sh/docs/installation

### 2) Install Node.js + npm

Install Node.js (which includes npm):
https://nodejs.org/en/download

### 3) Install root dependencies

```bash
bun install
```

### 4) Install web app dependencies (Vite + React)

```bash
cd web
npm install
```

## Development

### Run scripts

```bash
bun run log.ts # generates the necessary files needed by the frontend
bun run src/dict_parse.ts # For seeing the output of first task on the terminal
bun run src/coverage.ts # For seeing the output of the second task on the terminal
```

```bash
cd web
npm run dev
```

## Architecture

### First Task

- The first task is implemented in `./src/dict_parse.ts` file. It reads the instruct_dict.json file and makes a note of all extensions
- It also makes note of the instructions present in more than one extension and those extension names.
- `./src/graph.ts` takes instructions present in more than one extension and draws a undirected edge between the extensions for visualizing extensions which have instructions in common!

### Second task

- For the second task, the riscv-manual was compiled into a single HTML file so that it becomes easy to parse it.
- After inspecting the HTML file, there were clear patterns emerging to figure out where out which words are extension names which can be states through this regex: `/(Z\w+)\s+extension|<code>(\w)+<\/code> extension|"#ext:(\w+)"/gi`
- All the extensions were converted to lowercase
- The prefixes in instr_dict extension names were removed to make it easy for comparison. See `./src/coverage.ts`
- Simple string matching gave pretty good results for matching the extensions!
- Fuzzy matching technique using `Longest Common Subsequence` was also experimented with, however it did not quite work in cases like
  `rv_zfbfmin <-> zfbfmin,zvfbfmin` and `rv_d_zfhmin <-> zfhmin,zvfhmin`.
- Moreover simple string matching also gave a satisfactory result!

## Stack

- Bun.js for producing all the output.
- React.js + shadcn components with Vite.js to make the website
