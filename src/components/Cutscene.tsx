import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

const SLIDES = [
    {
        character: 'grandma',
        text: "Welcome grandchild. Let me teach you how to play Pallanguzhi."
    },
    {
        character: 'grandma',
        text: "The objective is to bankrupt me. A game consists of a series of turns, followed by a reshuffling phase. The game ends when one of us cannot fill a single pit during reshuffling."
    },
    {
        character: 'grandma',
        text: "The board consists of 14 pits, 7 on your side (bottom) and 7 on my side (top). Initially, there are 12 cowry shells (seeds) in each pit, except for the central pits which are Kasi."
    },
    {
        character: 'grandma',
        text: "On your turn, choose any non-empty pit on your side. All seeds are picked up and distributed one by one in an anti-clockwise direction. If the last seed lands on a pit whose next pit is non-empty, the next pit's seeds are picked up and you continue sowing!"
    },
    {
        character: 'grandma',
        text: "If the last seed lands on a pit whose next pit is empty, capture all of the seeds on the pit which comes after this empty pit. Captured seeds go directly to your personal Stash."
    },
    {
        character: 'grandma',
        text: "Seeds dropped into a Kasi pit can never be picked up to continue a sowing chain. If the last seed is dropped on a pit whose next pit is empty and the one after this empty pit is a Kasi, you can claim it! During reshuffling, seeds in a claimed Kasi pit go to that player's Stash."
    },
    {
        character: 'grandma',
        text: "If a pit accumulates exactly 4 seeds during a turn, it becomes a Pasu (Cow). Pasu pits belong to whoever formed them. Any pit that becomes a Pasu during your turn of sowing can have its 4 shells transferred to your stash just by tapping on the Pasu pit, so long as it's not a Kasi pit."
    },
    {
        character: 'grandma',
        text: "When you have no valid moves left on your turn, the Reshuffling phase begins. We both move remaining seeds to our Stashes. Then we fill our pits with 12 seeds each. Pits that can't be filled become rubbish until they can be filled in the consequent reshuffling phases."
    },
    {
        character: 'grandpa',
        text: "Forget whatever she said. Let me show you where the real fun lies."
    },
    {
        character: 'grandpa',
        text: "Welcome to Pallantro Mode, a roguelike twist on the traditional game. You play against me to earn Chips, beat score Targets (Blinds), and purchase magical Talismans. You only have a limited number of Sows (turns)!"
    },
    {
        character: 'grandpa',
        text: "Sowing, capturing, Kasi, and Pasu rules are exactly the same. However, every action grants you Base Chips and increases your Multiplier (Mult). Your final turn score is calculated as (Base Chips × Mult) + Stash Bonus."
    },
    {
        character: 'grandpa',
        text: "After beating all Blinds in an Ante, use your Gold to buy Talismans in the Shop! Talismans permanently alter the rules of the game. You can also buy Blessings to mutate your seeds."
    },
    {
        character: 'grandpa',
        text: "In Pallantro Mode, you can interact with Pasu pits during my turn! If I form a Pasu pit, you can rapidly tap it to extract free Mult or Base Chips before my turn finishes."
    },
    {
        character: 'grandpa',
        text: "Reshuffling only happens at the end of an Ante. If you run out of valid moves during a Blind, you must Inject seeds from your Stash! It costs 12 seeds to revive an empty pit. If you don't have enough, you go Bankrupt and lose!"
    }
];

export const Cutscene = ({ onClose }: { onClose: () => void }) => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const handleNext = () => {
        if (currentSlide < SLIDES.length - 1) {
            setCurrentSlide(currentSlide + 1);
        } else {
            onClose();
        }
    };

    const handlePrev = () => {
        if (currentSlide > 0) {
            setCurrentSlide(currentSlide - 1);
        }
    };

    const slide = SLIDES[currentSlide];

    return (
        <div className="fixed inset-0 bg-[#271410] z-50 flex items-center justify-center p-4">
            <div className="absolute top-4 right-4">
                <button 
                    onClick={onClose}
                    className="flex items-center gap-2 px-3 py-1 pixel-btn uppercase font-mono text-[10px] transition-colors text-rose-300 border border-rose-900 bg-rose-950/80 hover:bg-rose-900"
                >
                    <X className="w-4 h-4" /> Exit Cutscene
                </button>
            </div>
            
            <div className="w-full max-w-5xl flex flex-col items-center justify-center min-h-[100dvh] pt-12 pb-8">
                <div className="flex w-full items-center justify-center gap-4 md:gap-8 mb-6 px-4">
                    <button 
                        onClick={handlePrev}
                        disabled={currentSlide === 0}
                        className={`hidden sm:flex w-12 h-12 md:w-16 md:h-16 shrink-0 pixel-panel items-center justify-center transition-transform hover:-translate-y-1 ${currentSlide === 0 ? 'opacity-50 pointer-events-none' : ''}`}
                    >
                        <ChevronLeft className="w-8 h-8 text-[#5d4037]" />
                    </button>

                    <div className="w-full max-w-md md:max-w-lg aspect-square relative pixel-panel border-8 border-[#3e2723] bg-[#3e2723] rounded-sm shadow-2xl flex items-center justify-center overflow-hidden shrink-0">
                        <AnimatePresence mode="wait">
                            <motion.img 
                                key={slide.character}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 1.05 }}
                                transition={{ duration: 0.3 }}
                                src={slide.character === 'grandma' ? "/grandma.png" : "/grandpa.png"} 
                                alt={slide.character} 
                                className="w-full h-full object-cover" 
                                style={{ imageRendering: 'pixelated' }} 
                            />
                        </AnimatePresence>
                    </div>

                    <button 
                        onClick={handleNext}
                        className="hidden sm:flex w-12 h-12 md:w-16 md:h-16 shrink-0 pixel-panel items-center justify-center transition-transform hover:-translate-y-1"
                    >
                        {currentSlide === SLIDES.length - 1 ? (
                            <X className="w-8 h-8 text-[#5d4037]" />
                        ) : (
                            <ChevronRight className="w-8 h-8 text-[#5d4037]" />
                        )}
                    </button>
                </div>
                
                <div className="w-full max-w-3xl relative px-4 md:px-12 shrink-0 mb-6 min-h-[140px] flex items-center justify-center">
                    <AnimatePresence mode="wait">
                        <motion.div 
                            key={currentSlide}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                            className="w-full text-center"
                        >
                            <p className="font-display text-xl md:text-2xl lg:text-3xl leading-tight text-[#f5e6d3] drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">
                                {slide.text}
                            </p>
                        </motion.div>
                    </AnimatePresence>
                </div>
                
                {/* Mobile controls */}
                <div className="w-full max-w-sm flex sm:hidden items-center justify-between px-4 shrink-0 mb-4">
                    <button 
                        onClick={handlePrev}
                        disabled={currentSlide === 0}
                        className={`w-12 h-12 pixel-panel flex items-center justify-center transition-transform active:scale-95 ${currentSlide === 0 ? 'opacity-50 pointer-events-none' : ''}`}
                    >
                        <ChevronLeft className="w-6 h-6 text-[#5d4037]" />
                    </button>
                    <button 
                        onClick={handleNext}
                        className="w-12 h-12 pixel-panel flex items-center justify-center transition-transform active:scale-95"
                    >
                        {currentSlide === SLIDES.length - 1 ? (
                            <X className="w-6 h-6 text-[#5d4037]" />
                        ) : (
                            <ChevronRight className="w-6 h-6 text-[#5d4037]" />
                        )}
                    </button>
                </div>

                <div className="flex gap-2 flex-wrap justify-center px-4 max-w-xl pb-4">
                    {SLIDES.map((_, i) => (
                        <div key={i} className={`w-2 h-2 rounded-full transition-colors ${i === currentSlide ? 'bg-amber-400' : 'bg-white/20'}`} />
                    ))}
                </div>
            </div>
        </div>
    );
};
