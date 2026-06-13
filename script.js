// ============================================================
// AI INTERVIEW SIMULATOR WITH EMOTION - Main Application Script
// ============================================================

// ---- STATE ----
const state = {
  currentScreen: 'welcome',
  userName: '',
  userRole: 'software-engineer',
  difficulty: 'medium',
  questions: [],
  currentQuestionIndex: 0,
  responses: [],
  emotions: [],
  timerInterval: null,
  elapsedSeconds: 0,
  isRecording: false,
  recognition: null,
  emotionChart: null,
  totalWords: 0,
  interviewActive: false,
};

// ---- QUESTION DATABASE ----
const questionDB = {
  'software-engineer': {
    easy: [
      "Tell me about yourself and your experience with software development.",
      "What programming languages are you most comfortable with?",
      "Describe a simple project you've worked on recently.",
      "How do you approach debugging your code?",
      "What version control systems have you used?",
      "How do you stay updated with new technologies?",
      "Describe your experience with agile methodologies.",
      "What do you enjoy most about coding?",
    ],
    medium: [
      "Describe a challenging technical problem you solved recently. What was your approach?",
      "How do you ensure code quality in your projects?",
      "Tell me about a time you had to learn a new technology quickly.",
      "How do you handle disagreements with team members about technical decisions?",
      "Describe your experience with system design. How would you design a URL shortener?",
      "What strategies do you use for optimizing application performance?",
      "Tell me about a time you made a mistake in production. How did you handle it?",
      "How do you balance between writing perfect code and meeting deadlines?",
    ],
    hard: [
      "How would you architect a real-time collaborative editing system like Google Docs?",
      "Describe the most complex system you've designed. What trade-offs did you make?",
      "Tell me about a time you had to refactor a critical legacy system with zero downtime.",
      "How do you approach debugging issues in distributed systems?",
      "Describe a situation where you had to make a critical architectural decision with incomplete information.",
      "How would you design a system to handle millions of concurrent users with 99.99% uptime?",
      "Tell me about a time you had to push back on a technical decision from leadership.",
      "How do you mentor junior developers while maintaining your own productivity?",
    ],
  },
  'product-manager': {
    easy: [
      "What drew you to product management?",
      "How do you prioritize features in a product roadmap?",
      "Describe a product you admire and why.",
      "How do you gather user feedback?",
      "What metrics do you consider most important for a product?",
      "How do you communicate product decisions to stakeholders?",
      "Describe your experience with user stories.",
      "What makes a great product manager?",
    ],
    medium: [
      "Tell me about a product launch you led. What was the outcome?",
      "How do you handle conflicting priorities from different stakeholders?",
      "Describe a time when you had to make a decision without complete data.",
      "How do you balance user needs with business objectives?",
      "Tell me about a product feature that failed. What did you learn?",
      "How do you work with engineering teams to estimate and plan sprints?",
      "Describe your approach to competitive analysis.",
      "How do you measure the success of a product after launch?",
    ],
    hard: [
      "How would you pivot a product strategy when market conditions change dramatically?",
      "Tell me about a time you had to kill a product you believed in. How did you make that decision?",
      "How do you align multiple teams with conflicting goals around a single product vision?",
      "Describe your framework for making build-vs-buy decisions.",
      "How would you handle a situation where your product is losing market share rapidly?",
      "Tell me about a time you had to manage a product crisis. What was your approach?",
      "How do you innovate in a saturated market?",
      "Describe how you would create a product strategy from scratch for an emerging market.",
    ],
  },
  'data-scientist': {
    easy: [
      "What's your experience with machine learning?",
      "Describe a data project you've worked on.",
      "What tools and languages do you use for data analysis?",
      "How do you handle missing or corrupted data?",
      "What's the difference between supervised and unsupervised learning?",
      "How do you explain complex technical concepts to non-technical stakeholders?",
      "What's your favorite visualization tool?",
      "How do you stay current with data science trends?",
    ],
    medium: [
      "Walk me through a data science project from start to finish.",
      "How do you prevent overfitting in your models?",
      "Tell me about a time your model's predictions were wrong. How did you handle it?",
      "How do you evaluate the performance of a machine learning model?",
      "Describe a situation where you had to work with messy, unstructured data.",
      "How do you communicate uncertainty in your predictions?",
      "Tell me about an A/B test you designed. What were the results?",
      "How do you balance model complexity with interpretability?",
    ],
    hard: [
      "How would you build a recommendation system for a cold-start problem?",
      "Describe a novel approach you've taken to solve a data science problem.",
      "How do you handle bias and fairness in machine learning models?",
      "Tell me about a time you had to make a decision based on ambiguous data.",
      "How would you design an experiment to measure causality rather than correlation?",
      "Describe your approach to building a real-time anomaly detection system.",
      "How do you handle the ethical implications of your data science work?",
      "Tell me about a time you had to push back on a business request due to data quality concerns.",
    ],
  },
  'ux-designer': {
    easy: [
      "What's your design process like?",
      "How do you conduct user research?",
      "What design tools are you proficient in?",
      "Describe a design project you're proud of.",
      "How do you incorporate accessibility into your designs?",
      "What's the difference between UX and UI?",
      "How do you handle design feedback?",
      "What inspires your design work?",
    ],
    medium: [
      "Tell me about a time your design solution significantly improved user experience.",
      "How do you balance user needs with business requirements?",
      "Describe your approach to creating a design system.",
      "How do you validate your design decisions?",
      "Tell me about a design that failed. What did you learn?",
      "How do you collaborate with developers to ensure design fidelity?",
      "Describe your experience with responsive design.",
      "How do you advocate for the user in product decisions?",
    ],
    hard: [
      "How would you redesign a complex enterprise application with thousands of users?",
      "Tell me about a time you had to design for a completely new user demographic.",
      "How do you measure the ROI of UX improvements?",
      "Describe how you would create a design strategy for a product entering a new market.",
      "How do you handle design decisions when user research contradicts business goals?",
      "Tell me about a time you transformed a poor user experience into an exceptional one.",
      "How do you scale design practices across multiple product teams?",
      "Describe your approach to designing for emerging technologies like AR/VR.",
    ],
  },
  'marketing-manager': {
    easy: [
      "What marketing channels have you worked with?",
      "How do you measure campaign success?",
      "Describe a marketing campaign you're proud of.",
      "What's your experience with social media marketing?",
      "How do you identify your target audience?",
      "What tools do you use for marketing analytics?",
      "How do you create engaging content?",
      "What trends in marketing excite you?",
    ],
    medium: [
      "Tell me about a campaign that exceeded expectations. What made it successful?",
      "How do you allocate budget across different marketing channels?",
      "Describe a time when a campaign didn't perform as expected. What did you do?",
      "How do you align marketing strategies with sales objectives?",
      "Tell me about your experience with marketing automation.",
      "How do you approach branding for a new product launch?",
      "Describe your approach to content strategy.",
      "How do you measure and improve customer acquisition cost?",
    ],
    hard: [
      "How would you develop a go-to-market strategy for a disruptive product?",
      "Tell me about a time you had to completely reinvent your marketing strategy.",
      "How do you manage marketing across multiple international markets?",
      "Describe how you would build a marketing team from scratch.",
      "How do you handle a PR crisis that affects brand reputation?",
      "Tell me about a time you achieved significant growth with a limited budget.",
      "How do you balance short-term performance marketing with long-term brand building?",
      "Describe your approach to marketing in a highly regulated industry.",
    ],
  },
  'project-manager': {
    easy: [
      "What project management methodologies are you familiar with?",
      "How do you track project progress?",
      "Describe a project you managed successfully.",
      "How do you handle team conflicts?",
      "What tools do you use for project management?",
      "How do you manage project risks?",
      "What makes a successful project manager?",
      "How do you ensure team motivation?",
    ],
    medium: [
      "Tell me about a project that was at risk of missing its deadline. What did you do?",
      "How do you manage stakeholder expectations?",
      "Describe your approach to resource allocation.",
      "How do you handle scope creep?",
      "Tell me about a time you had to manage a team through a difficult change.",
      "How do you ensure quality while meeting deadlines?",
      "Describe your approach to cross-functional team management.",
      "How do you measure project success beyond on-time delivery?",
    ],
    hard: [
      "How would you manage a portfolio of interdependent projects during an organizational crisis?",
      "Tell me about a time you had to deliver a project with significantly reduced resources.",
      "How do you manage projects when requirements are constantly changing?",
      "Describe your approach to managing technical debt in a large project.",
      "How would you handle a situation where senior leadership disagrees with your project assessment?",
      "Tell me about a time you had to cancel a major project. How did you manage the impact?",
      "How do you scale project management practices across a growing organization?",
      "Describe how you would manage a mission-critical project with zero margin for error.",
    ],
  },
  'sales-representative': {
    easy: [
      "What attracted you to sales?",
      "How do you approach cold outreach?",
      "Describe your sales process.",
      "How do you handle objections?",
      "What CRM tools have you used?",
      "How do you build relationships with clients?",
      "What's your approach to following up with prospects?",
      "How do you stay motivated in sales?",
    ],
    medium: [
      "Tell me about a deal you closed that you're particularly proud of.",
      "How do you qualify leads effectively?",
      "Describe a time you lost a deal. What did you learn?",
      "How do you handle price negotiations?",
      "Tell me about your experience with consultative selling.",
      "How do you manage your sales pipeline?",
      "Describe your approach to understanding customer needs.",
      "How do you collaborate with marketing to improve lead quality?",
    ],
    hard: [
      "How would you break into a completely new market segment?",
      "Tell me about a time you had to rebuild a damaged client relationship.",
      "How do you handle enterprise sales with multiple decision-makers?",
      "Describe your strategy for meeting ambitious quarterly targets.",
      "How do you sell a product when you're competing against a dominant market leader?",
      "Tell me about a time you had to pivot your sales strategy mid-quarter.",
      "How do you develop a territory plan from scratch?",
      "Describe how you would manage a major account at risk of churning.",
    ],
  },
  'business-analyst': {
    easy: [
      "What's your experience with business analysis?",
      "How do you gather requirements?",
      "What tools do you use for data analysis?",
      "Describe a process improvement you recommended.",
      "How do you document business requirements?",
      "What methodologies do you follow?",
      "How do you communicate technical concepts to business stakeholders?",
      "What skills make a great business analyst?",
    ],
    medium: [
      "Tell me about a time your analysis led to a significant business decision.",
      "How do you handle conflicting requirements from different stakeholders?",
      "Describe your approach to process mapping and optimization.",
      "How do you validate that a solution meets business needs?",
      "Tell me about a project where requirements changed significantly.",
      "How do you prioritize competing business initiatives?",
      "Describe your experience with agile business analysis.",
      "How do you measure the impact of your recommendations?",
    ],
    hard: [
      "How would you analyze and recommend changes for a broken business process?",
      "Tell me about a time you had to influence a major strategic decision.",
      "How do you manage analysis for a large-scale digital transformation?",
      "Describe your approach to enterprise-level requirements management.",
      "How do you handle analysis when stakeholders have fundamentally different visions?",
      "Tell me about a time your analysis uncovered a critical business risk.",
      "How do you balance quick wins with long-term strategic recommendations?",
      "Describe how you would build a business case for a controversial initiative.",
    ],
  },
};

// ---- EMOTION ANALYSIS ENGINE ----
const emotionKeywords = {
  confidence: {
    strong: ['definitely', 'absolutely', 'certainly', 'sure', 'confident', 'guaranteed', 'proven', 'achieved', 'succeeded', 'accomplished', 'mastered', 'expert', 'excellent', 'outstanding', 'superb', 'remarkable', 'strong', 'capable', 'skilled', 'proficient'],
    moderate: ['believe', 'think', 'feel', 'able', 'experience', 'knowledge', 'understand', 'familiar', 'comfortable', 'good', 'well', 'fine', 'handle', 'manage', 'ready', 'prepared', 'solid', 'reliable', 'consistent', 'effective'],
    weak: ['maybe', 'perhaps', 'might', 'could', 'possibly', 'somewhat', 'fairly', 'rather', 'quite', 'seems'],
  },
  enthusiasm: {
    strong: ['passionate', 'excited', 'thrilled', 'love', 'amazing', 'incredible', 'fantastic', 'wonderful', 'awesome', 'eager', 'energetic', 'inspired', 'motivated', 'driven', 'enthusiastic', 'fascinated', 'delighted', 'super', 'remarkable', 'phenomenal'],
    moderate: ['enjoy', 'like', 'interested', 'curious', 'keen', 'glad', 'happy', 'pleasant', 'nice', 'good', 'great', 'fun', 'rewarding', 'meaningful', 'valuable', 'appreciate', 'grateful', 'satisfying', 'fulfilling', 'worthwhile'],
    weak: ['okay', 'fine', 'alright', 'acceptable', 'decent', 'adequate', 'satisfactory', 'tolerable'],
  },
  nervousness: {
    strong: ['nervous', 'anxious', 'worried', 'scared', 'terrified', 'panic', 'afraid', 'fear', 'dread', 'overwhelmed', 'stressed', 'tense', 'uneasy', 'uncomfortable', 'uncertain', 'lost', 'confused', 'stuck', 'helpless', 'hopeless'],
    moderate: ['concerned', 'unsure', 'hesitant', 'doubt', 'maybe', 'risk', 'challenge', 'difficult', 'hard', 'tough', 'struggle', 'issue', 'problem', 'worry', 'trouble', 'complicated', 'complex', 'tricky', 'daunting', 'apprehensive'],
    weak: ['but', 'however', 'although', 'though', 'yet', 'still', 'nevertheless'],
  },
  clarity: {
    markers: ['first', 'second', 'then', 'next', 'finally', 'for example', 'specifically', 'in other words', 'such as', 'namely', 'therefore', 'consequently', 'as a result', 'because', 'since', 'however', 'on the other hand', 'additionally', 'furthermore', 'moreover', 'in conclusion', 'to summarize', 'overall', 'in summary', 'essentially', 'basically', 'clearly', 'obviously', 'importantly', 'notably', 'significantly'],
  },
  positivity: {
    strong: ['opportunity', 'growth', 'success', 'improve', 'achieve', 'learn', 'develop', 'progress', 'advance', 'innovate', 'create', 'build', 'contribute', 'collaborate', 'support', 'help', 'benefit', 'gain', 'win', 'thrive'],
    negative: ['fail', 'failure', 'loss', 'lose', 'worst', 'terrible', 'horrible', 'hate', 'dislike', 'avoid', 'ignore', 'blame', 'complain', 'frustrated', 'disappointed', 'regret', 'mistake', 'error', 'fault', 'weakness'],
  },
};

const emotionEmojis = {
  'Very Confident': '😎',
  'Confident': '😊',
  'Enthusiastic': '🤩',
  'Positive': '😄',
  'Neutral': '😐',
  'Calm': '😌',
  'Thoughtful': '🤔',
  'Slightly Nervous': '😬',
  'Nervous': '😰',
  'Very Nervous': '😱',
  'Uncertain': '😕',
  'Mixed': '🫤',
};

const interviewTips = [
  "Use the STAR method (Situation, Task, Action, Result) to structure your answers clearly.",
  "Take a brief pause before answering to collect your thoughts — it shows composure.",
  "Quantify your achievements with numbers and percentages when possible.",
  "Show genuine enthusiasm — employers want people who are excited about the role.",
  "Always relate your answers back to how you can add value to the company.",
  "Don't be afraid to show vulnerability — admitting mistakes shows self-awareness.",
  "Use specific examples rather than vague generalizations.",
  "Speak at a measured pace — rushing can make you seem nervous.",
  "Address weaknesses honestly but show how you're working to improve them.",
  "End your answers on a positive, forward-looking note.",
  "Research the company thoroughly before the interview.",
  "Ask clarifying questions if you're unsure about what the interviewer wants.",
  "Practice active listening — don't just wait for your turn to speak.",
  "Maintain a confident posture even during video calls — it affects your voice.",
  "Prepare 2-3 thoughtful questions to ask at the end of the interview.",
];

function analyzeEmotion(text) {
  const lowerText = text.toLowerCase();
  const words = lowerText.split(/\s+/);
  const wordCount = words.length;

  // Confidence
  let confidenceScore = 30; // base
  emotionKeywords.confidence.strong.forEach(kw => { if (lowerText.includes(kw)) confidenceScore += 12; });
  emotionKeywords.confidence.moderate.forEach(kw => { if (lowerText.includes(kw)) confidenceScore += 6; });
  emotionKeywords.confidence.weak.forEach(kw => { if (lowerText.includes(kw)) confidenceScore -= 4; });

  // Enthusiasm
  let enthusiasmScore = 25;
  emotionKeywords.enthusiasm.strong.forEach(kw => { if (lowerText.includes(kw)) enthusiasmScore += 14; });
  emotionKeywords.enthusiasm.moderate.forEach(kw => { if (lowerText.includes(kw)) enthusiasmScore += 6; });
  emotionKeywords.enthusiasm.weak.forEach(kw => { if (lowerText.includes(kw)) enthusiasmScore -= 3; });

  // Nervousness
  let nervousnessScore = 15;
  emotionKeywords.nervousness.strong.forEach(kw => { if (lowerText.includes(kw)) nervousnessScore += 12; });
  emotionKeywords.nervousness.moderate.forEach(kw => { if (lowerText.includes(kw)) nervousnessScore += 5; });

  // Clarity (structure markers)
  let clarityScore = 20;
  emotionKeywords.clarity.markers.forEach(kw => { if (lowerText.includes(kw)) clarityScore += 8; });
  if (wordCount > 30) clarityScore += 10;
  if (wordCount > 60) clarityScore += 5;
  // Penalize very short answers
  if (wordCount < 10) clarityScore -= 10;
  if (wordCount < 5) clarityScore -= 15;

  // Positivity
  let positivityScore = 35;
  emotionKeywords.positivity.strong.forEach(kw => { if (lowerText.includes(kw)) positivityScore += 10; });
  emotionKeywords.positivity.negative.forEach(kw => { if (lowerText.includes(kw)) positivityScore -= 8; });

  // Additional heuristics
  // Exclamation marks suggest enthusiasm
  const exclamationCount = (text.match(/!/g) || []).length;
  enthusiasmScore += exclamationCount * 5;

  // Question marks might suggest uncertainty
  const questionCount = (text.match(/\?/g) || []).length;
  nervousnessScore += questionCount * 3;

  // Hesitation markers (um, uh, like, you know)
  const hesitationWords = ['um', 'uh', 'like', 'you know', 'sort of', 'kind of', 'i guess', 'maybe'];
  hesitationWords.forEach(kw => { if (lowerText.includes(kw)) nervousnessScore += 6; confidenceScore -= 3; });

  // "I don't know" patterns
  if (lowerText.includes("i don't know") || lowerText.includes("not sure")) {
    confidenceScore -= 15;
    nervousnessScore += 10;
  }

  // Length bonus for confidence
  if (wordCount > 20) confidenceScore += 5;
  if (wordCount > 40) confidenceScore += 5;

  // Clamp all scores
  confidenceScore = Math.max(5, Math.min(100, confidenceScore));
  enthusiasmScore = Math.max(5, Math.min(100, enthusiasmScore));
  nervousnessScore = Math.max(0, Math.min(100, nervousnessScore));
  clarityScore = Math.max(5, Math.min(100, clarityScore));
  positivityScore = Math.max(5, Math.min(100, positivityScore));

  // Determine dominant emotion
  let emotionLabel = 'Neutral';
  if (nervousnessScore > 55) {
    emotionLabel = nervousnessScore > 75 ? 'Very Nervous' : nervousnessScore > 45 ? 'Nervous' : 'Slightly Nervous';
  } else if (confidenceScore > 60 && enthusiasmScore > 55) {
    emotionLabel = 'Very Confident';
  } else if (confidenceScore > 50) {
    emotionLabel = 'Confident';
  } else if (enthusiasmScore > 55) {
    emotionLabel = 'Enthusiastic';
  } else if (positivityScore > 55) {
    emotionLabel = 'Positive';
  } else if (clarityScore > 60) {
    emotionLabel = 'Thoughtful';
  } else if (nervousnessScore > 30) {
    emotionLabel = 'Uncertain';
  } else if (confidenceScore > 35 && nervousnessScore > 25) {
    emotionLabel = 'Mixed';
  } else {
    emotionLabel = 'Calm';
  }

  const emoji = emotionEmojis[emotionLabel] || '😐';
  const confidencePercent = Math.round(confidenceScore);

  return {
    confidence: Math.round(confidenceScore),
    enthusiasm: Math.round(enthusiasmScore),
    nervousness: Math.round(nervousnessScore),
    clarity: Math.round(clarityScore),
    positivity: Math.round(positivityScore),
    emotionLabel,
    emoji,
    confidencePercent,
  };
}

// ---- SCREEN MANAGEMENT ----
function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(screenId).classList.add('active');
  state.currentScreen = screenId;
}

// ---- DIFFICULTY SELECTION ----
function selectDifficulty(btn, level) {
  document.querySelectorAll('.diff-btn').forEach(b => {
    b.classList.remove('border-accent-500', 'text-accent-400', 'bg-accent-500/10', 'border-emerald-500', 'text-emerald-400', 'bg-emerald-500/10', 'border-rose-500', 'text-rose-400', 'bg-rose-500/10');
    b.classList.add('border-dark-600');
  });
  state.difficulty = level;
  const colorMap = { easy: 'emerald', medium: 'accent', hard: 'rose' };
  const c = colorMap[level];
  btn.classList.remove('border-dark-600');
  btn.classList.add(`border-${c}-500`, `text-${c}-400`, `bg-${c}-500/10`);
}

// ---- START INTERVIEW ----
function startInterview() {
  const name = document.getElementById('input-name').value.trim() || 'Candidate';
  const role = document.getElementById('input-role').value;

  state.userName = name;
  state.userRole = role;
  state.questions = questionDB[role]?.[state.difficulty] || questionDB['software-engineer']['medium'];
  state.currentQuestionIndex = 0;
  state.responses = [];
  state.emotions = [];
  state.elapsedSeconds = 0;
  state.totalWords = 0;
  state.interviewActive = true;

  // Shuffle questions
  state.questions = [...state.questions].sort(() => Math.random() - 0.5);

  // Update header
  const roleLabel = role.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  document.getElementById('header-role').textContent = roleLabel;
  document.getElementById('question-counter').textContent = `1/${state.questions.length}`;

  showScreen('interview-screen');
  startTimer();
  askQuestion();
  rotateTips();
  initEmotionChart();
  lucide.createIcons();
}

// ---- TIMER ----
function startTimer() {
  clearInterval(state.timerInterval);
  state.timerInterval = setInterval(() => {
    state.elapsedSeconds++;
    const min = String(Math.floor(state.elapsedSeconds / 60)).padStart(2, '0');
    const sec = String(state.elapsedSeconds % 60).padStart(2, '0');
    document.getElementById('timer').textContent = `${min}:${sec}`;
  }, 1000);
}

// ---- ASK QUESTION ----
function askQuestion() {
  const container = document.getElementById('chat-container');
  const q = state.questions[state.currentQuestionIndex];
  const progress = ((state.currentQuestionIndex) / state.questions.length) * 100;
  document.getElementById('progress-bar').style.width = `${progress}%`;
  document.getElementById('question-counter').textContent = `${state.currentQuestionIndex + 1}/${state.questions.length}`;

  // AI message
  const msgDiv = document.createElement('div');
  msgDiv.className = 'chat-msg flex gap-3 items-start';
  msgDiv.innerHTML = `
    <div class="w-8 h-8 rounded-full bg-gradient-to-br from-accent-500 to-violet-500 flex items-center justify-center flex-shrink-0 mt-1">
      <i data-lucide="bot" class="w-4 h-4 text-white"></i>
    </div>
    <div class="flex-1">
      <div class="flex items-center gap-2 mb-1">
        <span class="text-sm font-semibold text-accent-400">AI Interviewer</span>
        <span class="text-xs text-dark-500">${getCurrentTime()}</span>
      </div>
      <div class="glass rounded-xl rounded-tl-none p-4 max-w-xl">
        <p class="text-dark-200 leading-relaxed">${q}</p>
      </div>
    </div>
  `;
  container.appendChild(msgDiv);
  lucide.createIcons();
  scrollToBottom();

  // Focus input
  setTimeout(() => document.getElementById('response-input').focus(), 300);
}

function getCurrentTime() {
  const now = new Date();
  return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

// ---- SUBMIT RESPONSE ----
function submitResponse() {
  const input = document.getElementById('response-input');
  const text = input.value.trim();
  if (!text) return;

  const container = document.getElementById('chat-container');

  // User message
  const msgDiv = document.createElement('div');
  msgDiv.className = 'chat-msg flex gap-3 items-start justify-end';
  msgDiv.innerHTML = `
    <div class="flex-1 flex flex-col items-end">
      <div class="flex items-center gap-2 mb-1">
        <span class="text-xs text-dark-500">${getCurrentTime()}</span>
        <span class="text-sm font-semibold text-emerald-400">${state.userName}</span>
      </div>
      <div class="bg-accent-500/20 border border-accent-500/30 rounded-xl rounded-tr-none p-4 max-w-xl">
        <p class="text-dark-200 leading-relaxed">${text}</p>
      </div>
    </div>
    <div class="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center flex-shrink-0 mt-1">
      <i data-lucide="user" class="w-4 h-4 text-white"></i>
    </div>
  `;
  container.appendChild(msgDiv);

  // Analyze emotion
  const emotion = analyzeEmotion(text);
  state.emotions.push(emotion);
  state.responses.push({ question: state.questions[state.currentQuestionIndex], response: text, emotion });
  state.totalWords += text.split(/\s+/).length;

  // Update emotion UI
  updateEmotionPanel(emotion);
  updateEmotionChart(emotion);

  // Clear input
  input.value = '';

  // Show typing indicator then next question
  showTypingIndicator();

  setTimeout(() => {
    removeTypingIndicator();
    state.currentQuestionIndex++;

    if (state.currentQuestionIndex < state.questions.length) {
      // Give feedback first
      giveFeedback(emotion);
      setTimeout(() => askQuestion(), 1500);
    } else {
      // Interview complete
      giveFeedback(emotion);
      setTimeout(() => completeInterview(), 1500);
    }
  }, 1500 + Math.random() * 1000);

  scrollToBottom();
  lucide.createIcons();
}

// ---- GIVE FEEDBACK ----
function giveFeedback(emotion) {
  const container = document.getElementById('chat-container');
  let feedbackText = '';

  if (emotion.confidence > 65) {
    feedbackText = "Great confidence in your response! 👍";
  } else if (emotion.confidence > 45) {
    feedbackText = "Decent response. Try to be more assertive in your answers.";
  } else {
    feedbackText = "Try to project more confidence. Use stronger language and specific examples.";
  }

  if (emotion.nervousness > 50) {
    feedbackText += " I noticed some hesitation — take a breath and speak from your experience.";
  }

  if (emotion.enthusiasm > 60) {
    feedbackText += " Your enthusiasm really comes through! ✨";
  }

  if (emotion.clarity < 30) {
    feedbackText += " Try to structure your answers more clearly with specific examples.";
  }

  const msgDiv = document.createElement('div');
  msgDiv.className = 'chat-msg flex gap-3 items-start';
  msgDiv.innerHTML = `
    <div class="w-8 h-8 rounded-full bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center flex-shrink-0 mt-1">
      <i data-lucide="sparkles" class="w-4 h-4 text-white"></i>
    </div>
    <div class="flex-1">
      <div class="flex items-center gap-2 mb-1">
        <span class="text-sm font-semibold text-amber-400">Coach Feedback</span>
        <span class="text-xs text-dark-500">${getCurrentTime()}</span>
      </div>
      <div class="glass rounded-xl rounded-tl-none p-3 max-w-xl border-l-2 border-amber-500/50">
        <p class="text-sm text-dark-300 leading-relaxed">${feedbackText}</p>
      </div>
    </div>
  `;
  container.appendChild(msgDiv);
  scrollToBottom();
  lucide.createIcons();
}

// ---- TYPING INDICATOR ----
function showTypingIndicator() {
  const container = document.getElementById('chat-container');
  const div = document.createElement('div');
  div.id = 'typing-indicator';
  div.className = 'chat-msg flex gap-3 items-start';
  div.innerHTML = `
    <div class="w-8 h-8 rounded-full bg-gradient-to-br from-accent-500 to-violet-500 flex items-center justify-center flex-shrink-0 mt-1">
      <i data-lucide="bot" class="w-4 h-4 text-white"></i>
    </div>
    <div class="glass rounded-xl rounded-tl-none p-3 flex items-center gap-1.5">
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
    </div>
  `;
  container.appendChild(div);
  scrollToBottom();
  lucide.createIcons();
}

function removeTypingIndicator() {
  const el = document.getElementById('typing-indicator');
  if (el) el.remove();
}

// ---- UPDATE EMOTION PANEL ----
function updateEmotionPanel(emotion) {
  document.getElementById('emotion-emoji').textContent = emotion.emoji;
  document.getElementById('emotion-label').textContent = emotion.emotionLabel;
  document.getElementById('emotion-confidence').textContent = `Confidence: ${emotion.confidencePercent}%`;

  // Update bars
  animateBar('confidence', emotion.confidence, 'emerald');
  animateBar('enthusiasm', emotion.enthusiasm, 'amber');
  animateBar('nervousness', emotion.nervousness, 'rose');
  animateBar('clarity', emotion.clarity, 'accent');
  animateBar('positivity', emotion.positivity, 'violet');

  // Emotion preview
  document.getElementById('emotion-preview').textContent = `Detected: ${emotion.emotionLabel} ${emotion.emoji}`;
}

function animateBar(name, value, color) {
  const bar = document.getElementById(`bar-${name}-fill`);
  const label = document.getElementById(`bar-${name}`);
  if (bar) bar.style.width = `${value}%`;
  if (label) label.textContent = `${value}%`;
}

// ---- EMOTION CHART ----
function initEmotionChart() {
  const ctx = document.getElementById('emotion-chart').getContext('2d');
  if (state.emotionChart) state.emotionChart.destroy();

  state.emotionChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: [],
      datasets: [
        {
          label: 'Confidence',
          data: [],
          borderColor: '#10b981',
          backgroundColor: 'rgba(16,185,129,0.1)',
          fill: true,
          tension: 0.4,
          pointRadius: 3,
          pointBackgroundColor: '#10b981',
          borderWidth: 2,
        },
        {
          label: 'Nervousness',
          data: [],
          borderColor: '#f43f5e',
          backgroundColor: 'rgba(244,63,94,0.1)',
          fill: true,
          tension: 0.4,
          pointRadius: 3,
          pointBackgroundColor: '#f43f5e',
          borderWidth: 2,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: {
          display: true,
          grid: { color: 'rgba(71,85,105,0.2)' },
          ticks: { color: '#64748b', font: { size: 10 } },
        },
        y: {
          display: true,
          min: 0,
          max: 100,
          grid: { color: 'rgba(71,85,105,0.2)' },
          ticks: { color: '#64748b', font: { size: 10 } },
        },
      },
      plugins: {
        legend: {
          display: true,
          labels: { color: '#94a3b8', font: { size: 10 }, boxWidth: 12, padding: 8 },
        },
      },
      animation: { duration: 600 },
    },
  });
}

function updateEmotionChart(emotion) {
  const chart = state.emotionChart;
  if (!chart) return;

  const qNum = state.emotions.length;
  chart.data.labels.push(`Q${qNum}`);
  chart.data.datasets[0].data.push(emotion.confidence);
  chart.data.datasets[1].data.push(emotion.nervousness);
  chart.update();
}

// ---- TIPS ROTATION ----
function rotateTips() {
  const tipEl = document.getElementById('current-tip');
  let tipIndex = 0;
  setInterval(() => {
    tipIndex = (tipIndex + 1) % interviewTips.length;
    tipEl.style.opacity = 0;
    setTimeout(() => {
      tipEl.textContent = interviewTips[tipIndex];
      tipEl.style.opacity = 1;
    }, 300);
  }, 12000);
}

// ---- VOICE INPUT ----
function toggleVoiceInput() {
  if (state.isRecording) {
    stopVoiceInput();
  } else {
    startVoiceInput();
  }
}

function startVoiceInput() {
  if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
    alert('Voice input is not supported in this browser. Please use Chrome or Edge.');
    return;
  }

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  state.recognition = new SpeechRecognition();
  state.recognition.continuous = true;
  state.recognition.interimResults = true;
  state.recognition.lang = 'en-US';

  const input = document.getElementById('response-input');
  const voiceBtn = document.getElementById('voice-btn');
  const voiceStatus = document.getElementById('voice-status');

  state.recognition.onstart = () => {
    state.isRecording = true;
    voiceBtn.classList.add('bg-rose-500/20', 'border-rose-500');
    voiceBtn.classList.remove('bg-dark-700', 'border-dark-600');
    voiceStatus.classList.remove('hidden');
  };

  state.recognition.onresult = (event) => {
    let transcript = '';
    for (let i = event.resultIndex; i < event.results.length; i++) {
      transcript += event.results[i][0].transcript;
    }
    input.value = transcript;
  };

  state.recognition.onerror = (event) => {
    console.error('Speech recognition error:', event.error);
    stopVoiceInput();
  };

  state.recognition.onend = () => {
    if (state.isRecording) {
      // Restart if still recording
      try { state.recognition.start(); } catch(e) {}
    }
  };

  try {
    state.recognition.start();
  } catch(e) {
    console.error('Could not start speech recognition:', e);
  }
}

function stopVoiceInput() {
  state.isRecording = false;
  if (state.recognition) {
    state.recognition.stop();
  }
  const voiceBtn = document.getElementById('voice-btn');
  const voiceStatus = document.getElementById('voice-status');
  voiceBtn.classList.remove('bg-rose-500/20', 'border-rose-500');
  voiceBtn.classList.add('bg-dark-700', 'border-dark-600');
  voiceStatus.classList.add('hidden');
}

// ---- KEYBOARD HANDLER ----
function handleKeyDown(event) {
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault();
    submitResponse();
  }
}

// ---- SCROLL ----
function scrollToBottom() {
  const container = document.getElementById('chat-container');
  setTimeout(() => { container.scrollTop = container.scrollHeight; }, 100);
}

// ---- COMPLETE INTERVIEW ----
function completeInterview() {
  state.interviewActive = false;
  clearInterval(state.timerInterval);
  stopVoiceInput();

  showScreen('results-screen');
  renderResults();
  lucide.createIcons();
}

function endInterviewEarly() {
  if (state.responses.length === 0) {
    if (confirm('Are you sure you want to end the interview? No responses have been recorded.')) {
      goHome();
    }
    return;
  }
  if (confirm('Are you sure you want to end the interview early? Your results will be based on the questions answered so far.')) {
    completeInterview();
  }
}

// ---- RENDER RESULTS ----
function renderResults() {
  // Calculate overall score
  const avgConfidence = average(state.emotions.map(e => e.confidence));
  const avgEnthusiasm = average(state.emotions.map(e => e.enthusiasm));
  const avgNervousness = average(state.emotions.map(e => e.nervousness));
  const avgClarity = average(state.emotions.map(e => e.clarity));
  const avgPositivity = average(state.emotions.map(e => e.positivity));

  // Weighted score: confidence 30%, clarity 25%, positivity 20%, enthusiasm 15%, (100-nervousness) 10%
  const overallScore = Math.round(
    avgConfidence * 0.30 +
    avgClarity * 0.25 +
    avgPositivity * 0.20 +
    avgEnthusiasm * 0.15 +
    (100 - avgNervousness) * 0.10
  );

  // Animate score
  animateScore(overallScore);

  // Score label and description
  let label, description;
  if (overallScore >= 85) { label = 'Outstanding! 🌟'; description = 'You demonstrated exceptional interview skills. You\'re ready to ace that interview!'; }
  else if (overallScore >= 70) { label = 'Great Performance! 🎉'; description = 'Strong responses with good confidence and clarity. Minor improvements needed.'; }
  else if (overallScore >= 55) { label = 'Good Effort! 💪'; description = 'Solid foundation with room for growth. Focus on confidence and structure.'; }
  else if (overallScore >= 40) { label = 'Needs Improvement 📝'; description = 'Practice will help significantly. Focus on being more confident and structured.'; }
  else { label = 'Keep Practicing! 🔄'; description = 'Don\'t worry — interviews get easier with practice. Focus on building confidence.'; }

  document.getElementById('score-label').textContent = label;
  document.getElementById('score-description').textContent = description;

  // Badges
  const badges = [];
  if (avgConfidence > 60) badges.push({ text: 'Confident Speaker', color: 'emerald' });
  if (avgEnthusiasm > 55) badges.push({ text: 'Enthusiastic', color: 'amber' });
  if (avgNervousness < 30) badges.push({ text: 'Calm Under Pressure', color: 'accent' });
  if (avgClarity > 55) badges.push({ text: 'Clear Communicator', color: 'violet' });
  if (avgPositivity > 60) badges.push({ text: 'Positive Attitude', color: 'rose' });
  if (state.totalWords > 200) badges.push({ text: 'Detailed Responses', color: 'accent' });

  const badgesContainer = document.getElementById('score-badges');
  badgesContainer.innerHTML = badges.map(b =>
    `<span class="px-3 py-1 rounded-full text-xs font-medium bg-${b.color}-500/20 text-${b.color}-400 border border-${b.color}-500/30">${b.text}</span>`
  ).join('');

  // Stats
  document.getElementById('stat-questions').textContent = state.responses.length;
  const min = Math.floor(state.elapsedSeconds / 60);
  const sec = state.elapsedSeconds % 60;
  document.getElementById('stat-duration').textContent = `${min}:${String(sec).padStart(2, '0')}`;
  document.getElementById('stat-words').textContent = state.totalWords;

  // Average emotion label
  const avgEmotion = state.emotions[Math.floor(state.emotions.length / 2)] || { emotionLabel: '--' };
  document.getElementById('stat-avg-emotion').textContent = avgEmotion.emotionLabel;

  // Radar chart
  renderRadarChart(avgConfidence, avgEnthusiasm, avgNervousness, avgClarity, avgPositivity);

  // Line chart
  renderLineChart();

  // Question review
  renderQuestionReview();
}

function animateScore(target) {
  const scoreEl = document.getElementById('overall-score');
  const ringEl = document.getElementById('score-ring');
  const circumference = 440;
  const offset = circumference - (target / 100) * circumference;

  // Animate ring
  setTimeout(() => { ringEl.style.strokeDashoffset = offset; }, 300);

  // Animate number
  let current = 0;
  const step = target / 40;
  const interval = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(interval);
    }
    scoreEl.textContent = Math.round(current);
  }, 30);
}

function renderRadarChart(conf, enth, nerv, clar, pos) {
  const ctx = document.getElementById('result-radar-chart').getContext('2d');
  new Chart(ctx, {
    type: 'radar',
    data: {
      labels: ['Confidence', 'Enthusiasm', 'Calmness', 'Clarity', 'Positivity'],
      datasets: [{
        label: 'Your Scores',
        data: [conf, enth, 100 - nerv, clar, pos],
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59,130,246,0.15)',
        borderWidth: 2,
        pointBackgroundColor: '#3b82f6',
        pointBorderColor: '#3b82f6',
        pointRadius: 4,
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        r: {
          min: 0,
          max: 100,
          ticks: { display: false, stepSize: 20 },
          grid: { color: 'rgba(71,85,105,0.3)' },
          pointLabels: { color: '#94a3b8', font: { size: 11 } },
          angleLines: { color: 'rgba(71,85,105,0.3)' },
        },
      },
      plugins: {
        legend: { display: false },
      },
    },
  });
}

function renderLineChart() {
  const ctx = document.getElementById('result-line-chart').getContext('2d');
  const labels = state.emotions.map((_, i) => `Q${i + 1}`);
  new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [
        {
          label: 'Confidence',
          data: state.emotions.map(e => e.confidence),
          borderColor: '#10b981',
          backgroundColor: 'rgba(16,185,129,0.1)',
          fill: true,
          tension: 0.4,
          borderWidth: 2,
          pointRadius: 4,
          pointBackgroundColor: '#10b981',
        },
        {
          label: 'Nervousness',
          data: state.emotions.map(e => e.nervousness),
          borderColor: '#f43f5e',
          backgroundColor: 'rgba(244,63,94,0.1)',
          fill: true,
          tension: 0.4,
          borderWidth: 2,
          pointRadius: 4,
          pointBackgroundColor: '#f43f5e',
        },
        {
          label: 'Clarity',
          data: state.emotions.map(e => e.clarity),
          borderColor: '#3b82f6',
          backgroundColor: 'rgba(59,130,246,0.1)',
          fill: true,
          tension: 0.4,
          borderWidth: 2,
          pointRadius: 4,
          pointBackgroundColor: '#3b82f6',
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: { grid: { color: 'rgba(71,85,105,0.2)' }, ticks: { color: '#64748b' } },
        y: { min: 0, max: 100, grid: { color: 'rgba(71,85,105,0.2)' }, ticks: { color: '#64748b' } },
      },
      plugins: {
        legend: { labels: { color: '#94a3b8', font: { size: 11 }, boxWidth: 12, padding: 10 } },
      },
    },
  });
}

function renderQuestionReview() {
  const container = document.getElementById('question-review');
  container.innerHTML = state.responses.map((r, i) => {
    const e = r.emotion;
    const scoreColor = e.confidence > 60 ? 'emerald' : e.confidence > 40 ? 'amber' : 'rose';
    return `
      <div class="bg-dark-800/40 rounded-lg p-4 border border-dark-700 hover:border-dark-600 transition-colors">
        <div class="flex items-start justify-between mb-2">
          <div class="flex items-center gap-2">
            <span class="w-6 h-6 rounded-full bg-${scoreColor}-500/20 text-${scoreColor}-400 flex items-center justify-center text-xs font-bold">${i + 1}</span>
            <span class="text-sm font-medium text-dark-200">Question ${i + 1}</span>
          </div>
          <span class="text-xs px-2 py-0.5 rounded-full bg-${scoreColor}-500/20 text-${scoreColor}-400">${e.emoji} ${e.emotionLabel}</span>
        </div>
        <p class="text-xs text-dark-400 mb-2">${r.question}</p>
        <p class="text-sm text-dark-300 mb-3 line-clamp-2">${r.response}</p>
        <div class="flex gap-4 text-xs">
          <span class="text-emerald-400">Confidence: ${e.confidence}%</span>
          <span class="text-amber-400">Enthusiasm: ${e.enthusiasm}%</span>
          <span class="text-accent-400">Clarity: ${e.clarity}%</span>
        </div>
      </div>
    `;
  }).join('');
}

// ---- UTILITY ----
function average(arr) {
  if (!arr.length) return 0;
  return Math.round(arr.reduce((a, b) => a + b, 0) / arr.length);
}

function restartInterview() {
  startInterview();
}

function goHome() {
  clearInterval(state.timerInterval);
  stopVoiceInput();
  state.interviewActive = false;
  showScreen('welcome-screen');
}

// ---- INIT ----
document.addEventListener('DOMContentLoaded', () => {
  lucide.createIcons();
  // Add transition to tip text
  const tipEl = document.getElementById('current-tip');
  if (tipEl) tipEl.style.transition = 'opacity 0.3s ease';
});