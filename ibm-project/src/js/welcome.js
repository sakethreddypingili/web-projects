const nameInput = document.getElementById('name-input');
const startBtn = document.getElementById('start-btn');

function init() {
    nameInput.addEventListener('input', handleInputChange);
    startBtn.addEventListener('click', startQuiz);
    nameInput.focus();
}

function handleInputChange() {
    const name = nameInput.value.trim();
    startBtn.disabled = name.length === 0;
}

function startQuiz() {
    const name = nameInput.value.trim();
    if (name) {
        localStorage.setItem('quizUserName', name);
        window.location.href = 'src/html/quiz.html';
    }
}

init();
