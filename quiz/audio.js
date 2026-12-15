// Sound for the big screen, made live with Web Audio (no music files, nothing copyrighted):
//  - an original stadium-style loop (kick, clap, hats, bass, chord stabs) at 124 BPM
//  - countdown beeps for the last 5 seconds, a time-up horn and a reveal chime.
// Browsers only allow sound after a click, so call QuizAudio.unlock() from a button handler.
window.QuizAudio = (function () {
  var ctx = null, master = null, musicBus = null, sfxBus = null, noise = null;
  var playing = false, timer = null, nextTime = 0, step = 0;
  var BPM = 124, STEP = 60 / BPM / 4;                     // 16th notes
  // A minor – F – C – G, two bars each (root notes in Hz)
  var BASS = [110.0, 87.31, 130.81, 98.0];
  var CHORDS = [[220.0, 261.63, 329.63], [174.61, 220.0, 261.63], [261.63, 329.63, 392.0], [196.0, 246.94, 293.66]];

  function init() {
    if (ctx) return true;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = 0.9; master.connect(ctx.destination);
    musicBus = ctx.createGain(); musicBus.gain.value = 0.32; musicBus.connect(master);
    sfxBus = ctx.createGain(); sfxBus.gain.value = 0.7; sfxBus.connect(master);
    noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    var d = noise.getChannelData(0);
    for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return true;
  }
  function env(g, t, a, peak, dec) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + dec);
  }
  function osc(type, freq, t, dur, peak, bus, endFreq) {
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    if (endFreq) o.frequency.exponentialRampToValueAtTime(endFreq, t + dur);
    env(g, t, 0.005, peak, dur);
    o.connect(g); g.connect(bus || musicBus); o.start(t); o.stop(t + dur + 0.05);
  }
  function hiss(t, dur, peak, hp, bus) {
    var s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = noise; f.type = "highpass"; f.frequency.value = hp;
    env(g, t, 0.002, peak, dur);
    s.connect(f); f.connect(g); g.connect(bus || musicBus); s.start(t); s.stop(t + dur + 0.05);
  }
  function playStep(s, t) {
    var bar = Math.floor(s / 16) % 8, pos = s % 16, chord = Math.floor(bar / 2);
    if (pos % 4 === 0) osc("sine", 150, t, 0.28, 0.9, musicBus, 45);                 // kick
    if (pos === 4 || pos === 12) hiss(t, 0.16, 0.45, 1200);                          // clap
    if (pos % 4 === 2) hiss(t, 0.09, 0.25, 7000);                                    // open hat
    else if (pos % 2 === 1) hiss(t, 0.03, 0.12, 8000);                               // closed hat
    if (pos % 2 === 0) osc("sawtooth", BASS[chord] / 2 * (pos % 8 === 6 ? 2 : 1), t, 0.16, 0.22); // bass
    if (pos === 0 || pos === 7 || pos === 10) {                                       // chord stabs
      CHORDS[chord].forEach(function (f) { osc("square", f, t, 0.14, 0.05); });
    }
  }
  function schedule() {
    while (nextTime < ctx.currentTime + 0.12) { playStep(step++, nextTime); nextTime += STEP; }
  }
  return {
    unlock: function () { if (init() && ctx.state === "suspended") ctx.resume(); },
    music: function (on) {
      if (!init()) return;
      if (on && !playing) { playing = true; step = 0; nextTime = ctx.currentTime + 0.05; timer = setInterval(schedule, 25); }
      if (!on && playing) { playing = false; clearInterval(timer); }
    },
    isPlaying: function () { return playing; },
    duck: function (on) { if (musicBus) musicBus.gain.setTargetAtTime(on ? 0.12 : 0.32, ctx.currentTime, 0.08); },
    tick: function (n) {                     // n = 5,4,3,2,1 seconds left
      if (!init()) return; var t = ctx.currentTime;
      osc("square", n <= 3 ? 1046.5 : 880, t, 0.16, 0.35, sfxBus);
      osc("sine", n <= 3 ? 2093 : 1760, t, 0.08, 0.15, sfxBus);
    },
    timeUp: function () {
      if (!init()) return; var t = ctx.currentTime;
      osc("sawtooth", 392, t, 0.7, 0.35, sfxBus, 196);
      osc("square", 196, t, 0.7, 0.2, sfxBus, 98);
    },
    reveal: function () {
      if (!init()) return; var t = ctx.currentTime;
      [523.25, 659.25, 783.99, 1046.5].forEach(function (f, i) { osc("triangle", f, t + i * 0.09, 0.35, 0.3, sfxBus); });
    },
    whoosh: function () {                     // leaderboard rows sliding
      if (!init()) return; var t = ctx.currentTime;
      var s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
      s.buffer = noise; f.type = "bandpass"; f.Q.value = 1.2;
      f.frequency.setValueAtTime(300, t); f.frequency.exponentialRampToValueAtTime(3200, t + 0.7);
      env(g, t, 0.25, 0.35, 0.5);
      s.connect(f); f.connect(g); g.connect(sfxBus); s.start(t); s.stop(t + 0.9);
    },
    pop: function () {
      if (!init()) return; var t = ctx.currentTime;
      osc("sine", 660, t, 0.18, 0.4, sfxBus, 1320);
      hiss(t, 0.06, 0.2, 3000, sfxBus);
    },
    drumroll: function (sec) {                // snare roll that speeds up and swells, ends on a crash
      if (!init()) return; var t = ctx.currentTime, end = t + sec, gap = 0.09, vol = 0.12;
      while (t < end) { hiss(t, 0.05, vol, 1500, sfxBus); t += gap; gap = Math.max(0.035, gap * 0.97); vol = Math.min(0.5, vol * 1.035); }
      hiss(end, 1.2, 0.6, 4000, sfxBus);
      osc("sine", 110, end, 0.5, 0.6, sfxBus, 40);
    },
    fanfare: function () {
      if (!init()) return; var t = ctx.currentTime;
      var seq = [[523.25, 0, .18], [659.25, .18, .18], [783.99, .36, .18], [1046.5, .54, .9]];
      seq.forEach(function (n) {
        [1, 1.5, 2].forEach(function (m, k) { osc(k ? "square" : "sawtooth", n[0] * (k === 1 ? 0.75 : m === 2 ? 0.5 : 1), t + n[1], n[2], k ? 0.06 : 0.16, sfxBus); });
      });
      [261.63, 329.63, 392.0, 523.25].forEach(function (f) { osc("sawtooth", f, t + 0.54, 1.4, 0.07, sfxBus); });
    },
  };
})();
