const fs = require('fs');

let code = fs.readFileSync('src/App.tsx', 'utf8');

// 1. Add gameMode state
code = code.replace(
  "const [route, setRoute] = useState<'menu'|'game'|'shop'|'gameover'|'ante_summary'>('menu');",
  "const [route, setRoute] = useState<'menu'|'game'|'shop'|'gameover'|'ante_summary'>('menu');\n  const [gameMode, setGameMode] = useState<'pallantro'|'classic'>('pallantro');"
);

// 2. Modify startGame
code = code.replace(
  "const startGame = () => {",
  "const startGame = (mode: 'pallantro' | 'classic' = 'pallantro') => {\n    setGameMode(mode);"
);

// 3. Modify Menu Screen Buttons
const menuReplaceStr = `<h1 className="text-6xl md:text-[8rem] font-display text-[#271410] font-bold mb-2 tracking-[-0.02em]">PALLANTRO</h1>
                <div className="flex gap-4 mt-8">
                  <button onClick={() => startGame('classic')} className="px-8 py-4 pixel-btn font-display uppercase tracking-wider text-2xl transition-transform hover:-translate-y-1">
                     CLASSIC
                  </button>
                  <button onClick={() => startGame('pallantro')} className="px-8 py-4 pixel-btn-primary font-display uppercase tracking-wider text-2xl shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-transform hover:-translate-y-1">
                     PALLANTRO
                  </button>
                </div>`;
code = code.replace(
  /<h1 className="text-6xl md:text-\[8rem\] font-display text-\[#271410\] font-bold mb-2 tracking-\[-0.02em\]">PALLANTRO<\/h1>\s*<button onClick=\{startGame\} className="px-8 py-4 pixel-btn-primary font-display uppercase tracking-wider text-2xl shadow-\[0_0_20px_rgba\(37,99,235,0.4\)\] transition-transform hover:-translate-y-1 mt-8">\s*BEGIN_SOWING\s*<\/button>/m,
  menuReplaceStr
);

// 4. Modify handleSowComplete
const handleSowStr = `  const handleSowComplete = (details: {chips: number, mult: number, stashBonus: number, finalScore: number}, isEnemy: boolean) => {
     if (gameMode === 'classic') {
         setActivePlayer(isEnemy ? 'player' : 'enemy');
         return;
     }
     
     if (!isEnemy) {`;
code = code.replace(
  `  const handleSowComplete = (details: {chips: number, mult: number, stashBonus: number, finalScore: number}, isEnemy: boolean) => {\n     if (!isEnemy) {`,
  handleSowStr
);

// 5. Add triggerReshuffle
const reshuffleLogic = `
  const triggerReshuffle = async () => {
             setTransitionPhase('collecting');
             skipRef.current = false;
             if (!skipRef.current) await new Promise(resolve => setTimeout(resolve, 1000));
             
             let currentPits = [...pitsRef.current.map(p => ({...p}))];
             let currentPStash = [...stashRef.current];
             let currentEStash = [...enemyStashRef.current];
             
             // Collect animation
             for (let i = 0; i <= 13; i++) {
                 let p = currentPits[i];
                 if (p.seeds.length > 0) {
                     if (p.isKasi) {
                         let claimedBy = p.claimedBy;
                         if (!claimedBy) claimedBy = p.id === 3 ? 'player' : 'enemy';
                         if (claimedBy === 'both') {
                             const half = Math.floor(p.seeds.length / 2);
                             const remainder = p.seeds.length % 2;
                             currentPStash.push(...p.seeds.slice(0, half + remainder));
                             currentEStash.push(...p.seeds.slice(half + remainder));
                         } else if (claimedBy === 'player') {
                             currentPStash.push(...p.seeds);
                         } else {
                             currentEStash.push(...p.seeds);
                         }
                     } else {
                         if (p.id <= 6) {
                             currentPStash.push(...p.seeds);
                         } else {
                             currentEStash.push(...p.seeds);
                         }
                     }
                     p.seeds = [];
                 }
                 p.isRubbish = false;
                 p.pasuActive = false;
                 p.claimedBy = undefined;
                 
                 setPits([...currentPits]);
                 setStash([...currentPStash]);
                 setEnemyStash([...currentEStash]);
                 if (!skipRef.current) await new Promise(resolve => setTimeout(resolve, 400));
             }
             
             if (!skipRef.current) await new Promise(resolve => setTimeout(resolve, 1000));
             
             if (currentPStash.length < 12) {
                 setGameOverReason('Bankrupt! You ran out of seeds.');
                 setRoute('gameover');
                 return;
             }
             if (currentEStash.length < 12) {
                 setGameOverReason(gameMode === 'classic' ? 'Victory! The opponent ran out of seeds.' : 'Victory! The opponent ran out of seeds.');
                 setRoute('gameover');
                 return;
             }

             setTransitionPhase('refilling');
             if (!skipRef.current) await new Promise(resolve => setTimeout(resolve, 800));
             
             // Refill animation
             
             for (let i = 0; i <= 6; i++) {
                 let p = currentPits[i];
                 if (p.isKasi) continue;
                 if (currentPStash.length >= 12) {
                     p.seeds = currentPStash.splice(0, 12);
                 } else {
                     p.isRubbish = true;
                     p.seeds = [];
                 }
                 setPits([...currentPits]);
                 setStash([...currentPStash]);
                 if (!skipRef.current) await new Promise(resolve => setTimeout(resolve, 400));
             }
             
             for (let i = 7; i <= 13; i++) {
                 let p = currentPits[i];
                 if (p.isKasi) continue;
                 if (currentEStash.length >= 12) {
                     p.seeds = currentEStash.splice(0, 12);
                 } else {
                     p.isRubbish = true;
                     p.seeds = [];
                 }
                 setPits([...currentPits]);
                 setEnemyStash([...currentEStash]);
                 if (!skipRef.current) await new Promise(resolve => setTimeout(resolve, 400));
             }
             
             if (!skipRef.current) await new Promise(resolve => setTimeout(resolve, 1500));
             setTransitionPhase('none');
             
             if (gameMode !== 'classic') {
                 // The caller will handle setRoute('shop') and ante changes
             } else {
                 // In classic mode, the game just continues
                 setActivePlayer(Math.random() > 0.5 ? 'player' : 'enemy'); // Re-evaluate whose turn it is? Actually let's not randomize here, maybe keep active player or just randomize.
                 // The user said "Who gets to play the first turn is decided by the cowry shell tossing."
                 // So maybe we re-toss? Or just keep going? The prompt says "In classic mode, whenever someone runs out of moves... reshuffling takes place... And then this total stash will be used for refilling". Doesn't specify turn after reshuffle. We will just randomize or keep active player. Let's start with tossing.
                 setTossPhase('tossing');
             }
  };
`;

code = code.replace(
  `  const pitsRef = React.useRef(pits);`,
  `${reshuffleLogic}\n  const pitsRef = React.useRef(pits);`
);

// 6. Modify prepareNextBlind to use triggerReshuffle
const doTransitionOld = `         const doTransition = async () => {
             skipRef.current = false;
             if (!skipRef.current) await new Promise(resolve => setTimeout(resolve, 1000));
             
             let currentPits = [...pits.map(p => ({...p}))];
             let currentPStash = [...stash];
             let currentEStash = [...enemyStash];
             
             // Collect animation
             for (let i = 0; i <= 13; i++) {
                 let p = currentPits[i];
                 if (p.seeds.length > 0) {
                     if (p.isKasi) {
                         let claimedBy = p.claimedBy;
                         if (!claimedBy) claimedBy = p.id === 3 ? 'player' : 'enemy';
                         if (claimedBy === 'both') {
                             const half = Math.floor(p.seeds.length / 2);
                             const remainder = p.seeds.length % 2;
                             currentPStash.push(...p.seeds.slice(0, half + remainder));
                             currentEStash.push(...p.seeds.slice(half + remainder));
                         } else if (claimedBy === 'player') {
                             currentPStash.push(...p.seeds);
                         } else {
                             currentEStash.push(...p.seeds);
                         }
                     } else {
                         if (p.id <= 6) {
                             currentPStash.push(...p.seeds);
                         } else {
                             currentEStash.push(...p.seeds);
                         }
                     }
                     p.seeds = [];
                 }
                 p.isRubbish = false;
                 p.pasuActive = false;
                 p.claimedBy = undefined;
                 
                 setPits([...currentPits]);
                 setStash([...currentPStash]);
                 setEnemyStash([...currentEStash]);
                 if (!skipRef.current) await new Promise(resolve => setTimeout(resolve, 400));
             }
             
             if (!skipRef.current) await new Promise(resolve => setTimeout(resolve, 1000));
             
             if (currentPStash.length < 12) {
                 setGameOverReason('Bankrupt! You ran out of seeds.');
                 setRoute('gameover');
                 return;
             }
             if (currentEStash.length < 12) {
                 setGameOverReason('Victory! The opponent ran out of seeds.');
                 setRoute('gameover');
                 return;
             }

             setTransitionPhase('refilling');
             if (!skipRef.current) await new Promise(resolve => setTimeout(resolve, 800));
             
             // Refill animation
             
             for (let i = 0; i <= 6; i++) {
                 let p = currentPits[i];
                 if (p.isKasi) continue;
                 if (currentPStash.length >= 12) {
                     p.seeds = currentPStash.splice(0, 12);
                 } else {
                     p.isRubbish = true;
                     p.seeds = [];
                 }
                 setPits([...currentPits]);
                 setStash([...currentPStash]);
                 if (!skipRef.current) await new Promise(resolve => setTimeout(resolve, 400));
             }
             
             for (let i = 7; i <= 13; i++) {
                 let p = currentPits[i];
                 if (p.isKasi) continue;
                 if (currentEStash.length >= 12) {
                     p.seeds = currentEStash.splice(0, 12);
                 } else {
                     p.isRubbish = true;
                     p.seeds = [];
                 }
                 setPits([...currentPits]);
                 setEnemyStash([...currentEStash]);
                 if (!skipRef.current) await new Promise(resolve => setTimeout(resolve, 400));
             }
             
             if (!skipRef.current) await new Promise(resolve => setTimeout(resolve, 1500));
             setTransitionPhase('none');
             
             setAnteIdx(nextAnteIdx);
             setBlindIdx(nextBlindIdx);
             setBlindScore(0);
             setSowsLeft(4);
             setRoute('shop');
         };
         
         doTransition();`;

const doTransitionNew = `         const doTransition = async () => {
             await triggerReshuffle();
             if (stashRef.current.length >= 12 && enemyStashRef.current.length >= 12) {
                 setAnteIdx(nextAnteIdx);
                 setBlindIdx(nextBlindIdx);
                 setBlindScore(0);
                 setSowsLeft(4);
                 setRoute('shop');
             }
         };
         doTransition();`;

code = code.replace(doTransitionOld, doTransitionNew);

// 7. Inject logic for classic mode
const validPlayerMovesOld = `  const validPlayerMoves = pits.filter(p => p.id <= 6 && !p.isKasi && !p.isRubbish && p.seeds.length > 0).length;
  const needsPlayerInject = validPlayerMoves === 0 && activePlayer === 'player' && tossPhase === 'done' && !isSowing && transitionPhase === 'none';`;

const validPlayerMovesNew = `  const validPlayerMoves = pits.filter(p => p.id <= 6 && !p.isKasi && !p.isRubbish && p.seeds.length > 0).length;
  const validEnemyMoves = pits.filter(p => p.id >= 7 && p.id <= 13 && p.id !== 10 && !p.isKasi && !p.isRubbish && p.seeds.length > 0).length;
  const needsPlayerInject = validPlayerMoves === 0 && activePlayer === 'player' && tossPhase === 'done' && !isSowing && transitionPhase === 'none';
  const needsEnemyInject = validEnemyMoves === 0 && activePlayer === 'enemy' && tossPhase === 'done' && !isSowing && transitionPhase === 'none';`;

code = code.replace(validPlayerMovesOld, validPlayerMovesNew);

const useEffectOld = `  useEffect(() => {
     if (needsPlayerInject && stash.length < 12) {
         setGameOverReason('Bankrupt! You ran out of seeds and cannot inject.');
         setTimeout(() => setRoute('gameover'), 1000);
     }
  }, [needsPlayerInject, stash.length]);

  useEffect(() => {
      if (!needsPlayerInject) setIsInjectMode(false);
  }, [needsPlayerInject]);`;

const useEffectNew = `  useEffect(() => {
     if (gameMode === 'classic') {
         if ((needsPlayerInject || needsEnemyInject) && transitionPhase === 'none') {
             triggerReshuffle();
         }
     } else {
         if (needsPlayerInject && stash.length < 12) {
             setGameOverReason('Bankrupt! You ran out of seeds and cannot inject.');
             setTimeout(() => setRoute('gameover'), 1000);
         }
     }
  }, [needsPlayerInject, needsEnemyInject, stash.length, gameMode, transitionPhase]);

  useEffect(() => {
      if (!needsPlayerInject || gameMode === 'classic') setIsInjectMode(false);
  }, [needsPlayerInject, gameMode]);`;

code = code.replace(useEffectOld, useEffectNew);

// 8. Make Enemy AI aware of Classic mode inject
const enemyAIOld = `                  if (enemyStashRef.current.length < 12) {
                      setGameOverReason('Victory! The opponent ran out of seeds and cannot inject.');
                      setTimeout(() => setRoute('gameover'), 1000);
                      return;
                  }
                  
                  const emptyPits = latestPits.filter(p => p.id >= 7 && p.id <= 13 && p.id !== 10 && !p.isRubbish && p.seeds.length === 0);
                  if (emptyPits.length > 0) {
                      const targetPit = emptyPits[Math.floor(Math.random() * emptyPits.length)].id;
                      
                      const newEnemyStash = [...enemyStashRef.current];
                      const injectedSeeds = newEnemyStash.splice(0, 12);
                      setEnemyStash(newEnemyStash);
                      
                      const newPits = latestPits.map(p => ({ ...p, seeds: [...p.seeds] }));
                      newPits[targetPit].seeds = injectedSeeds;
                      setPits(newPits);
                      
                      await new Promise(r => setTimeout(r, 800));
                      if (isCancelled) return;
                      
                      runSow(targetPit, true, newPits);
                  } else {
                      handleSowComplete({ chips: 0, mult: 0, stashBonus: 0, finalScore: 0 }, true);
                  }`;

const enemyAINew = `                  if (gameMode === 'classic') {
                      return; // Handled by triggerReshuffle
                  }
                  if (enemyStashRef.current.length < 12) {
                      setGameOverReason('Victory! The opponent ran out of seeds and cannot inject.');
                      setTimeout(() => setRoute('gameover'), 1000);
                      return;
                  }
                  
                  const emptyPits = latestPits.filter(p => p.id >= 7 && p.id <= 13 && p.id !== 10 && !p.isRubbish && p.seeds.length === 0);
                  if (emptyPits.length > 0) {
                      const targetPit = emptyPits[Math.floor(Math.random() * emptyPits.length)].id;
                      
                      const newEnemyStash = [...enemyStashRef.current];
                      const injectedSeeds = newEnemyStash.splice(0, 12);
                      setEnemyStash(newEnemyStash);
                      
                      const newPits = latestPits.map(p => ({ ...p, seeds: [...p.seeds] }));
                      newPits[targetPit].seeds = injectedSeeds;
                      setPits(newPits);
                      
                      await new Promise(r => setTimeout(r, 800));
                      if (isCancelled) return;
                      
                      runSow(targetPit, true, newPits);
                  } else {
                      handleSowComplete({ chips: 0, mult: 0, stashBonus: 0, finalScore: 0 }, true);
                  }`;

code = code.replace(enemyAIOld, enemyAINew);

// 9. Hide Blinds UI in classic mode
code = code.replace(
  `{currentBlind && (`,
  `{currentBlind && gameMode === 'pallantro' && (`
);

// 10. Hide gameover shop/ante details in classic mode
// For simplicity, we can do some replacing for gameMode
code = code.replace(
  `{route === 'gameover' && (
          <motion.div key="gameover" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex-1 flex flex-col items-center justify-center p-8 relative">`,
  `{route === 'gameover' && (
          <motion.div key="gameover" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex-1 flex flex-col items-center justify-center p-8 relative">`
);

// Add Grandpa/Grandma string replace
code = code.replace(/Grandpa/g, '{gameMode === "classic" ? "Grandma" : "Grandpa"}');
// Adjust img src
code = code.replace(/<img src="\/grandpa\.png"/g, `<img src={gameMode === 'classic' ? "/grandma.png" : "/grandpa.png"}`);

fs.writeFileSync('src/App.tsx', code);
console.log('App.tsx updated');
