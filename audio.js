// Procedural Web Audio API Sound Engine (zero external audio files needed)
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.noiseBuffer = null;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this._createNoiseBuffer();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  _createNoiseBuffer() {
    const sampleRate = this.ctx.sampleRate;
    const length = sampleRate * 1.0;
    const buffer = this.ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    this.noiseBuffer = buffer;
  }

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }

  _noise(duration, filterFreq, filterType = 'bandpass', gainVal = 0.25, delay = 0) {
    if (this.muted || !this.ctx || !this.noiseBuffer) return;
    const now = this.ctx.currentTime + delay;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.setValueAtTime(filterFreq, now);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(gainVal, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    src.start(now);
    src.stop(now + duration);
  }

  _tone(type, startFreq, endFreq, duration, gainVal = 0.2, delay = 0) {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(startFreq, now);
    if (endFreq !== startFreq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
    }

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(gainVal, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  playShot(weaponId) {
    this.init();
    if (this.muted || !this.ctx) return;

    switch (weaponId) {
      case 'pistol':
        this._noise(0.08, 1600, 'bandpass', 0.22);
        this._tone('triangle', 320, 75, 0.07, 0.18);
        break;
      case 'shotgun':
        this._noise(0.24, 650, 'lowpass', 0.42);
        this._tone('sawtooth', 160, 38, 0.18, 0.28);
        break;
      case 'smg':
        this._noise(0.055, 2200, 'bandpass', 0.16);
        this._tone('square', 420, 110, 0.045, 0.1);
        break;
      case 'rifle':
        this._noise(0.11, 1300, 'bandpass', 0.28);
        this._tone('sawtooth', 260, 62, 0.095, 0.2);
        break;
      case 'launcher':
        this._noise(0.2, 420, 'lowpass', 0.3);
        this._tone('sine', 210, 55, 0.22, 0.26);
        break;
      case 'barrett':
        this._noise(0.36, 520, 'lowpass', 0.55);
        this._noise(0.16, 1850, 'bandpass', 0.32);
        this._tone('sawtooth', 140, 28, 0.32, 0.35);
        this._tone('triangle', 680, 420, 0.05, 0.1, 0.22);
        break;
      case 'knife':
        this._noise(0.1, 2400, 'highpass', 0.18);
        this._tone('triangle', 620, 240, 0.08, 0.12);
        break;
      case 'minigun':
        this._noise(0.05, 1900, 'bandpass', 0.18);
        this._tone('sawtooth', 310, 92, 0.045, 0.13);
        break;
      case 'turret':
        this._noise(0.045, 2800, 'highpass', 0.08);
        this._tone('square', 580, 220, 0.04, 0.05);
        break;
      default:
        this._noise(0.08, 1500, 'bandpass', 0.2);
    }
  }

  playExplosion() {
    this.init();
    if (this.muted || !this.ctx) return;
    this._noise(0.55, 280, 'lowpass', 0.55);
    this._tone('sine', 120, 24, 0.48, 0.45);
    this._tone('sawtooth', 75, 22, 0.35, 0.22);
  }

  playReload() {
    this.init();
    if (this.muted || !this.ctx) return;
    this._tone('square', 480, 620, 0.05, 0.08, 0);
    this._tone('square', 680, 920, 0.06, 0.09, 0.11);
  }

  playEmpty() {
    this.init();
    if (this.muted || !this.ctx) return;
    this._tone('square', 220, 160, 0.035, 0.08);
  }

  playHit() {
    if (this.muted || !this.ctx) return;
    this._tone('triangle', 260, 110, 0.045, 0.07);
  }

  playHeadshot() {
    if (this.muted || !this.ctx) return;
    this._tone('sine', 1150, 1650, 0.07, 0.16, 0);
    this._tone('triangle', 880, 1320, 0.09, 0.12, 0.03);
  }

  playJump() {
    this.init();
    if (this.muted || !this.ctx) return;
    this._tone('sine', 140, 260, 0.1, 0.08);
  }

  playFlashlight() {
    this.init();
    if (this.muted || !this.ctx) return;
    this._tone('square', 920, 620, 0.03, 0.07);
  }

  playZombieDie() {
    if (this.muted || !this.ctx) return;
    this._noise(0.12, 500, 'bandpass', 0.12);
    this._tone('sawtooth', 145, 52, 0.14, 0.08);
  }

  playPlayerHurt() {
    this.init();
    if (this.muted || !this.ctx) return;
    this._tone('sawtooth', 190, 60, 0.18, 0.22);
    this._noise(0.14, 420, 'lowpass', 0.2);
  }

  playDash() {
    this.init();
    if (this.muted || !this.ctx) return;
    this._noise(0.13, 1200, 'highpass', 0.12);
    this._tone('sine', 300, 140, 0.1, 0.08);
  }

  playPickup() {
    this.init();
    if (this.muted || !this.ctx) return;
    this._tone('sine', 520, 780, 0.09, 0.13, 0);
    this._tone('sine', 780, 1080, 0.12, 0.13, 0.07);
  }

  playBuy() {
    this.init();
    if (this.muted || !this.ctx) return;
    this._tone('triangle', 440, 660, 0.08, 0.14, 0);
    this._tone('triangle', 660, 880, 0.12, 0.14, 0.07);
  }

  playWaveStart() {
    this.init();
    if (this.muted || !this.ctx) return;
    this._tone('sawtooth', 160, 155, 0.35, 0.15, 0);
    this._tone('sawtooth', 240, 232, 0.42, 0.15, 0.22);
  }

  playGameOver() {
    this.init();
    if (this.muted || !this.ctx) return;
    this._tone('sawtooth', 260, 180, 0.25, 0.18, 0);
    this._tone('sawtooth', 180, 120, 0.28, 0.18, 0.22);
    this._tone('sawtooth', 120, 55, 0.55, 0.22, 0.45);
  }

  playPortal() {
    this.init();
    if (this.muted || !this.ctx) return;
    this._tone('sine', 220, 880, 0.45, 0.2, 0);
    this._tone('triangle', 330, 1320, 0.45, 0.14, 0.06);
    this._noise(0.4, 1400, 'bandpass', 0.18, 0);
  }

  playBossRoar() {
    this.init();
    if (this.muted || !this.ctx) return;
    this._tone('sawtooth', 110, 48, 0.65, 0.28, 0);
    this._tone('square', 85, 38, 0.6, 0.16, 0.05);
    this._noise(0.55, 380, 'lowpass', 0.25, 0);
  }

  playBossSlam() {
    this.init();
    if (this.muted || !this.ctx) return;
    this._noise(0.5, 220, 'lowpass', 0.5, 0);
    this._tone('sine', 140, 28, 0.45, 0.4, 0);
  }

  playPageFlip() {
    this.init();
    if (this.muted || !this.ctx) return;
    this._noise(0.16, 2600, 'bandpass', 0.16, 0);
    this._tone('triangle', 320, 520, 0.08, 0.06, 0.02);
  }

  playVictory() {
    this.init();
    if (this.muted || !this.ctx) return;
    this._tone('triangle', 392, 392, 0.18, 0.16, 0);
    this._tone('triangle', 494, 494, 0.18, 0.16, 0.14);
    this._tone('triangle', 587, 587, 0.2, 0.18, 0.28);
    this._tone('triangle', 784, 784, 0.55, 0.22, 0.42);
  }

  playClimbGrab(step = 1) {
    this.init();
    if (this.muted || !this.ctx) return;
    const base = 360 + step * 110;
    this._noise(0.07, 1100, 'bandpass', 0.14);
    this._tone('triangle', base, base * 1.35, 0.09, 0.16, 0);
  }

  playClimbFail() {
    this.init();
    if (this.muted || !this.ctx) return;
    this._tone('sawtooth', 190, 85, 0.18, 0.18, 0);
  }

  playOverheat() {
    this.init();
    if (this.muted || !this.ctx) return;
    this._noise(0.55, 2800, 'highpass', 0.28, 0);
    this._tone('sawtooth', 480, 120, 0.25, 0.14, 0);
  }

  playBandage() {
    this.init();
    if (this.muted || !this.ctx) return;
    this._noise(0.14, 1500, 'bandpass', 0.12, 0);
    this._tone('sine', 440, 660, 0.14, 0.14, 0.02);
    this._tone('triangle', 660, 880, 0.18, 0.12, 0.11);
  }
}

window.soundEngine = new SoundEngine();
