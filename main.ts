const fs = require('fs');
const inputDir = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const inputName = fs.readdirSync(inputDir)[0];
const lines = fs.readFileSync(inputDir + '/' + inputName, 'utf8').split('\n');
if (lines.at(-1) === '') lines.pop();
const answer = lines.map((line) => [...line].reverse().join('')).join('\n');
fs.writeFileSync(outputDir + '/' + inputName.replace(/\.in$/, '.out'), lines.length ? answer + '\n' : '');
