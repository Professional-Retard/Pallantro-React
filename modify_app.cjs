const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');
const search = `               <div className="w-full flex justify-between items-center mb-4 px-8">
                  <div className="flex items-center gap-4 text-[#d7ccc8] font-mono text-sm uppercase">
                      Grandpa Stash: <span className="text-[#271410] font-bold text-xl">{enemyStash.length}</span>
                  </div>
                  {activePlayer === 'enemy' && tossPhase === 'done' && (
                      <div className="text-rose-500 font-mono animate-pulse uppercase">Grandpa is thinking...</div>
                  )}
               </div>
               
               <Board pits={pits}`;

const replace = `               <div className="w-full flex justify-between items-center mb-4 px-8">
                  <div className="flex items-center gap-4 text-[#d7ccc8] font-mono text-sm uppercase">
                      Grandpa Stash: <span className="text-[#271410] font-bold text-xl">{enemyStash.length}</span>
                  </div>
                  {activePlayer === 'enemy' && tossPhase === 'done' && (
                      <div className="text-rose-500 font-mono animate-pulse uppercase">Grandpa is thinking...</div>
                  )}
               </div>
               
               <div className="flex flex-col items-center mb-4 sm:mb-6 z-10 relative w-full">
                 <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 pixel-panel p-1 border-4 border-[#3e2723] bg-[#3e2723] rounded-sm relative shadow-xl flex items-center justify-center overflow-hidden">
                    <img src="/grandpa.png" alt="Grandpa" className="w-full h-full object-cover" style={{ imageRendering: 'pixelated' }} />
                 </div>
               </div>

               <Board pits={pits}`;

if (code.includes(search)) {
  code = code.replace(search, replace);
  fs.writeFileSync('src/App.tsx', code);
  console.log('Success');
} else {
  console.log('Search string not found');
}
