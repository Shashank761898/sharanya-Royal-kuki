/* ==========================================================================
   TO MY FOREVER FAVOURITE AKKA ❤️
   Interactive Surprise Engine for Sharanya Royal Bojja
   ========================================================================== */

(() => {
  "use strict";

  // ------------------------------------------------------------------------
  // COMPLETE HANDWRITTEN LETTER (exact message from Shashank to Akka)
  // ------------------------------------------------------------------------
  const LETTER_TEXT = `Happy Birthday Akkiiiii ❤️🥹🧿

Nijam cheppalante, ninnu naa life lo kalavadam naaku dorikina beautiful blessings lo okati. Starting lo manam ela parichayam ayyamo teliyadhu, but eppudu nuvvu naa life lo oka special place occupy chesthav ani assalu expect cheyyaledhu.

Mana madhya enno conversations, silly fights, teasing, misunderstandings, arguments, happiness… ila enno memories unnayi. Konni times manam godava paddam, okariki okaram kopam techukunnam, but anni jarigina mana bond matram naaku chala precious. ❤️

Nuvvu nannu thammudila accept chesukovadam, naaku Rakhi kattadam, nannu care cheyadam, nenu edaina mistake chesina understand cheskodaniki try cheyadam… ivanni naaku just small things kaadhu akka. I will always cherish these moments.

Nuvvu eppudu happy ga undali, nee face lo smile eppudu undali ani korukuntanu. Life lo enni problems vachina, enni situations change ayina, nuvvu strong ga undali. Nee dreams anni nijam avvali. Nuvvu deserve chese happiness, success, love anni neeku dorakali.

Sometimes nenu childish ga behave chesthanu, overthink chesthanu, unnecessary ga irritate chesthanu, konni sarlu ninnu hurt kuda chesi undachu. But believe me, eppudu intentional ga ninnu hurt cheyyalani anukoledu. Sorry for all those moments akka. 🥺

One thing I want you to remember forever… Life lo situations ela unna, people ela change ayina, nee thammudiga nenu eppudu nee pakkana undali ani korukuntanu. Nuvvu happy ga unna, sad ga unna, success lo unna, difficult situation lo unna… whenever you need someone, you can count on me.

Blood relation kakapoyina, konni relationships heart ki chala close avuthayi. Naa life lo alanti relationship nuvvu. You're not just my Akka, you're one of the most precious people in my life. ❤️

And finally, naaku birthday ki nuvvu happy ga undatam kanna vere special gift em avasaram ledhu.

Happy Birthday once again, my beautiful Akki, my forever favourite sister! 🥹❤️🧿

Stay happy, stay healthy, keep smiling and never change the beautiful person you are.

Love you so much Akkiiiii! ❤️🫂`;

  // Use Intl.Segmenter when supported so multi-codepoint emojis (like ❤️) never split mid-typing
  function segmentGraphemes(text) {
    if (typeof Intl !== "undefined" && Intl.Segmenter) {
      const seg = new Intl.Segmenter("en", { granularity: "grapheme" });
      return Array.from(seg.segment(text), (s) => s.segment);
    }
    return Array.from(text);
  }

  const LETTER_CHARS = segmentGraphemes(LETTER_TEXT);

  // ------------------------------------------------------------------------
  // DOM ELEMENTS
  // ------------------------------------------------------------------------
  const body = document.body;
  const preloader = document.getElementById("preloader");
  const chapterNav = document.getElementById("chapterNav");
  const scrollProgressBar = document.getElementById("scrollProgressBar");
  const toastEl = document.getElementById("toast");

  // Opening elements
  const giftBoxBtn = document.getElementById("giftBoxBtn");
  const openSurpriseBtn = document.getElementById("openSurpriseBtn");

  // Music elements
  const bgMusic = document.getElementById("bgMusic");
  const musicPlayer = document.getElementById("musicPlayer");
  const musicToggleBtn = document.getElementById("musicToggleBtn");
  const mpStatus = document.getElementById("mpStatus");
  const muteBtn = document.getElementById("muteBtn");
  const volumeSlider = document.getElementById("volumeSlider");
  const celebrationMusicBtn = document.getElementById("celebrationMusicBtn");
  const celebrationMusicLabel = document.getElementById("celebrationMusicLabel");

  // Cake elements
  const candles = Array.from(document.querySelectorAll(".candle"));
  const blowCandlesBtn = document.getElementById("blowCandlesBtn");
  const wishMessage = document.getElementById("wishMessage");

  // Birthday countdown elements (Target: January 6, 2027)
  const openingReminderText = document.getElementById("openingReminderText");
  const celebrationKicker = document.getElementById("celebrationKicker");
  const celebrationTagline = document.getElementById("celebrationTagline");
  const countdownCard = document.getElementById("birthdayCountdown");
  const countdownEyebrow = document.getElementById("countdownEyebrow");
  const countdownMessage = document.getElementById("countdownMessage");
  const cdDays = document.getElementById("cdDays");
  const cdHours = document.getElementById("cdHours");
  const cdMinutes = document.getElementById("cdMinutes");
  const cdSeconds = document.getElementById("cdSeconds");

  // Gallery / Lightbox elements
  const memoryCards = Array.from(document.querySelectorAll(".memory-card"));
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lbImg");
  const lbCaption = document.getElementById("lbCaption");
  const lbDate = document.getElementById("lbDate");
  const lbCounter = document.getElementById("lbCounter");
  const lbClose = document.getElementById("lbClose");
  const lbPrev = document.getElementById("lbPrev");
  const lbNext = document.getElementById("lbNext");

  // Letter elements
  const letterTyped = document.getElementById("letterTyped");
  const letterCursor = document.getElementById("letterCursor");
  const letterSignature = document.getElementById("letterSignature");
  const letterToggleBtn = document.getElementById("letterToggleBtn");
  const letterInstantBtn = document.getElementById("letterInstantBtn");
  const letterReplayBtn = document.getElementById("letterReplayBtn");

  // Finale elements
  const heartShowerBtn = document.getElementById("heartShowerBtn");
  const replaySurpriseBtn = document.getElementById("replaySurpriseBtn");

  // Canvases
  const ambientCanvas = document.getElementById("ambientCanvas");
  const burstCanvas = document.getElementById("burstCanvas");
  const petalCanvas = document.getElementById("petalCanvas");

  // State
  let surpriseOpened = false;
  let toastTimer = null;
  let allBlown = false;
  let currentPhotoIndex = 0;

  // Typing state
  let letterIndex = 0;
  let letterTimer = null;
  let letterStarted = false;
  let letterPaused = false;
  let letterDone = false;

  // ------------------------------------------------------------------------
  // HELPER: TOAST
  // ------------------------------------------------------------------------
  function showToast(msg, duration = 3000) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, duration);
  }

  // ------------------------------------------------------------------------
  // PRELOADER
  // ------------------------------------------------------------------------
  function hidePreloader() {
    if (!preloader.classList.contains("hidden")) {
      preloader.classList.add("hidden");
    }
  }

  window.addEventListener("load", () => {
    setTimeout(hidePreloader, 750);
  });
  // Safety fallback so preloader never stalls on slow connections
  setTimeout(hidePreloader, 2200);

  // ------------------------------------------------------------------------
  // MUSIC PLAYER CONTROLLER (Safe for both file:// and https://)
  // ------------------------------------------------------------------------
  bgMusic.volume = Number(volumeSlider.value);

  function updateMusicUI(isPlaying) {
    musicPlayer.classList.toggle("playing", isPlaying);
    musicToggleBtn.setAttribute("aria-pressed", String(isPlaying));
    musicToggleBtn.setAttribute("aria-label", isPlaying ? "Pause birthday song" : "Play birthday song");
    mpStatus.textContent = isPlaying ? "Playing for Akkiiiii ❤️" : "Paused • Tap to play";
    celebrationMusicBtn.classList.toggle("playing", isPlaying);
    celebrationMusicLabel.textContent = isPlaying ? "Pause Birthday Song ♫" : "Play Birthday Song ♪";
  }

  async function playMusic(fadeIn = false) {
    try {
      const targetVol = Number(volumeSlider.value) || 0.72;
      if (fadeIn && !bgMusic.muted) {
        bgMusic.volume = 0.08;
      } else {
        bgMusic.volume = targetVol;
      }
      await bgMusic.play();
      updateMusicUI(true);

      if (fadeIn && !bgMusic.muted) {
        let current = 0.08;
        const fade = setInterval(() => {
          current = Math.min(targetVol, current + 0.05);
          bgMusic.volume = current;
          if (current >= targetVol) clearInterval(fade);
        }, 120);
      }
    } catch (err) {
      updateMusicUI(false);
      mpStatus.textContent = "Tap play to start song";
    }
  }

  function pauseMusic() {
    bgMusic.pause();
    updateMusicUI(false);
  }

  function toggleMusic() {
    if (bgMusic.paused) {
      playMusic(false);
    } else {
      pauseMusic();
    }
  }

  musicToggleBtn.addEventListener("click", toggleMusic);
  celebrationMusicBtn.addEventListener("click", toggleMusic);

  volumeSlider.addEventListener("input", (e) => {
    const val = Number(e.target.value);
    bgMusic.volume = val;
    if (val === 0) {
      bgMusic.muted = true;
      musicPlayer.classList.add("muted");
    } else {
      bgMusic.muted = false;
      musicPlayer.classList.remove("muted");
    }
  });

  muteBtn.addEventListener("click", () => {
    bgMusic.muted = !bgMusic.muted;
    musicPlayer.classList.toggle("muted", bgMusic.muted);
  });

  bgMusic.addEventListener("error", () => {
    mpStatus.textContent = "Add MP3 at assets/music/birthday-song.mp3";
  });

  // ------------------------------------------------------------------------
  // CANVAS 1: AMBIENT FLOATING HEARTS, SPARKLES & BOKEH ORBS
  // ------------------------------------------------------------------------
  const ambientCtx = ambientCanvas.getContext("2d");
  let ambientW = 0;
  let ambientH = 0;
  let ambientParticles = [];

  function resizeCanvas(canvas, ctx) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const w = rect.width || window.innerWidth;
    const h = rect.height || window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { w, h };
  }

  function drawHeartPath(ctx, x, y, size) {
    ctx.save();
    ctx.translate(x, y);
    ctx.beginPath();
    const s = size;
    ctx.moveTo(0, s * 0.3);
    ctx.bezierCurveTo(s * 0.5, -s * 0.25, s * 1.15, s * 0.2, 0, s * 1.05);
    ctx.bezierCurveTo(-s * 1.15, s * 0.2, -s * 0.5, -s * 0.25, 0, s * 0.3);
    ctx.closePath();
    ctx.restore();
  }

  function initAmbient() {
    const size = resizeCanvas(ambientCanvas, ambientCtx);
    ambientW = size.w;
    ambientH = size.h;
    const count = window.innerWidth < 640 ? 28 : 48;
    const palette = [
      "rgba(244, 114, 182, 0.42)",
      "rgba(192, 132, 252, 0.42)",
      "rgba(251, 207, 232, 0.58)",
      "rgba(245, 201, 118, 0.5)",
      "rgba(255, 255, 255, 0.75)",
    ];

    ambientParticles = Array.from({ length: count }, (_, i) => {
      const types = ["heart", "sparkle", "orb"];
      const type = types[i % 3];
      return {
        type,
        x: Math.random() * ambientW,
        y: Math.random() * ambientH,
        size: type === "orb" ? 6 + Math.random() * 14 : type === "heart" ? 6 + Math.random() * 9 : 2 + Math.random() * 4,
        vy: 0.22 + Math.random() * 0.55,
        vx: (Math.random() - 0.5) * 0.32,
        phase: Math.random() * Math.PI * 2,
        color: palette[i % palette.length],
        alpha: 0.35 + Math.random() * 0.5,
      };
    });
  }

  function animateAmbient(ts) {
    ambientCtx.clearRect(0, 0, ambientW, ambientH);
    const t = ts * 0.001;

    for (const p of ambientParticles) {
      p.y -= p.vy;
      p.x += p.vx + Math.sin(t + p.phase) * 0.25;
      if (p.y < -30) {
        p.y = ambientH + 24;
        p.x = Math.random() * ambientW;
      }
      if (p.x < -30) p.x = ambientW + 24;
      if (p.x > ambientW + 30) p.x = -24;

      const twinkle = 0.65 + 0.35 * Math.sin(t * 2 + p.phase);
      ambientCtx.globalAlpha = p.alpha * twinkle;
      ambientCtx.fillStyle = p.color;

      if (p.type === "heart") {
        drawHeartPath(ambientCtx, p.x, p.y, p.size);
        ambientCtx.fill();
      } else if (p.type === "sparkle") {
        ambientCtx.save();
        ambientCtx.translate(p.x, p.y);
        ambientCtx.rotate(t * 0.7 + p.phase);
        const r = p.size;
        ambientCtx.beginPath();
        ambientCtx.moveTo(0, -r * 1.4);
        ambientCtx.lineTo(r * 0.35, -r * 0.35);
        ambientCtx.lineTo(r * 1.4, 0);
        ambientCtx.lineTo(r * 0.35, r * 0.35);
        ambientCtx.lineTo(0, r * 1.4);
        ambientCtx.lineTo(-r * 0.35, r * 0.35);
        ambientCtx.lineTo(-r * 1.4, 0);
        ambientCtx.lineTo(-r * 0.35, -r * 0.35);
        ambientCtx.closePath();
        ambientCtx.fill();
        ambientCtx.restore();
      } else {
        ambientCtx.beginPath();
        ambientCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ambientCtx.fill();
      }
    }

    ambientCtx.globalAlpha = 1;
    requestAnimationFrame(animateAmbient);
  }

  // ------------------------------------------------------------------------
  // CANVAS 2: CELEBRATION CONFETTI & GLOWING HEARTS BURST
  // ------------------------------------------------------------------------
  const burstCtx = burstCanvas.getContext("2d");
  let burstW = 0;
  let burstH = 0;
  let burstParticles = [];
  let burstRaf = null;

  function initBurstCanvas() {
    const size = resizeCanvas(burstCanvas, burstCtx);
    burstW = size.w;
    burstH = size.h;
  }

  function launchBurst(originX = burstW / 2, originY = burstH / 2, count = 85, heartsHeavy = false) {
    const colors = ["#ec4899", "#f472b6", "#c084fc", "#9333ea", "#f5c976", "#fde68a", "#ffffff", "#fb7185"];
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 3.2 + Math.random() * 10.5;
      const isHeart = heartsHeavy ? Math.random() < 0.65 : Math.random() < 0.38;
      burstParticles.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (3.5 + Math.random() * 4),
        gravity: 0.16 + Math.random() * 0.08,
        drag: 0.985,
        size: isHeart ? 7 + Math.random() * 10 : 5 + Math.random() * 7,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.22,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 1,
        decay: 0.008 + Math.random() * 0.01,
        shape: isHeart ? "heart" : Math.random() < 0.5 ? "rect" : "circle",
      });
    }
    if (!burstRaf) {
      burstRaf = requestAnimationFrame(animateBurst);
    }
  }

  function animateBurst() {
    burstCtx.clearRect(0, 0, burstW, burstH);

    for (let i = burstParticles.length - 1; i >= 0; i--) {
      const p = burstParticles[i];
      p.vx *= p.drag;
      p.vy += p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vRot;
      p.life -= p.decay;

      if (p.life <= 0 || p.y > burstH + 60) {
        burstParticles.splice(i, 1);
        continue;
      }

      burstCtx.save();
      burstCtx.globalAlpha = Math.max(0, p.life);
      burstCtx.translate(p.x, p.y);
      burstCtx.rotate(p.rot);
      burstCtx.fillStyle = p.color;

      if (p.shape === "heart") {
        drawHeartPath(burstCtx, 0, -p.size * 0.4, p.size);
        burstCtx.fill();
      } else if (p.shape === "rect") {
        burstCtx.fillRect(-p.size / 2, -p.size * 0.3, p.size, p.size * 0.6);
      } else {
        burstCtx.beginPath();
        burstCtx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
        burstCtx.fill();
      }

      burstCtx.restore();
    }

    if (burstParticles.length > 0) {
      burstRaf = requestAnimationFrame(animateBurst);
    } else {
      burstRaf = null;
      burstCtx.clearRect(0, 0, burstW, burstH);
    }
  }

  // ------------------------------------------------------------------------
  // CANVAS 3: FALLING ROSE PETALS & GLOWING HEARTS (SECTION 6 FINALE)
  // ------------------------------------------------------------------------
  const petalCtx = petalCanvas.getContext("2d");
  let petalW = 0;
  let petalH = 0;
  let petals = [];

  function initPetals() {
    const size = resizeCanvas(petalCanvas, petalCtx);
    petalW = size.w;
    petalH = size.h;
    const count = window.innerWidth < 640 ? 28 : 46;
    const colors = [
      "rgba(244, 114, 182, 0.72)",
      "rgba(251, 207, 232, 0.78)",
      "rgba(216, 180, 254, 0.62)",
      "rgba(236, 72, 153, 0.65)",
      "rgba(253, 230, 138, 0.5)",
    ];

    petals = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * petalW,
      y: Math.random() * petalH,
      size: 6 + Math.random() * 9,
      vy: 0.75 + Math.random() * 1.1,
      swayAmp: 0.6 + Math.random() * 1.2,
      swaySpeed: 0.8 + Math.random() * 1.4,
      phase: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.03,
      color: colors[i % colors.length],
      isHeart: i % 5 === 0,
    }));
  }

  function animatePetals(ts) {
    petalCtx.clearRect(0, 0, petalW, petalH);
    const t = ts * 0.001;

    for (const p of petals) {
      p.y += p.vy;
      p.x += Math.sin(t * p.swaySpeed + p.phase) * p.swayAmp;
      p.rot += p.vRot;

      if (p.y > petalH + 30) {
        p.y = -24;
        p.x = Math.random() * petalW;
      }

      petalCtx.save();
      petalCtx.translate(p.x, p.y);
      petalCtx.rotate(p.rot);
      petalCtx.fillStyle = p.color;

      if (p.isHeart) {
        drawHeartPath(petalCtx, 0, -p.size * 0.4, p.size * 0.9);
        petalCtx.fill();
      } else {
        // Rose petal shape
        petalCtx.beginPath();
        petalCtx.ellipse(0, 0, p.size, p.size * 0.56, 0.3, 0, Math.PI * 2);
        petalCtx.fill();
      }

      petalCtx.restore();
    }

    requestAnimationFrame(animatePetals);
  }

  // Initialize & start canvases
  initAmbient();
  initBurstCanvas();
  initPetals();
  requestAnimationFrame(animateAmbient);
  requestAnimationFrame(animatePetals);

  let resizeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      initAmbient();
      initBurstCanvas();
      initPetals();
    }, 180);
  });

  // ------------------------------------------------------------------------
  // BIRTHDAY COUNTDOWN TIMER (Target: January 6, 2027, 00:00:00 local time)
  // ------------------------------------------------------------------------
  const BIRTHDAY_TARGET = new Date(2027, 0, 6, 0, 0, 0, 0);
  const BIRTHDAY_DATE_LABEL = "January 6, 2027";
  let birthdayReachedCelebrated = false;
  let lastCountdownState = "upcoming";

  function pad2(num) {
    return String(Math.max(0, num)).padStart(2, "0");
  }

  function getBirthdayState(now) {
    const diffMs = BIRTHDAY_TARGET.getTime() - now.getTime();
    if (diffMs > 0) {
      const totalSeconds = Math.floor(diffMs / 1000);
      const days = Math.floor(totalSeconds / 86400);
      const hours = Math.floor((totalSeconds % 86400) / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;
      return { status: "upcoming", days, hours, minutes, seconds };
    }

    const isBirthdayDay =
      now.getFullYear() === 2027 && now.getMonth() === 0 && now.getDate() === 6;
    return {
      status: isBirthdayDay ? "today" : "past",
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  function updateBirthdayCountdown() {
    const now = new Date();
    const state = getBirthdayState(now);
    const prevState = lastCountdownState;
    lastCountdownState = state.status;

    const d = pad2(state.days);
    const h = pad2(state.hours);
    const m = pad2(state.minutes);
    const s = pad2(state.seconds);

    if (cdDays) cdDays.textContent = d;
    if (cdHours) cdHours.textContent = h;
    if (cdMinutes) cdMinutes.textContent = m;
    if (cdSeconds) cdSeconds.textContent = s;

    if (state.status === "upcoming") {
      if (countdownCard) countdownCard.classList.remove("celebrating");
      if (openingReminderText) {
        openingReminderText.textContent = `${BIRTHDAY_DATE_LABEL} • ${d}d ${h}h ${m}m ${s}s left`;
      }
      if (celebrationKicker) {
        celebrationKicker.textContent = `✦ Counting Down To ${BIRTHDAY_DATE_LABEL} ✦`;
      }
      if (celebrationTagline) {
        celebrationTagline.textContent = "Your special day is almost here, Akkiiiii! 🥹";
      }
      if (countdownEyebrow) {
        countdownEyebrow.textContent = `Counting down to ${BIRTHDAY_DATE_LABEL} ✨`;
      }
      if (countdownMessage) {
        countdownMessage.textContent = `Save the date: ${BIRTHDAY_DATE_LABEL} — Akkiiiii's special day! 🎂💜`;
      }
    } else if (state.status === "today") {
      if (countdownCard) countdownCard.classList.add("celebrating");
      if (openingReminderText) {
        openingReminderText.textContent = `Happy Birthday Akkiiiii • ${BIRTHDAY_DATE_LABEL} 🎉`;
      }
      if (celebrationKicker) {
        celebrationKicker.textContent = `✦ Today Belongs To You • ${BIRTHDAY_DATE_LABEL} ✦`;
      }
      if (celebrationTagline) {
        celebrationTagline.textContent = "Today is all about you, Akkiiiii! 🥹";
      }
      if (countdownEyebrow) {
        countdownEyebrow.textContent = `It's ${BIRTHDAY_DATE_LABEL} • Celebration Time! 🎉`;
      }
      if (countdownMessage) {
        countdownMessage.textContent = `It's ${BIRTHDAY_DATE_LABEL} — Happy Birthday Akkiiiii! Today is all about you! 🎉❤️`;
      }

      if (prevState === "upcoming" && !birthdayReachedCelebrated) {
        birthdayReachedCelebrated = true;
        if (surpriseOpened) {
          launchBurst(burstW / 2, burstH * 0.35, 110, true);
          showToast(`It's ${BIRTHDAY_DATE_LABEL} — Happy Birthday Akkiiiii! 🎂❤️`);
        }
      }
    } else {
      if (countdownCard) countdownCard.classList.add("celebrating");
      if (openingReminderText) {
        openingReminderText.textContent = `Celebrating Akkiiiii • ${BIRTHDAY_DATE_LABEL} ❤️`;
      }
      if (celebrationKicker) {
        celebrationKicker.textContent = `✦ ${BIRTHDAY_DATE_LABEL} • Forever Special ✦`;
      }
      if (celebrationTagline) {
        celebrationTagline.textContent = "Celebrating you always, Akkiiiii! 🥹";
      }
      if (countdownEyebrow) {
        countdownEyebrow.textContent = `Birthday Date • ${BIRTHDAY_DATE_LABEL} ❤️`;
      }
      if (countdownMessage) {
        countdownMessage.textContent = `Celebrating your special day — ${BIRTHDAY_DATE_LABEL}! Always wishing you endless happiness, Akkiiiii! ❤️✨`;
      }
    }
  }

  updateBirthdayCountdown();
  setInterval(updateBirthdayCountdown, 1000);

  // ------------------------------------------------------------------------
  // SECTION 1: OPEN SURPRISE GIFT BOX
  // ------------------------------------------------------------------------
  function openSurprise() {
    if (surpriseOpened) {
      document.getElementById("celebration").scrollIntoView({ behavior: "smooth" });
      return;
    }

    surpriseOpened = true;
    giftBoxBtn.classList.add("shake");

    setTimeout(() => {
      giftBoxBtn.classList.remove("shake");
      giftBoxBtn.classList.add("opened");

      const rect = giftBoxBtn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;

      launchBurst(cx, cy, 110, false);
      setTimeout(() => launchBurst(burstW * 0.25, burstH * 0.32, 55, true), 260);
      setTimeout(() => launchBurst(burstW * 0.75, burstH * 0.3, 55, true), 420);

      // Start the Telugu birthday song smoothly on user click
      playMusic(true);

      // Unlock scrolling and reveal the full multi-section website
      body.classList.remove("locked");
      body.classList.add("revealed");
      chapterNav.classList.add("visible");
      openSurpriseBtn.querySelector("span").textContent = "Scroll Down For More ❤️";

      initPetals();
      observeScrollElements();
      showToast(
        lastCountdownState === "upcoming"
          ? `Counting down to ${BIRTHDAY_DATE_LABEL}, Akkiiiii! 🎂❤️`
          : "Happy Birthday Akkiiiii! 🎂❤️"
      );

      setTimeout(() => {
        document.getElementById("celebration").scrollIntoView({ behavior: "smooth" });
      }, 900);
    }, 480);
  }

  giftBoxBtn.addEventListener("click", openSurprise);
  openSurpriseBtn.addEventListener("click", openSurprise);

  // ------------------------------------------------------------------------
  // SECTION 2: INTERACTIVE BIRTHDAY CAKE CANDLES
  // ------------------------------------------------------------------------
  function checkCandlesState() {
    const blownCount = candles.filter((c) => c.classList.contains("blown")).length;
    if (blownCount === candles.length && !allBlown) {
      allBlown = true;
      wishMessage.textContent = "May every single dream of yours come true, Akkiiiii! 🥹✨❤️";
      wishMessage.classList.add("granted");
      blowCandlesBtn.querySelector("span").textContent = "Relight Candles ✨";

      const rect = blowCandlesBtn.getBoundingClientRect();
      launchBurst(burstW / 2, Math.max(160, rect.top - 160), 95, true);
      showToast("Wish sent to the stars! 🌟");
    } else if (blownCount < candles.length) {
      allBlown = false;
    }
  }

  candles.forEach((candle) => {
    candle.addEventListener("click", () => {
      candle.classList.toggle("blown");
      if (candle.classList.contains("blown")) {
        const r = candle.getBoundingClientRect();
        launchBurst(r.left + r.width / 2, r.top, 16, true);
      }
      checkCandlesState();
    });
  });

  blowCandlesBtn.addEventListener("click", () => {
    if (!allBlown) {
      candles.forEach((c, idx) => {
        setTimeout(() => {
          c.classList.add("blown");
          checkCandlesState();
        }, idx * 140);
      });
    } else {
      allBlown = false;
      candles.forEach((c) => c.classList.remove("blown"));
      wishMessage.textContent = "Close your eyes, make your sweetest wish & blow out the candles! ✨";
      wishMessage.classList.remove("granted");
      blowCandlesBtn.querySelector("span").textContent = "Make a Wish & Blow Candles 🕯️";
    }
  });

  // ------------------------------------------------------------------------
  // SECTION 3: PHOTO GALLERY LIGHTBOX (WITH KEYBOARD & TOUCH SWIPE)
  // ------------------------------------------------------------------------
  const photosData = memoryCards.map((card) => {
    const img = card.querySelector("img");
    return {
      src: img.getAttribute("src"),
      alt: img.getAttribute("alt"),
      caption: card.dataset.caption || "",
      date: card.dataset.date || "Beautiful Memory",
    };
  });

  function renderLightbox(index) {
    currentPhotoIndex = (index + photosData.length) % photosData.length;
    const item = photosData[currentPhotoIndex];
    lbImg.src = item.src;
    lbImg.alt = item.alt;
    lbCaption.textContent = item.caption;
    lbDate.textContent = item.date;
    lbCounter.textContent = `${currentPhotoIndex + 1} / ${photosData.length}`;
  }

  function openLightbox(index) {
    renderLightbox(index);
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    lbClose.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    if (surpriseOpened) {
      document.body.style.overflow = "";
    }
  }

  memoryCards.forEach((card) => {
    card.addEventListener("click", () => {
      openLightbox(Number(card.dataset.index));
    });
  });

  lbClose.addEventListener("click", closeLightbox);
  lightbox.querySelector(".lightbox-backdrop").addEventListener("click", closeLightbox);
  lbPrev.addEventListener("click", () => renderLightbox(currentPhotoIndex - 1));
  lbNext.addEventListener("click", () => renderLightbox(currentPhotoIndex + 1));

  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") renderLightbox(currentPhotoIndex - 1);
    if (e.key === "ArrowRight") renderLightbox(currentPhotoIndex + 1);
  });

  // Touch swipe inside lightbox
  let touchStartX = 0;
  lightbox.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].screenX;
    },
    { passive: true }
  );
  lightbox.addEventListener(
    "touchend",
    (e) => {
      const diff = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(diff) > 45) {
        if (diff < 0) renderLightbox(currentPhotoIndex + 1);
        else renderLightbox(currentPhotoIndex - 1);
      }
    },
    { passive: true }
  );

  // ------------------------------------------------------------------------
  // SECTION 4: HANDWRITTEN LETTER TYPING ANIMATION
  // ------------------------------------------------------------------------
  function finishLetter() {
    clearTimeout(letterTimer);
    letterTyped.textContent = LETTER_TEXT;
    letterIndex = LETTER_CHARS.length;
    letterDone = true;
    letterPaused = false;
    letterCursor.classList.add("done");
    letterSignature.classList.add("visible");
    letterToggleBtn.textContent = "Pause";
    letterToggleBtn.disabled = true;
    letterToggleBtn.style.opacity = "0.5";
  }

  function typeNextChar() {
    if (letterPaused || letterDone) return;
    if (letterIndex >= LETTER_CHARS.length) {
      finishLetter();
      return;
    }

    const ch = LETTER_CHARS[letterIndex++];
    letterTyped.textContent += ch;

    // Gentle rhythmic delay so punctuation breathes naturally
    let delay = 22;
    if (ch === "." || ch === "!" || ch === "…") delay = 210;
    else if (ch === ",") delay = 95;
    else if (ch === "\n") delay = 140;

    letterTimer = setTimeout(typeNextChar, delay);
  }

  function resetLetterIdle() {
    clearTimeout(letterTimer);
    letterTyped.textContent = "";
    letterIndex = 0;
    letterDone = false;
    letterPaused = false;
    letterStarted = false;
    letterCursor.classList.remove("done");
    letterSignature.classList.remove("visible");
    letterToggleBtn.disabled = false;
    letterToggleBtn.style.opacity = "1";
    letterToggleBtn.textContent = "Pause";
  }

  function startLetter(reset = false) {
    if (reset) {
      resetLetterIdle();
    }
    if (letterDone) return;
    letterStarted = true;
    clearTimeout(letterTimer);
    typeNextChar();
  }

  letterToggleBtn.addEventListener("click", () => {
    if (letterDone) return;
    letterPaused = !letterPaused;
    letterToggleBtn.textContent = letterPaused ? "Resume Typing ▶" : "Pause";
    if (!letterPaused) typeNextChar();
  });

  letterInstantBtn.addEventListener("click", finishLetter);
  letterReplayBtn.addEventListener("click", () => startLetter(true));

  // ------------------------------------------------------------------------
  // SECTION 5: SPECIAL MOMENTS CARD INTERACTION
  // ------------------------------------------------------------------------
  document.querySelectorAll(".moment-card").forEach((card) => {
    card.addEventListener("click", () => {
      const r = card.getBoundingClientRect();
      launchBurst(r.left + r.width / 2, r.top + r.height / 2, 26, true);
    });
  });

  // ------------------------------------------------------------------------
  // SECTION 6: FINALE ACTIONS & REPLAY SURPRISE
  // ------------------------------------------------------------------------
  heartShowerBtn.addEventListener("click", () => {
    launchBurst(burstW * 0.25, burstH * 0.72, 48, true);
    launchBurst(burstW * 0.5, burstH * 0.58, 65, true);
    launchBurst(burstW * 0.75, burstH * 0.72, 48, true);
    showToast("Sending you a million hugs & hearts, Akkiiiii! ❤️🫂");
  });

  replaySurpriseBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(() => {
      surpriseOpened = false;
      giftBoxBtn.classList.remove("opened");
      openSurpriseBtn.querySelector("span").textContent = "Open Your Surprise 🎁";
      allBlown = false;
      candles.forEach((c) => c.classList.remove("blown"));
      wishMessage.textContent = "Close your eyes, make your sweetest wish & blow out the candles! ✨";
      wishMessage.classList.remove("granted");
      blowCandlesBtn.querySelector("span").textContent = "Make a Wish & Blow Candles 🕯️";
      resetLetterIdle();
      chapterNav.classList.remove("visible");
      body.classList.remove("revealed");
      body.classList.add("locked");
    }, 650);
  });

  // ------------------------------------------------------------------------
  // SCROLL PROGRESS, ACTIVE NAV & INTERSECTION REVEALS
  // ------------------------------------------------------------------------
  const navLinks = Array.from(chapterNav.querySelectorAll("a"));
  const trackedSections = ["celebration", "memories", "letter", "moments", "finale"].map((id) =>
    document.getElementById(id)
  );

  function updateScrollProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    scrollProgressBar.style.width = `${pct}%`;

    // Highlight active section pill
    if (!surpriseOpened) return;
    let activeId = "celebration";
    for (const sec of trackedSections) {
      if (!sec) continue;
      const rect = sec.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.42) {
        activeId = sec.id;
      }
    }
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.dataset.nav === activeId);
    });
  }

  window.addEventListener("scroll", updateScrollProgress, { passive: true });

  let revealObserver = null;
  function observeScrollElements() {
    if (revealObserver) revealObserver.disconnect();
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            // Auto-start the letter typing gently when the letter section enters view
            if (entry.target.classList.contains("letter-wrapper") && !letterStarted) {
              startLetter(true);
            }
          }
        });
      },
      { threshold: 0.16 }
    );

    document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));
  }
})();
