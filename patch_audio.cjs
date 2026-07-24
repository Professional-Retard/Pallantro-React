const fs = require('fs');
let code = fs.readFileSync('src/engine/audio.ts', 'utf8');

const replacement = `let audioCtx: AudioContext | null = null;
let muted = false;

export const initAudio = () => {
    if (!audioCtx) audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
}

export const toggleMute = () => {
    muted = !muted;
    return muted;
}

export const isMuted = () => muted;

export const playClack = (pitchStep: number = 0) => {
    if (!audioCtx || muted) return;`;

code = code.replace(`let audioCtx: AudioContext | null = null;

export const initAudio = () => {
    if (!audioCtx) audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
}

export const playClack = (pitchStep: number = 0) => {
    if (!audioCtx) return;`, replacement);

code = code.replace(/if \(\!audioCtx\) return;/g, `if (!audioCtx || muted) return;`);

fs.writeFileSync('src/engine/audio.ts', code);
