/* EMBERDECK sound: fully synthesized WebAudio — card snaps, hits, coins and
   a slow ambient forge drone. No audio files, nothing loaded. */
"use strict";

const Sound = {
  ctx: null, muted: false, musicTimer: null,
  ensure() {
    if (!this.ctx) {
      try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { /* no audio */ }
    }
    if (this.ctx && this.ctx.state === "suspended") this.ctx.resume();
    return this.ctx;
  },
  tone(freq, dur, type, gain, slideTo) {
    const ctx = this.ensure(); if (!ctx || this.muted) return;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type || "sine"; o.frequency.setValueAtTime(freq, ctx.currentTime);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, ctx.currentTime + dur);
    g.gain.setValueAtTime(gain || 0.12, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
    o.connect(g).connect(ctx.destination); o.start(); o.stop(ctx.currentTime + dur);
  },
  noise(dur, gain, freq) {
    const ctx = this.ensure(); if (!ctx || this.muted) return;
    const len = Math.floor(ctx.sampleRate * dur);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ctx.createBufferSource(); src.buffer = buf;
    const f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = freq || 900;
    const g = ctx.createGain(); g.gain.value = gain || 0.15;
    src.connect(f).connect(g).connect(ctx.destination); src.start();
  },
  card()  { this.noise(0.09, 0.10, 2400); this.tone(620, 0.08, "triangle", 0.05, 880); },
  hit()   { this.noise(0.16, 0.22, 700); this.tone(150, 0.18, "square", 0.10, 60); },
  hurt()  { this.tone(220, 0.22, "sawtooth", 0.10, 90); this.noise(0.14, 0.14, 600); },
  block() { this.tone(340, 0.14, "triangle", 0.12, 520); this.noise(0.07, 0.06, 3000); },
  coin()  { this.tone(1180, 0.09, "square", 0.05); setTimeout(() => this.tone(1560, 0.14, "square", 0.05), 70); },
  burn()  { this.noise(0.3, 0.10, 1400); this.tone(90, 0.3, "sawtooth", 0.05, 55); },
  win()   { [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => this.tone(f, 0.34, "triangle", 0.12), i * 130)); },
  lose()  { [392, 330, 262, 196].forEach((f, i) => setTimeout(() => this.tone(f, 0.4, "triangle", 0.12), i * 170)); },
  bell()  { this.tone(660, 0.9, "sine", 0.14); this.tone(990, 0.7, "sine", 0.06); this.tone(1320, 0.5, "sine", 0.04); },
  startMusic() {
    if (this.musicTimer) return;
    const scale = [110, 130.8, 146.8, 164.8, 196, 220];
    let step = 0;
    const tick = () => {
      if (!this.muted && this.ctx) {
        const f = scale[step % scale.length];
        this.tone(f, 2.6, "sine", 0.035);
        this.tone(f * 2, 1.8, "triangle", 0.012);
        if (step % 4 === 0) this.noise(1.4, 0.012, 420);
      }
      step++;
    };
    tick();
    this.musicTimer = setInterval(tick, 2400);
  },
};
