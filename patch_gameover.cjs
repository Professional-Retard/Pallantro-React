const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

const target = `             <p className="text-2xl text-[#271410] font-bold font-mono mb-2 uppercase">{gameOverReason}</p>
             <p className="text-2xl text-[#d84315] font-mono mb-2 uppercase">Final Score // {score.toLocaleString()}</p>
             <p className="text-[#a1887f] font-mono uppercase mb-8">Ante 0{currentAnte?.ante || 8}</p>`;

const replacement = `             <p className="text-2xl text-[#271410] font-bold font-mono mb-2 uppercase">{gameOverReason}</p>
             {gameMode === 'pallantro' && (
                 <>
                     <p className="text-2xl text-[#d84315] font-mono mb-2 uppercase">Final Score // {score.toLocaleString()}</p>
                     <p className="text-[#a1887f] font-mono uppercase mb-8">Ante 0{currentAnte?.ante || 8}</p>
                 </>
             )}`;

code = code.replace(target, replacement);

fs.writeFileSync('src/App.tsx', code);
