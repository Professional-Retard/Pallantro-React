import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Heart, Copy, Check } from 'lucide-react';

export const SupportModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
    const [copied, setCopied] = useState(false);

    if (!isOpen) return null;

    const handleCopy = () => {
        navigator.clipboard.writeText('noinnermeaninginthis@gmail.com');
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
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
                    className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto pixel-panel p-6 sm:p-8 flex flex-col gap-6 shadow-2xl"
                    onClick={(e) => e.stopPropagation()}
                >
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 text-[#8d6e63] hover:text-[#271410] transition-colors"
                    >
                        <X className="w-8 h-8" />
                    </button>

                    <div className="flex items-center gap-4 border-b-4 border-[#8d6e63]/30 pb-4">
                        <Heart className="w-8 h-8 text-rose-500 fill-rose-500" />
                        <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#271410] uppercase">
                            Support
                        </h2>
                    </div>

                    <div className="flex flex-col items-center gap-6 font-mono text-center">
                        {/* QR Code */}
                        <div className="bg-white p-2 rounded-xl shadow-inner border-4 border-[#8d6e63]/30">
                            <img 
                                src="/qr-code.png" 
                                alt="Buy Me a Coffee QR Code" 
                                className="w-48 h-48 object-contain rounded-lg"
                                onError={(e) => {
                                    // Fallback if QR code is missing/empty
                                    (e.target as HTMLImageElement).src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="150" height="150" viewBox="0 0 24 24" fill="none" stroke="%23cbd5e1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>';
                                }}
                            />
                        </div>

                        {/* Buy Me a Coffee Button */}
                        <a 
                            href="https://buymeacoffee.com/pallantro" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="transition-transform hover:-translate-y-1 active:translate-y-0"
                        >
                            <img 
                                src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" 
                                alt="Buy Me A Coffee" 
                                className="h-14" 
                            />
                        </a>

                        {/* Description Text */}
                        <div className="bg-[#5d4037]/10 p-4 rounded-lg border border-[#8d6e63]/30 text-[#4e342e] text-sm sm:text-base leading-relaxed text-left">
                            <p className="mb-4">
                                Your support would be greatly valued. Although this passion project is my brainchild, I have used a good amount of GenAI to help me make this. I will therefore donate a good share of the proceeds to freshwater conservation projects.
                            </p>
                            <p>
                                Additionally, you may ask queries or send your feedback to my email:
                            </p>
                        </div>

                        {/* Email Copy Box */}
                        <div className="flex items-center gap-2 bg-[#5d4037] text-[#f5e6d3] px-4 py-3 rounded-lg shadow-inner w-full max-w-md justify-between border-2 border-[#271410]">
                            <span className="font-bold text-xs sm:text-sm truncate">
                                noinnermeaninginthis@gmail.com
                            </span>
                            <button 
                                onClick={handleCopy}
                                className="flex items-center justify-center p-2 bg-[#8b5a2b] hover:bg-[#a06e3d] text-white rounded transition-colors border border-[#271410]"
                                title="Copy email"
                            >
                                {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                            </button>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};
