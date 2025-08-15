// --- DOM Elements ---
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');

const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');

const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const questionCounter = document.getElementById('question-counter');
const scoreDisplay = document.getElementById('score-display');
const progressBar = document.getElementById('progress-bar');

const finalScore = document.getElementById('final-score');
const resultMessage = document.getElementById('result-message');
const quizWrapper = document.getElementById('quiz-wrapper');

// --- Quiz Data ---
const quizQuestions = [
    {
        question: "Which keyword is used to declare a variable that cannot be reassigned?",
        options: [
            { text: "var", isCorrect: false },
            { text: "let", isCorrect: false },
            { text: "const", isCorrect: true },
            { text: "static", isCorrect: false }
        ]
    },
    {
        question: "What does the '===' operator check for?",
        options: [
            { text: "Value equality only", isCorrect: false },
            { text: "Value and type equality", isCorrect: true },
            { text: "Reference equality", isCorrect: false },
            { text: "Type equality only", isCorrect: false }
        ]
    },
    {
        question: "Which of the following is NOT a primitive data type in JavaScript?",
        options: [
            { text: "String", isCorrect: false },
            { text: "Number", isCorrect: false },
            { text: "Boolean", isCorrect: false },
            { text: "Object", isCorrect: true }
        ]
    },
    {
        question: "What method would you use to add an element to the end of an array?",
        options: [
            { text: ".push()", isCorrect: true },
            { text: ".pop()", isCorrect: false },
            { text: ".shift()", isCorrect: false },
            { text: ".unshift()", isCorrect: false }
        ]
    },
    {
        question: "What does 'DOM' stand for?",
        options: [
            { text: "Data Object Model", isCorrect: false },
            { text: "Document Object Model", isCorrect: true },
            { text: "Desktop Object Management", isCorrect: false },
            { text: "Digital Ordinance Matrix", isCorrect: false }
        ]
    }
];

// --- State Variables ---
let currentQuestionIndex = 0;
let score = 0;

// --- Event Listeners ---
startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', handleNextQuestion);
restartBtn.addEventListener('click', restartQuiz);

// --- Functions ---

/**
 * Starts the quiz, hiding the start screen and showing the quiz screen.
 */
function startQuiz() {
    startScreen.classList.add('hidden');
    quizScreen.classList.remove('hidden');
    quizWrapper.classList.add('slide-in');
    currentQuestionIndex = 0;
    score = 0;
    updateScoreDisplay();
    showQuestion();
}

/**
 * Displays the current question and its options.
 */
function showQuestion() {
    resetState();
    const currentQuestion = quizQuestions[currentQuestionIndex];
    questionText.textContent = currentQuestion.question;
    
    // Create and append option buttons
    currentQuestion.options.forEach(option => {
        const button = document.createElement('button');
        button.textContent = option.text;
        button.classList.add('option-btn', 'w-full', 'p-4', 'border', 'border-gray-300', 'dark:border-gray-600', 'rounded-lg', 'text-left', 'hover:bg-indigo-100', 'dark:hover:bg-gray-700', 'focus:outline-none', 'focus:ring-2', 'focus:ring-indigo-500');
        if (option.isCorrect) {
            button.dataset.correct = true;
        }
        button.addEventListener('click', selectAnswer);
        optionsContainer.appendChild(button);
    });
    
    updateProgress();
}

/**
 * Handles the selection of an answer.
 * @param {Event} e The click event from the option button.
 */
function selectAnswer(e) {
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === 'true';
    
    if (isCorrect) {
        score++;
        selectedBtn.classList.add('correct');
    } else {
        selectedBtn.classList.add('incorrect');
    }
    
    // Highlight the correct answer if the wrong one was chosen
    Array.from(optionsContainer.children).forEach(button => {
        if (button.dataset.correct === 'true') {
            button.classList.add('correct');
        }
        button.classList.add('disabled'); // Disable all buttons
    });
    
    updateScoreDisplay();
    nextBtn.classList.remove('hidden'); // Show the next button
    nextBtn.classList.add('bg-indigo-600', 'text-white', 'hover:bg-indigo-700');
    nextBtn.classList.remove('bg-gray-300', 'text-gray-700');
}

/**
 * Moves to the next question or shows the results if the quiz is over.
 */
function handleNextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizQuestions.length) {
        quizWrapper.classList.remove('slide-in');
        quizWrapper.classList.add('slide-out');
        
        setTimeout(() => {
            showQuestion();
            quizWrapper.classList.remove('slide-out');
            quizWrapper.classList.add('slide-in');
        }, 500);

    } else {
        showResults();
    }
}

/**
 * Displays the final results screen.
 */
function showResults() {
    quizScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    
    finalScore.textContent = `Your final score is ${score} out of ${quizQuestions.length}.`;
    
    const scorePercentage = (score / quizQuestions.length) * 100;
    let message = '';
    if (scorePercentage === 100) {
        message = 'Perfect score! You are a JavaScript master! 🏆';
    } else if (scorePercentage >= 75) {
        message = 'Excellent work! You really know your stuff. 👍';
    } else if (scorePercentage >= 50) {
        message = 'Good job! A little more practice and you\'ll be an expert.';
    } else {
        message = 'Keep trying! Every master was once a beginner. 🚀';
    }
    resultMessage.textContent = message;
}

/**
 * Resets the state for the next question.
 */
function resetState() {
    nextBtn.classList.add('hidden');
    nextBtn.classList.remove('bg-indigo-600', 'text-white', 'hover:bg-indigo-700');
    nextBtn.classList.add('bg-gray-300', 'text-gray-700');
    while (optionsContainer.firstChild) {
        optionsContainer.removeChild(optionsContainer.firstChild);
    }
}

/**
 * Updates the score display.
 */
function updateScoreDisplay() {
    scoreDisplay.textContent = `Score: ${score}`;
}

/**
 * Updates the progress bar and question counter.
 */
function updateProgress() {
    const progressPercentage = ((currentQuestionIndex + 1) / quizQuestions.length) * 100;
    progressBar.style.width = `${progressPercentage}%`;
    questionCounter.textContent = `Question ${currentQuestionIndex + 1}/${quizQuestions.length}`;
}

/**
 * Restarts the quiz from the beginning.
 */
function restartQuiz() {
    resultScreen.classList.add('hidden');
    startScreen.classList.remove('hidden');
    // Reset state variables
    currentQuestionIndex = 0;
    score = 0;
}