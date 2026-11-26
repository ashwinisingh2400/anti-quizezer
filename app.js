const quizQuestions = [
  {
    question: "What does HTML stand for?",
    answer: "hypertext markup language"
  },
  {
    question: "Which keyword is used to declare a block-scoped variable in modern JavaScript?",
    answer: "let"
  },
  {
    question: "Which built-in JavaScript method converts a string to all lowercase letters?",
    answer: "tolowercase"
  },
  {
    question: "What symbol is used for single-line comments in JavaScript?",
    answer: "//"
  },
  {
    question: "Which JavaScript dialog box function is used to take text input from the user?",
    answer: "prompt"
  },
  {
    question: "Which data type in JavaScript represents true or false values?",
    answer: "boolean"
  }
];

let audioCtx = null;

function initAudio() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
}

function playSound(type) {
  try {
    initAudio();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    if (type === 'correct') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, audioCtx.currentTime);
      osc.frequency.setValueAtTime(659.25, audioCtx.currentTime + 0.1);
      osc.frequency.setValueAtTime(783.99, audioCtx.currentTime + 0.2);
      gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.35);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.35);
    } else if (type === 'wrong') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(250, audioCtx.currentTime);
      osc.frequency.setValueAtTime(180, audioCtx.currentTime + 0.12);
      gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.3);
    }
  } catch (e) {
    // Audio optional fallback
  }
}

let currentIndex = 0;
let uiScore = 0;
let hasAnsweredCurrent = false;

const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');

const btnStartInteractive = document.getElementById('btn-start-interactive');
const btnRunConsole = document.getElementById('btn-run-console');
const btnRestart = document.getElementById('btn-restart');

const progressText = document.getElementById('progress-text');
const liveScoreEl = document.getElementById('live-score');
const progressFill = document.getElementById('progress-fill');
const questionTitle = document.getElementById('question-title');
const answerInput = document.getElementById('answer-input');
const btnSubmitAnswer = document.getElementById('btn-submit-answer');
const feedbackBox = document.getElementById('feedback-box');

const finalScoreEl = document.getElementById('final-score');
const scoreStatsEl = document.getElementById('score-stats');
const performanceMsgEl = document.getElementById('performance-msg');

function showScreen(screen) {
  [startScreen, quizScreen, resultScreen].forEach(s => s.classList.remove('active'));
  screen.classList.add('active');
}

function startInteractiveQuiz() {
  initAudio();
  currentIndex = 0;
  uiScore = 0;
  hasAnsweredCurrent = false;
  showScreen(quizScreen);
  loadQuestion();
}

function loadQuestion() {
  hasAnsweredCurrent = false;
  const currentItem = quizQuestions[currentIndex];

  progressText.textContent = `Question ${currentIndex + 1} of ${quizQuestions.length}`;
  liveScoreEl.textContent = `Score: ${uiScore}`;

  const percentage = (currentIndex / quizQuestions.length) * 100;
  progressFill.style.width = `${percentage}%`;

  questionTitle.textContent = currentItem.question;
  answerInput.value = '';
  answerInput.disabled = false;
  answerInput.focus();

  feedbackBox.className = 'feedback-box';
  feedbackBox.style.display = 'none';

  btnSubmitAnswer.textContent = 'Submit Answer';
}

function handleSubmit() {
  if (hasAnsweredCurrent) {
    currentIndex++;
    if (currentIndex < quizQuestions.length) {
      loadQuestion();
    } else {
      endQuiz();
    }
    return;
  }

  const rawInput = answerInput.value;
  if (!rawInput.trim()) {
    answerInput.focus();
    return;
  }

  hasAnsweredCurrent = true;
  answerInput.disabled = true;

  const normalizedInput = rawInput.trim().toLowerCase();
  const correctAnswer = quizQuestions[currentIndex].answer.trim().toLowerCase();

  if (normalizedInput === correctAnswer) {
    uiScore++;
    liveScoreEl.textContent = `Score: ${uiScore}`;
    feedbackBox.className = 'feedback-box correct';
    feedbackBox.innerHTML = `<strong>Correct!</strong> Great job.`;
    playSound('correct');
  } else {
    feedbackBox.className = 'feedback-box incorrect';
    feedbackBox.innerHTML = `<strong>Incorrect.</strong> The correct answer is: "<strong>${quizQuestions[currentIndex].answer}</strong>"`;
    playSound('wrong');
  }

  btnSubmitAnswer.textContent = (currentIndex + 1 === quizQuestions.length) ? 'View Final Results' : 'Next Question';
  btnSubmitAnswer.focus();
}

function endQuiz() {
  progressFill.style.width = '100%';
  showScreen(resultScreen);

  const total = quizQuestions.length;
  const percentage = Math.round((uiScore / total) * 100);

  finalScoreEl.textContent = `${percentage}%`;
  scoreStatsEl.textContent = `You scored ${uiScore} out of ${total} questions correctly`;

  if (percentage === 100) {
    performanceMsgEl.textContent = 'Outstanding! Perfect score! You mastered JavaScript fundamentals.';
    triggerConfetti();
  } else if (percentage >= 60) {
    performanceMsgEl.textContent = 'Well done! You passed the quiz with a solid score.';
    triggerConfetti();
  } else {
    performanceMsgEl.textContent = 'Keep practicing! Review the concepts and try again.';
  }
}

function triggerConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const pieces = [];
  const colors = ['#2563eb', '#3b82f6', '#60a5fa', '#93c5fd', '#16a34a'];

  for (let i = 0; i < 70; i++) {
    pieces.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      size: Math.random() * 6 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      speedY: Math.random() * 3 + 2,
      speedX: (Math.random() - 0.5) * 2,
      rotation: Math.random() * 360,
      rotSpeed: (Math.random() - 0.5) * 5
    });
  }

  let animationFrame;
  let startTime = Date.now();

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      p.y += p.speedY;
      p.x += p.speedX;
      p.rotation += p.rotSpeed;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
      ctx.restore();
    });

    if (Date.now() - startTime < 3000) {
      animationFrame = requestAnimationFrame(animate);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      cancelAnimationFrame(animationFrame);
    }
  }

  animate();
}

btnStartInteractive.addEventListener('click', startInteractiveQuiz);
btnSubmitAnswer.addEventListener('click', handleSubmit);
answerInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    handleSubmit();
  }
});

btnRestart.addEventListener('click', () => {
  showScreen(startScreen);
});

btnRunConsole.addEventListener('click', () => {
  let score = 0;
  const total = quizQuestions.length;

  alert("Welcome to Anti Quizzer!\nClick OK to begin.");

  for (let i = 0; i < total; i++) {
    const currentItem = quizQuestions[i];
    const userInput = prompt(`Question ${i + 1} of ${total}:\n${currentItem.question}`);

    if (userInput === null) {
      alert(`Question skipped!\nThe correct answer was: "${currentItem.answer}"`);
      continue;
    }

    const normalizedInput = userInput.trim().toLowerCase();
    const correctAnswer = currentItem.answer.trim().toLowerCase();

    if (normalizedInput === correctAnswer) {
      score++;
      alert("Correct! Great job.");
    } else {
      alert(`Incorrect.\nThe correct answer is: "${currentItem.answer}"`);
    }
  }

  const percentage = Math.round((score / total) * 100);
  alert(`Quiz Finished!\n\nYour Final Score: ${score} / ${total} (${percentage}%)`);
});
