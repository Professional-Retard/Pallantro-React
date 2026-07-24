const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

const footerStr = `            <footer className="flex flex-col md:flex-row items-center gap-8  pt-8 mt-12 mb-4">`;
const footerReplacement = `            {gameMode === 'pallantro' && (<footer className="flex flex-col md:flex-row items-center gap-8  pt-8 mt-12 mb-4">`;

code = code.replace(footerStr, footerReplacement);
code = code.replace(
  `              <div className="pixel-panel-dark p-4 h-24 flex flex-col justify-center items-center w-32 border-l-4 border-yellow-500 shrink-0">
                 <span className="font-mono text-[10px] font-black tracking-widest">GOLD</span>
                 <span className="font-display text-4xl flex items-center gap-2"><CoinIcon className="w-8 h-8" /> {gold.toLocaleString()}</span>
              </div>
            </footer>`,
  `              <div className="pixel-panel-dark p-4 h-24 flex flex-col justify-center items-center w-32 border-l-4 border-yellow-500 shrink-0">
                 <span className="font-mono text-[10px] font-black tracking-widest">GOLD</span>
                 <span className="font-display text-4xl flex items-center gap-2"><CoinIcon className="w-8 h-8" /> {gold.toLocaleString()}</span>
              </div>
            </footer>)}`
);

// We should also modify startGame button in gameover screen
code = code.replace(
  `<button onClick={startGame} className="px-8 py-4 pixel-panel-dark border border-white/20 hover:border-white/40 text-[#271410] font-bold rounded font-display uppercase text-2xl transition-colors">
                 {gameOverReason.includes('Victory') || gameOverReason.includes('beat the game') ? 'PLAY AGAIN' : 'TRY AGAIN'}
             </button>`,
  `<button onClick={() => startGame(gameMode)} className="px-8 py-4 pixel-panel-dark border border-white/20 hover:border-white/40 text-[#271410] font-bold rounded font-display uppercase text-2xl transition-colors">
                 {gameOverReason.includes('Victory') || gameOverReason.includes('beat the game') ? 'PLAY AGAIN' : 'TRY AGAIN'}
             </button>`
);

fs.writeFileSync('src/App.tsx', code);
