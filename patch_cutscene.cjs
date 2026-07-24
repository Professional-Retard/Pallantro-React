const fs = require('fs');
let code = fs.readFileSync('src/components/Cutscene.tsx', 'utf8');

const targetContent = `            <div className="w-full max-w-4xl flex flex-col items-center max-h-screen">
                <div className="w-full max-w-lg aspect-square mb-8 relative pixel-panel border-8 border-[#3e2723] bg-[#3e2723] rounded-sm shadow-2xl flex items-center justify-center overflow-hidden shrink-0">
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
                
                <div className="w-full relative px-12 md:px-20 shrink-0 mb-8 min-h-[160px] flex items-center">
                    <AnimatePresence mode="wait">
                        <motion.div 
                            key={currentSlide}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                            className="w-full text-center"
                        >
                            <p className="font-display text-2xl md:text-3xl lg:text-4xl leading-tight text-[#f5e6d3] drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">
                                "{slide.text}"
                            </p>
                        </motion.div>
                    </AnimatePresence>
                </div>
                
                <div className="w-full max-w-lg flex items-center justify-between mt-auto px-4 shrink-0 pb-8">
                    <button 
                        onClick={handlePrev}
                        disabled={currentSlide === 0}
                        className={\`w-14 h-14 pixel-panel flex items-center justify-center transition-transform hover:-translate-y-1 \${currentSlide === 0 ? 'opacity-50 pointer-events-none' : ''}\`}
                    >
                        <ChevronLeft className="w-8 h-8 text-[#5d4037]" />
                    </button>
                    <div className="flex gap-2">
                        {SLIDES.map((_, i) => (
                            <div key={i} className={\`w-2 h-2 rounded-full \${i === currentSlide ? 'bg-amber-400' : 'bg-white/20'}\`} />
                        ))}
                    </div>
                    <button 
                        onClick={handleNext}
                        className="w-14 h-14 pixel-panel flex items-center justify-center transition-transform hover:-translate-y-1"
                    >
                        {currentSlide === SLIDES.length - 1 ? (
                            <X className="w-8 h-8 text-[#5d4037]" />
                        ) : (
                            <ChevronRight className="w-8 h-8 text-[#5d4037]" />
                        )}
                    </button>
                </div>
            </div>`;

const replacementContent = `            <div className="w-full max-w-5xl flex flex-col items-center justify-center min-h-[100dvh] pt-12 pb-8">
                <div className="flex w-full items-center justify-center gap-4 md:gap-8 mb-6 px-4">
                    <button 
                        onClick={handlePrev}
                        disabled={currentSlide === 0}
                        className={\`hidden sm:flex w-12 h-12 md:w-16 md:h-16 shrink-0 pixel-panel items-center justify-center transition-transform hover:-translate-y-1 \${currentSlide === 0 ? 'opacity-50 pointer-events-none' : ''}\`}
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
                                "{slide.text}"
                            </p>
                        </motion.div>
                    </AnimatePresence>
                </div>
                
                {/* Mobile controls */}
                <div className="w-full max-w-sm flex sm:hidden items-center justify-between px-4 shrink-0 mb-4">
                    <button 
                        onClick={handlePrev}
                        disabled={currentSlide === 0}
                        className={\`w-12 h-12 pixel-panel flex items-center justify-center transition-transform active:scale-95 \${currentSlide === 0 ? 'opacity-50 pointer-events-none' : ''}\`}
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
                        <div key={i} className={\`w-2 h-2 rounded-full transition-colors \${i === currentSlide ? 'bg-amber-400' : 'bg-white/20'}\`} />
                    ))}
                </div>
            </div>`;

code = code.replace(targetContent, replacementContent);
fs.writeFileSync('src/components/Cutscene.tsx', code);
