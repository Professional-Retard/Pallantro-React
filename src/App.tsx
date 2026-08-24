import React, { useState, useEffect } from 'react';
import { generateInitialPits, collectBoard, refillPitsFromStash, mutateRandomSeeds, getBestAIMove } from './engine/logic';
import { useSowEngine } from './engine/useSowEngine';
import { Board } from './components/Board';
import { ShopUI } from './components/Shop';
import { Pit, Seed, Talisman, SeedType } from './types';
import { ANTES } from './data';
import { motion, AnimatePresence } from 'motion/react';
import { initAudio, toggleMute, isMuted } from './engine/audio';
import { HelpModal } from './components/HelpModal';
import { Cutscene } from './components/Cutscene';
import { HelpCircle, LogOut, Volume2, VolumeX, BarChart2, Heart } from 'lucide-react';
import { StatsModal } from './components/StatsModal';
import { SupportModal } from './components/SupportModal';
import { incrementTimePlayed, recordWin, updatePallantroStats } from './engine/stats';
import { CoinIcon } from './components/CoinIcon';

const TossingShell = ({ faceUp, className = "" }: { faceUp: boolean, className?: string }) => (
  <svg width="48" height="64" viewBox="0 0 12 16" className={`${className} text-[#f5e6d3] drop-shadow-[0px_4px_0_rgba(0,0,0,0.5)]`} style={{ shapeRendering: 'crispEdges' }}>
     <path fill="#000" d="M4 0h4v2h2v2h2v8h-2v2H8v2H4v-2H2v-2H0V4h2V2h2V0z"/>
     <path fill="currentColor" d="M4 2h4v2h2v8H8v2H4v-2H2V4h2V2z"/>
     {faceUp && <path fill="#000" d="M5 4h2v8H5V4z"/>}
  </svg>
);

export default function App() {
  const [route, setRoute] = useState<'menu'|'game'|'shop'|'gameover'|'ante_summary'|'cutscene'>('menu');
  const [muted, setMuted] = useState(isMuted());
  const [gameMode, setGameMode] = useState<'pallantro'|'classic'>('pallantro');
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [isStatsOpen, setIsStatsOpen] = useState(false);
  const [isSupportOpen, setIsSupportOpen] = useState(false);
  
  const [pits, setPits] = useState<Pit[]>([]);
  const [stash, setStash] = useState<Seed[]>([]);
  const [enemyStash, setEnemyStash] = useState<Seed[]>([]);
  const [talismans, setTalismans] = useState<Talisman[]>([]);
  const [permanentMult, setPermanentMult] = useState(0);
  const [gold, setGold] = useState(0);
  const [anteIdx, setAnteIdx] = useState(0);
  const [blindIdx, setBlindIdx] = useState(0);
  const [score, setScore] = useState(0); 
  const [blindScore, setBlindScore] = useState(0); 
  const [showScoreInfo, setShowScoreInfo] = useState(false);
  const [sowsLeft, setSowsLeft] = useState(4);
  const [gameOverReason, setGameOverReason] = useState('');
  
  const [activePlayer, setActivePlayer] = useState<'player'|'enemy'>('player');
  const [tossPhase, setTossPhase] = useState<'idle'|'tossing'|'done'>('done');
  const [transitionPhase, setTransitionPhase] = useState<'none'|'collecting'|'refilling'>('none');
  const [fastMode, setFastMode] = useState(false);
  const [isInjectMode, setIsInjectMode] = useState(false);
  const skipRef = React.useRef(false);

  const currentAnte = ANTES[anteIdx];
  const currentBlind = currentAnte?.blinds[blindIdx];

  const playerStashRef = React.useRef(stash);
  const enemyStashRef = React.useRef(enemyStash);
  React.useEffect(() => { playerStashRef.current = stash; }, [stash]);
  React.useEffect(() => { enemyStashRef.current = enemyStash; }, [enemyStash]);

  useEffect(() => {
     if (route === 'game') {
         const interval = setInterval(() => {
             incrementTimePlayed(gameMode, 1);
         }, 1000);
         return () => clearInterval(interval);
     }
  }, [route, gameMode]);


  const startGame = (mode: 'pallantro' | 'classic' | '1v1' = 'pallantro') => {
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
    setIsInjectMode(false);
    if (mode === 'classic' || mode === '1v1') {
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
  };

  const startBlind = () => {
      setTurnHistory([]);
      setTossPhase('tossing');
      setFastMode(false);
      
      const goesFirst = Math.random() > 0.5 ? 'player' : 'enemy';
      setActivePlayer(goesFirst);
      setRoute('game');
      setTimeout(() => {
          setTossPhase('done');
      }, 2500);
  };

  const [turnHistory, setTurnHistory] = useState<{chips: number, mult: number, stashBonus: number, finalScore: number}[]>([]);

  const handleSowComplete = (details: {chips: number, mult: number, stashBonus: number, finalScore: number}, isEnemy: boolean) => {
     if (gameMode === 'classic' || gameMode === '1v1') {
         setActivePlayer(isEnemy ? 'player' : 'enemy');
         return;
     }
     
     if (!isEnemy) {
         const newBlindScore = blindScore + details.finalScore;
         setBlindScore(newBlindScore);
         setScore(s => s + details.finalScore);
         
         setTurnHistory(prev => [...prev, details]);

         const newSowsLeft = sowsLeft - 1;
         setSowsLeft(newSowsLeft);

         if (newBlindScore >= currentBlind.target) {
            setTimeout(() => {
               setGold(g => g + currentBlind.reward + (newSowsLeft * 5));
               setRoute('ante_summary');
            }, 1500);
            return;
         } else if (newSowsLeft <= 0) {
            setGameOverReason('Failed to meet Target Score');
            setTimeout(() => setRoute('gameover'), 1000);
            return;
         }
         setActivePlayer('enemy');
     } else {
         setActivePlayer('player');
     }
  };

  const { runSow, isSowing, turnChips, turnMult, handSize, handlePasuTap, abortSow } = useSowEngine(
      pits, setPits, 
      stash, setStash,
      enemyStash, setEnemyStash,
      fastMode ? [...talismans, { id: 'skip_animation', name: '', tier: 'common', description: '', cost: 0 }] : talismans,
      permanentMult, setPermanentMult, 
      (g) => setGold(prev => prev + g),
      handleSowComplete
  );

  const validPlayerMoves = pits.filter(p => p.id <= 6 && !p.isKasi && !p.isRubbish && p.seeds.length > 0).length;
  const validEnemyMoves = pits.filter(p => p.id >= 7 && p.id <= 13 && p.id !== 10 && !p.isKasi && !p.isRubbish && p.seeds.length > 0).length;
  const needsPlayerInject = validPlayerMoves === 0 && activePlayer === 'player' && tossPhase === 'done' && !isSowing && transitionPhase === 'none';
  const needsEnemyInject = validEnemyMoves === 0 && activePlayer === 'enemy' && tossPhase === 'done' && !isSowing && transitionPhase === 'none';

  
  useEffect(() => {
     if (route === 'gameover' && gameMode === 'pallantro') {
         updatePallantroStats(score, currentAnte.ante);
     }
  }, [route]);

  useEffect(() => {
     if (route !== 'game') return;
     if (gameMode === 'classic' || gameMode === '1v1') {
         if ((needsPlayerInject || needsEnemyInject) && transitionPhase === 'none') {
             triggerReshuffle();
         }
     } else {
         if (needsPlayerInject && stash.length < 12) {
             setGameOverReason('Bankrupt! You ran out of seeds and cannot inject.');
             setTimeout(() => setRoute('gameover'), 1000);
         }
     }
  }, [needsPlayerInject, needsEnemyInject, stash.length, gameMode, transitionPhase, route]);

  useEffect(() => {
      if (!needsPlayerInject || gameMode === 'classic' || gameMode === '1v1') setIsInjectMode(false);
  }, [needsPlayerInject, gameMode]);


  const triggerReshuffle = async () => {
             setTransitionPhase('collecting');
             skipRef.current = false;
             if (!skipRef.current) await new Promise(resolve => setTimeout(resolve, 1000));
             
             let currentPits = [...pitsRef.current.map(p => ({...p}))];
             let currentPStash = [...playerStashRef.current];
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
                 if (gameMode === '1v1') recordWin('1v1');
                 setGameOverReason(gameMode === '1v1' ? 'Player 2 Wins! Player 1 ran out of seeds.' : 'Bankrupt! You ran out of seeds.');
                 setRoute('gameover');
                 return false;
             }
             if (currentEStash.length < 12) {
                 if (gameMode === '1v1') recordWin('1v1');
                 else if (gameMode === 'classic') recordWin('classic');
                 setGameOverReason(gameMode === '1v1' ? 'Player 1 Wins! Player 2 ran out of seeds.' : 'Victory! The opponent ran out of seeds.');
                 setRoute('gameover');
                 return false;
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
                 setActivePlayer(Math.random() > 0.5 ? 'player' : 'enemy');
                 setTossPhase('tossing');
                 setTimeout(() => {
                     setTossPhase('done');
                 }, 2500);
             }
             return true;
  };

  const pitsRef = React.useRef(pits);
  React.useEffect(() => { pitsRef.current = pits; }, [pits]);

  useEffect(() => {
      if (gameMode !== '1v1' && activePlayer === 'enemy' && route === 'game' && tossPhase === 'done' && !isSowing && transitionPhase === 'none') {
          let isCancelled = false;

          const runAI = async () => {
              await new Promise(r => setTimeout(r, 1000));
              if (isCancelled) return;
              
              const currentAnteNumber = currentAnte?.ante || 1;
              const pitsToTap = pitsRef.current.filter(p => p.pasuActive && !p.isKasi);
              for (const p of pitsToTap) {
                  handlePasuTap(p.id, true);
                  await new Promise(r => setTimeout(r, 200));
                  if (isCancelled) return;
              }

              await new Promise(r => setTimeout(r, 500));
              if (isCancelled) return;

              const latestPits = pitsRef.current;
              const bestPit = getBestAIMove(latestPits, currentAnteNumber);
              if (bestPit !== -1) {
                  runSow(bestPit, true, latestPits);
              } else {
                  if (gameMode === 'classic' || gameMode === '1v1') {
                      return; // Handled by triggerReshuffle
                  }
                  if (enemyStashRef.current.length < 12) {
                      if (gameMode === 'classic') recordWin('classic');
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
                  }
              }
          };

          runAI();

          return () => { isCancelled = true; };
      }
  }, [activePlayer, route, tossPhase, isSowing, currentAnte, transitionPhase]);

  const prepareNextBlind = () => {
     if (transitionPhase !== 'none') return;
     let nextBlindIdx = blindIdx + 1;
     let nextAnteIdx = anteIdx;
     let isNewAnte = false;
     
     if (nextBlindIdx >= currentAnte.blinds.length) {
         nextBlindIdx = 0;
         nextAnteIdx++;
         isNewAnte = true;
     }
     
     if (nextAnteIdx >= ANTES.length) {
         if (gameMode === 'pallantro') recordWin('pallantro');
         setGameOverReason('You beat the game!');
         setRoute('gameover');
         return;
     }

     if (isNewAnte) {
         setTalismans([]);
         setRoute('game');
         setTransitionPhase('collecting');
         
         const doTransition = async () => {
             const success = await triggerReshuffle();
             if (success) {
                 setAnteIdx(nextAnteIdx);
                 setBlindIdx(nextBlindIdx);
                 setBlindScore(0);
                 setSowsLeft(4);
                 setRoute('shop');
             }
         };
         doTransition();
         return;
     }
     
     setAnteIdx(nextAnteIdx);
     setBlindIdx(nextBlindIdx);
     setBlindScore(0);
     setSowsLeft(4);
     setRoute('shop');
  };

  const handleCheckout = (purchasedTalismans: Talisman[], purchasedBlessings: {type: SeedType, amount: number, cost: number}[]) => {
      let totalCost = purchasedTalismans.reduce((sum, t) => sum + t.cost, 0) + 
                      purchasedBlessings.reduce((sum, b) => sum + b.cost, 0);
      
      if (gold >= totalCost) {
          setGold(g => g - totalCost);
          setTalismans(prev => [...prev, ...purchasedTalismans]);
          
          if (purchasedBlessings.length > 0) {
              let currentPits = [...pits];
              let currentStash = [...stash];
              purchasedBlessings.forEach(b => {
                  const result = mutateRandomSeeds(b.type, b.amount, currentPits, currentStash);
                  currentPits = result.pits;
                  currentStash = result.stash;
              });
              setPits(currentPits);
              setStash(currentStash);
          }
      }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-amber-900 overflow-hidden relative">
      <AnimatePresence mode="wait">
        {route === 'cutscene' && (
          <motion.div key="cutscene" exit={{ opacity: 0 }} className="absolute inset-0 z-50">
             <Cutscene onClose={() => setRoute('menu')} />
          </motion.div>
        )}
        
        {route === 'menu' && (
          <motion.div key="menu" exit={{ opacity: 0 }} className="flex-1 flex flex-col items-center justify-center relative p-8">
             {/* removed solid bg to show checkered pattern */}
             <div className="absolute top-8 right-8 z-20 flex flex-col gap-2">
                <button onClick={() => setIsHelpOpen(true)} className="flex items-center justify-center gap-2 px-4 py-2 pixel-btn uppercase font-mono text-sm transition-colors">
                  <HelpCircle className="w-4 h-4" /> How to Play
                </button>
                <button onClick={() => setMuted(toggleMute())} className="flex items-center justify-center gap-2 px-4 py-2 pixel-btn uppercase font-mono text-sm transition-colors">
                  {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />} {muted ? 'Unmute' : 'Mute'} SFX
                </button>
                <button onClick={() => setIsStatsOpen(true)} className="flex items-center justify-center gap-2 px-4 py-2 pixel-btn uppercase font-mono text-sm transition-colors">
                  <BarChart2 className="w-4 h-4" /> Stats
                </button>
                <button onClick={() => setIsSupportOpen(true)} className="flex items-center justify-center gap-2 px-4 py-2 pixel-btn uppercase font-mono text-sm transition-colors text-rose-200 border-rose-900 bg-rose-950/80 hover:bg-rose-900">
                  <Heart className="w-4 h-4 text-rose-500 fill-rose-500" /> Support
                </button>
             </div>
             <div className="z-10 flex flex-col items-center gap-6">
                <h1 className="text-[12vw] sm:text-7xl md:text-[6rem] lg:text-[7rem] text-center px-4 font-display text-[#271410] font-bold mb-2 tracking-[-0.02em] leading-tight">PALLANTRO</h1>
                <div className="flex gap-4 mt-8">
                  <button onClick={() => startGame('classic')} className="px-8 py-4 pixel-btn-classic font-display uppercase tracking-wider text-2xl transition-transform hover:-translate-y-1">
                     CLASSIC
                  </button>
                  <button onClick={() => startGame('pallantro')} className="px-8 py-4 pixel-btn-pallantro font-display uppercase tracking-wider text-2xl transition-transform hover:-translate-y-1 shadow-[0_0_20px_rgba(217,119,6,0.4)]">
                     PALLANTRO
                  </button>
                </div>
                <div className="flex gap-4 mt-4">
                  <button onClick={() => startGame('1v1')} className="px-8 py-4 pixel-btn-1v1 font-display uppercase tracking-wider text-2xl transition-transform hover:-translate-y-1">
                     1 v 1
                  </button>
                </div>
                <div className="flex justify-center mt-2">
                  <button onClick={() => setRoute('cutscene')} className="px-6 py-2 pixel-btn font-display uppercase tracking-wider text-xl transition-transform hover:-translate-y-1 bg-amber-700/80 hover:bg-amber-600 text-amber-100 border-amber-900">
                     CUTSCENE
                  </button>
                </div>
             </div>
          </motion.div>
        )}

        {route === 'game' && currentBlind && (
          <motion.div key="game" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex-1 flex flex-col py-6 px-4 md:px-8 max-w-[1024px] mx-auto w-full">
            
            <AnimatePresence>
              {tossPhase === 'tossing' && transitionPhase === 'none' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 z-50 flex items-center justify-center bg-[#3e2723]/80 backdrop-blur-sm">
                   <div className="flex flex-col items-center gap-12">
                       <div style={{ perspective: '1000px' }} className="w-32 h-40">
                           <motion.div
                               animate={{ rotateX: activePlayer === 'player' ? [0, 360, 720, 1080] : [0, 360, 720, 1260] }}
                               transition={{ duration: 2, ease: "easeOut" }}
                               style={{ transformStyle: 'preserve-3d' }}
                               className="w-full h-full relative"
                           >
                               <div style={{ backfaceVisibility: 'hidden' }} className="absolute inset-0 flex items-center justify-center">
                                  <TossingShell faceUp={true} className="w-32 h-40" />
                               </div>
                               <div style={{ backfaceVisibility: 'hidden', transform: 'rotateX(180deg)' }} className="absolute inset-0 flex items-center justify-center">
                                  <TossingShell faceUp={false} className="w-32 h-40" />
                               </div>
                           </motion.div>
                       </div>
                       <div className="flex flex-col items-center text-center h-24">
                           <h2 className="text-4xl font-display text-[#271410] font-bold mb-4 animate-pulse">TOSSING COWRY SHELL...</h2>
                           <motion.div
                               initial={{ opacity: 0 }}
                               animate={{ opacity: 1 }}
                               transition={{ delay: 1.8, duration: 0.2 }}
                               className="font-mono text-2xl text-[#d84315] uppercase tracking-widest mt-2"
                           >
                               {activePlayer === 'player' ? 'Player goes first!' : gameMode === "classic" ? "Grandma goes first!" : "Grandpa goes first!"}
                           </motion.div>
                       </div>
                   </div>
                </motion.div>
              )}
              {transitionPhase !== 'none' && (
                <motion.div initial={{ opacity: 0, y: -50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -50 }} className="absolute top-32 left-1/2 -translate-x-1/2 z-50 pixel-panel px-8 py-4 shadow-2xl flex flex-col items-center gap-4">
                    <h2 className="text-2xl font-display text-[#271410] font-bold animate-pulse uppercase">
                        {transitionPhase === 'collecting' ? 'RECONCILING SEEDS...' : 'REFILLING BOARD...'}
                    </h2>
                    <button onClick={() => { skipRef.current = true; }} className="text-xs font-mono text-[#d7ccc8] hover:text-[#271410] font-bold uppercase px-4 py-2 border border-white/10 hover:border-white/30 rounded">
                       Skip Animation
                    </button>
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {showScoreInfo && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-[#3e2723]/90 backdrop-blur-md p-4">
                   <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }} className="pixel-panel max-w-2xl w-full max-h-[80vh] flex flex-col shadow-2xl relative">
                      <div className="pixel-panel-dark px-6 py-4  flex justify-between items-center sticky top-0">
                          <span className="font-mono text-[#5d4037] uppercase">Score Info</span>
                          <button onClick={() => setShowScoreInfo(false)} className="text-[#271410] font-bold hover:text-rose-400 font-bold transition-colors w-6 h-6 flex items-center justify-center">×</button>
                      </div>
                      <div className="overflow-y-auto divide-y divide-white/5 flex-1 p-0">
                         {turnHistory.length === 0 ? (
                             <div className="p-8 text-center text-[#a1887f] font-mono text-sm uppercase">No turns completed yet.</div>
                         ) : (
                             turnHistory.map((turn, i) => (
                                 <div key={i} className="px-6 py-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                                     <div className="flex items-center gap-4">
                                         <div className="bg-[#5d4037]/20 text-[#5d4037] font-mono text-xs px-2 py-1 rounded font-bold">Turn {i + 1}</div>
                                         <div className="font-mono text-sm">
                                             <span className="text-[#5d4037] uppercase">Chips: </span>
                                             <span className="text-[#271410] font-bold">{turn.chips.toLocaleString()}</span>
                                         </div>
                                         <div className="font-mono text-sm">
                                             <span className="text-[#5d4037] uppercase">Mult: </span>
                                             <span className="text-rose-700 font-bold">{turn.mult}x</span>
                                         </div>
                                     </div>
                                     <div className="flex items-center gap-6">
                                         <div className="font-mono text-sm flex flex-col md:items-end">
                                             <span className="text-[#5d4037] uppercase text-[10px]">Stash Bonus</span>
                                             <span className="text-green-700 font-bold">+{turn.stashBonus.toLocaleString()}</span>
                                         </div>
                                         <div className="flex flex-col items-end">
                                             <span className="text-[#8d6e63] text-[10px] font-mono tracking-tighter font-bold">({turn.chips}×{turn.mult})+{turn.stashBonus}</span>
                                             <div className="font-display text-2xl text-amber-700 w-24 text-right">
                                                 {turn.finalScore.toLocaleString()}
                                             </div>
                                         </div>
                                     </div>
                                 </div>
                             ))
                         )}
                      </div>
                      <div className="pixel-panel-dark px-6 py-4  flex justify-between items-center sticky bottom-0 mt-auto">
                          <span className="font-mono text-[#d7ccc8] uppercase">Total Score</span>
                          <span className="font-display text-4xl text-amber-400">{blindScore.toLocaleString()}</span>
                      </div>
                   </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 md:mb-12 gap-4 relative z-10">
               <div className="flex flex-col">
                  <div className="flex items-center gap-4 mb-2">
                     <span className="font-mono text-amber-500 text-sm tracking-widest uppercase">
                        {gameMode === 'classic' ? 'CLASSIC MODE' : gameMode === '1v1' ? '1v1 MODE' : `RUNNING_BLIND // ANTE_${currentAnte.ante < 10 ? `0${currentAnte.ante}` : currentAnte.ante}`}
                     </span>
                     <button onClick={() => setIsHelpOpen(true)} className="flex items-center gap-2 px-3 py-1 pixel-btn uppercase font-mono text-[10px] transition-colors pointer-events-auto" title="How to Play">
                       <HelpCircle className="w-3 h-3" /> How to Play
                     </button>
                     <button onClick={() => setRoute('menu')} className="flex items-center gap-2 px-3 py-1 pixel-btn uppercase font-mono text-[10px] transition-colors pointer-events-auto text-rose-300 border border-rose-900 bg-rose-950/80 hover:bg-rose-900" title="Exit Game">
                       <LogOut className="w-3 h-3" /> Exit
                     </button>
                  </div>
                  {gameMode === 'pallantro' && (
                     <h1 className={`text-5xl md:text-8xl font-display leading-none uppercase ${currentBlind.isBoss ? 'text-rose-500' : 'text-[#271410] font-bold'}`}>{currentBlind.name}</h1>
                  )}
               </div>
               
               <div className="text-left md:text-right flex flex-col items-start md:items-end">
                  {gameMode === 'pallantro' && (
                      <>
                          <div className="flex gap-4 mb-2">
                            <div className="pixel-panel-dark px-4 py-1 rounded border border-white/10 flex flex-col items-start md:items-end">
                              <span className="font-mono text-[10px] block opacity-50 uppercase">Target Score</span>
                              <span className="font-display text-2xl text-yellow-500">{currentBlind.target.toLocaleString()}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs opacity-50">SOWS REMAINING:</span>
                            <div className="flex gap-1">
                              {Array.from({ length: 4 }).map((_, i) => (
                                 <div key={i} className={`w-3 h-6 ${i < sowsLeft ? 'bg-amber-600' : 'bg-white/20'}`}></div>
                              ))}
                            </div>
                          </div>
                      </>
                  )}
                  <button onClick={() => setFastMode(!fastMode)} className={`mt-2 font-mono text-xs px-2 py-1 rounded border transition-colors ${fastMode ? 'bg-[#d84315]/20 text-[#d84315] border-blue-500/50' : 'bg-transparent text-[#d7ccc8] border-white/20 hover:text-[#271410] font-bold'}`}>
                      {fastMode ? '>> FAST SOW' : 'NORMAL SOW'}
                  </button>
               </div>
            </header>

            {talismans.length > 0 && (
              <div className="flex gap-2 mb-4 justify-start overflow-x-auto">
                 {talismans.map(t => (
                    <div key={t.id} className="text-xs bg-[#111] border border-white/10 px-3 py-1 rounded-sm text-[#d7ccc8] font-bold font-mono uppercase">
                       {t.name}
                    </div>
                 ))}
                 {permanentMult > 0 && (
                    <div className="text-xs bg-yellow-500/10 border border-yellow-500/30 px-3 py-1 rounded-sm text-yellow-500 font-mono uppercase">
                       +KASI_M: {permanentMult}
                    </div>
                 )}
              </div>
            )}

            <main className="flex-1 flex flex-col items-center justify-center w-full relative">
               <div className="w-full flex justify-between items-center mb-4 px-8">
                  <div className="flex items-center gap-4 text-[#d7ccc8] font-mono text-sm uppercase">
                      {gameMode === '1v1' ? "Player 2" : gameMode === "classic" ? "Grandma" : "Grandpa"} Stash: <span className="text-[#271410] font-bold text-xl">{enemyStash.length}</span>
                  </div>
                  {activePlayer === 'enemy' && tossPhase === 'done' && (
                      <div className="text-rose-500 font-mono animate-pulse uppercase">{gameMode === "1v1" ? "Player 2's Turn" : (gameMode === "classic" ? "Grandma" : "Grandpa") + " is thinking..."}</div>
                  )}
                  {activePlayer === 'player' && tossPhase === 'done' && gameMode === '1v1' && (
                      <div className="text-blue-500 font-mono animate-pulse uppercase">Player 1's Turn</div>
                  )}
               </div>
               
               {gameMode !== '1v1' && (
               <div className="flex flex-col items-center mb-4 sm:mb-6 z-10 relative w-full">
                 <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 pixel-panel p-1 border-4 border-[#3e2723] bg-[#3e2723] rounded-sm relative shadow-xl flex items-center justify-center overflow-hidden">
                    <img src={gameMode === 'classic' ? "/grandma.png" : "/grandpa.png"} alt={gameMode === "classic" ? "Grandma" : "Grandpa"} className="w-full h-full object-cover" style={{ imageRendering: 'pixelated' }} />
                 </div>
               </div>
               )}

               <Board pits={pits} isSowing={isSowing} isInjectMode={isInjectMode} gameMode={gameMode} activePlayer={activePlayer} onPitClick={(id) => {
                   if (gameMode === '1v1') {
                       if (activePlayer === 'player' && tossPhase === 'done' && !isSowing) {
                           if (id >= 0 && id <= 6) {
                               const pit = pitsRef.current[id];
                               if (!pit.isRubbish && pit.seeds.length > 0 && !pit.isKasi) {
                                   runSow(id, false);
                               }
                           }
                       } else if (activePlayer === 'enemy' && tossPhase === 'done' && !isSowing) {
                           if (id >= 7 && id <= 13 && id !== 10) {
                               const pit = pitsRef.current[id];
                               if (!pit.isRubbish && pit.seeds.length > 0 && !pit.isKasi) {
                                   runSow(id, true);
                               }
                           }
                       }
                   } else if (activePlayer === 'player' && tossPhase === 'done' && !isSowing) {
                       const pit = pitsRef.current[id];
                       if (isInjectMode) {
                           if (pit.id <= 6 && !pit.isKasi && !pit.isRubbish && pit.seeds.length === 0) {
                               if (playerStashRef.current.length >= 12) {
                                   const newStash = [...playerStashRef.current];
                                   const injected = newStash.splice(0, 12);
                                   setStash(newStash);
                                   
                                   const newPits = pitsRef.current.map(p => ({ ...p, seeds: [...p.seeds] }));
                                   newPits[id].seeds = injected;
                                   setPits(newPits);
                                   
                                   setIsInjectMode(false);
                               }
                           }
                       } else {
                           if (pit.id <= 6 && !pit.isKasi && !pit.isRubbish && pit.seeds.length > 0) {
                               runSow(id, false, pitsRef.current);
                           }
                       }
                   }
               }} onPasuTap={handlePasuTap} />

               <div className="w-full flex justify-between items-center mt-4 px-8">
                  <div className="flex items-center gap-4 text-[#d7ccc8] font-mono text-sm uppercase">
                      {gameMode === '1v1' ? "Player 1" : "Player"} Stash: <span className="text-[#d84315] text-xl">{stash.length}</span>
                  </div>
                  {activePlayer === 'player' && tossPhase === 'done' && !isSowing && (
                      <div className="flex items-center gap-4">
                          {needsPlayerInject && !isInjectMode && gameMode === "pallantro" && (
                              <button onClick={() => setIsInjectMode(true)} className="px-4 py-2 pixel-btn-primary font-mono text-sm uppercase animate-pulse">
                                  Inject Seeds
                              </button>
                          )}
                          {isInjectMode && (
                              <div className="text-[#d84315] font-mono animate-pulse uppercase text-sm">Select Empty Pit</div>
                          )}
                          {!needsPlayerInject && !isInjectMode && (
                              <div className="text-[#d84315] font-mono animate-pulse uppercase">Your Turn</div>
                          )}
                      </div>
                  )}
               </div>
            </main>
            
            {gameMode === 'pallantro' && (<footer className="flex flex-col md:flex-row items-center gap-8  pt-8 mt-12 mb-4">
              <div className="flex-1 flex flex-col w-full h-24 justify-center">
                 {isSowing && activePlayer === 'player' ? (
                   <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex w-full items-center gap-6 justify-start md:justify-end">
                       <div className="flex flex-col items-end">
                          <span className="font-mono text-xs opacity-50 uppercase mb-1">Turn Chips</span>
                          <span className="font-display text-4xl md:text-6xl text-amber-500">{turnChips}</span>
                       </div>
                       <span className="font-display text-2xl md:text-4xl opacity-20 italic">X</span>
                       <div className="flex flex-col items-end">
                          <span className="font-mono text-xs opacity-50 uppercase mb-1">Multiplier</span>
                          <span className="font-display text-4xl md:text-6xl text-rose-500">{turnMult.toFixed(1)}</span>
                       </div>
                   </motion.div>
                 ) : (
                    <div className="flex w-full items-center gap-6 justify-start md:justify-end">
                       <div className="flex flex-col items-end relative group">
                          <div className="flex items-center gap-2 mb-1">
                             <button onClick={() => setShowScoreInfo(true)} className="text-[#d7ccc8] hover:text-[#271410] font-bold transition-colors bg-white/5 hover:bg-white/10 rounded-full w-5 h-5 flex items-center justify-center text-[10px] font-bold">i</button>
                             <span className="font-mono text-xs opacity-50 uppercase">Total Score</span>
                          </div>
                          <span className="font-display text-4xl md:text-6xl text-amber-500">{blindScore.toLocaleString()}</span>
                       </div>
                       <span className="font-display text-2xl md:text-4xl opacity-20 italic">/</span>
                       <div className="flex flex-col items-end">
                          <span className="font-mono text-xs opacity-50 uppercase mb-1">Target</span>
                          <span className="font-display text-4xl md:text-6xl text-yellow-500">{currentBlind.target.toLocaleString()}</span>
                       </div>
                    </div>
                 )}
              </div>
              <div className="pixel-panel-dark p-4 h-24 flex flex-col justify-center items-center w-32 border-l-4 border-yellow-500 shrink-0">
                 <span className="font-mono text-[10px] font-black tracking-widest">GOLD</span>
                 <span className="font-display text-4xl flex items-center gap-2"><CoinIcon className="w-8 h-8" /> {gold.toLocaleString()}</span>
              </div>
            </footer>)}
          </motion.div>
        )}

        {route === 'ante_summary' && (
          <motion.div key="summary" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex-1 flex flex-col items-center justify-center p-8 w-full max-w-4xl mx-auto">
             <h2 className="text-4xl md:text-6xl font-display text-amber-500 mb-8 uppercase text-center">Blind Cleared!</h2>
             
             <div className="w-full pixel-panel mb-8">
                <div className="pixel-panel-dark px-6 py-4  flex justify-between items-center">
                    <span className="font-mono text-[#5d4037] uppercase">Turn History</span>
                    <span className="font-mono text-[#5d4037] uppercase">Target: {currentBlind?.target.toLocaleString()}</span>
                </div>
                <div className="divide-y divide-black/10">
                   {turnHistory.map((turn, i) => (
                       <div key={i} className="px-6 py-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                           <div className="flex items-center gap-4">
                               <div className="bg-[#5d4037]/20 text-[#5d4037] font-mono text-xs px-2 py-1 rounded font-bold">Turn {i + 1}</div>
                               <div className="font-mono text-sm">
                                   <span className="text-[#5d4037] uppercase">Chips: </span>
                                   <span className="text-[#271410] font-bold">{turn.chips.toLocaleString()}</span>
                               </div>
                               <div className="font-mono text-sm">
                                   <span className="text-[#5d4037] uppercase">Mult: </span>
                                   <span className="text-rose-700 font-bold">{turn.mult}x</span>
                               </div>
                           </div>
                           <div className="flex items-center gap-6">
                               <div className="font-mono text-sm flex flex-col md:items-end">
                                   <span className="text-[#5d4037] uppercase text-[10px]">Stash Bonus</span>
                                   <span className="text-green-700 font-bold">+{turn.stashBonus.toLocaleString()}</span>
                               </div>
                               <div className="flex flex-col items-end">
                                   <span className="text-[#8d6e63] text-[10px] font-mono tracking-tighter font-bold">({turn.chips}×{turn.mult})+{turn.stashBonus}</span>
                                   <div className="font-display text-2xl text-amber-700 w-32 text-right">
                                       {turn.finalScore.toLocaleString()}
                                   </div>
                               </div>
                           </div>
                       </div>
                   ))}
                </div>
                <div className="pixel-panel-dark px-6 py-4  flex justify-between items-center">
                    <span className="font-mono text-[#d7ccc8] uppercase">Total Score</span>
                    <span className="font-display text-4xl text-amber-400">{blindScore.toLocaleString()}</span>
                </div>
             </div>

             <button onClick={() => {
                 prepareNextBlind();
             }} className="px-10 py-5 pixel-btn-primary font-display uppercase text-2xl transition-transform hover:-translate-y-1 shadow-[0_0_20px_rgba(37,99,235,0.4)]">
                 CONTINUE TO SHOP
             </button>
          </motion.div>
        )}

        {route === 'shop' && (
          <motion.div key="shop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex-1 flex flex-col py-12 px-4 overflow-y-auto w-full items-center">
             <div className="w-full max-w-4xl flex justify-end mb-4">
               <button onClick={() => setRoute('menu')} className="flex items-center gap-2 px-3 py-1 pixel-btn uppercase font-mono text-[10px] transition-colors pointer-events-auto text-rose-300 border border-rose-900 bg-rose-950/80 hover:bg-rose-900" title="Exit Game">
                  <LogOut className="w-3 h-3" /> Exit Game
               </button>
             </div>
             <ShopUI gold={gold} ownedTalismans={talismans} onCheckout={handleCheckout} onNextBlind={startBlind} />
          </motion.div>
        )}
        
        {route === 'gameover' && (
          <motion.div key="gameover" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex-1 flex flex-col items-center justify-center p-8 text-center">
             <h1 className={`text-6xl md:text-[8rem] font-display mb-6 drop-shadow-md ${gameOverReason.includes('Victory') || gameOverReason.includes('beat the game') ? 'text-green-500' : 'text-rose-500'}`}>
                {gameOverReason.includes('Victory') || gameOverReason.includes('beat the game') ? 'VICTORY' : 'RUN ENDED'}
             </h1>
             <p className="text-2xl text-[#271410] font-bold font-mono mb-2 uppercase">{gameOverReason}</p>
             {gameMode === 'pallantro' && (
                 <>
                     <p className="text-2xl text-[#d84315] font-mono mb-2 uppercase">Final Score // {score.toLocaleString()}</p>
                     <p className="text-[#a1887f] font-mono uppercase mb-8">Ante 0{currentAnte?.ante || 8}</p>
                 </>
             )}
             <button onClick={() => startGame(gameMode)} className="px-8 py-4 pixel-panel-dark border border-white/20 hover:border-white/40 text-[#271410] font-bold rounded font-display uppercase text-2xl transition-colors">
                 {gameOverReason.includes('Victory') || gameOverReason.includes('beat the game') ? 'PLAY AGAIN' : 'TRY AGAIN'}
             </button>
          </motion.div>
        )}
      </AnimatePresence>

      <HelpModal isOpen={isHelpOpen} onClose={() => setIsHelpOpen(false)} gameMode={route === "menu" ? undefined : gameMode} />
      <StatsModal isOpen={isStatsOpen} onClose={() => setIsStatsOpen(false)} />
      <SupportModal isOpen={isSupportOpen} onClose={() => setIsSupportOpen(false)} />
    </div>
  );
}
