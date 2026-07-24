const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

const target = `    setScore(0);
    setBlindScore(0);
    setSowsLeft(4);
    setTurnHistory([]);
    setRoute('shop');
  };`;

const replacement = `    setScore(0);
    setBlindScore(0);
    setSowsLeft(4);
    setTurnHistory([]);
    if (mode === 'classic') {
        // inline startBlind logic since startBlind isn't hoisted
        setTossPhase('tossing');
        setFastMode(false);
        const goesFirst = Math.random() > 0.5 ? 'player' : 'enemy';
        setActivePlayer(goesFirst);
        setRoute('game');
        setTimeout(() => {
            setTossPhase('done');
        }, 2500);
    } else {
        setRoute('shop');
    }
  };`;

code = code.replace(target, replacement);

fs.writeFileSync('src/App.tsx', code);
