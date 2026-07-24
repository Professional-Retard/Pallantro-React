const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

let targetRouteUseState = `const [route, setRoute] = useState<'menu'|'game'|'shop'|'gameover'|'ante_summary'>('menu');`;
let replacementRouteUseState = `const [route, setRoute] = useState<'menu'|'game'|'shop'|'gameover'|'ante_summary'|'cutscene'>('menu');`;
code = code.replace(targetRouteUseState, replacementRouteUseState);

let targetImports = `import { HelpModal } from './components/HelpModal';`;
let replacementImports = `import { HelpModal } from './components/HelpModal';\nimport { Cutscene } from './components/Cutscene';`;
code = code.replace(targetImports, replacementImports);

let targetMenuButtons = `<div className="flex gap-4 mt-8">
                  <button onClick={() => startGame('classic')} className="px-8 py-4 pixel-btn font-display uppercase tracking-wider text-2xl transition-transform hover:-translate-y-1">
                     CLASSIC
                  </button>
                  <button onClick={() => startGame('pallantro')} className="px-8 py-4 pixel-btn-primary font-display uppercase tracking-wider text-2xl shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-transform hover:-translate-y-1">
                     PALLANTRO
                  </button>
                </div>`;
let replacementMenuButtons = `<div className="flex gap-4 mt-8">
                  <button onClick={() => startGame('classic')} className="px-8 py-4 pixel-btn font-display uppercase tracking-wider text-2xl transition-transform hover:-translate-y-1">
                     CLASSIC
                  </button>
                  <button onClick={() => startGame('pallantro')} className="px-8 py-4 pixel-btn-primary font-display uppercase tracking-wider text-2xl shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-transform hover:-translate-y-1">
                     PALLANTRO
                  </button>
                </div>
                <div className="flex justify-center mt-2">
                  <button onClick={() => setRoute('cutscene')} className="px-6 py-2 pixel-btn font-display uppercase tracking-wider text-xl transition-transform hover:-translate-y-1 bg-amber-700/80 hover:bg-amber-600 text-amber-100 border-amber-900">
                     CUTSCENE
                  </button>
                </div>`;
code = code.replace(targetMenuButtons, replacementMenuButtons);

let targetMenuEnd = `        {route === 'menu' && (`;
let replacementMenuEnd = `        {route === 'cutscene' && (
          <motion.div key="cutscene" exit={{ opacity: 0 }} className="absolute inset-0 z-50">
             <Cutscene onClose={() => setRoute('menu')} />
          </motion.div>
        )}
        
        {route === 'menu' && (`;
code = code.replace(targetMenuEnd, replacementMenuEnd);

fs.writeFileSync('src/App.tsx', code);
