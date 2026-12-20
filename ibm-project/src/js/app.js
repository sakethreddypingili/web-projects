const questions = [
    {
        question: "What is the capital of France?",
        options: ["London", "Berlin", "Paris", "Madrid"],
        correct: 2
    },
    {
        question: "Which planet is known as the Red Planet?",
        options: ["Venus", "Mars", "Jupiter", "Saturn"],
        correct: 1
    },
    {
        question: "What is the largest ocean on Earth?",
        options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
        correct: 3
    },
    {
        question: "Who painted the Mona Lisa?",
        options: ["Vincent van Gogh", "Leonardo da Vinci", "Pablo Picasso", "Michelangelo"],
        correct: 1
    },
    {
        question: "What is the smallest prime number?",
        options: ["0", "1", "2", "3"],
        correct: 2
    },
    {
        question: "Which programming language is known as the language of the web?",
        options: ["Python", "Java", "JavaScript", "C++"],
        correct: 2
    },
    {
        question: "What year did World War II end?",
        options: ["1943", "1944", "1945", "1946"],
        correct: 2
    },
    {
        question: "What is the chemical symbol for gold?",
        options: ["Go", "Gd", "Au", "Ag"],
        correct: 2
    },
    {
        question: "How many continents are there on Earth?",
        options: ["5", "6", "7", "8"],
        correct: 2
    },
    {
        question: "What is the square root of 144?",
        options: ["10", "11", "12", "13"],
        correct: 2
    }
];

let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;
let userName = '';
let answers = [];

const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const questionNumber = document.getElementById('question-number');
const scoreDisplay = document.getElementById('score-display');
const progress = document.getElementById('progress');
const nextBtn = document.getElementById('next-btn');
const userNameDisplay = document.getElementById('user-name');
const userInitial = document.getElementById('user-initial');

function init() {
    userName = localStorage.getItem('quizUserName');

    if (!userName) {
        window.location.href = '../../index.html';
        return;
    }

    userNameDisplay.textContent = userName;
    userInitial.textContent = userName.charAt(0).toUpperCase();

    nextBtn.addEventListener('click', nextQuestion);

    loadQuestion();
}

function loadQuestion() {
    const question = questions[currentQuestion];
    selectedAnswer = null;
    nextBtn.style.display = 'none';

    questionText.textContent = question.question;
    questionNumber.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
    scoreDisplay.textContent = `Score: ${score}`;

    const progressPercent = ((currentQuestion + 1) / questions.length) * 100;
    progress.style.width = progressPercent + '%';

    optionsContainer.innerHTML = '';

    question.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        optionDiv.textContent = option;
        optionDiv.addEventListener('click', () => selectAnswer(index));
        optionsContainer.appendChild(optionDiv);
    });
}

function selectAnswer(index) {
    if (selectedAnswer !== null) return;

    selectedAnswer = index;
    const question = questions[currentQuestion];
    const options = optionsContainer.querySelectorAll('.option');
    const isCorrect = selectedAnswer === question.correct;

    options.forEach((option, i) => {
        option.classList.add('disabled');
        if (i === question.correct) {
            option.classList.add('correct');
        }
        if (i === selectedAnswer && !isCorrect) {
            option.classList.add('incorrect');
        }
    });

    if (isCorrect) {
        score++;
        scoreDisplay.textContent = `Score: ${score}`;
    }

    answers.push({
        question: question.question,
        selected: selectedAnswer,
        correct: question.correct,
        isCorrect: isCorrect
    });

    nextBtn.style.display = 'flex';
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        saveResults();
        window.location.href = 'results.html';
    }
}

function saveResults() {
    const results = {
        userName: userName,
        score: score,
        total: questions.length,
        answers: answers,
        percentage: Math.round((score / questions.length) * 100),
        timestamp: new Date().toISOString()
    };

    localStorage.setItem('quizResults', JSON.stringify(results));
}

init();
