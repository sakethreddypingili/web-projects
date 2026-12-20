const finalScore = document.getElementById('final-score');
const totalQuestions = document.getElementById('total-questions');
const correctCount = document.getElementById('correct-count');
const incorrectCount = document.getElementById('incorrect-count');
const accuracy = document.getElementById('accuracy');
const resultTitle = document.getElementById('result-title');
const resultSubtitle = document.getElementById('result-subtitle');
const resultIcon = document.getElementById('result-icon');
const scoreRingFill = document.getElementById('score-ring-fill');
const restartBtn = document.getElementById('restart-btn');
const homeBtn = document.getElementById('home-btn');

function init() {
    const resultsData = localStorage.getItem('quizResults');

    if (!resultsData) {
        window.location.href = '../../index.html';
        return;
    }

    const results = JSON.parse(resultsData);
    displayResults(results);

    restartBtn.addEventListener('click', () => {
        window.location.href = '../../index.html';
    });

    homeBtn.addEventListener('click', () => {
        localStorage.removeItem('quizUserName');
        localStorage.removeItem('quizResults');
        window.location.href = '../../index.html';
    });
}

function displayResults(results) {
    const score = results.score;
    const total = results.total;
    const percentage = results.percentage;
    const incorrect = total - score;

    finalScore.textContent = score;
    totalQuestions.textContent = total;
    correctCount.textContent = score;
    incorrectCount.textContent = incorrect;
    accuracy.textContent = percentage + '%';

    const circumference = 471;
    const offset = circumference - (percentage / 100) * circumference;
    scoreRingFill.style.setProperty('--dash-offset', offset);

    addGradientDef();

    if (percentage === 100) {
        resultTitle.textContent = 'Perfect Score!';
        resultSubtitle.textContent = 'Outstanding! You are a quiz master! 🎉';
        updateResultIcon('success');
    } else if (percentage >= 80) {
        resultTitle.textContent = 'Excellent Work!';
        resultSubtitle.textContent = 'Great job! You really know your stuff! 👏';
        updateResultIcon('success');
    } else if (percentage >= 60) {
        resultTitle.textContent = 'Good Job!';
        resultSubtitle.textContent = 'Nice effort! Keep learning and improving! 📚';
        updateResultIcon('good');
    } else if (percentage >= 40) {
        resultTitle.textContent = 'Keep Practicing!';
        resultSubtitle.textContent = 'Not bad! Practice makes perfect! 💪';
        updateResultIcon('average');
    } else {
        resultTitle.textContent = 'Try Again!';
        resultSubtitle.textContent = 'Don\'t give up! You can do better! 🌟';
        updateResultIcon('retry');
    }
}

function addGradientDef() {
    const svg = document.querySelector('.score-ring');
    const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
    const gradient = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
    gradient.setAttribute('id', 'gradient');
    gradient.setAttribute('x1', '0%');
    gradient.setAttribute('y1', '0%');
    gradient.setAttribute('x2', '100%');
    gradient.setAttribute('y2', '100%');

    const stop1 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
    stop1.setAttribute('offset', '0%');
    stop1.setAttribute('stop-color', '#667eea');

    const stop2 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
    stop2.setAttribute('offset', '100%');
    stop2.setAttribute('stop-color', '#764ba2');

    gradient.appendChild(stop1);
    gradient.appendChild(stop2);
    defs.appendChild(gradient);
    svg.appendChild(defs);
}

function updateResultIcon(type) {
    const iconContainer = document.querySelector('.results-icon');

    if (type === 'success') {
        iconContainer.style.background = 'linear-gradient(135deg, #48bb78 0%, #38a169 100%)';
    } else if (type === 'good') {
        iconContainer.style.background = 'linear-gradient(135deg, #4299e1 0%, #3182ce 100%)';
    } else if (type === 'average') {
        iconContainer.style.background = 'linear-gradient(135deg, #ed8936 0%, #dd6b20 100%)';
    } else if (type === 'retry') {
        iconContainer.style.background = 'linear-gradient(135deg, #f56565 0%, #e53e3e 100%)';
    }
}

init();
