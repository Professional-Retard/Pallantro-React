const fs = require('fs');

let code = fs.readFileSync('src/App.tsx', 'utf8');

const oldHeader = `            <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 md:mb-12 gap-4 relative z-10">
               <div className="flex flex-col">
                  <div className="flex items-center gap-4 mb-2">
                     <span className="font-mono text-amber-500 text-sm tracking-widest uppercase">RUNNING_BLIND // ANTE_{currentAnte.ante < 10 ? \`0\${currentAnte.ante}\` : currentAnte.ante}</span>
                     <button onClick={() => setIsHelpOpen(true)} className="flex items-center gap-2 px-3 py-1 pixel-btn uppercase font-mono text-[10px] transition-colors pointer-events-auto" title="How to Play">
                       <HelpCircle className="w-3 h-3" /> How to Play
                     </button>
                  </div>
                  <h1 className={\`text-5xl md:text-8xl font-display leading-none uppercase \${currentBlind.isBoss ? 'text-rose-500' : 'text-[#271410] font-bold'}\`}>{currentBlind.name}</h1>
               </div>
               
               <div className="text-left md:text-right flex flex-col items-start md:items-end">
                  <div className="flex gap-4 mb-2">
                    <div className="pixel-panel-dark px-4 py-1 rounded border border-white/10 flex flex-col items-start md:items-end">
                      <span className="font-mono text-[10px] block opacity-50 uppercase">Target Score</span>
                      <span className="font-display text-2xl text-yellow-500">{currentBlind.target.toLocaleString()}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs opacity-50">SOWS REMAINING:</span>
                    <div className="flex gap-1">
                      {Array.from({ length: 4 }).map((_, i) => (
                         <div key={i} className={\`w-3 h-6 \${i < sowsLeft ? 'bg-amber-600' : 'bg-white/20'}\`}></div>
                      ))}
                    </div>
                  </div>
                  <button onClick={() => setFastMode(!fastMode)} className={\`mt-2 font-mono text-xs px-2 py-1 rounded border transition-colors \${fastMode ? 'bg-[#d84315]/20 text-[#d84315] border-blue-500/50' : 'bg-transparent text-[#d7ccc8] border-white/20 hover:text-[#271410] font-bold'}\`}>
                      {fastMode ? '>> FAST SOW' : 'NORMAL SOW'}
                  </button>
               </div>
            </header>`;

const newHeader = `            <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 md:mb-12 gap-4 relative z-10">
               <div className="flex flex-col">
                  <div className="flex items-center gap-4 mb-2">
                     <span className="font-mono text-amber-500 text-sm tracking-widest uppercase">
                        {gameMode === 'classic' ? 'CLASSIC MODE' : \`RUNNING_BLIND // ANTE_\${currentAnte.ante < 10 ? \`0\${currentAnte.ante}\` : currentAnte.ante}\`}
                     </span>
                     <button onClick={() => setIsHelpOpen(true)} className="flex items-center gap-2 px-3 py-1 pixel-btn uppercase font-mono text-[10px] transition-colors pointer-events-auto" title="How to Play">
                       <HelpCircle className="w-3 h-3" /> How to Play
                     </button>
                  </div>
                  {gameMode === 'pallantro' && (
                     <h1 className={\`text-5xl md:text-8xl font-display leading-none uppercase \${currentBlind.isBoss ? 'text-rose-500' : 'text-[#271410] font-bold'}\`}>{currentBlind.name}</h1>
                  )}
               </div>
               
               <div className="text-left md:text-right flex flex-col items-start md:items-end">
                  {gameMode === 'pallantro' && (
                      <>
                          <div className="flex gap-4 mb-2">
                            <div className="pixel-panel-dark px-4 py-1 rounded border border-white/10 flex flex-col items-start md:items-end">
                              <span className="font-mono text-[10px] block opacity-50 uppercase">Target Score</span>
                              <span className="font-display text-2xl text-yellow-500">{currentBlind.target.toLocaleString()}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs opacity-50">SOWS REMAINING:</span>
                            <div className="flex gap-1">
                              {Array.from({ length: 4 }).map((_, i) => (
                                 <div key={i} className={\`w-3 h-6 \${i < sowsLeft ? 'bg-amber-600' : 'bg-white/20'}\`}></div>
                              ))}
                            </div>
                          </div>
                      </>
                  )}
                  <button onClick={() => setFastMode(!fastMode)} className={\`mt-2 font-mono text-xs px-2 py-1 rounded border transition-colors \${fastMode ? 'bg-[#d84315]/20 text-[#d84315] border-blue-500/50' : 'bg-transparent text-[#d7ccc8] border-white/20 hover:text-[#271410] font-bold'}\`}>
                      {fastMode ? '>> FAST SOW' : 'NORMAL SOW'}
                  </button>
               </div>
            </header>`;

code = code.replace(oldHeader, newHeader);

// Also need to wrap the bottom UI that shows current turn multiplier and chips
const oldTurnStats = `            <div className="w-full flex justify-between items-end mt-4 md:mt-8 px-4 md:px-8 z-20 pointer-events-none mb-12">`;
const newTurnStats = `            {gameMode === 'pallantro' && (<div className="w-full flex justify-between items-end mt-4 md:mt-8 px-4 md:px-8 z-20 pointer-events-none mb-12">`;

// finding the closing div of oldTurnStats is hard, so we use string replace
// wait, the oldTurnStats div wraps the Turn Multiplier and Turn Chips.
// let's look at the actual code
fs.writeFileSync('src/App.tsx', code);
