import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, BarChart2 } from 'lucide-react';
import { getStats, GameStats } from '../engine/stats';

export const StatsModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
    const [stats, setStats] = useState<GameStats | null>(null);

    useEffect(() => {
        if (isOpen) {
            setStats(getStats());
        }
    }, [isOpen]);

    if (!isOpen || !stats) return null;

    const formatHours = (seconds: number) => {
        return (seconds / 3600).toFixed(1);
    };

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
                onClick={onClose}
            >
                <motion.div
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.95, opacity: 0 }}
                    className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto pixel-panel p-6 sm:p-8 flex flex-col gap-8 shadow-2xl"
                    onClick={(e) => e.stopPropagation()}
                >
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 text-[#8d6e63] hover:text-[#271410] transition-colors"
                    >
                        <X className="w-8 h-8" />
                    </button>

                    <div className="flex items-center gap-4 border-b-4 border-[#8d6e63]/30 pb-4">
                        <BarChart2 className="w-8 h-8 text-[#271410]" />
                        <h2 className="text-4xl sm:text-5xl font-display font-bold text-[#271410] uppercase">
                            Player Stats
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono">
                        {/* Pallantro Stats */}
                        <div className="pixel-panel-dark p-4 flex flex-col gap-4">
                            <h3 className="text-xl text-amber-500 font-bold uppercase border-b border-white/10 pb-2">Pallantro</h3>
                            <div className="flex flex-col gap-2 text-sm text-[#d7ccc8]">
                                <div className="flex justify-between">
                                    <span>Hours Played:</span>
                                    <span className="text-white font-bold">{formatHours(stats.timePlayed.pallantro)}h</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Wins:</span>
                                    <span className="text-white font-bold">{stats.wins.pallantro}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Max Ante:</span>
                                    <span className="text-amber-400 font-bold">{stats.pallantroMaxAnte}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>High Score:</span>
                                    <span className="text-amber-400 font-bold">{stats.pallantroHighestScore.toLocaleString()}</span>
                                </div>
                            </div>
                        </div>

                        {/* Classic Stats */}
                        <div className="pixel-panel-dark p-4 flex flex-col gap-4">
                            <h3 className="text-xl text-blue-400 font-bold uppercase border-b border-white/10 pb-2">Classic</h3>
                            <div className="flex flex-col gap-2 text-sm text-[#d7ccc8]">
                                <div className="flex justify-between">
                                    <span>Hours Played:</span>
                                    <span className="text-white font-bold">{formatHours(stats.timePlayed.classic)}h</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Wins:</span>
                                    <span className="text-white font-bold">{stats.wins.classic}</span>
                                </div>
                            </div>
                        </div>

                        {/* 1v1 Stats */}
                        <div className="pixel-panel-dark p-4 flex flex-col gap-4">
                            <h3 className="text-xl text-green-400 font-bold uppercase border-b border-white/10 pb-2">1 v 1</h3>
                            <div className="flex flex-col gap-2 text-sm text-[#d7ccc8]">
                                <div className="flex justify-between">
                                    <span>Hours Played:</span>
                                    <span className="text-white font-bold">{formatHours(stats.timePlayed['1v1'])}h</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Matches Won:</span>
                                    <span className="text-white font-bold">{stats.wins['1v1']}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};
