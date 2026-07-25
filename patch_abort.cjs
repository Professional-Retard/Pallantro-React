const fs = require('fs');
let code = fs.readFileSync('src/engine/useSowEngine.ts', 'utf8');

const targetTurnRef = `  const turnRef = useRef({
     localPits: [] as Pit[],
     chips: 0,
     mult: 1,
     pasuTaps: [] as number[],
     talismans: [] as string[],
     isEnemyTurn: false,
     isRunning: false,
     capturedSeeds: 0
  });`;

const replacementTurnRef = `  const turnRef = useRef({
     localPits: [] as Pit[],
     chips: 0,
     mult: 1,
     pasuTaps: [] as number[],
     talismans: [] as string[],
     isEnemyTurn: false,
     isRunning: false,
     capturedSeeds: 0,
     isAborted: false
  });`;

code = code.replace(targetTurnRef, replacementTurnRef);


const targetRunSowStart = `  const runSow = async (startIndex: number, isEnemy: boolean = false, overridePits?: Pit[]) => {
      if (turnRef.current.isRunning) return;
      turnRef.current.isRunning = true;`;
const replacementRunSowStart = `  const abortSow = () => {
      turnRef.current.isAborted = true;
  };

  const runSow = async (startIndex: number, isEnemy: boolean = false, overridePits?: Pit[]) => {
      if (turnRef.current.isRunning) return;
      turnRef.current.isRunning = true;
      turnRef.current.isAborted = false;`;

code = code.replace(targetRunSowStart, replacementRunSowStart);

const targetLoopTop = `      while(hand.length > 0) {
          await sleep(speed);
          
          while(turnRef.current.pasuTaps.length > 0) {`;
const replacementLoopTop = `      while(hand.length > 0) {
          await sleep(speed);
          if (turnRef.current.isAborted) {
              turnRef.current.isRunning = false;
              setIsSowing(false);
              return;
          }
          
          while(turnRef.current.pasuTaps.length > 0) {`;
          
code = code.replace(targetLoopTop, replacementLoopTop);


const targetReturn = `  return { runSow, isSowing, turnChips, turnMult, handSize, handlePasuTap };`;
const replacementReturn = `  return { runSow, isSowing, turnChips, turnMult, handSize, handlePasuTap, abortSow };`;

code = code.replace(targetReturn, replacementReturn);

fs.writeFileSync('src/engine/useSowEngine.ts', code);
