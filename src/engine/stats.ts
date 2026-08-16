export interface GameStats {
    timePlayed: {
        pallantro: number;
        classic: number;
        '1v1': number;
    };
    wins: {
        pallantro: number;
        classic: number;
        '1v1': number;
    };
    pallantroHighestScore: number;
    pallantroMaxAnte: number;
}

const DEFAULT_STATS: GameStats = {
    timePlayed: { pallantro: 0, classic: 0, '1v1': 0 },
    wins: { pallantro: 0, classic: 0, '1v1': 0 },
    pallantroHighestScore: 0,
    pallantroMaxAnte: 0,
};

export const getStats = (): GameStats => {
    try {
        const stored = localStorage.getItem('pallantro_stats');
        if (stored) {
            const parsed = JSON.parse(stored);
            return {
                timePlayed: { ...DEFAULT_STATS.timePlayed, ...parsed.timePlayed },
                wins: { ...DEFAULT_STATS.wins, ...parsed.wins },
                pallantroHighestScore: parsed.pallantroHighestScore || 0,
                pallantroMaxAnte: parsed.pallantroMaxAnte || 0,
            };
        }
    } catch (e) {}
    return DEFAULT_STATS;
};

export const saveStats = (stats: GameStats) => {
    try {
        localStorage.setItem('pallantro_stats', JSON.stringify(stats));
    } catch (e) {}
};

export const incrementTimePlayed = (mode: 'pallantro' | 'classic' | '1v1', seconds: number) => {
    const stats = getStats();
    stats.timePlayed[mode] = (stats.timePlayed[mode] || 0) + seconds;
    saveStats(stats);
};

export const recordWin = (mode: 'pallantro' | 'classic' | '1v1') => {
    const stats = getStats();
    stats.wins[mode] = (stats.wins[mode] || 0) + 1;
    saveStats(stats);
};

export const updatePallantroStats = (score: number, ante: number) => {
    const stats = getStats();
    if (score > stats.pallantroHighestScore) {
        stats.pallantroHighestScore = score;
    }
    if (ante > stats.pallantroMaxAnte) {
        stats.pallantroMaxAnte = ante;
    }
    saveStats(stats);
};
