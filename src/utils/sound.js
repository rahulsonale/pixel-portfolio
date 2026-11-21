let audioContext = null;

function getAudioContext() {
  if (typeof window === "undefined") return null;

  const AudioContextClass = window.AudioContext || window.webkitAudioContext;

  if (!AudioContextClass) return null;

  if (!audioContext) {
    audioContext = new AudioContextClass();
  }

  if (audioContext.state === "suspended") {
    audioContext.resume().catch(() => {});
  }

  return audioContext;
}

function playTone(frequency, duration, type = "square", volume = 0.035) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();

  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);

  gain.gain.setValueAtTime(volume, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

  oscillator.connect(gain);
  gain.connect(ctx.destination);

  oscillator.start();
  oscillator.stop(ctx.currentTime + duration);
}

export function playClickSound() {
  playTone(600, 0.07);
}

export function playOpenSound() {
  playTone(440, 0.1);
  setTimeout(() => playTone(660, 0.12), 100);
}

export function playCloseSound() {
  playTone(660, 0.08);
  setTimeout(() => playTone(330, 0.12), 80);
}

export function playDropSound() {
  playTone(240, 0.08, "triangle");
}

export function playBootSound() {
  playTone(330, 0.12);
  setTimeout(() => playTone(440, 0.12), 130);
  setTimeout(() => playTone(660, 0.2), 260);
}
