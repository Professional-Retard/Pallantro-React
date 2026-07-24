import React, { useState } from 'react';
import { Talisman, SeedType } from '../types';
import { TALISMANS } from '../data';
import { motion } from 'motion/react';
import { Pickaxe, ShoppingCart, Check } from 'lucide-react';
import { CoinIcon } from './CoinIcon';
import { TalismanArt } from './TalismanArts';

export const ShopUI = ({ 
   gold, 
   ownedTalismans,
   onCheckout,
   onNextBlind
}: { 
   gold: number; 
  ownedTalismans: Talisman[];
  onCheckout: (talismans: Talisman[], blessings: {type: SeedType, amount: number, cost: number}[]) => void;
  onNextBlind: () => void;
}) => {
  const availableTalismans = TALISMANS.filter(t => !ownedTalismans.some(ot => ot.id === t.id));
  
  const [selectedTalismans, setSelectedTalismans] = useState<Talisman[]>([]);
  const [selectedBlessings, setSelectedBlessings] = useState<{type: SeedType, amount: number, cost: number}[]>([]);
  
  const totalCost = selectedTalismans.reduce((sum, t) => sum + t.cost, 0) + 
                    selectedBlessings.reduce((sum, b) => sum + b.cost, 0);
  const remainingGold = gold - totalCost;

  const toggleTalisman = (t: Talisman) => {
      if (selectedTalismans.some(st => st.id === t.id)) {
          setSelectedTalismans(selectedTalismans.filter(st => st.id !== t.id));
      } else {
          if (remainingGold >= t.cost && ownedTalismans.length + selectedTalismans.length < 5) {
              setSelectedTalismans([...selectedTalismans, t]);
          }
      }
  };

  const toggleBlessing = (type: SeedType, amount: number, cost: number) => {
      const existing = selectedBlessings.findIndex(b => b.type === type);
      if (existing !== -1) {
          const next = [...selectedBlessings];
          next.splice(existing, 1);
          setSelectedBlessings(next);
      } else {
          if (remainingGold >= cost) {
              setSelectedBlessings([...selectedBlessings, { type, amount, cost }]);
          }
      }
  };

  const isTalismanSelected = (id: string) => selectedTalismans.some(t => t.id === id);
  const isBlessingSelected = (type: SeedType) => selectedBlessings.some(b => b.type === type);

  const handleCheckout = () => {
      onCheckout(selectedTalismans, selectedBlessings);
      onNextBlind();
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-8 pixel-panel flex flex-col gap-8 relative">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b-4 border-[#3e2723] pb-6 gap-4">
         <h2 className="text-4xl font-display text-[#f5e6d3] uppercase tracking-[0.02em] flex items-center gap-3"><Pickaxe className="text-[#f5e6d3]" size={32} /> Shop (கடை)</h2>
         <div className="flex gap-4 items-center flex-wrap">
             <div className="pixel-panel-dark text-[#d7ccc8] px-4 py-2 flex gap-4 items-center rounded">
                 <span className="font-mono text-[10px] font-black tracking-widest">TOTAL COST</span>
                 <span className="font-display text-3xl text-rose-400 flex items-center gap-2">-<CoinIcon className="w-6 h-6" /> {totalCost}</span>
             </div>
             <div className="pixel-panel px-4 py-2 flex gap-4 items-center rounded">
                 <span className="font-mono text-[10px] font-black tracking-widest">REMAINING GOLD</span>
                 <span className="font-display text-3xl flex items-center gap-2"><CoinIcon className="w-6 h-6" /> {remainingGold}</span>
             </div>
         </div>
      </div>

      <div className="flex flex-col gap-6">
        <h3 className="text-lg font-mono text-[#d7ccc8] uppercase tracking-widest">Talismans // Max 05</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
           {availableTalismans.map(t => {
             const selected = isTalismanSelected(t.id);
             const canAfford = remainingGold >= t.cost || selected;
             const canHold = ownedTalismans.length + selectedTalismans.length < 5 || selected;
             return (
                 <button
                    key={t.id}
                    disabled={!canAfford || !canHold}
                   onClick={() => toggleTalisman(t)}
                   className={`flex flex-col h-full p-4 transition-colors group relative ${selected ? 'pixel-panel-dark border-green-500' : 'pixel-panel-dark hover:border-amber-400'} disabled:opacity-50 text-left`}
                 >
                   {selected && <div className="absolute -top-3 -right-3 pixel-panel p-1 rounded-full"><Check size={16} /></div>}
                   <div className="flex justify-between items-start w-full mb-4 gap-2">
                     <span className={`font-display text-2xl leading-none ${selected ? 'text-green-400' : 'text-[#f5e6d3] group-hover:text-amber-400'}`}>{t.name}</span>
                     <span className="font-mono text-xl text-yellow-500 flex items-center gap-2"><CoinIcon /> {t.cost}</span>
                   </div>
                   <span className="text-xs font-mono text-[#d7ccc8] mb-4">{t.description}</span>
                   {t.id !== 't_mystery' && (
                     <div className="w-full flex justify-center mt-auto">
                        <TalismanArt id={t.id} className="w-16 h-16 opacity-80 group-hover:opacity-100 transition-opacity" />
                     </div>
                   )}
                 </button>
             );
           })}
        </div>
      </div>

      <div className="flex flex-col gap-6 pt-4 border-t-4 border-[#3e2723]">
        <h3 className="text-lg font-mono text-[#d7ccc8] uppercase tracking-widest">Seed Alchemy // Blessings</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
             {[
                 { type: 'palingu' as SeedType, name: 'Diamond (வைரம்)', amount: 2, cost: 20, desc: 'Mutates 2 random normal seeds into Glass. (+3 Mult on drop)', color: 'teal-300' },
                 { type: 'irumbu' as SeedType, name: 'Iron (இரும்பு)', amount: 3, cost: 15, desc: 'Mutates 3 random normal seeds into Steel. (+30 Chips resting)', color: 'slate-400' },
                 { type: 'thangam' as SeedType, name: 'Gold (பொன்)', amount: 2, cost: 15, desc: 'Mutates 2 random normal seeds into Gold. (+ Gold on Kasi pass)', color: 'yellow-500' }
             ].map(b => {
                 const selected = isBlessingSelected(b.type);
                 const canAfford = remainingGold >= b.cost || selected;
                 return (
                     <button key={b.type} disabled={!canAfford} onClick={() => toggleBlessing(b.type, b.amount, b.cost)} className={`flex flex-col p-4 transition-colors group relative ${selected ? 'pixel-panel-dark border-green-500' : 'pixel-panel-dark hover:border-amber-400'} disabled:opacity-50 text-left`}>
                       {selected && <div className="absolute -top-3 -right-3 pixel-panel p-1 rounded-full"><Check size={16} /></div>}
                       <div className="flex justify-between items-start w-full mb-4">
                         <span className={`font-display text-2xl leading-none ${selected ? 'text-green-400' : `text-${b.color} group-hover:text-[#f5e6d3]`}`}>{b.name}</span>
                         <span className="font-mono text-xl text-yellow-500 flex items-center gap-2"><CoinIcon /> {b.cost}</span>
                       </div>
                       <span className="text-xs font-mono text-[#d7ccc8]">{b.desc}</span>
                     </button>
                 );
             })}
        </div>
      </div>

      <div className="w-full flex justify-end mt-4 pt-8 border-t-4 border-[#3e2723]">
         <button onClick={handleCheckout} className="flex items-center gap-4 px-10 py-4 pixel-btn-primary text-[#f5e6d3] rounded font-display text-2xl uppercase  transition-transform hover:-translate-y-1 shadow-[0_0_20px_rgba(37,99,235,0.4)]">
            <ShoppingCart size={24} /> 
            {totalCost > 0 ? `CHECKOUT & NEXT BLIND` : `NEXT BLIND`}
         </button>
      </div>
    </div>
  );
};
