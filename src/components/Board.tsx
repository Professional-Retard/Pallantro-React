import React, { useEffect, useState } from 'react';
import { Pit as PitType } from '../types';
import { motion } from 'motion/react';
import { Leaf } from 'lucide-react';
import { initAudio } from '../engine/audio';

const SEED_COLORS: any = {
  normal: 'text-[#f5e6d3]',
  mutated: 'text-rose-500',
  palingu: 'text-teal-300',
  irumbu: 'text-slate-400',
  thangam: 'text-yellow-400'
};

const CowryShell: React.FC<{ className?: string }> = ({ className }) => (
  <svg width="12" height="16" viewBox="0 0 12 16" className={`${className} drop-shadow-[1px_1px_0_rgba(0,0,0,0.5)]`} style={{ shapeRendering: 'crispEdges' }}>
     <path fill="#000" d="M4 0h4v2h2v2h2v8h-2v2H8v2H4v-2H2v-2H0V4h2V2h2V0z"/>
     <path fill="currentColor" d="M4 2h4v2h2v8H8v2H4v-2H2V4h2V2z"/>
     <path fill="#000" d="M5 4h2v8H5V4z"/>
  </svg>
);

const Pit = ({ pit, onClick, isSowing, isInjectMode, gameMode, activePlayer }: { pit: PitType, onClick: () => void, isSowing: boolean, isInjectMode?: boolean, gameMode?: 'pallantro'|'classic'|'1v1', activePlayer?: 'player'|'enemy', key?: React.Key }) => {
  const [burst, setBurst] = useState(false);
  
  useEffect(() => {
    if (pit.seeds.length > 0) {
      setBurst(true);
      const to = setTimeout(() => setBurst(false), 200);
      return () => clearTimeout(to);
    }
  }, [pit.seeds.length]);

  let customBorder = '';
  if (!pit.isRubbish && pit.isKasi) {
     customBorder = pit.claimedBy === 'player' ? 'border-blue-500' :
                    pit.claimedBy === 'enemy' ? 'border-rose-500' :
                    pit.claimedBy === 'both' ? 'border-purple-500' : 'border-yellow-500';
  } else if (!pit.isRubbish && isInjectMode && pit.seeds.length === 0 && pit.id <= 6 && !pit.isKasi) {
     customBorder = 'border-blue-500/50';
  } else if (!pit.isRubbish && !isSowing && !isInjectMode && pit.seeds.length > 0 && !pit.isKasi) {
     if (gameMode === '1v1') {
         if (activePlayer === 'player' && pit.id <= 6) {
             customBorder = 'hover:border-blue-500 hover:-translate-y-1';
         } else if (activePlayer === 'enemy' && pit.id > 6) {
             customBorder = 'hover:border-rose-500 hover:-translate-y-1';
         }
     } else if (pit.id <= 6) {
         customBorder = 'hover:border-blue-500 hover:-translate-y-1';
     }
  }

  return (
    <motion.button 
      whileTap={{ scale: 0.95 }}
      onClick={() => {
        initAudio();
        onClick();
      }}
      disabled={pit.isRubbish || (!pit.pasuActive && !isSowing && !isInjectMode && (pit.seeds.length === 0 || pit.isKasi || (gameMode === '1v1' ? (activePlayer === 'player' ? pit.id > 6 : pit.id <= 6) : pit.id > 6))) || (!pit.pasuActive && isInjectMode && (pit.seeds.length > 0 || pit.isKasi || pit.id > 6))}
      className={`relative flex-1 min-w-[2.5rem] max-w-[3.5rem] sm:max-w-16 md:max-w-20 lg:max-w-24 aspect-[1/1.2] flex flex-col items-center justify-center p-1 sm:p-2 transition-transform overflow-hidden
        ${pit.isRubbish ? 'bg-[#5d4037] border-4 border-dashed border-[#271410] opacity-50 select-none pointer-events-none' : 'pixel-panel-dark'}
        ${(!pit.isRubbish && !isSowing && !isInjectMode && pit.seeds.length > 0 && !pit.isKasi && (gameMode === '1v1' ? (activePlayer === 'player' ? pit.id <= 6 : pit.id > 6) : pit.id <= 6)) || (!pit.isRubbish && isInjectMode && pit.seeds.length === 0 && pit.id <= 6 && !pit.isKasi) ? 'cursor-pointer' : 'cursor-default'}
        ${customBorder}
      `}
    >
      {pit.isRubbish && <div className="absolute inset-0 flex items-center justify-center text-[#271410] text-4xl font-display">✕</div>}
      {!pit.isRubbish && (
         <div className={`absolute inset-0 flex items-center justify-center font-display uppercase tracking-[-0.02em] ${pit.seeds.length > 20 ? 'text-2xl sm:text-3xl md:text-4xl' : 'text-3xl sm:text-4xl md:text-5xl'} ${pit.isKasi ? 'text-yellow-500' : pit.id <= 6 ? 'text-blue-400' : 'text-white'} pointer-events-none z-20 mix-blend-screen drop-shadow-[2px_2px_0_rgba(0,0,0,0.5)]`}>
           {pit.seeds.length}
         </div>
      )}
      {!pit.isRubbish && pit.isKasi && (
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1 pointer-events-none z-30 drop-shadow-md">
            <span className={`font-display text-[8px] md:text-[10px] uppercase px-2 py-1 pixel-panel backdrop-blur-sm ${
               pit.claimedBy ? 'opacity-100' : 'opacity-30'
            } ${
               pit.claimedBy === 'player' ? 'text-blue-600' :
               pit.claimedBy === 'enemy' ? 'text-rose-600' :
               pit.claimedBy === 'both' ? 'text-purple-600' :
               'text-yellow-600'
            }`}>
               {pit.claimedBy === 'both' ? 'SPLIT!' : pit.claimedBy === 'player' ? 'PLAYER!' : pit.claimedBy === 'enemy' ? (gameMode === 'classic' ? 'GRANDMA!' : 'GRANDPA!') : 'KASI'}
            </span>
         </div>
      )}

      <motion.div animate={{ scale: burst ? 1.1 : 1 }} className="flex flex-wrap gap-[1px] sm:gap-[2px] w-full h-full justify-center items-center overflow-hidden opacity-60 pointer-events-none">
        {pit.seeds.map((s, i) => (
           <CowryShell key={i} className={`w-[8px] h-[10px] sm:w-3 sm:h-4 ${SEED_COLORS[s.type] || SEED_COLORS.normal}`} />
        ))}
      </motion.div>
    </motion.button>
  );
};

export const Board = ({ pits, isSowing, onPitClick, onPasuTap, isInjectMode, gameMode, activePlayer }: { pits: PitType[], isSowing: boolean, onPitClick: (i: number) => void, onPasuTap: (i: number) => void, isInjectMode?: boolean, gameMode?: 'pallantro'|'classic'|'1v1', activePlayer?: 'player'|'enemy' }) => {
   const topRow = pits.slice(7, 14).reverse();
   const bottomRow = pits.slice(0, 7);

   return (
     <div className="flex flex-col gap-6 sm:gap-10 w-full max-w-[1024px] mx-auto items-center justify-center py-8">
        <div className="flex gap-1 sm:gap-2 md:gap-3 w-full max-w-[100vw] justify-center relative px-1 sm:px-2">
            {topRow.map(pit => (
               <Pit key={pit.id} pit={pit} isSowing={isSowing} isInjectMode={isInjectMode} gameMode={gameMode} activePlayer={activePlayer} onClick={() => pit.pasuActive ? onPasuTap(pit.id) : (!isSowing ? onPitClick(pit.id) : null)} />
            ))}
        </div>
        <div className="flex gap-1 sm:gap-2 md:gap-3 w-full max-w-[100vw] justify-center relative px-1 sm:px-2">
            {bottomRow.map(pit => (
               <Pit key={pit.id} pit={pit} isSowing={isSowing} isInjectMode={isInjectMode} gameMode={gameMode} activePlayer={activePlayer} onClick={() => pit.pasuActive ? onPasuTap(pit.id) : (!isSowing ? onPitClick(pit.id) : null)} />
            ))}
        </div>
     </div>
   );
};
