const fs = require('fs');
let code = fs.readFileSync('src/components/Board.tsx', 'utf8');

const targetPitClass = `className={\`relative w-14 sm:w-16 md:w-20 lg:w-24 aspect-[1/1.2] flex flex-col items-center justify-center p-2 transition-transform overflow-hidden`;
const replacePitClass = `className={\`relative flex-1 min-w-[2.5rem] max-w-[3.5rem] sm:max-w-16 md:max-w-20 lg:max-w-24 aspect-[1/1.2] flex flex-col items-center justify-center p-1 sm:p-2 transition-transform overflow-hidden`;
code = code.replace(targetPitClass, replacePitClass);

const targetSeedCount = `className={\`absolute inset-0 flex items-center justify-center font-display uppercase tracking-[-0.02em] \${pit.seeds.length > 20 ? 'text-4xl' : 'text-5xl'} \${pit.isKasi ? 'text-yellow-500' : pit.id <= 6 ? 'text-blue-400' : 'text-white'} pointer-events-none z-20 mix-blend-screen drop-shadow-[2px_2px_0_rgba(0,0,0,0.5)]\`}`;
const replaceSeedCount = `className={\`absolute inset-0 flex items-center justify-center font-display uppercase tracking-[-0.02em] \${pit.seeds.length > 20 ? 'text-2xl sm:text-3xl md:text-4xl' : 'text-3xl sm:text-4xl md:text-5xl'} \${pit.isKasi ? 'text-yellow-500' : pit.id <= 6 ? 'text-blue-400' : 'text-white'} pointer-events-none z-20 mix-blend-screen drop-shadow-[2px_2px_0_rgba(0,0,0,0.5)]\`}`;
code = code.replace(targetSeedCount, replaceSeedCount);

const targetCowryMap = `<CowryShell key={i} className={\`w-3 h-4 \${SEED_COLORS[s.type] || SEED_COLORS.normal}\`} />`;
const replaceCowryMap = `<CowryShell key={i} className={\`w-[8px] h-[10px] sm:w-3 sm:h-4 \${SEED_COLORS[s.type] || SEED_COLORS.normal}\`} />`;
code = code.replace(targetCowryMap, replaceCowryMap);

const targetBoardGap = `className="flex gap-2 sm:gap-3 w-full justify-center relative px-2"`;
const replaceBoardGap = `className="flex gap-1 sm:gap-2 md:gap-3 w-full max-w-[100vw] justify-center relative px-1 sm:px-2"`;
code = code.replace(new RegExp(targetBoardGap, 'g'), replaceBoardGap);

const targetCowryGap = `className="flex flex-wrap gap-[2px] w-full h-full justify-center items-center overflow-hidden opacity-60 pointer-events-none"`;
const replaceCowryGap = `className="flex flex-wrap gap-[1px] sm:gap-[2px] w-full h-full justify-center items-center overflow-hidden opacity-60 pointer-events-none"`;
code = code.replace(targetCowryGap, replaceCowryGap);


fs.writeFileSync('src/components/Board.tsx', code);
