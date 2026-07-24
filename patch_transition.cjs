const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

let targetReshuffle = `             if (currentPStash.length < 12) {
                 setGameOverReason('Bankrupt! You ran out of seeds.');
                 setRoute('gameover');
                 return;
             }
             if (currentEStash.length < 12) {
                 setGameOverReason(gameMode === 'classic' ? 'Victory! The opponent ran out of seeds.' : 'Victory! The opponent ran out of seeds.');
                 setRoute('gameover');
                 return;
             }`;

let replacementReshuffle = `             if (currentPStash.length < 12) {
                 setGameOverReason('Bankrupt! You ran out of seeds.');
                 setRoute('gameover');
                 return false;
             }
             if (currentEStash.length < 12) {
                 setGameOverReason(gameMode === 'classic' ? 'Victory! The opponent ran out of seeds.' : 'Victory! The opponent ran out of seeds.');
                 setRoute('gameover');
                 return false;
             }`;
code = code.replace(targetReshuffle, replacementReshuffle);


let targetReshuffleEnd = `                 setTimeout(() => {
                     setTossPhase('done');
                 }, 2500);
             }
  };`;
let replacementReshuffleEnd = `                 setTimeout(() => {
                     setTossPhase('done');
                 }, 2500);
             }
             return true;
  };`;
code = code.replace(targetReshuffleEnd, replacementReshuffleEnd);

let targetTransition = `         const doTransition = async () => {
             await triggerReshuffle();
             if (playerStashRef.current.length >= 12 && enemyStashRef.current.length >= 12) {
                 setAnteIdx(nextAnteIdx);
                 setBlindIdx(nextBlindIdx);
                 setBlindScore(0);
                 setSowsLeft(4);
                 setRoute('shop');
             }
         };`;

let replacementTransition = `         const doTransition = async () => {
             const success = await triggerReshuffle();
             if (success) {
                 setAnteIdx(nextAnteIdx);
                 setBlindIdx(nextBlindIdx);
                 setBlindScore(0);
                 setSowsLeft(4);
                 setRoute('shop');
             }
         };`;
code = code.replace(targetTransition, replacementTransition);

fs.writeFileSync('src/App.tsx', code);
