const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

const target = `                 setActivePlayer(Math.random() > 0.5 ? 'player' : 'enemy'); // Re-evaluate whose turn it is? Actually let's not randomize here, maybe keep active player or just randomize.
                 // The user said "Who gets to play the first turn is decided by the cowry shell tossing."
                 // So maybe we re-toss? Or just keep going? The prompt says "In classic mode, whenever someone runs out of moves... reshuffling takes place... And then this total stash will be used for refilling". Doesn't specify turn after reshuffle. We will just randomize or keep active player. Let's start with tossing.
                 setTossPhase('tossing');
             }`;

const replacement = `                 setActivePlayer(Math.random() > 0.5 ? 'player' : 'enemy');
                 setTossPhase('tossing');
                 setTimeout(() => {
                     setTossPhase('done');
                 }, 2500);
             }`;

code = code.replace(target, replacement);

fs.writeFileSync('src/App.tsx', code);
