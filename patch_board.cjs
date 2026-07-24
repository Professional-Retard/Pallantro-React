const fs = require('fs');
let code = fs.readFileSync('src/components/Board.tsx', 'utf8');

let targetPitProps = `const Pit = ({ pit, onClick, isSowing, isInjectMode }: { pit: PitType, onClick: () => void, isSowing: boolean, isInjectMode?: boolean, key?: React.Key }) => {`;
let replacementPitProps = `const Pit = ({ pit, onClick, isSowing, isInjectMode, gameMode }: { pit: PitType, onClick: () => void, isSowing: boolean, isInjectMode?: boolean, gameMode?: 'pallantro'|'classic', key?: React.Key }) => {`;
code = code.replace(targetPitProps, replacementPitProps);

let targetLabel = `               pit.claimedBy === 'both' ? 'SPLIT!' : pit.claimedBy === 'player' ? 'PLAYER!' : pit.claimedBy === 'enemy' ? 'GRANDPA!' : 'KASI'`;
let replacementLabel = `               pit.claimedBy === 'both' ? 'SPLIT!' : pit.claimedBy === 'player' ? 'PLAYER!' : pit.claimedBy === 'enemy' ? (gameMode === 'classic' ? 'GRANDMA!' : 'GRANDPA!') : 'KASI'`;
code = code.replace(targetLabel, replacementLabel);

let targetClasses = `               pit.claimedBy === 'player' ? 'text-blue-600' :
               pit.claimedBy === 'enemy' ? 'text-rose-600' :
               pit.claimedBy === 'both' ? 'text-purple-600' :
               'text-yellow-600 absolute top-[-60px]'`;
let replacementClasses = `               pit.claimedBy === 'player' ? 'text-blue-600' :
               pit.claimedBy === 'enemy' ? 'text-rose-600' :
               pit.claimedBy === 'both' ? 'text-purple-600' :
               'text-yellow-600'`;
code = code.replace(targetClasses, replacementClasses);

let targetBoardProps = `export const Board = ({ pits, isSowing, onPitClick, onPasuTap, isInjectMode }: { pits: PitType[], isSowing: boolean, onPitClick: (i: number) => void, onPasuTap: (i: number) => void, isInjectMode?: boolean }) => {`;
let replacementBoardProps = `export const Board = ({ pits, isSowing, onPitClick, onPasuTap, isInjectMode, gameMode }: { pits: PitType[], isSowing: boolean, onPitClick: (i: number) => void, onPasuTap: (i: number) => void, isInjectMode?: boolean, gameMode?: 'pallantro'|'classic' }) => {`;
code = code.replace(targetBoardProps, replacementBoardProps);

let targetBoardTopRow = `               <Pit key={pit.id} pit={pit} isSowing={isSowing} isInjectMode={isInjectMode} onClick={() => pit.pasuActive ? onPasuTap(pit.id) : (!isSowing ? onPitClick(pit.id) : null)} />`;
let replacementBoardTopRow = `               <Pit key={pit.id} pit={pit} isSowing={isSowing} isInjectMode={isInjectMode} gameMode={gameMode} onClick={() => pit.pasuActive ? onPasuTap(pit.id) : (!isSowing ? onPitClick(pit.id) : null)} />`;
code = code.replace(targetBoardTopRow, replacementBoardTopRow);

let targetBoardBottomRow = `               <Pit key={pit.id} pit={pit} isSowing={isSowing} isInjectMode={isInjectMode} onClick={() => pit.pasuActive ? onPasuTap(pit.id) : (!isSowing ? onPitClick(pit.id) : null)} />`;
let replacementBoardBottomRow = `               <Pit key={pit.id} pit={pit} isSowing={isSowing} isInjectMode={isInjectMode} gameMode={gameMode} onClick={() => pit.pasuActive ? onPasuTap(pit.id) : (!isSowing ? onPitClick(pit.id) : null)} />`;
code = code.replace(targetBoardBottomRow, replacementBoardBottomRow);

fs.writeFileSync('src/components/Board.tsx', code);
