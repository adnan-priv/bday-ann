/* =====================================================================
   STANDALONE BIRTHDAY INTERACTIVITY
   Zero external libraries, zero npm, zero parent-folder references.
   ===================================================================== */
(function () {
  "use strict";

  const STORAGE = {
    theme: "bday_site_theme_v1",
    datePlan: "bday_site_date_plan_v1",
    reply: "bday_site_reply_v1"
  };

  const PHOTO_IDS = Object.keys(BDAY_PHOTOS);
  const PHOTO_EXTS = [".jpeg", ".jpg", ".png", ".webp"];
  let lbIndex = 0;

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2700);
  }

  function readStore(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }
  function writeStore(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (_) {
      /* ignore */
    }
  }

  /* ---------------- Personalization ---------------- */
  function applyConfig() {
    const her = (BDAY_CONFIG.herName || "").trim();
    const you = (BDAY_CONFIG.yourName || "").trim();
    const age = (BDAY_CONFIG.age || "").trim();
    const date = (BDAY_CONFIG.birthdayDate || "").trim();

    if (her) {
      document.title = `Happy Birthday, ${her}`;
      $("#curtain-name").textContent = her;
      $("#nav-brand-text").textContent = `happy birthday, ${her.toLowerCase()}`;
    }
    if (date) {
      $("#curtain-eyebrow").textContent = `birthday edition · ${date.toLowerCase()}`;
    }
    if (age) {
      $("#hero-age-sticker").textContent = `happy ${age}, love ♥`;
      $("#hero-badge").textContent = `✦ celebrating ${age} golden years of you ✦`;
    }
    if (BDAY_CONFIG.footerSign) {
      $("#footer-sign").textContent = you ? `${BDAY_CONFIG.footerSign} — ${you}` : BDAY_CONFIG.footerSign;
    }

    $("#hero-caption").textContent = BDAY_PHOTOS["bday-cover"].caption;
    $("#polaroid-gift-caption").textContent = BDAY_PHOTOS["polaroid-gift"].caption;
    $("#finale-caption").textContent = BDAY_PHOTOS["bday-finale"].caption;
  }

  /* ---------------- Photo loader (strictly inside bday/photos/) ---------------- */
  function makePlaceholder(photo) {
    const div = document.createElement("div");
    div.className = "photo-placeholder";
    div.innerHTML = `
      <span class="ph-icon" aria-hidden="true">&#10022;</span>
      <span class="ph-file">${esc(photo.file)}</span>
      <span class="ph-hint">${esc(photo.hint)}</span>
    `;
    return div;
  }

  function hydrateSlot(el, id) {
    const photo = BDAY_PHOTOS[id];
    if (!photo || !el) return;
    const base = photo.file.replace(/\.(jpg|jpeg|png|webp)$/i, "");
    const img = document.createElement("img");
    img.alt = photo.title;
    img.decoding = "async";
    if (id === "bday-cover") {
      img.loading = "eager";
      img.fetchPriority = "high";
    } else {
      img.loading = "lazy";
    }
    let idx = 0;

    img.addEventListener("error", () => {
      idx += 1;
      if (idx < PHOTO_EXTS.length) {
        img.src = base + PHOTO_EXTS[idx];
      } else {
        el.innerHTML = "";
        el.appendChild(makePlaceholder(photo));
      }
    });

    el.innerHTML = "";
    img.src = base + PHOTO_EXTS[idx];
    el.appendChild(img);
  }

  function renderPhotoBooth() {
    const gridIds = PHOTO_IDS.filter((id) => ["solo", "couple", "throwback"].includes(BDAY_PHOTOS[id].group));
    $("#photo-grid").innerHTML = gridIds.map((id) => {
      const p = BDAY_PHOTOS[id];
      return `
        <button class="photo-card" type="button" data-photo-id="${id}" data-group="${p.group}" style="--tilt:${p.tilt || "0deg"}" aria-label="View ${esc(p.title)}">
          <span class="tag-badge">${esc(p.tag)}</span>
          <div class="photo-slot ${p.aspect}" data-photo-slot="${id}"></div>
          <div class="polaroid-foot">
            <span class="handwritten">${esc(p.caption)}</span>
            <span class="gold-chip">&#10084;</span>
          </div>
        </button>
      `;
    }).join("");

    $$("[data-photo-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const f = btn.getAttribute("data-photo-filter");
        $$("[data-photo-filter]").forEach((b) => b.classList.toggle("is-active", b === btn));
        $$("#photo-grid .photo-card").forEach((card) => {
          card.classList.toggle("is-hidden", f !== "all" && card.getAttribute("data-group") !== f);
        });
      });
    });

    $$("[data-photo-slot]").forEach((el) => hydrateSlot(el, el.getAttribute("data-photo-slot")));
  }

  /* ---------------- Letters ---------------- */
  function renderLetter(sel, obj) {
    const el = $(sel);
    if (!el || !obj) return;
    let html = `<p class="letter-salutation">${esc(obj.salutation)}</p>`;
    obj.paragraphs.forEach((p, i) => {
      html += `<p${i === 0 ? ' class="drop-cap"' : ""}>${esc(p)}</p>`;
    });
    html += `<p class="letter-signoff">${esc(obj.signoff)}</p>`;
    el.innerHTML = html;
  }

  /* ---------------- Interactive Cake & Candles ---------------- */
  function setupCake() {
    const row = $("#candles-row");
    const status = $("#cake-status");
    const wishCard = $("#wish-unlocked-card");
    const blowAllBtn = $("#blow-all-btn");
    const micBtn = $("#mic-blow-btn");
    const relightBtn = $("#relight-btn");
    const CANDLE_COUNT = 5;
    let micStream = null;
    let micMonitor = null;

    $("#wish-unlocked-title").textContent = CANDLE_WISH_MESSAGE.title;
    $("#wish-unlocked-text").textContent = CANDLE_WISH_MESSAGE.text;

    function buildCandles() {
      row.innerHTML = Array.from({ length: CANDLE_COUNT }, (_, i) => `
        <button type="button" class="candle-btn" data-candle="${i}" aria-label="Blow out candle ${i + 1}">
          <span class="candle-smoke" aria-hidden="true"></span>
          <span class="candle-flame" aria-hidden="true"></span>
          <span class="candle-wick" aria-hidden="true"></span>
          <span class="candle-stick" aria-hidden="true"></span>
        </button>
      `).join("");
      wishCard.hidden = true;
      relightBtn.hidden = true;
      blowAllBtn.hidden = false;
      updateStatus();
    }

    function updateStatus() {
      const lit = $$(".candle-btn:not(.is-out)", row).length;
      if (lit === 0) {
        status.textContent = "Every candle is out — your wish is officially in the sky! ✨";
        wishCard.hidden = false;
        relightBtn.hidden = false;
        blowAllBtn.hidden = true;
        stopMic();
        confettiBurst(window.innerWidth * 0.5, window.innerHeight * 0.42, 46);
        playSparkleChord();
        showToast("Happy birthday! Wish unlocked ♥");
      } else if (lit === 1) {
        status.textContent = "Just 1 glowing candle left — make the wish extra big!";
      } else {
        status.textContent = `${lit} glowing candles left — close your eyes and think of a wish first!`;
      }
    }

    function blowCandle(btn) {
      if (!btn || btn.classList.contains("is-out")) return;
      btn.classList.add("is-out");
      playSoftPuff();
      const r = btn.getBoundingClientRect();
      confettiBurst(r.left + r.width / 2, r.top, 8);
      updateStatus();
    }

    function blowAll() {
      const lit = $$(".candle-btn:not(.is-out)", row);
      lit.forEach((btn, idx) => {
        setTimeout(() => blowCandle(btn), idx * 140);
      });
    }

    function stopMic() {
      if (micMonitor) { cancelAnimationFrame(micMonitor); micMonitor = null; }
      if (micStream) { micStream.getTracks().forEach((t) => t.stop()); micStream = null; }
      micBtn.textContent = "Use Mic to Blow";
    }

    async function toggleMicBlow() {
      if (micStream) { stopMic(); return; }
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        showToast("Mic isn't available here — tap the candles or Blow Out All!");
        return;
      }
      try {
        micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const ctx = ensureAudio();
        const src = ctx.createMediaStreamSource(micStream);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 256;
        src.connect(analyser);
        const data = new Uint8Array(analyser.frequencyBinCount);
        micBtn.textContent = "Listening… blow gently!";
        showToast("Blow gently toward your mic ♥");

        const listen = () => {
          if (!micStream) return;
          analyser.getByteFrequencyData(data);
          let sum = 0;
          for (let i = 0; i < data.length; i += 1) sum += data[i];
          const avg = sum / data.length;
          if (avg > 44) {
            const lit = $$(".candle-btn:not(.is-out)", row);
            if (lit.length > 0) blowCandle(lit[0]);
          }
          micMonitor = requestAnimationFrame(listen);
        };
        listen();
      } catch (_) {
        showToast("Mic permission declined — tap the flames instead ♥");
        stopMic();
      }
    }

    row.addEventListener("click", (e) => blowCandle(e.target.closest(".candle-btn")));
    blowAllBtn.addEventListener("click", blowAll);
    micBtn.addEventListener("click", toggleMicBlow);
    relightBtn.addEventListener("click", buildCandles);
    buildCandles();
  }

  /* ---------------- 12 Poppable Balloons ---------------- */
  function setupBalloons() {
    const grid = $("#balloons-grid");
    const countLabel = $("#balloon-count-label");
    const bannerTag = $("#banner-tag");
    const bannerText = $("#banner-text");
    let poppedCount = 0;

    function render() {
      poppedCount = 0;
      grid.innerHTML = BALLOON_REASONS.map((b, i) => `
        <button type="button" class="balloon-btn" data-bidx="${i}" style="--b-color:${b.color}" aria-label="Pop balloon ${b.label}">
          <span class="balloon-orb">${esc(b.label)}</span>
          <span class="balloon-knot" aria-hidden="true"></span>
          <span class="balloon-string" aria-hidden="true"></span>
        </button>
      `).join("");
      countLabel.textContent = `0 of ${BALLOON_REASONS.length} balloons popped`;
      bannerTag.textContent = "tap any balloon above";
      bannerText.textContent = "Every balloon hides one honest reason this world is ten times warmer with you in it.";
    }

    grid.addEventListener("click", (e) => {
      const btn = e.target.closest(".balloon-btn");
      if (!btn) return;
      const idx = Number(btn.getAttribute("data-bidx"));
      const item = BALLOON_REASONS[idx];
      if (!btn.classList.contains("is-popped")) {
        btn.classList.add("is-popped");
        $(".balloon-orb", btn).textContent = "♥";
        poppedCount += 1;
        playPopSound();
        const r = btn.getBoundingClientRect();
        confettiBurst(r.left + r.width / 2, r.top + 35, 16);
      }
      countLabel.textContent = `${poppedCount} of ${BALLOON_REASONS.length} balloons popped`;
      bannerTag.textContent = `reason #${item.label}`;
      bannerText.textContent = item.text;
      if (poppedCount === BALLOON_REASONS.length) {
        showToast("All 12 popped! Every single one is 100% true ♥");
      }
    });

    $("#pop-reset-btn").addEventListener("click", render);
    render();
  }

  /* ---------------- 4 Wrapped Gifts ---------------- */
  function setupGifts() {
    const grid = $("#gifts-grid");
    grid.innerHTML = BIRTHDAY_GIFTS.map((g) => `
      <button type="button" class="gift-tile ribbon-${g.ribbon}" data-gift-id="${g.id}">
        <div class="gift-tile-icon" aria-hidden="true">${g.icon}</div>
        <h3>${esc(g.title)}</h3>
        <p>${esc(g.subtitle)}</p>
        <span class="gift-tile-cta">tap to unwrap</span>
      </button>
    `).join("");

    grid.addEventListener("click", (e) => {
      const tile = e.target.closest("[data-gift-id]");
      if (!tile) return;
      const gift = BIRTHDAY_GIFTS.find((g) => g.id === tile.getAttribute("data-gift-id"));
      if (!gift) return;

      $("#gift-modal-icon").textContent = gift.icon;
      $("#gift-modal-tag").textContent = gift.tag;
      $("#gift-modal-title").textContent = gift.title;
      const body = $("#gift-modal-body");
      body.classList.toggle("is-poem", Boolean(gift.isPoem));
      body.classList.toggle("is-cert", Boolean(gift.isCert));

      let lines = gift.body.slice();
      if (gift.isCert) {
        const her = (BDAY_CONFIG.herName || "").trim();
        const you = (BDAY_CONFIG.yourName || "").trim();
        if (her) lines[0] = `This officially certifies that ${her} holds permanent, non-expiring status as:`;
        if (you) lines[lines.length - 1] = `Signed by ${you} — with love, loyalty, snacks, and way too many kisses.`;
      }

      body.innerHTML = lines.map((line) => (line === "" ? "<br/>" : `<p>${esc(line)}</p>`)).join("");
      openModal("gift-modal");
      playSparkleChord();
      confettiBurst(window.innerWidth * 0.5, window.innerHeight * 0.48, 22);
    });
  }

  /* ---------------- Build Your Dream Birthday Date Ticket ---------------- */
  function setupDateBuilder() {
    const area = $("#date-options-area");
    const saved = readStore(STORAGE.datePlan, {
      dinner: DATE_CATEGORIES[0].options[0],
      sweet: DATE_CATEGORIES[1].options[0],
      activity: DATE_CATEGORIES[2].options[0],
      ending: DATE_CATEGORIES[3].options[0]
    });
    const choice = { ...saved };

    function renderOptions() {
      area.innerHTML = DATE_CATEGORIES.map((cat) => `
        <div class="date-group">
          <span class="date-group-label">${esc(cat.label)}</span>
          <div class="date-options-grid">
            ${cat.options.map((opt) => `
              <button type="button" class="date-opt-btn${choice[cat.key] === opt ? " is-selected" : ""}" data-cat="${cat.key}" data-val="${esc(opt)}">
                ${esc(opt)}
              </button>
            `).join("")}
          </div>
        </div>
      `).join("");

      const her = (BDAY_CONFIG.herName || "").trim();
      $("#ticket-summary-title").textContent = her ? `${her}'s Official Birthday Plan` : "Your Custom Birthday Plan";
      $("#ticket-summary-list").innerHTML = DATE_CATEGORIES.map((cat) => (
        `<li><strong>${esc(cat.label.replace(/^\d+\.\s*/, ""))}:</strong> ${esc(choice[cat.key])}</li>`
      )).join("");
    }

    area.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cat]");
      if (!btn) return;
      choice[btn.getAttribute("data-cat")] = btn.getAttribute("data-val");
      playTone(698.46, 0.12, 0.035);
      renderOptions();
    });

    $("#save-date-btn").addEventListener("click", () => {
      writeStore(STORAGE.datePlan, choice);
      confettiBurst(window.innerWidth * 0.5, window.innerHeight * 0.65, 22);
      showToast("Birthday plan locked in! Screenshot or copy to text me ♥");
    });

    $("#copy-date-btn").addEventListener("click", () => {
      const text = "My Birthday Date Ticket ♥\n" + DATE_CATEGORIES.map(
        (c) => `- ${c.label.replace(/^\d+\.\s*/, "")}: ${choice[c.key]}`
      ).join("\n");
      copyText(text, "Plan copied! Paste it in our chat so I can book everything ♥");
    });

    renderOptions();
  }

  function copyText(text, okMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(okMsg),
        () => showToast("Couldn't auto-copy — feel free to screenshot ♥")
      );
    } else {
      showToast("Screenshot or highlight to share ♥");
    }
  }

  /* ---------------- Guestbook Reply ---------------- */
  function setupReply() {
    const saved = readStore(STORAGE.reply, null);
    const out = $("#saved-reply");
    if (saved && saved.text) {
      out.hidden = false;
      out.textContent = `Saved birthday note: "${saved.text}"`;
      $("#reply-box").value = saved.text;
    }

    $("#save-reply-btn").addEventListener("click", () => {
      const text = $("#reply-box").value.trim();
      if (!text) { showToast("Write a tiny birthday note first ♥"); return; }
      writeStore(STORAGE.reply, { text });
      out.hidden = false;
      out.textContent = `Saved birthday note: "${text}"`;
      confettiBurst(window.innerWidth * 0.5, window.innerHeight * 0.72, 18);
      showToast("Birthday note saved right here ♥");
    });

    $("#copy-reply-btn").addEventListener("click", () => {
      const text = $("#reply-box").value.trim();
      if (!text) { showToast("Type your note first, then copy to send!"); return; }
      copyText(text, "Copied! Paste it right into our chat ♥");
    });
  }

  /* ---------------- Lightbox & Modals ---------------- */
  function openLightbox(id) {
    const idx = PHOTO_IDS.indexOf(id);
    if (idx === -1) return;
    lbIndex = idx;
    renderLightbox();
    openModal("lightbox-modal");
  }

  function renderLightbox() {
    const id = PHOTO_IDS[lbIndex];
    const p = BDAY_PHOTOS[id];
    hydrateSlot($("#lightbox-media"), id);
    $("#lightbox-tag").textContent = p.tag;
    $("#lightbox-title").textContent = p.title;
    $("#lightbox-story").textContent = p.story;
    $("#lb-counter").textContent = `${lbIndex + 1} / ${PHOTO_IDS.length}`;
  }

  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.hidden = false;
    document.body.classList.add("modal-open");
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.hidden = true;
    const stillOpen = ["lightbox-modal", "gift-modal"].some((mid) => !document.getElementById(mid).hidden);
    if (!stillOpen) document.body.classList.remove("modal-open");
  }

  function setupModals() {
    document.addEventListener("click", (e) => {
      const pBtn = e.target.closest("[data-photo-id]");
      if (pBtn) { openLightbox(pBtn.getAttribute("data-photo-id")); return; }
      const closer = e.target.closest("[data-close-modal]");
      if (closer) closeModal(closer.getAttribute("data-close-modal"));
    });
    $("#lb-prev").addEventListener("click", () => {
      lbIndex = (lbIndex - 1 + PHOTO_IDS.length) % PHOTO_IDS.length;
      renderLightbox();
    });
    $("#lb-next").addEventListener("click", () => {
      lbIndex = (lbIndex + 1) % PHOTO_IDS.length;
      renderLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { closeModal("lightbox-modal"); closeModal("gift-modal"); }
      if (!$("#lightbox-modal").hidden) {
        if (e.key === "ArrowLeft") $("#lb-prev").click();
        if (e.key === "ArrowRight") $("#lb-next").click();
      }
    });
  }

  /* ---------------- Welcome Gift Curtain ---------------- */
  function setupCurtain() {
    const curtain = $("#gift-curtain");
    const stage = $("#gift-stage");
    let opened = false;
    document.body.classList.add("modal-open");

    function unwrap() {
      if (opened) return;
      opened = true;
      stage.classList.add("is-open");
      playSparkleChord();
      confettiBurst(window.innerWidth * 0.5, window.innerHeight * 0.4, 40);
      setTimeout(() => {
        curtain.classList.add("is-done");
        document.body.classList.remove("modal-open");
      }, 620);
    }

    $("#unwrap-box-btn").addEventListener("click", unwrap);
    $("#enter-bday-btn").addEventListener("click", unwrap);
  }

  /* ---------------- Web Audio "Happy Birthday" Music Box ---------------- */
  let audioCtx = null;
  let playingSong = false;
  let songTimer = null;

  // Classic "Happy Birthday" melody in F major (frequency, beat ms)
  const HBD_MELODY = [
    [261.63, 300], [261.63, 200], [293.66, 500], [261.63, 500], [349.23, 500], [329.63, 900],
    [261.63, 300], [261.63, 200], [293.66, 500], [261.63, 500], [392.00, 500], [349.23, 900],
    [261.63, 300], [261.63, 200], [523.25, 500], [440.00, 500], [349.23, 500], [329.63, 500], [293.66, 850],
    [466.16, 300], [466.16, 200], [440.00, 500], [349.23, 500], [392.00, 500], [349.23, 1000]
  ];
  let noteIdx = 0;

  function ensureAudio() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!audioCtx) audioCtx = new AC();
    if (audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  }

  function playTone(freq, dur = 0.25, vol = 0.042, type = "sine") {
    const ctx = ensureAudio();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    g.gain.setValueAtTime(0.0001, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(vol, ctx.currentTime + 0.018);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur + 0.35);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + dur + 0.4);
  }

  function playSparkleChord() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      setTimeout(() => playTone(f, 0.28, 0.04), i * 80);
    });
  }

  function playPopSound() {
    const ctx = ensureAudio();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(420, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(95, ctx.currentTime + 0.09);
    g.gain.setValueAtTime(0.11, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.1);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.11);
  }

  function playSoftPuff() {
    const ctx = ensureAudio();
    if (!ctx) return;
    const bufLen = ctx.sampleRate * 0.14;
    const buf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < bufLen; i += 1) ch[i] = (Math.random() * 2 - 1) * (1 - i / bufLen);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 650;
    const g = ctx.createGain();
    g.gain.value = 0.08;
    src.connect(filter);
    filter.connect(g);
    g.connect(ctx.destination);
    src.start();
  }

  function toggleSong() {
    playingSong = !playingSong;
    $("#music-btn").setAttribute("aria-pressed", String(playingSong));
    const cBtn = $("#curtain-music-btn");
    cBtn.setAttribute("aria-pressed", String(playingSong));
    cBtn.innerHTML = `<span class="music-dot"></span> Birthday Song: ${playingSong ? "On" : "Off"}`;

    if (playingSong) {
      ensureAudio();
      noteIdx = 0;
      const step = () => {
        if (!playingSong) return;
        const [f, ms] = HBD_MELODY[noteIdx % HBD_MELODY.length];
        playTone(f, ms / 1000, 0.042, "sine");
        noteIdx += 1;
        songTimer = setTimeout(step, ms + 40);
      };
      step();
      showToast("Playing Happy Birthday music box ♪");
    } else {
      clearTimeout(songTimer);
      showToast("Birthday song paused");
    }
  }

  /* ---------------- Ambient Sparkles & Confetti Bursts ---------------- */
  const ambient = [];
  const bursts = [];
  const prefersReducedMotion = Boolean(
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  function initCanvas() {
    const canvas = $("#confetti-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let w = 0;
    let h = 0;

    function resizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = document.documentElement.clientWidth || window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = "100%";
      canvas.style.height = "100%";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas, { passive: true });
    window.addEventListener("orientationchange", resizeCanvas, { passive: true });

    if (prefersReducedMotion) return;

    const colors = ["rgba(244,180,204,0.48)", "rgba(232,198,150,0.45)", "rgba(255,216,232,0.52)"];
    const ambientCount = w < 640 ? 12 : 20;
    for (let i = 0; i < ambientCount; i += 1) {
      ambient.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 4 + 2.5,
        vy: Math.random() * 0.45 + 0.2,
        sway: Math.random() * Math.PI * 2,
        c: colors[i % colors.length]
      });
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      ambient.forEach((p) => {
        p.y += p.vy;
        p.sway += 0.018;
        p.x += Math.sin(p.sway) * 0.28;
        if (p.y > h + 16) { p.y = -12; p.x = Math.random() * w; }
        ctx.fillStyle = p.c;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });

      for (let i = bursts.length - 1; i >= 0; i -= 1) {
        const b = bursts[i];
        b.x += b.vx;
        b.y += b.vy;
        b.vy += 0.14;
        b.rot += b.vrot;
        b.life -= b.decay;
        if (b.life <= 0) {
          bursts.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.max(0, b.life);
        ctx.translate(b.x, b.y);
        ctx.rotate(b.rot);
        ctx.fillStyle = b.color;
        ctx.fillRect(-b.w / 2, -b.h / 2, b.w, b.h);
        ctx.restore();
      }
      requestAnimationFrame(draw);
    }
    draw();
  }

  function confettiBurst(x, y, count = 24) {
    if (prefersReducedMotion) return;
    const palette = ["#e27fa3", "#f6bfd4", "#e7c38f", "#fff0f6", "#cf5d86", "#f2d6a8"];
    for (let i = 0; i < count; i += 1) {
      const a = Math.random() * Math.PI * 2;
      const sp = Math.random() * 5.2 + 2;
      bursts.push({
        x, y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 3.6,
        w: Math.random() * 6 + 5,
        h: Math.random() * 4 + 3,
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 0.25,
        color: palette[i % palette.length],
        life: 1,
        decay: Math.random() * 0.013 + 0.01
      });
    }
  }

  /* ---------------- Theme, Nav & Scroll Reveal ---------------- */
  function setupChrome() {
    const theme = readStore(STORAGE.theme, "champagne");
    document.documentElement.setAttribute("data-theme", theme);
    $("#theme-icon").innerHTML = theme === "candle" ? "&#9728;" : "&#9790;";

    $("#theme-btn").addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "champagne" ? "candle" : "champagne";
      document.documentElement.setAttribute("data-theme", next);
      writeStore(STORAGE.theme, next);
      $("#theme-icon").innerHTML = next === "candle" ? "&#9728;" : "&#9790;";
      showToast(next === "candle" ? "Warm evening glow on" : "Bright champagne pink on");
    });

    $("#music-btn").addEventListener("click", toggleSong);
    $("#curtain-music-btn").addEventListener("click", toggleSong);
    $("#confetti-btn").addEventListener("click", (e) => {
      const r = e.currentTarget.getBoundingClientRect();
      confettiBurst(r.left + r.width / 2, r.bottom + 14, 34);
      playSparkleChord();
    });

    const mBtn = $("#mobile-menu-btn");
    const links = $("#nav-links");
    function closeNav() {
      links.classList.remove("is-open");
      mBtn.setAttribute("aria-expanded", "false");
    }
    mBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = links.classList.toggle("is-open");
      mBtn.setAttribute("aria-expanded", String(open));
    });
    links.addEventListener("click", (e) => {
      if (e.target.tagName === "A") closeNav();
    });
    document.addEventListener("click", (e) => {
      if (links.classList.contains("is-open") && !links.contains(e.target) && !mBtn.contains(e.target)) {
        closeNav();
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeNav();
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 900) closeNav();
    }, { passive: true });

    const fill = $("#scroll-progress-fill");
    window.addEventListener("scroll", () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      fill.style.width = `${h > 0 ? Math.min(100, (window.scrollY / h) * 100) : 0}%`;
    }, { passive: true });

    const reveals = $$(".reveal");
    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) { en.target.classList.add("is-visible"); obs.unobserve(en.target); }
        });
      }, { threshold: 0.12 });
      reveals.forEach((el) => obs.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add("is-visible"));
    }

    const secs = $$("main section[id]");
    if ("IntersectionObserver" in window) {
      const nObs = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            const id = en.target.getAttribute("id");
            $$(".nav-links a").forEach((a) => a.classList.toggle("is-current", a.getAttribute("href") === `#${id}`));
          }
        });
      }, { rootMargin: "-35% 0px -55% 0px" });
      secs.forEach((s) => nObs.observe(s));
    }
  }

  /* ---------------- Boot ---------------- */
  document.addEventListener("DOMContentLoaded", () => {
    applyConfig();
    renderLetter("#bday-letter", BDAY_LETTER);
    renderLetter("#closing-toast", CLOSING_TOAST);
    renderPhotoBooth();
    setupCake();
    setupBalloons();
    setupGifts();
    setupDateBuilder();
    setupReply();
    setupModals();
    setupCurtain();
    initCanvas();
    setupChrome();
  });
})();
