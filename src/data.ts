import { Ante, Talisman } from './types';

export const TALISMANS: Talisman[] = [
  { id: 't_aayar', name: 'Cowherd (ஆயர்)', tier: 'common', description: '+2 Mult when tapping a Pasu.', cost: 10 },
  { id: 't_kalasam', name: 'Kumbh (கலசம்)', tier: 'common', description: '+100 Chips on initial Sow from odd-numbered pit.', cost: 10 },
  { id: 't_thief', name: 'Thief (கள்ளன்)', tier: 'uncommon', description: 'Capturing seeds from the Grandpa side gives +300 chips per seed.', cost: 15 },
  { id: 't_saaral', name: 'Drizzle (சாரல்)', tier: 'uncommon', description: 'Top row drops grant +30 Chips instead of +10.', cost: 15 },
  { id: 't_kuberan', name: 'Kuberan (குபேரன்)', tier: 'rare', description: 'Personal stash contributes x4 to score after each turn.', cost: 25 },
  { id: 't_kasi_greed', name: 'Kasi (காசி)', tier: 'rare', description: 'x5 Mult when claiming Kasi. Grandpa steals 10% of stash if they claim it.', cost: 25 },
  { id: 't_mystery', name: '?', tier: 'mystery', description: 'Grants +5 to +15 extra Mult on each initial sow.', cost: 20 }
];

export const ANTES: Ante[] = [
  { ante: 1, blinds: [{ name: 'Small Blind', target: 500, reward: 5 }, { name: 'Big Blind', target: 1500, reward: 7 }, { name: 'Boss Blind', target: 3000, reward: 10, isBoss: true }] },
  { ante: 2, blinds: [{ name: 'Small Blind', target: 4000, reward: 6 }, { name: 'Big Blind', target: 8000, reward: 8 }, { name: 'Boss Blind', target: 15000, reward: 12, isBoss: true }] },
  { ante: 3, blinds: [{ name: 'Small Blind', target: 20000, reward: 7 }, { name: 'Big Blind', target: 40000, reward: 9 }, { name: 'Boss Blind', target: 70000, reward: 15, isBoss: true }] },
  { ante: 4, blinds: [{ name: 'Small Blind', target: 100000, reward: 8 }, { name: 'Big Blind', target: 180000, reward: 10 }, { name: 'Boss Blind', target: 350000, reward: 18, isBoss: true }] },
  { ante: 5, blinds: [{ name: 'Small Blind', target: 500000, reward: 10 }, { name: 'Big Blind', target: 800000, reward: 12 }, { name: 'Boss Blind', target: 1500000, reward: 20, isBoss: true }] },
  { ante: 6, blinds: [{ name: 'Small Blind', target: 2000000, reward: 15 }, { name: 'Big Blind', target: 4000000, reward: 20 }, { name: 'Boss Blind', target: 8000000, reward: 30, isBoss: true }] },
  { ante: 7, blinds: [{ name: 'Small Blind', target: 15000000, reward: 20 }, { name: 'Big Blind', target: 30000000, reward: 25 }, { name: 'Boss Blind', target: 60000000, reward: 40, isBoss: true }] },
  { ante: 8, blinds: [{ name: 'Small Blind', target: 100000000, reward: 30 }, { name: 'Big Blind', target: 250000000, reward: 40 }, { name: 'Boss Blind', target: 800000000, reward: 50, isBoss: true }] }
];
