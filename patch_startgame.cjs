const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

const targetUseSowEngine = `const { runSow, isSowing, turnChips, turnMult, handSize, handlePasuTap } = useSowEngine(`;
const replacementUseSowEngine = `const { runSow, isSowing, turnChips, turnMult, handSize, handlePasuTap, abortSow } = useSowEngine(`;
code = code.replace(targetUseSowEngine, replacementUseSowEngine);

const targetStartGame = `  const startGame = (mode: 'pallantro' | 'classic' = 'pallantro') => {
    setGameMode(mode);
    initAudio();
    setPits(generateInitialPits());
    setStash([]);
    setEnemyStash([]);
    setTalismans([]);
    setPermanentMult(0);
    setGold(0);
    setAnteIdx(0);
    setBlindIdx(0);
    setScore(0);
    setBlindScore(0);
    setSowsLeft(4);
    setTurnHistory([]);
    if (mode === 'classic') {`;

const replacementStartGame = `  const startGame = (mode: 'pallantro' | 'classic' = 'pallantro') => {
    abortSow();
    setTransitionPhase('none');
    setGameMode(mode);
    initAudio();
    setPits(generateInitialPits());
    setStash([]);
    setEnemyStash([]);
    setTalismans([]);
    setPermanentMult(0);
    setGold(0);
    setAnteIdx(0);
    setBlindIdx(0);
    setScore(0);
    setBlindScore(0);
    setSowsLeft(4);
    setTurnHistory([]);
    if (mode === 'classic') {`;

code = code.replace(targetStartGame, replacementStartGame);

fs.writeFileSync('src/App.tsx', code);
