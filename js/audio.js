/* =========================================================
   Cosmic Explorer — Indian English Voice & Space Audio Engine
   ========================================================= */
window.CosmicAudio = (function () {
  const synth = window.speechSynthesis || null;

  // Ranked preference list for warm, natural Indian English voices
  const PREFERRED_IN_NAMES = [
    "neerja",
    "veena",
    "heera",
    "isha",
    "sangeeta",
    "kavya",
    "ananya",
    "aditi",
    "raveena",
    "lekha",
    "google english (india)",
    "google हिन्दी",
    "microsoft neerja",
    "microsoft heera",
    "prabhat",
    "rishi",
    "india"
  ];

  let allVoices = [];
  let indianVoices = [];
  let otherVoices = [];
  let selectedVoiceURI = null;
  let rate = 0.92;
  let useMp3 = true;
  let sfxEnabled = true;

  // Speech state
  let speaking = false;
  let readSessionId = 0;
  let keepAliveTimer = null;
  let mp3Player = null;
  let voicesListeners = [];

  // Web Audio API (SFX + Ambient Music)
  let audioCtx = null;
  let musicPlaying = false;
  let musicNodes = null;

  function ensureAudioCtx() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  /* -------------------------------------------------------
     Indian English Voice Discovery & Priority Ranking
     ------------------------------------------------------- */
  function isIndianVoice(v) {
    const lang = (v.lang || "").toLowerCase().replace("_", "-");
    const name = (v.name || "").toLowerCase();
    return lang === "en-in" || lang.endsWith("-in") || name.includes("india") || name.includes("neerja") || name.includes("veena") || name.includes("heera") || name.includes("rishi") || name.includes("prabhat");
  }

  function scoreIndianVoice(v) {
    const name = (v.name || "").toLowerCase();
    const lang = (v.lang || "").toLowerCase().replace("_", "-");
    let score = 0;
    if (lang === "en-in") score += 100;
    if (name.includes("online") || name.includes("natural") || name.includes("neural")) score += 45;
    for (let i = 0; i < PREFERRED_IN_NAMES.length; i++) {
      if (name.includes(PREFERRED_IN_NAMES[i])) {
        score += 60 - i * 2;
        break;
      }
    }
    if (name.includes("female")) score += 15;
    return score;
  }

  function loadVoices() {
    if (!synth) return;
    const raw = synth.getVoices() || [];
    if (!raw.length) return;

    allVoices = raw.slice();
    indianVoices = raw
      .filter(isIndianVoice)
      .sort((a, b) => scoreIndianVoice(b) - scoreIndianVoice(a));

    otherVoices = raw
      .filter((v) => !isIndianVoice(v) && (v.lang || "").toLowerCase().startsWith("en"))
      .sort((a, b) => a.name.localeCompare(b.name));

    // Preserve user choice if still present; otherwise auto-pick best Indian English voice
    const stillExists = allVoices.some((v) => v.voiceURI === selectedVoiceURI);
    if (!stillExists) {
      if (indianVoices.length > 0) {
        selectedVoiceURI = indianVoices[0].voiceURI;
      } else if (otherVoices.length > 0) {
        selectedVoiceURI = otherVoices[0].voiceURI;
      } else if (allVoices.length > 0) {
        selectedVoiceURI = allVoices[0].voiceURI;
      }
    }

    voicesListeners.forEach((fn) => fn(getVoicesInfo()));
  }

  function getSelectedVoice() {
    if (!allVoices.length) loadVoices();
    return (
      allVoices.find((v) => v.voiceURI === selectedVoiceURI) ||
      indianVoices[0] ||
      otherVoices[0] ||
      null
    );
  }

  function getVoicesInfo() {
    return {
      indianVoices,
      otherVoices,
      selectedVoice: getSelectedVoice(),
      hasIndian: indianVoices.length > 0,
      supported: !!synth
    };
  }

  function onVoicesReady(cb) {
    voicesListeners.push(cb);
    if (allVoices.length) cb(getVoicesInfo());
  }

  function init() {
    if (!synth) return;
    loadVoices();
    if (typeof synth.onvoiceschanged !== "undefined") {
      synth.onvoiceschanged = loadVoices;
    }
    // Poll briefly for browsers that hydrate voices asynchronously (Chrome/Edge/Android)
    let tries = 0;
    const poll = setInterval(() => {
      tries++;
      loadVoices();
      if (allVoices.length > 0 || tries > 15) clearInterval(poll);
    }, 300);

    // First interaction retry for Safari/iOS
    const retryOnce = () => {
      ensureAudioCtx();
      if (!allVoices.length) loadVoices();
      window.removeEventListener("pointerdown", retryOnce);
    };
    window.addEventListener("pointerdown", retryOnce, { passive: true });
  }

  /* -------------------------------------------------------
     Chrome SpeechSynthesis Keepalive Helper
     ------------------------------------------------------- */
  function startKeepAlive() {
    stopKeepAlive();
    keepAliveTimer = setInterval(() => {
      if (synth && synth.speaking && !synth.paused) {
        synth.pause();
        synth.resume();
      }
    }, 10000);
  }

  function stopKeepAlive() {
    if (keepAliveTimer) {
      clearInterval(keepAliveTimer);
      keepAliveTimer = null;
    }
  }

  /* -------------------------------------------------------
     Core Speech & Optional Studio MP3 Playback
     ------------------------------------------------------- */
  function stopSpeech() {
    readSessionId++;
    speaking = false;
    stopKeepAlive();
    if (mp3Player) {
      try {
        mp3Player.pause();
        mp3Player.currentTime = 0;
      } catch (_) {}
      mp3Player = null;
    }
    if (synth) {
      try {
        synth.cancel();
      } catch (_) {}
    }
  }

  function buildUtterance(text, opts = {}) {
    const u = new SpeechSynthesisUtterance(text);
    const voice = getSelectedVoice();
    if (voice) u.voice = voice;
    // Always enforce Indian English locale preference
    u.lang = voice && isIndianVoice(voice) ? voice.lang || "en-IN" : "en-IN";
    u.rate = typeof opts.rate === "number" ? opts.rate : rate;
    u.pitch = typeof opts.pitch === "number" ? opts.pitch : 1.03;
    u.volume = 1;
    return u;
  }

  function speakText(text, opts = {}) {
    if (!synth || !text) {
      if (opts.onEnd) opts.onEnd();
      return;
    }
    stopSpeech();
    const mySession = readSessionId;
    speaking = true;

    const u = buildUtterance(text, opts);
    u.onstart = () => {
      if (mySession !== readSessionId) return;
      startKeepAlive();
      if (opts.onStart) opts.onStart();
    };
    u.onend = () => {
      if (mySession !== readSessionId) return;
      speaking = false;
      stopKeepAlive();
      if (opts.onEnd) opts.onEnd();
    };
    u.onerror = () => {
      if (mySession !== readSessionId) return;
      speaking = false;
      stopKeepAlive();
      if (opts.onEnd) opts.onEnd();
    };

    synth.speak(u);
  }

  // Reads an array of sentences with natural storybook pauses & sentence highlighting
  function readSentences(sentences, callbacks = {}) {
    if (!synth || !sentences || !sentences.length) {
      if (callbacks.onComplete) callbacks.onComplete();
      return;
    }
    stopSpeech();
    const mySession = readSessionId;
    speaking = true;

    let idx = 0;
    function next() {
      if (mySession !== readSessionId) return;
      if (idx >= sentences.length) {
        speaking = false;
        stopKeepAlive();
        if (callbacks.onComplete) callbacks.onComplete();
        return;
      }

      const currentIdx = idx;
      const u = buildUtterance(sentences[currentIdx], { pitch: 1.03 });
      u.onstart = () => {
        if (mySession !== readSessionId) return;
        startKeepAlive();
        if (callbacks.onSentenceStart) callbacks.onSentenceStart(currentIdx);
      };
      u.onend = () => {
        if (mySession !== readSessionId) return;
        idx++;
        setTimeout(next, 260); // Gentle storybook breath between sentences
      };
      u.onerror = () => {
        if (mySession !== readSessionId) return;
        speaking = false;
        stopKeepAlive();
        if (callbacks.onComplete) callbacks.onComplete();
      };
      synth.speak(u);
    }

    next();
  }

  // Tries optional studio MP3 in audio/ch{id}.mp3 first; cleanly falls back to Indian English Web Speech
  function readChapter(chapterId, sentences, callbacks = {}) {
    stopSpeech();
    if (!useMp3) {
      readSentences(sentences, callbacks);
      return;
    }

    const mySession = readSessionId;
    const audio = new Audio(`audio/ch${chapterId}.mp3`);
    mp3Player = audio;
    speaking = true;

    let fellBack = false;
    function fallbackToTTS() {
      if (fellBack || mySession !== readSessionId) return;
      fellBack = true;
      mp3Player = null;
      readSentences(sentences, callbacks);
    }

    audio.onplaying = () => {
      if (mySession !== readSessionId) return;
      if (callbacks.onSentenceStart) callbacks.onSentenceStart(0);
    };
    audio.onended = () => {
      if (mySession !== readSessionId) return;
      speaking = false;
      mp3Player = null;
      if (callbacks.onComplete) callbacks.onComplete();
    };
    audio.onerror = fallbackToTTS;

    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(fallbackToTTS);
    }
  }

  /* -------------------------------------------------------
     Web Audio Synthesized Cosmic Sound Effects
     ------------------------------------------------------- */
  function playSfx(type) {
    if (!sfxEnabled) return;
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;

    if (type === "click" || type === "pop") {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(type === "pop" ? 420 : 580, now);
      osc.frequency.exponentialRampToValueAtTime(type === "pop" ? 780 : 340, now + 0.08);
      g.gain.setValueAtTime(0.14, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      osc.connect(g).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.09);
      return;
    }

    if (type === "swoosh") {
      const bufferSize = Math.floor(ctx.sampleRate * 0.22);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(420, now);
      filter.frequency.exponentialRampToValueAtTime(1600, now + 0.2);

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.16, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      noise.connect(filter).connect(g).connect(ctx.destination);
      noise.start(now);
      return;
    }

    if (type === "sparkle" || type === "secret") {
      const notes = type === "secret" ? [523.25, 659.25, 783.99, 1046.5, 1318.5] : [660, 880, 1174.66];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, now + i * 0.06);
        g.gain.setValueAtTime(0.13, now + i * 0.06);
        g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.06 + 0.22);
        osc.connect(g).connect(ctx.destination);
        osc.start(now + i * 0.06);
        osc.stop(now + i * 0.06 + 0.24);
      });
      return;
    }

    if (type === "boing") {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(170, now);
      osc.frequency.exponentialRampToValueAtTime(520, now + 0.18);
      osc.frequency.exponentialRampToValueAtTime(280, now + 0.36);
      g.gain.setValueAtTime(0.18, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
      osc.connect(g).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.39);
      return;
    }

    if (type === "rocket") {
      const bufferSize = Math.floor(ctx.sampleRate * 1.35);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(220, now);
      filter.frequency.exponentialRampToValueAtTime(980, now + 0.9);
      filter.frequency.exponentialRampToValueAtTime(180, now + 1.35);

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.02, now);
      g.gain.linearRampToValueAtTime(0.24, now + 0.25);
      g.gain.exponentialRampToValueAtTime(0.001, now + 1.35);
      noise.connect(filter).connect(g).connect(ctx.destination);
      noise.start(now);
      return;
    }

    if (type === "correct" || type === "fanfare") {
      const notes =
        type === "fanfare"
          ? [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5]
          : [523.25, 659.25, 783.99];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "triangle";
        const t = now + i * 0.09;
        osc.frequency.setValueAtTime(freq, t);
        g.gain.setValueAtTime(0.15, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
        osc.connect(g).connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.3);
      });
      return;
    }

    if (type === "wrong") {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.linearRampToValueAtTime(175, now + 0.22);
      g.gain.setValueAtTime(0.09, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      osc.connect(g).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.26);
    }
  }

  /* -------------------------------------------------------
     Gentle Ambient Cosmic Pad Music
     ------------------------------------------------------- */
  function toggleMusic() {
    const ctx = ensureAudioCtx();
    if (!ctx) return false;

    if (musicPlaying) {
      if (musicNodes) {
        musicNodes.master.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.4);
        const old = musicNodes;
        setTimeout(() => {
          old.oscs.forEach((o) => {
            try { o.stop(); } catch (_) {}
          });
          if (old.lfo) {
            try { old.lfo.stop(); } catch (_) {}
          }
        }, 450);
        musicNodes = null;
      }
      musicPlaying = false;
      return false;
    }

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.gain.linearRampToValueAtTime(0.055, ctx.currentTime + 1.2);

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(620, ctx.currentTime);

    // Slow dreamy shimmer LFO
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.setValueAtTime(0.14, ctx.currentTime);
    lfoGain.gain.setValueAtTime(180, ctx.currentTime);
    lfo.connect(lfoGain).connect(filter.frequency);
    lfo.start();

    // Warm cosmic Cmaj9 chord
    const freqs = [130.81, 196.0, 246.94, 293.66];
    const oscs = freqs.map((f, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx % 2 === 0 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(f, ctx.currentTime);
      osc.connect(filter);
      osc.start();
      return osc;
    });

    filter.connect(master).connect(ctx.destination);
    musicNodes = { master, oscs, lfo };
    musicPlaying = true;
    return true;
  }

  return {
    init,
    onVoicesReady,
    getVoicesInfo,
    setVoiceByURI(uri) {
      selectedVoiceURI = uri;
    },
    setRate(val) {
      rate = Math.max(0.7, Math.min(1.25, Number(val) || 0.92));
    },
    getRate() {
      return rate;
    },
    setUseMp3(flag) {
      useMp3 = !!flag;
    },
    setSfxEnabled(flag) {
      sfxEnabled = !!flag;
    },
    isSfxEnabled() {
      return sfxEnabled;
    },
    isMusicPlaying() {
      return musicPlaying;
    },
    isSpeaking() {
      return speaking;
    },
    toggleMusic,
    playSfx,
    stopSpeech,
    speakText,
    readSentences,
    readChapter
  };
})();