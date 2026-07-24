const fs = require('fs');
let code = fs.readFileSync('src/components/Board.tsx', 'utf8');

const targetStr = `<span className={\`font-display text-[8px] md:text-[10px] uppercase px-2 py-1 pixel-panel opacity-30 backdrop-blur-sm \${
               pit.claimedBy === 'player' ? 'text-blue-600' :
               pit.claimedBy === 'enemy' ? 'text-rose-600' :
               pit.claimedBy === 'both' ? 'text-purple-600' :
               'text-yellow-600'
            }\`}>`;

const replacementStr = `<span className={\`font-display text-[8px] md:text-[10px] uppercase px-2 py-1 pixel-panel backdrop-blur-sm \${
               pit.claimedBy ? 'opacity-100' : 'opacity-30'
            } \${
               pit.claimedBy === 'player' ? 'text-blue-600' :
               pit.claimedBy === 'enemy' ? 'text-rose-600' :
               pit.claimedBy === 'both' ? 'text-purple-600' :
               'text-yellow-600'
            }\`}>`;

code = code.replace(targetStr, replacementStr);
fs.writeFileSync('src/components/Board.tsx', code);
