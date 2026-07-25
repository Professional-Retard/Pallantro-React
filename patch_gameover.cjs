const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

const targetEffect = `  useEffect(() => {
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
  }, [needsPlayerInject, needsEnemyInject, stash.length, gameMode, transitionPhase]);`;

const replacementEffect = `  useEffect(() => {
     if (route !== 'game') return;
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
  }, [needsPlayerInject, needsEnemyInject, stash.length, gameMode, transitionPhase, route]);`;

code = code.replace(targetEffect, replacementEffect);
fs.writeFileSync('src/App.tsx', code);
