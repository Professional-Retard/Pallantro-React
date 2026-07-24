const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

code = code.replace("import { HelpCircle } from 'lucide-react';", "import { HelpCircle, LogOut } from 'lucide-react';");

const target = `                     <button onClick={() => setIsHelpOpen(true)} className="flex items-center gap-2 px-3 py-1 pixel-btn uppercase font-mono text-[10px] transition-colors pointer-events-auto" title="How to Play">
                       <HelpCircle className="w-3 h-3" /> How to Play
                     </button>`;
const replacement = `                     <button onClick={() => setIsHelpOpen(true)} className="flex items-center gap-2 px-3 py-1 pixel-btn uppercase font-mono text-[10px] transition-colors pointer-events-auto" title="How to Play">
                       <HelpCircle className="w-3 h-3" /> How to Play
                     </button>
                     <button onClick={() => setRoute('menu')} className="flex items-center gap-2 px-3 py-1 pixel-btn uppercase font-mono text-[10px] transition-colors pointer-events-auto text-rose-300 border border-rose-900 bg-rose-950/80 hover:bg-rose-900" title="Exit Game">
                       <LogOut className="w-3 h-3" /> Exit
                     </button>`;

code = code.replace(target, replacement);

fs.writeFileSync('src/App.tsx', code);
