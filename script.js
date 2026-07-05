/* global document, window */

// ═══════════════════════════════════════════
// THEME TOGGLE
// ═══════════════════════════════════════════
const themeToggle = document.getElementById('themeToggle');
const stored = localStorage.getItem('theme');
if (stored === 'light') document.documentElement.setAttribute('data-theme', 'light');

themeToggle.addEventListener('click', () => {
  const isLight = document.documentElement.getAttribute('data-theme') === 'light';
  if (isLight) {
    document.documentElement.removeAttribute('data-theme');
    localStorage.setItem('theme', 'dark');
  } else {
    document.documentElement.setAttribute('data-theme', 'light');
    localStorage.setItem('theme', 'light');
  }
  themeToggle.setAttribute('aria-pressed', String(!isLight));
});

// ═══════════════════════════════════════════
// ARCHITECTURE TABS
// ═══════════════════════════════════════════
document.querySelectorAll('.tab').forEach(btn => {
  btn.addEventListener('click', () => {
    const panelId = btn.getAttribute('aria-controls');
    document.querySelectorAll('.tab').forEach(t => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    document.querySelectorAll('.tab-panel').forEach(p => {
      p.classList.remove('active');
      p.hidden = true;
    });
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
    const panel = document.getElementById(panelId);
    panel.classList.add('active');
    panel.hidden = false;
  });
});

// ═══════════════════════════════════════════
// mT5 CONTENT GENERATOR DEMO
// ═══════════════════════════════════════════
const MT5_CONTENT = {
  fractions: {
    en: `<strong>Concept:</strong> Adding Unlike Fractions<br><br>
To add fractions with different denominators, first find the Least Common Denominator (LCD). For example, to add ½ + ⅓, the LCD is 6. Convert: 3/6 + 2/6 = 5/6.<br><br>
<strong>Practice MCQ:</strong> What is ¼ + ⅙?<br>
A) 2/10 &nbsp; B) 5/12 ✓ &nbsp; C) 3/8 &nbsp; D) 1/3`,
    hi: `<strong>अवधारणा:</strong> असमान भिन्नों को जोड़ना<br><br>
अलग-अलग हर वाली भिन्नों को जोड़ने के लिए पहले LCM निकालें। उदाहरण: ½ + ⅓ के लिए LCM = 6। रूपांतरित करें: 3/6 + 2/6 = 5/6।<br><br>
<strong>अभ्यास प्रश्न:</strong> ¼ + ⅙ का मान क्या है?<br>
A) 2/10 &nbsp; B) 5/12 ✓ &nbsp; C) 3/8 &nbsp; D) 1/3`
  },
  photosynthesis: {
    en: `<strong>Concept:</strong> Light Reactions in Photosynthesis<br><br>
Light reactions occur in the thylakoid membranes. Chlorophyll absorbs sunlight to split water molecules (photolysis), releasing O₂ and energizing electrons that produce ATP and NADPH.<br><br>
<strong>Practice MCQ:</strong> Where do light reactions take place?<br>
A) Stroma &nbsp; B) Thylakoid ✓ &nbsp; C) Matrix &nbsp; D) Cytoplasm`,
    hi: `<strong>अवधारणा:</strong> प्रकाश संश्लेषण में प्रकाश अभिक्रियाएं<br><br>
प्रकाश अभिक्रियाएं थाइलेकॉइड झिल्लियों में होती हैं। क्लोरोफिल सूर्यप्रकाश को अवशोषित कर जल अणुओं को तोड़ता है (प्रकाशअपघटन), जिससे O₂ मुक्त होती है और ATP व NADPH बनती है।<br><br>
<strong>अभ्यास प्रश्न:</strong> प्रकाश अभिक्रियाएं कहाँ होती हैं?<br>
A) स्ट्रोमा &nbsp; B) थाइलेकॉइड ✓ &nbsp; C) मैट्रिक्स &nbsp; D) कोशिकाद्रव्य`
  },
  mirror: {
    en: `<strong>Concept:</strong> Reflection in Plane Mirrors<br><br>
A plane mirror forms a virtual, erect, and laterally inverted image of the same size as the object. The image is formed behind the mirror at the same distance as the object in front.<br><br>
<strong>Practice MCQ:</strong> A plane mirror image is always:<br>
A) Real and inverted &nbsp; B) Virtual and erect ✓ &nbsp; C) Real and erect &nbsp; D) Diminished`,
    hi: `<strong>अवधारणा:</strong> समतल दर्पण में परावर्तन<br><br>
समतल दर्पण वस्तु के समान आकार का आभासी, सीधा और पार्श्व उलटा प्रतिबिंब बनाता है। प्रतिबिंब दर्पण के पीछे उतनी ही दूरी पर बनता है जितनी वस्तु दर्पण के सामने होती है।<br><br>
<strong>अभ्यास प्रश्न:</strong> समतल दर्पण का प्रतिबिंब हमेशा होता है:<br>
A) वास्तविक और उलटा &nbsp; B) आभासी और सीधा ✓ &nbsp; C) वास्तविक और सीधा &nbsp; D) छोटा`
  },
  algebra: {
    en: `<strong>Concept:</strong> Solving Linear Equations<br><br>
A linear equation has the form ax + b = c. Isolate x by performing inverse operations on both sides. Example: 2x + 3 = 11 → 2x = 8 → x = 4.<br><br>
<strong>Practice MCQ:</strong> Solve: 3x − 5 = 10. What is x?<br>
A) 3 &nbsp; B) 5 ✓ &nbsp; C) 7 &nbsp; D) 15/3`,
    hi: `<strong>अवधारणा:</strong> रैखिक समीकरण हल करना<br><br>
रैखिक समीकरण का रूप ax + b = c होता है। दोनों पक्षों पर व्युत्क्रम संक्रियाएं करके x अलग करें। उदाहरण: 2x + 3 = 11 → 2x = 8 → x = 4।<br><br>
<strong>अभ्यास प्रश्न:</strong> हल करें: 3x − 5 = 10. x का मान क्या है?<br>
A) 3 &nbsp; B) 5 ✓ &nbsp; C) 7 &nbsp; D) 15/3`
  }
};

document.getElementById('mt5Generate').addEventListener('click', () => {
  const concept = document.getElementById('mt5-concept').value;
  const lang = document.getElementById('mt5-lang').value;
  const output = document.getElementById('mt5Output');
  output.innerHTML = '<span style="color:var(--c-accent)">Generating...</span>';
  setTimeout(() => {
    output.innerHTML = MT5_CONTENT[concept][lang];
  }, 600);
});

// ═══════════════════════════════════════════
// PILOT METRICS TOGGLE
// ═══════════════════════════════════════════
const btnTarget   = document.getElementById('btnTarget');
const btnBaseline = document.getElementById('btnBaseline');
let metricsMode = 'target';

function updateMetrics(mode) {
  metricsMode = mode;
  btnTarget.classList.toggle('active', mode === 'target');
  btnBaseline.classList.toggle('active', mode === 'baseline');
  btnTarget.setAttribute('aria-pressed', String(mode === 'target'));
  btnBaseline.setAttribute('aria-pressed', String(mode === 'baseline'));

  document.querySelectorAll('.metric-value').forEach(el => {
    el.textContent = mode === 'target' ? el.dataset.target : el.dataset.baseline;
  });
  document.querySelectorAll('.metric-desc').forEach(el => {
    el.textContent = mode === 'target' ? el.dataset.target : el.dataset.baseline;
  });
  document.querySelectorAll('.ring-fill').forEach(el => {
    el.style.strokeDashoffset = mode === 'target' ? el.dataset.target : el.dataset.baseline;
  });
}

btnTarget.addEventListener('click', () => updateMetrics('target'));
btnBaseline.addEventListener('click', () => updateMetrics('baseline'));

// ═══════════════════════════════════════════
// ADAPTIVE QUIZ
// ═══════════════════════════════════════════
const QUESTIONS = [
  {
    conceptId: 'concept_fractions',
    conceptLabel: 'Math · Fractions',
    question: 'What is ⅓ + ¼?',
    options: ['5/12', '7/12', '2/7', '1/6'],
    correct: 1,
    explanation: 'The LCD of 3 and 4 is 12. ⅓ = 4/12, ¼ = 3/12. Sum = 7/12.'
  },
  {
    conceptId: 'concept_photosynthesis',
    conceptLabel: 'Science · Photosynthesis',
    question: 'Which pigment primarily absorbs sunlight for photosynthesis?',
    options: ['Carotene', 'Xanthophyll', 'Chlorophyll', 'Anthocyanin'],
    correct: 2,
    explanation: 'Chlorophyll (mainly chlorophyll-a and chlorophyll-b) is the primary photosynthetic pigment that absorbs red and blue-violet light.'
  },
  {
    conceptId: 'concept_mirror_reflection',
    conceptLabel: 'Science · Mirror Reflection',
    question: 'An object is placed 10 cm in front of a plane mirror. Where is the image formed?',
    options: ['5 cm behind the mirror', '10 cm behind the mirror', '10 cm in front of the mirror', '20 cm behind the mirror'],
    correct: 1,
    explanation: 'In a plane mirror, the image is formed at the same distance behind the mirror as the object is in front of it — so 10 cm behind.'
  },
  {
    conceptId: 'concept_algebra',
    conceptLabel: 'Math · Algebra',
    question: 'Solve for x: 4x + 7 = 23',
    options: ['x = 3', 'x = 4', 'x = 5', 'x = 6'],
    correct: 1,
    explanation: '4x = 23 − 7 = 16, so x = 16 ÷ 4 = 4.'
  },
  {
    conceptId: 'concept_brain_structure',
    conceptLabel: 'Science · Brain Structure',
    question: 'Which part of the brain controls balance and coordinated movement?',
    options: ['Cerebrum', 'Medulla oblongata', 'Cerebellum', 'Hypothalamus'],
    correct: 2,
    explanation: 'The cerebellum coordinates voluntary movements, balance, and fine motor control.'
  }
];

let currentQ = 0;
let score = 0;
const dktLog = [];

function renderQuestion() {
  const q = QUESTIONS[currentQ];
  document.getElementById('conceptTag').textContent = q.conceptLabel;
  document.getElementById('questionNum').textContent = currentQ + 1;
  document.getElementById('questionTotal').textContent = QUESTIONS.length;
  document.getElementById('quizQuestion').textContent = q.question;

  const optionsEl = document.getElementById('quizOptions');
  optionsEl.innerHTML = '';
  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-option';
    btn.textContent = opt;
    btn.setAttribute('role', 'listitem');
    btn.addEventListener('click', () => handleAnswer(i));
    optionsEl.appendChild(btn);
  });

  document.getElementById('quizFeedback').hidden = true;
  document.getElementById('quizCard').style.display = '';
}

function handleAnswer(selected) {
  const q = QUESTIONS[currentQ];
  const isCorrect = selected === q.correct;
  if (isCorrect) score++;

  document.querySelectorAll('.quiz-option').forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.correct) btn.classList.add('correct');
    if (i === selected && !isCorrect) btn.classList.add('incorrect');
  });

  const feedbackEl  = document.getElementById('quizFeedback');
  document.getElementById('feedbackIcon').textContent = isCorrect ? '✅' : '❌';
  document.getElementById('feedbackResult').textContent = isCorrect ? 'Correct!' : 'Not quite.';
  document.getElementById('feedbackExplanation').textContent = q.explanation;
  feedbackEl.hidden = false;

  appendDktEntry(q.conceptId, isCorrect);
}

function appendDktEntry(conceptId, correct) {
  const entry = { conceptId, correct, p: correct ? (0.5 + Math.random() * 0.4).toFixed(2) : (0.1 + Math.random() * 0.3).toFixed(2) };
  dktLog.push(entry);
  const log = document.getElementById('vectorLog');
  const placeholder = log.querySelector('.vector-placeholder');
  if (placeholder) placeholder.remove();
  const el = document.createElement('span');
  el.className = `vector-entry ${correct ? 'correct' : 'incorrect'}`;
  el.textContent = `(${conceptId}, ${correct ? 1 : 0}) → P(mastery) = ${entry.p}`;
  log.appendChild(el);
  log.scrollTop = log.scrollHeight;
}

document.getElementById('nextQuestion').addEventListener('click', () => {
  currentQ++;
  if (currentQ < QUESTIONS.length) {
    renderQuestion();
  } else {
    showScore();
  }
});

function showScore() {
  document.getElementById('quizCard').style.display = 'none';
  document.getElementById('quizFeedback').hidden = true;
  const scoreEl = document.getElementById('quizScore');
  scoreEl.hidden = false;
  document.getElementById('finalScore').textContent = score;
  const msgs = ['Keep practicing!', 'Good effort!', 'Nice work!', 'Great job!', 'Outstanding!', 'Perfect score!'];
  document.getElementById('scoreMessage').textContent = msgs[score] ?? msgs[msgs.length - 1];
}

document.getElementById('restartQuiz').addEventListener('click', () => {
  currentQ = 0;
  score = 0;
  document.getElementById('quizScore').hidden = true;
  renderQuestion();
});

// Boot
renderQuestion();
