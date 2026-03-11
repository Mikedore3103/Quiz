const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answer-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const homeButton = document.getElementById("home-btn");
const progressBar = document.getElementById("progress");
const categorySelect = document.getElementById("category-select");
const difficultySelect = document.getElementById("difficulty-select");
const timerToggle = document.getElementById("timer-toggle");
const timerContainer = document.getElementById("timer-container");
const timerSpan = document.getElementById("timer");
const highScoreSpan = document.getElementById("high-score");
const currentCategorySpan = document.getElementById("current-category");
const currentDifficultySpan = document.getElementById("current-difficulty");
const streakSpan = document.getElementById("streak");
const streakIndicator = document.getElementById("streak-indicator");
const percentageSpan = document.getElementById("percentage");
const scoreCircle = document.getElementById("score-circle");
const correctAnswersSpan = document.getElementById("correct-answers");
const wrongAnswersSpan = document.getElementById("wrong-answers");
const bestStreakSpan = document.getElementById("best-streak");
const avgTimeSpan = document.getElementById("avg-time");
const newHighScoreDiv = document.getElementById("new-high-score");

// Enhanced Question Bank with Categories and Difficulty
const allQuestions = [
  // General Knowledge - Easy
  {
    question: "What is the capital of France?",
    answers: [
      { text: "London", correct: false },
      { text: "Berlin", correct: false },
      { text: "Paris", correct: true },
      { text: "Madrid", correct: false },
    ],
    category: "general",
    difficulty: "easy"
  },
  {
    question: "How many days are in a week?",
    answers: [
      { text: "5", correct: false },
      { text: "6", correct: false },
      { text: "7", correct: true },
      { text: "8", correct: false },
    ],
    category: "general",
    difficulty: "easy"
  },
  // Science - Easy
  {
    question: "Which planet is known as the Red Planet?",
    answers: [
      { text: "Venus", correct: false },
      { text: "Mars", correct: true },
      { text: "Jupiter", correct: false },
      { text: "Saturn", correct: false },
    ],
    category: "science",
    difficulty: "easy"
  },
  {
    question: "What do plants need to make food?",
    answers: [
      { text: "Sunlight", correct: true },
      { text: "Darkness", correct: false },
      { text: "Music", correct: false },
      { text: "Television", correct: false },
    ],
    category: "science",
    difficulty: "easy"
  },
  // Geography - Easy
  {
    question: "What is the largest ocean on Earth?",
    answers: [
      { text: "Atlantic Ocean", correct: false },
      { text: "Indian Ocean", correct: false },
      { text: "Arctic Ocean", correct: false },
      { text: "Pacific Ocean", correct: true },
    ],
    category: "geography",
    difficulty: "easy"
  },
  {
    question: "Which continent is the largest?",
    answers: [
      { text: "Africa", correct: false },
      { text: "Asia", correct: true },
      { text: "Europe", correct: false },
      { text: "North America", correct: false },
    ],
    category: "geography",
    difficulty: "easy"
  },
  // Technology - Easy
  {
    question: "Which of these is NOT a programming language?",
    answers: [
      { text: "Java", correct: false },
      { text: "Python", correct: false },
      { text: "Banana", correct: true },
      { text: "JavaScript", correct: false },
    ],
    category: "technology",
    difficulty: "easy"
  },
  {
    question: "What does CPU stand for?",
    answers: [
      { text: "Central Processing Unit", correct: true },
      { text: "Computer Personal Unit", correct: false },
      { text: "Central Program Utility", correct: false },
      { text: "Computer Processing Utility", correct: false },
    ],
    category: "technology",
    difficulty: "easy"
  },
  // General Knowledge - Medium
  {
    question: "Who painted the Mona Lisa?",
    answers: [
      { text: "Vincent van Gogh", correct: false },
      { text: "Leonardo da Vinci", correct: true },
      { text: "Pablo Picasso", correct: false },
      { text: "Michelangelo", correct: false },
    ],
    category: "general",
    difficulty: "medium"
  },
  {
    question: "What is the smallest country in the world?",
    answers: [
      { text: "Monaco", correct: false },
      { text: "Vatican City", correct: true },
      { text: "San Marino", correct: false },
      { text: "Liechtenstein", correct: false },
    ],
    category: "general",
    difficulty: "medium"
  },
  // Science - Medium
  {
    question: "What is the chemical symbol for gold?",
    answers: [
      { text: "Go", correct: false },
      { text: "Gd", correct: false },
      { text: "Au", correct: true },
      { text: "Ag", correct: false },
    ],
    category: "science",
    difficulty: "medium"
  },
  {
    question: "What is the speed of light?",
    answers: [
      { text: "300,000 km/s", correct: true },
      { text: "150,000 km/s", correct: false },
      { text: "450,000 km/s", correct: false },
      { text: "200,000 km/s", correct: false },
    ],
    category: "science",
    difficulty: "medium"
  },
  // Geography - Medium
  {
    question: "What is the capital of Australia?",
    answers: [
      { text: "Sydney", correct: false },
      { text: "Melbourne", correct: false },
      { text: "Canberra", correct: true },
      { text: "Brisbane", correct: false },
    ],
    category: "geography",
    difficulty: "medium"
  },
  {
    question: "Which river is the longest in the world?",
    answers: [
      { text: "Amazon", correct: false },
      { text: "Nile", correct: true },
      { text: "Mississippi", correct: false },
      { text: "Yangtze", correct: false },
    ],
    category: "geography",
    difficulty: "medium"
  },
  // Technology - Medium
  {
    question: "Who is known as the father of computers?",
    answers: [
      { text: "Steve Jobs", correct: false },
      { text: "Bill Gates", correct: false },
      { text: "Charles Babbage", correct: true },
      { text: "Alan Turing", correct: false },
    ],
    category: "technology",
    difficulty: "medium"
  },
  {
    question: "What year was the first iPhone released?",
    answers: [
      { text: "2005", correct: false },
      { text: "2007", correct: true },
      { text: "2009", correct: false },
      { text: "2010", correct: false },
    ],
    category: "technology",
    difficulty: "medium"
  },
  // General Knowledge - Hard
  {
    question: "What is the rarest blood type?",
    answers: [
      { text: "O negative", correct: false },
      { text: "AB negative", correct: true },
      { text: "B negative", correct: false },
      { text: "A negative", correct: false },
    ],
    category: "general",
    difficulty: "hard"
  },
  {
    question: "In which year did World War I begin?",
    answers: [
      { text: "1912", correct: false },
      { text: "1914", correct: true },
      { text: "1916", correct: false },
      { text: "1918", correct: false },
    ],
    category: "general",
    difficulty: "hard"
  },
  // Science - Hard
  {
    question: "What is the powerhouse of the cell?",
    answers: [
      { text: "Nucleus", correct: false },
      { text: "Ribosome", correct: false },
      { text: "Mitochondria", correct: true },
      { text: "Chloroplast", correct: false },
    ],
    category: "science",
    difficulty: "hard"
  },
  {
    question: "What is the atomic number of Carbon?",
    answers: [
      { text: "4", correct: false },
      { text: "6", correct: true },
      { text: "8", correct: false },
      { text: "12", correct: false },
    ],
    category: "science",
    difficulty: "hard"
  },
  // Geography - Hard
  {
    question: "What is the capital of Kazakhstan?",
    answers: [
      { text: "Almaty", correct: false },
      { text: "Astana", correct: true },
      { text: "Bishkek", correct: false },
      { text: "Tashkent", correct: false },
    ],
    category: "geography",
    difficulty: "hard"
  },
  {
    question: "Which country has the most time zones?",
    answers: [
      { text: "Russia", correct: false },
      { text: "USA", correct: false },
      { text: "France", correct: true },
      { text: "China", correct: false },
    ],
    category: "geography",
    difficulty: "hard"
  },
  // Technology - Hard
  {
    question: "What does HTML stand for?",
    answers: [
      { text: "Hyper Text Markup Language", correct: true },
      { text: "High Tech Modern Language", correct: false },
      { text: "Home Tool Markup Language", correct: false },
      { text: "Hyperlinks and Text Markup Language", correct: false },
    ],
    category: "technology",
    difficulty: "hard"
  },
  {
    question: "Which company developed the Java programming language?",
    answers: [
      { text: "Microsoft", correct: false },
      { text: "Apple", correct: false },
      { text: "Sun Microsystems", correct: true },
      { text: "IBM", correct: false },
    ],
    category: "technology",
    difficulty: "hard"
  },
];

// QUIZ STATE VARS
let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;
let selectedQuestions = [];
let timerEnabled = true;
let timeLeft = 15;
let timerInterval = null;
let currentStreak = 0;
let bestStreak = 0;
let questionTimes = [];
let questionStartTime = 0;
let wrongAnswers = 0;

// Load high score from localStorage
let highScore = localStorage.getItem('quizHighScore') || 0;
highScoreSpan.textContent = highScore;

// Event listeners
startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);
homeButton.addEventListener("click", goHome);

// Utility Functions
function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function filterQuestions() {
  const category = categorySelect.value;
  const difficulty = difficultySelect.value;
  
  let filtered = allQuestions;
  
  // Filter by category
  if (category !== 'all') {
    filtered = filtered.filter(q => q.category === category);
  }
  
  // Filter by difficulty
  if (difficulty !== 'mixed') {
    filtered = filtered.filter(q => q.difficulty === difficulty);
  }
  
  // Shuffle and select 10 questions
  const shuffled = shuffleArray(filtered);
  return shuffled.slice(0, Math.min(10, shuffled.length));
}

function startTimer() {
  if (!timerEnabled) {
    timerContainer.classList.add('hidden');
    return;
  }
  
  timerContainer.classList.remove('hidden');
  timeLeft = 15;
  timerSpan.textContent = timeLeft;
  timerContainer.classList.remove('warning');
  
  timerInterval = setInterval(() => {
    timeLeft--;
    timerSpan.textContent = timeLeft;
    
    if (timeLeft <= 5) {
      timerContainer.classList.add('warning');
    }
    
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      handleTimeout();
    }
  }, 1000);
}

function stopTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}

function handleTimeout() {
  if (answersDisabled) return;
  
  answersDisabled = true;
  currentStreak = 0;
  wrongAnswers++;
  streakSpan.textContent = currentStreak;
  
  // Record time
  const timeTaken = 15;
  questionTimes.push(timeTaken);
  
  // Highlight correct answer
  Array.from(answersContainer.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    }
  });
  
  setTimeout(() => {
    currentQuestionIndex++;
    if (currentQuestionIndex < selectedQuestions.length) {
      showQuestion();
    } else {
      showResults();
    }
  }, 1500);
}

function startQuiz() {
  // Reset vars
  currentQuestionIndex = 0;
  score = 0;
  wrongAnswers = 0;
  currentStreak = 0;
  bestStreak = 0;
  questionTimes = [];
  scoreSpan.textContent = 0;
  streakSpan.textContent = 0;
  
  // Get settings
  timerEnabled = timerToggle.checked;
  
  // Filter and select questions
  selectedQuestions = filterQuestions();
  
  if (selectedQuestions.length === 0) {
    alert("No questions available for the selected criteria!");
    return;
  }
  
  totalQuestionsSpan.textContent = selectedQuestions.length;
  
  // Update category and difficulty display
  const categoryText = categorySelect.options[categorySelect.selectedIndex].text;
  const difficultyText = difficultySelect.options[difficultySelect.selectedIndex].text;
  currentCategorySpan.textContent = categoryText;
  currentDifficultySpan.textContent = difficultyText;
  
  startScreen.classList.remove("active");
  quizScreen.classList.add("active");
  
  showQuestion();
}

function showQuestion() {
  // Reset state
  answersDisabled = false;
  stopTimer();
  
  const currentQuestion = selectedQuestions[currentQuestionIndex];
  
  currentQuestionSpan.textContent = currentQuestionIndex + 1;
  
  const progressPercent = (currentQuestionIndex / selectedQuestions.length) * 100;
  progressBar.style.width = progressPercent + "%";
  
  questionText.textContent = currentQuestion.question;
  
  answersContainer.innerHTML = "";
  
  // Shuffle answers
  const shuffledAnswers = shuffleArray(currentQuestion.answers);
  
  shuffledAnswers.forEach((answer) => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("answer-btn");
    button.dataset.correct = answer.correct;
    button.addEventListener("click", selectAnswer);
    answersContainer.appendChild(button);
  });
  
  // Start timer and record start time
  questionStartTime = Date.now();
  startTimer();
}

function selectAnswer(event) {
  // Optimization check
  if (answersDisabled) return;
  
  answersDisabled = true;
  stopTimer();
  
  // Record time taken
  const timeTaken = Math.round((Date.now() - questionStartTime) / 1000);
  questionTimes.push(timeTaken);
  
  const selectedButton = event.target;
  const isCorrect = selectedButton.dataset.correct === "true";
  
  // Highlight answers
  Array.from(answersContainer.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    } else if (button === selectedButton) {
      button.classList.add("incorrect");
    }
  });
  
  if (isCorrect) {
    score++;
    currentStreak++;
    if (currentStreak > bestStreak) {
      bestStreak = currentStreak;
    }
    scoreSpan.textContent = score;
    streakSpan.textContent = currentStreak;
  } else {
    currentStreak = 0;
    wrongAnswers++;
    streakSpan.textContent = currentStreak;
  }
  
  setTimeout(() => {
    currentQuestionIndex++;
    
    // Check if there are more questions or if the quiz is over
    if (currentQuestionIndex < selectedQuestions.length) {
      showQuestion();
    } else {
      showResults();
    }
  }, 1000);
}

function showResults() {
  stopTimer();
  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");
  
  const totalQuestions = selectedQuestions.length;
  const percentage = Math.round((score / totalQuestions) * 100);
  
  // Animate score circle
  const circumference = 2 * Math.PI * 90;
  const offset = circumference - (percentage / 100) * circumference;
  scoreCircle.style.strokeDashoffset = offset;
  
  // Update stats
  percentageSpan.textContent = percentage;
  correctAnswersSpan.textContent = score;
  wrongAnswersSpan.textContent = wrongAnswers;
  bestStreakSpan.textContent = bestStreak;
  
  // Calculate average time
  const avgTime = questionTimes.length > 0 
    ? Math.round(questionTimes.reduce((a, b) => a + b, 0) / questionTimes.length)
    : 0;
  avgTimeSpan.textContent = avgTime;
  
  // Update result message
  if (percentage === 100) {
    resultMessage.textContent = "🎉 Perfect! You're a genius!";
  } else if (percentage >= 80) {
    resultMessage.textContent = "🌟 Excellent! Outstanding performance!";
  } else if (percentage >= 60) {
    resultMessage.textContent = "👍 Good job! Keep it up!";
  } else if (percentage >= 40) {
    resultMessage.textContent = "💪 Not bad! Practice makes perfect!";
  } else {
    resultMessage.textContent = "📚 Keep learning! You'll improve!";
  }
  
  // Check for new high score
  if (score > highScore) {
    highScore = score;
    localStorage.setItem('quizHighScore', highScore);
    highScoreSpan.textContent = highScore;
    newHighScoreDiv.classList.remove('hidden');
  } else {
    newHighScoreDiv.classList.add('hidden');
  }
}

function restartQuiz() {
  resultScreen.classList.remove("active");
  startQuiz();
}

function goHome() {
  resultScreen.classList.remove("active");
  startScreen.classList.add("active");
}
