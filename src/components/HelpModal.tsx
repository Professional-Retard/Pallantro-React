import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, X } from 'lucide-react';

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
  gameMode?: 'classic' | 'pallantro';
}

export const HelpModal: React.FC<HelpModalProps> = ({ isOpen, onClose, gameMode }) => {
  const showClassic = gameMode === 'classic' || !gameMode;
  const showPallantro = gameMode === 'pallantro' || !gameMode;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#3e2723]/80 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="pixel-panel max-w-4xl w-full max-h-[85vh] overflow-hidden flex flex-col shadow-2xl"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-white/5">
              <h2 className="text-2xl font-display text-white uppercase flex items-center gap-2">
                <HelpCircle className="w-6 h-6 text-amber-400" />
                How to Play {gameMode ? `- ${gameMode === 'classic' ? 'Classic Mode' : 'Pallantro Mode'}` : ''}
              </h2>
              <button
                onClick={onClose}
                className="p-2 text-white/50 hover:text-white transition-colors hover:bg-white/10 rounded"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto font-sans text-white/80 space-y-12 custom-scrollbar">
              
              {showClassic && (
                 <div className="space-y-8">
                    {showPallantro && <h2 className="text-4xl font-display text-amber-500 uppercase border-b border-white/20 pb-2">Classic Mode</h2>}
                    
                    <section>
                      <h3 className="text-2xl font-display text-amber-400 uppercase mb-3">1. Objective</h3>
                      <p className="leading-relaxed mb-2">
                        Classic Mode is a traditional game of Pallanguzhi against Grandma. The main goal is to capture as many seeds as possible and ensure you can refill your pits at the end of the round.
                      </p>
                      <ul className="list-disc pl-5 space-y-2 leading-relaxed text-sm">
                        <li>You win if Grandma cannot fill even a single pit with 12 seeds during the reshuffling phase.</li>
                        <li>You lose if you cannot fill even a single pit with 12 seeds during the reshuffling phase.</li>
                      </ul>
                    </section>

                    <section>
                      <h3 className="text-2xl font-display text-amber-400 uppercase mb-3">2. The Board Setup</h3>
                      <ul className="list-disc pl-5 space-y-2 leading-relaxed text-sm">
                        <li>The board consists of 14 pits: 7 on your side (bottom) and 7 on Grandma's side (top).</li>
                        <li>At the start of the game, each active pit is filled with exactly 12 seeds (representing cowry shells).</li>
                        <li>The middle pit on each side (Pit 3 for you, Pit 10 for Grandma) is designated as a "Kasi" (safe haven). These start empty.</li>
                        <li>The total number of seeds in play is exactly 144.</li>
                      </ul>
                    </section>
                    
                    <section>
                      <h3 className="text-2xl font-display text-amber-400 uppercase mb-3">3. Taking a Turn & Sowing</h3>
                      <ul className="list-disc pl-5 space-y-2 leading-relaxed text-sm">
                        <li>The first turn is decided randomly by a cowry shell toss.</li>
                        <li>On your turn, you must select one of the non-empty, non-Kasi pits on your side of the board.</li>
                        <li>All seeds from the selected pit are picked up and "sown" (dropped) one by one in a counter-clockwise direction into consecutive pits.</li>
                        <li>Seeds are dropped into both your pits and Grandma's pits, as well as Kasi pits.</li>
                      </ul>
                    </section>

                    <section>
                      <h3 className="text-2xl font-display text-amber-400 uppercase mb-3">4. Chain Reactions & Ending a Turn</h3>
                      <ul className="list-disc pl-5 space-y-2 leading-relaxed text-sm">
                        <li><strong>Landing in a filled pit:</strong> If the last seed you sow lands in a pit that already contains seeds (excluding Kasi pits), you immediately pick up all seeds in that pit and continue your sowing chain.</li>
                        <li><strong>Landing in an empty pit:</strong> If the last seed lands in an empty pit, your sowing chain stops and your turn ends immediately.</li>
                        <li><strong>Landing in a Kasi pit:</strong> If the last seed lands in a Kasi pit, you do not pick up the seeds. The seed remains there, and your turn ends immediately.</li>
                      </ul>
                    </section>

                    <section>
                      <h3 className="text-2xl font-display text-amber-400 uppercase mb-3">5. Capturing Seeds</h3>
                      <ul className="list-disc pl-5 space-y-2 leading-relaxed text-sm">
                        <li>If your last sown seed lands in an empty pit, check the pit directly opposite to it on Grandma's side.</li>
                        <li>If the opposite pit contains seeds, you "capture" all the seeds in that opposite pit.</li>
                        <li>Captured seeds are removed from the board and immediately placed into your personal Stash.</li>
                      </ul>
                    </section>

                    <section>
                      <h3 className="text-2xl font-display text-amber-400 uppercase mb-3">6. Kasi (Safe Havens)</h3>
                      <ul className="list-disc pl-5 space-y-2 leading-relaxed text-sm">
                        <li>Seeds dropped into a Kasi pit can never be picked up to continue a sowing chain.</li>
                        <li>If you are the first person to drop a seed into an empty Kasi pit, you claim ownership of it.</li>
                        <li>If Grandma drops a seed into a Kasi pit you've already claimed, it becomes "Neutral".</li>
                        <li>During reshuffling, seeds in a player's claimed Kasi pit go to their personal Stash. Neutral Kasi pits are split 50/50.</li>
                      </ul>
                    </section>

                    <section>
                      <h3 className="text-2xl font-display text-amber-400 uppercase mb-3">7. Pasu (Cows)</h3>
                      <ul className="list-disc pl-5 space-y-2 leading-relaxed text-sm">
                        <li>If a pit accumulates exactly 4 seeds during a turn, it becomes a "Pasu" (Cow).</li>
                        <li>Pasu pits belong to whoever formed them.</li>
                        <li>If a player's last seed lands in an active Pasu pit owned by the opponent, they steal the Pasu.</li>
                      </ul>
                    </section>

                    <section>
                      <h3 className="text-2xl font-display text-amber-400 uppercase mb-3">8. Reshuffling (Redistribution)</h3>
                      <ul className="list-disc pl-5 space-y-2 leading-relaxed text-sm">
                        <li>When a player has no valid moves left on their turn (all non-Kasi pits on their side are either empty or "rubbish"), the Reshuffling phase begins.</li>
                        <li>All remaining seeds on your side of the board are moved to your Stash.</li>
                        <li>All remaining seeds on Grandma's side are moved to her Stash.</li>
                        <li>The board is wiped clean, and refilling begins.</li>
                        <li>Each pit on your side (excluding Kasi) requires exactly 12 seeds to become active.</li>
                        <li>Seeds are deducted from your Stash in sets of 12 to fill your pits from left to right.</li>
                        <li>If you do not have 12 seeds to fill a pit, that pit is permanently marked as "Rubbish" and cannot be used for the rest of the game.</li>
                        <li>Any leftover seeds (less than 12) remain securely in your Stash.</li>
                        <li>Grandma does the same for her pits. The game then continues.</li>
                      </ul>
                    </section>
                 </div>
              )}

              {showPallantro && (
                 <div className="space-y-8">
                    {showClassic && <h2 className="text-4xl font-display text-amber-500 uppercase border-b border-white/20 pb-2 mt-8">Pallantro Mode</h2>}
                    
                    <section>
                      <h3 className="text-2xl font-display text-amber-400 uppercase mb-3">1. Objective</h3>
                      <p className="leading-relaxed mb-2">
                        Pallantro Mode is a roguelike twist on the traditional game. You play against Grandpa to earn Chips, beat score Targets (Blinds), and purchase magical Talismans.
                      </p>
                      <ul className="list-disc pl-5 space-y-2 leading-relaxed text-sm">
                        <li>You must meet a specific Chip Target before you run out of Sows (turns).</li>
                        <li>If you meet the target, you earn Gold, visit the Shop, and proceed to harder Blinds.</li>
                        <li>If you run out of Sows before meeting the target, or if you go Bankrupt (cannot fill a single pit during reshuffling), you lose.</li>
                      </ul>
                    </section>

                    <section>
                      <h3 className="text-2xl font-display text-amber-400 uppercase mb-3">2. Gameplay Mechanics</h3>
                      <ul className="list-disc pl-5 space-y-2 leading-relaxed text-sm">
                        <li><strong>Turns & Sows:</strong> You only get 4 "Sows" (turns) per Blind. Grandpa takes a turn after every Sow you make.</li>
                        <li><strong>The Core Rules:</strong> Sowing, capturing, Kasi, and Pasu rules are exactly the same as Classic Mode (see above).</li>
                        <li><strong>Scoring:</strong> Capturing seeds, ending turns on empty pits, or chaining moves grants you Base Chips.</li>
                        <li><strong>Multiplier (Mult):</strong> Every action increases your current turn's Mult. This resets to 1x at the start of each turn.</li>
                        <li><strong>Stash Bonus:</strong> You receive a flat bonus based on the number of seeds in your Stash.</li>
                        <li><strong>Final Turn Score:</strong> Calculated as <code>(Base Chips × Mult) + Stash Bonus</code>.</li>
                      </ul>
                    </section>
                    
                    <section>
                      <h3 className="text-2xl font-display text-amber-400 uppercase mb-3">3. Shop & Talismans</h3>
                      <ul className="list-disc pl-5 space-y-2 leading-relaxed text-sm">
                        <li>After beating all Blinds in an Ante, you enter the Shop.</li>
                        <li>Use Gold earned from beating targets (and finishing with leftover Sows) to buy Talismans.</li>
                        <li>Talismans permanently alter the rules of the game (e.g., granting bonus mult, transforming seeds).</li>
                        <li>You can also buy Blessings, which permanently mutate seeds in your pits (e.g., Golden seeds, Iron seeds) with special properties.</li>
                      </ul>
                    </section>

                    <section>
                      <h3 className="text-2xl font-display text-amber-400 uppercase mb-3">4. Interactive Pasu</h3>
                      <ul className="list-disc pl-5 space-y-2 leading-relaxed text-sm">
                        <li>In Pallantro Mode, you can interact with Pasu pits during Grandpa's turn!</li>
                        <li>If Grandpa forms a Pasu pit, you can rapidly tap it to extract free Mult or Base Chips before his turn finishes.</li>
                      </ul>
                    </section>

                    <section>
                      <h3 className="text-2xl font-display text-amber-400 uppercase mb-3">5. Reshuffling & Injecting</h3>
                      <ul className="list-disc pl-5 space-y-2 leading-relaxed text-sm">
                        <li>Reshuffling works similarly to Classic Mode, but only happens at the end of an Ante (after 3 Blinds), not when you run out of moves.</li>
                        <li>If you run out of valid moves <strong>during</strong> a Blind, you must "Inject" seeds from your personal Stash.</li>
                        <li>Injecting requires spending 12 seeds from your Stash to revive a single empty pit on your side. If you have less than 12 seeds in your stash when this happens, you go Bankrupt and lose!</li>
                      </ul>
                    </section>
                 </div>
              )}
              
            </div>
            
            <div className="p-4 border-t border-white/10 bg-black/50 flex justify-end">
              <button
                onClick={onClose}
                className="px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded font-display uppercase transition-colors tracking-wider"
              >
                Close Rulebook
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
