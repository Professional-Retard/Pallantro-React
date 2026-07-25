const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

const target = `    setTurnHistory([]);
    if (mode === 'classic') {`;

const replacement = `    setTurnHistory([]);
    setIsInjectMode(false);
    if (mode === 'classic') {`;

code = code.replace(target, replacement);
fs.writeFileSync('src/App.tsx', code);
