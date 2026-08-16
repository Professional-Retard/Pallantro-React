const fs = require('fs');
let code = fs.readFileSync('src/components/Cutscene.tsx', 'utf8');

// Slide 2
code = code.replace(
  `"The objective is to collect more seeds than me in your personal Stash. A game consists of a series of turns, followed by a reshuffling phase. The game ends when one of us cannot fill a single pit during reshuffling."`,
  `"The objective is to bankrupt me. A game consists of a series of turns, followed by a reshuffling phase. The game ends when one of us cannot fill a single pit during reshuffling."`
);

// Slide 4
code = code.replace(
  `"On your turn, choose any non-empty pit on your side. All seeds are picked up and distributed one by one in a clockwise direction. If your last seed lands in a non-empty pit, pick up all seeds in that pit and continue sowing!"`,
  `"On your turn, choose any non-empty pit on your side. All seeds are picked up and distributed one by one in an anti-clockwise direction. If the last seed lands on a pit whose next pit is non-empty, the next pit's seeds are picked up and you continue sowing!"`
);

// Slide 5
code = code.replace(
  `"If your last seed lands in an empty pit, check the pit directly opposite to it on my side. If the opposite pit contains seeds, you capture all of them! Captured seeds go directly to your personal Stash."`,
  `"If the last seed lands on a pit whose next pit is empty, capture all of the seeds on the pit which comes after this empty pit. Captured seeds go directly to your personal Stash."`
);

// Slide 6
code = code.replace(
  `"Seeds dropped into a Kasi pit can never be picked up to continue a sowing chain. If you're the first to drop a seed into an empty Kasi pit, you claim it! During reshuffling, seeds in a claimed Kasi pit go to that player's Stash."`,
  `"Seeds dropped into a Kasi pit can never be picked up to continue a sowing chain. If the last seed is dropped on a pit whose next pit is empty and the one after this empty pit is a Kasi, you can claim it! During reshuffling, seeds in a claimed Kasi pit go to that player's Stash."`
);

// Slide 7
code = code.replace(
  `"If a pit accumulates exactly 4 seeds during a turn, it becomes a Pasu (Cow). Pasu pits belong to whoever formed them. If your last seed lands in an active Pasu pit owned by me, you steal it!"`,
  `"If a pit accumulates exactly 4 seeds during a turn, it becomes a Pasu (Cow). Pasu pits belong to whoever formed them. Any pit that becomes a Pasu during your turn of sowing can have its 4 shells transferred to your stash just by tapping on the Pasu pit, so long as it's not a Kasi pit."`
);

// Slide 8
code = code.replace(
  `"When you have no valid moves left on your turn, the Reshuffling phase begins. We both move remaining seeds to our Stashes. Then we fill our pits with 12 seeds each. Pits that can't be filled become permanently Rubbish."`,
  `"When you have no valid moves left on your turn, the Reshuffling phase begins. We both move remaining seeds to our Stashes. Then we fill our pits with 12 seeds each. Pits that can't be filled become rubbish until they can be filled in the consequent reshuffling phases."`
);

// Remove quotes around the text in the component
code = code.replace(
  `>
                                "{slide.text}"
                            </p>`,
  `>
                                {slide.text}
                            </p>`
);

fs.writeFileSync('src/components/Cutscene.tsx', code);
