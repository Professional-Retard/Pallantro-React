const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

code = code.replace(`import { initAudio } from './engine/audio';`, `import { initAudio, toggleMute, isMuted } from './engine/audio';`);
code = code.replace(`import { HelpCircle, LogOut } from 'lucide-react';`, `import { HelpCircle, LogOut, Volume2, VolumeX } from 'lucide-react';`);

const hookSearch = `export default function App() {\n  const [route, setRoute] = useState<'menu'|'game'|'shop'|'gameover'|'ante_summary'|'cutscene'>('menu');`;
const hookReplace = `export default function App() {\n  const [route, setRoute] = useState<'menu'|'game'|'shop'|'gameover'|'ante_summary'|'cutscene'>('menu');\n  const [muted, setMuted] = useState(isMuted());`;
code = code.replace(hookSearch, hookReplace);

const menuSearch = `<div className="absolute top-8 right-8 z-20">
                <button onClick={() => setIsHelpOpen(true)} className="flex items-center gap-2 px-4 py-2 pixel-btn uppercase font-mono text-sm transition-colors">
                  <HelpCircle className="w-4 h-4" /> How to Play
                </button>
             </div>`;
const menuReplace = `<div className="absolute top-8 right-8 z-20 flex flex-col gap-2">
                <button onClick={() => setIsHelpOpen(true)} className="flex items-center justify-center gap-2 px-4 py-2 pixel-btn uppercase font-mono text-sm transition-colors">
                  <HelpCircle className="w-4 h-4" /> How to Play
                </button>
                <button onClick={() => setMuted(toggleMute())} className="flex items-center justify-center gap-2 px-4 py-2 pixel-btn uppercase font-mono text-sm transition-colors">
                  {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />} {muted ? 'Unmute' : 'Mute'} SFX
                </button>
             </div>`;
code = code.replace(menuSearch, menuReplace);

fs.writeFileSync('src/App.tsx', code);
