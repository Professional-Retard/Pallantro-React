const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

const target = `<ShopUI gold={gold} ownedTalismans={talismans} onCheckout={handleCheckout} onNextBlind={startBlind} />`;
const replacement = `<div className="w-full max-w-4xl flex justify-end mb-4">
               <button onClick={() => setRoute('menu')} className="flex items-center gap-2 px-3 py-1 pixel-btn uppercase font-mono text-[10px] transition-colors pointer-events-auto text-rose-300 border border-rose-900 bg-rose-950/80 hover:bg-rose-900" title="Exit Game">
                  <LogOut className="w-3 h-3" /> Exit Game
               </button>
             </div>
             <ShopUI gold={gold} ownedTalismans={talismans} onCheckout={handleCheckout} onNextBlind={startBlind} />`;

code = code.replace(target, replacement);

fs.writeFileSync('src/App.tsx', code);
