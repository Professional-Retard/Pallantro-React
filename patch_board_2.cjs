const fs = require('fs');
let code = fs.readFileSync('src/components/Board.tsx', 'utf8');
let targetContent = `      {!pit.isRubbish && pit.isKasi && (
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1 pointer-events-none z-30 drop-shadow-md">
            <span className={\`font-display text-[8px] md:text-[10px] uppercase px-2 py-1 pixel-panel \${
               pit.claimedBy === 'player' ? 'text-blue-600' :
               pit.claimedBy === 'enemy' ? 'text-rose-600' :
               pit.claimedBy === 'both' ? 'text-purple-600' :
               'text-yellow-600'
            }\`}>
               {pit.claimedBy === 'both' ? 'SPLIT!' : pit.claimedBy === 'player' ? 'PLAYER!' : pit.claimedBy === 'enemy' ? 'GRANDPA!' : 'KASI'}
            </span>
         </div>
      )}`;
let replacementContent = `      {!pit.isRubbish && pit.isKasi && (
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1 pointer-events-none z-30 drop-shadow-md">
            <span className={\`font-display text-[8px] md:text-[10px] uppercase px-2 py-1 pixel-panel opacity-90 backdrop-blur-sm \${
               pit.claimedBy === 'player' ? 'text-blue-600' :
               pit.claimedBy === 'enemy' ? 'text-rose-600' :
               pit.claimedBy === 'both' ? 'text-purple-600' :
               'text-yellow-600'
            }\`}>
               {pit.claimedBy === 'both' ? 'SPLIT!' : pit.claimedBy === 'player' ? 'PLAYER!' : pit.claimedBy === 'enemy' ? (gameMode === 'classic' ? 'GRANDMA!' : 'GRANDPA!') : 'KASI'}
            </span>
         </div>
      )}`;
code = code.replace(targetContent, replacementContent);
fs.writeFileSync('src/components/Board.tsx', code);
