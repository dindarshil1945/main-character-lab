(function () {
  const state = {
    name: "",
    index: 0,
    answers: [],
    startedAt: null,
    questionStartedAt: null,
    timings: {},
    musicOn: false,
    audioContext: null,
    oscillator: null,
    gain: null,
    isDirty: false
  };

  const els = {
    intro: document.getElementById("introScreen"),
    quiz: document.getElementById("quizScreen"),
    analysis: document.getElementById("analysisScreen"),
    result: document.getElementById("resultScreen"),
    nameForm: document.getElementById("nameForm"),
    userName: document.getElementById("userName"),
    progressLabel: document.getElementById("progressLabel"),
    progressFill: document.getElementById("progressFill"),
    questionTag: document.getElementById("questionTag"),
    sectionPulse: document.getElementById("sectionPulse"),
    questionTitle: document.getElementById("questionTitle"),
    questionSubtitle: document.getElementById("questionSubtitle"),
    optionsGrid: document.getElementById("optionsGrid"),
    analysisTitle: document.getElementById("analysisTitle"),
    analysisText: document.getElementById("analysisText"),
    analysisMeter: document.getElementById("analysisMeter"),
    resultTitle: document.getElementById("resultTitle"),
    resultDescription: document.getElementById("resultDescription"),
    resultTraits: document.getElementById("resultTraits"),
    shareButton: document.getElementById("shareButton"),
    restartButton: document.getElementById("restartButton"),
    saveStatus: document.getElementById("saveStatus"),
    themeToggle: document.getElementById("themeToggle"),
    musicToggle: document.getElementById("musicToggle"),
    exitModal: document.getElementById("exitModal"),
    stayButton: document.getElementById("stayButton"),
    leaveButton: document.getElementById("leaveButton"),
    confettiCanvas: document.getElementById("confettiCanvas")
  };

  const questions = window.QUIZ_QUESTIONS;

  function showScreen(screen) {
    [els.intro, els.quiz, els.analysis, els.result].forEach((item) => item.classList.remove("screen-active"));
    screen.classList.add("screen-active");
  }

  function saveProgress() {
    localStorage.setItem(window.APP_CONFIG.localStorageKey, JSON.stringify({
      name: state.name,
      index: state.index,
      answers: state.answers,
      timings: state.timings,
      startedAt: state.startedAt
    }));
  }

  function restoreProgress() {
    const raw = localStorage.getItem(window.APP_CONFIG.localStorageKey);
    if (!raw) return;
    try {
      const saved = JSON.parse(raw);
      if (!saved.answers?.length || saved.index >= questions.length) return;
      Object.assign(state, saved);
      state.questionStartedAt = Date.now();
      state.isDirty = true;
      els.userName.value = saved.name || "";
      showScreen(els.quiz);
      renderQuestion();
    } catch {
      localStorage.removeItem(window.APP_CONFIG.localStorageKey);
    }
  }

  function getCurrentQuestion() {
    const question = questions[state.index];
    if (!question?.branch || !question.alternate) return question;
    const traitTotal = state.answers.reduce((sum, answer) => sum + Number(answer.traits?.[question.branch.trait] || 0), 0);
    if (traitTotal >= question.branch.min) return question;
    return { ...question, ...question.alternate, id: `${question.id}_alternate` };
  }

  function renderQuestion() {
    const question = getCurrentQuestion();
    const progress = ((state.index + 1) / questions.length) * 100;
    els.progressLabel.textContent = `${state.index + 1} / ${questions.length}`;
    els.progressFill.style.width = `${progress}%`;
    els.questionTag.textContent = question.tag;
    els.sectionPulse.textContent = state.index > 8 ? "Matching visual preferences" : "Reading aesthetic signals";
    els.questionTitle.textContent = question.title;
    els.questionSubtitle.textContent = question.subtitle;
    els.optionsGrid.innerHTML = "";

    question.options.forEach((option) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "option-card";
      button.innerHTML = `
        <img src="${option.image}" alt="${option.label}" loading="${state.index < 2 ? "eager" : "lazy"}">
        <span>${option.label}</span>
      `;
      button.addEventListener("click", () => selectOption(option));
      els.optionsGrid.appendChild(button);
    });
    state.questionStartedAt = Date.now();
    preloadNextImages();
  }

  function preloadNextImages() {
    questions.slice(state.index + 1, state.index + 3).flatMap((q) => q.options).forEach((option) => {
      const image = new Image();
      image.src = option.image;
    });
  }

  function selectOption(option) {
    const question = getCurrentQuestion();
    state.timings[question.id] = Math.round((Date.now() - state.questionStartedAt) / 1000);
    state.answers[state.index] = {
      questionId: question.id,
      question: question.title,
      optionId: option.id,
      label: option.label,
      scores: option.scores,
      traits: option.traits,
      aesthetic: option.aesthetic,
      timeSpentSeconds: state.timings[question.id]
    };

    state.index += 1;
    state.isDirty = true;
    saveProgress();

    if (state.index === 5 || state.index === 10) {
      runAnalysis(() => {
        showScreen(els.quiz);
        renderQuestion();
      }, 1400);
      return;
    }

    if (state.index >= questions.length) {
      finishQuiz();
      return;
    }
    renderQuestion();
  }

  function runAnalysis(callback, duration = 2600) {
    showScreen(els.analysis);
    els.analysisMeter.style.width = "0%";
    let i = 0;
    const cycle = setInterval(() => {
      const [title, text] = window.APP_CONFIG.analysisMessages[i % window.APP_CONFIG.analysisMessages.length];
      els.analysisTitle.textContent = title;
      els.analysisText.textContent = text;
      els.analysisMeter.style.width = `${Math.min(96, 22 + i * 24)}%`;
      i += 1;
    }, 520);
    setTimeout(() => {
      clearInterval(cycle);
      els.analysisMeter.style.width = "100%";
      callback();
    }, duration);
  }

  function getDeviceType() {
    if (window.matchMedia("(max-width: 767px)").matches) return "mobile";
    if (window.matchMedia("(max-width: 1100px)").matches) return "tablet";
    return "desktop";
  }

  function finishQuiz() {
    runAnalysis(async () => {
      const result = window.SCORING.calculateResult(state.answers);
      els.resultTitle.textContent = result.personalityResult;
      els.resultDescription.textContent = result.resultCopy.description;
      els.resultTraits.innerHTML = result.resultCopy.traits.map((trait) => `<span>${trait}</span>`).join("");
      showScreen(els.result);
      burstConfetti();
      state.isDirty = false;
      localStorage.removeItem(window.APP_CONFIG.localStorageKey);

      const completionSeconds = Math.round((Date.now() - state.startedAt) / 1000);
      const submission = {
        userName: state.name,
        selectedAnswers: state.answers,
        personalityResult: result.personalityResult,
        predictedHandbagColor: result.predictedColor,
        confidenceScore: result.confidence,
        deviceType: getDeviceType(),
        completionPercentage: 100,
        totalTimeSeconds: completionSeconds,
        timeSpentPerQuestion: state.timings,
        colorScores: result.colorScores,
        traitScores: result.traitScores
      };

      const response = await window.API.saveSubmission(submission);
      els.saveStatus.textContent = response.ok
        ? "Your result is saved."
        : "Result ready. Storage will work after the Apps Script URL is configured.";
    }, 3200);
  }

  function startQuiz(event) {
    event.preventDefault();
    state.name = els.userName.value.trim();
    state.index = 0;
    state.answers = [];
    state.timings = {};
    state.startedAt = Date.now();
    state.questionStartedAt = Date.now();
    state.isDirty = true;
    saveProgress();
    showScreen(els.quiz);
    renderQuestion();
  }

  function toggleTheme() {
    document.documentElement.classList.toggle("dark-mode");
    localStorage.setItem("main-character-theme", document.documentElement.classList.contains("dark-mode") ? "dark" : "light");
  }

  function setupTheme() {
    if (localStorage.getItem("main-character-theme") === "dark") {
      document.documentElement.classList.add("dark-mode");
    }
  }

  function toggleMusic() {
    state.musicOn = !state.musicOn;
    els.musicToggle.classList.toggle("active", state.musicOn);
    if (!state.musicOn) {
      state.gain?.gain.setTargetAtTime(0, state.audioContext.currentTime, 0.2);
      return;
    }
    state.audioContext = state.audioContext || new AudioContext();
    state.oscillator = state.audioContext.createOscillator();
    state.gain = state.audioContext.createGain();
    state.oscillator.type = "sine";
    state.oscillator.frequency.value = 174;
    state.gain.gain.value = 0.025;
    state.oscillator.connect(state.gain).connect(state.audioContext.destination);
    state.oscillator.start();
  }

  function burstConfetti() {
    const canvas = els.confettiCanvas;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const pieces = Array.from({ length: 120 }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * canvas.height * 0.35,
      r: 4 + Math.random() * 8,
      c: ["#f7b7c9", "#f5dcc8", "#111111", "#ffffff", "#b8845d"][Math.floor(Math.random() * 5)],
      vx: -1.5 + Math.random() * 3,
      vy: 2 + Math.random() * 4,
      spin: Math.random() * 6
    }));
    let frame = 0;
    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pieces.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.spin += 0.12;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.spin);
        ctx.fillStyle = p.c;
        ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * 0.7);
        ctx.restore();
      });
      frame += 1;
      if (frame < 180) requestAnimationFrame(animate);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    animate();
  }

  async function shareResult() {
    const text = `I got ${els.resultTitle.textContent} on Main Character Lab.`;
    if (navigator.share) {
      await navigator.share({ title: "Main Character Lab", text, url: window.APP_CONFIG.shareUrl });
    } else {
      await navigator.clipboard.writeText(`${text} ${window.APP_CONFIG.shareUrl}`);
      els.saveStatus.textContent = "Share text copied.";
    }
  }

  function setupExitPrevention() {
    let partialSaved = false;
    function buildPartialSubmission() {
      const completionPercentage = Math.round((state.answers.length / questions.length) * 100);
      return {
        userName: state.name,
        selectedAnswers: state.answers,
        personalityResult: "Incomplete",
        predictedHandbagColor: "Incomplete",
        confidenceScore: 0,
        deviceType: getDeviceType(),
        completionPercentage,
        totalTimeSeconds: state.startedAt ? Math.round((Date.now() - state.startedAt) / 1000) : 0,
        timeSpentPerQuestion: state.timings,
        status: "partial"
      };
    }

    function savePartialIfNeeded() {
      if (!state.isDirty || partialSaved || !state.answers.length) return;
      partialSaved = true;
      saveProgress();
      const url = window.APP_CONFIG.apiUrl;
      if (!url || url.includes("PASTE_YOUR") || !navigator.sendBeacon) return;
      const payload = JSON.stringify({ action: "submitQuiz", submission: buildPartialSubmission() });
      navigator.sendBeacon(url, new Blob([payload], { type: "text/plain;charset=utf-8" }));
    }

    document.addEventListener("mouseout", (event) => {
      if (event.clientY <= 4 && state.isDirty && state.answers.length) {
        els.exitModal.classList.add("show");
      }
    });
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden" && state.isDirty) savePartialIfNeeded();
    });
    window.addEventListener("beforeunload", (event) => {
      if (!state.isDirty) return;
      savePartialIfNeeded();
      event.preventDefault();
      event.returnValue = "";
    });
  }

  setupTheme();
  restoreProgress();
  setupExitPrevention();
  els.nameForm.addEventListener("submit", startQuiz);
  els.themeToggle.addEventListener("click", toggleTheme);
  els.musicToggle.addEventListener("click", toggleMusic);
  els.shareButton.addEventListener("click", shareResult);
  els.restartButton.addEventListener("click", () => window.location.reload());
  els.stayButton.addEventListener("click", () => els.exitModal.classList.remove("show"));
  els.leaveButton.addEventListener("click", () => window.location.href = "about:blank");
})();
