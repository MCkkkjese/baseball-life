// Lightweight Web Audio API baseball game sound effects (zero external assets)

class GameSoundEngine {
  private ctx: AudioContext | null = null;
  public muted = false;

  private getContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'triangle',
    startOffset = 0,
    gainPeak = 0.14
  ) {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  /** Home run bat crack + bright stadium organ fanfare */
  playHomeRun() {
    this.playTone(523.25, 0.12, 'triangle', 0, 0.14);    // C5
    this.playTone(659.25, 0.12, 'triangle', 0.09, 0.14); // E5
    this.playTone(783.99, 0.14, 'triangle', 0.18, 0.15); // G5
    this.playTone(1046.5, 0.28, 'sine', 0.28, 0.16);     // C6
  }

  /** Strikeout low descending buzz */
  playStrikeOut() {
    this.playTone(220, 0.15, 'sawtooth', 0, 0.09);
    this.playTone(155.56, 0.28, 'sawtooth', 0.13, 0.09);
  }

  /** Stage up fanfare */
  playStageUp() {
    this.playTone(392.0, 0.1, 'triangle', 0, 0.12);     // G4
    this.playTone(523.25, 0.1, 'triangle', 0.1, 0.12);  // C5
    this.playTone(659.25, 0.1, 'triangle', 0.2, 0.13);  // E5
    this.playTone(783.99, 0.25, 'triangle', 0.3, 0.15); // G5
  }

  /** Subtle year-turn click */
  playYearTurn() {
    this.playTone(587.33, 0.08, 'sine', 0, 0.08);
  }
}

export const gameSound = new GameSoundEngine();
