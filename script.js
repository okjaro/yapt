let totalQuestions = 0;

const questionsMain = document.getElementById('questions-main');
const questionsContainer = document.getElementById('questions');
const scoreMain = document.getElementById('score');

fetch('questions.txt')
    .then(res => res.text())
    .then(text => {
        const lines = text.split('\n').map(l => l.trim()).filter(Boolean).sort(() => Math.random() - 0.5);
        totalQuestions = lines.length;

        lines.forEach((q, i) => {
            const div = document.createElement('div');
            div.className = 'question';
            div.innerHTML = `<label class="question-number">${i + 1}.</label><input type="checkbox" id="q${i}"><label>${q}</label>`;

            div.addEventListener('click', (e) => {
                if (e.target.tagName == 'INPUT') return;
                const cb = div.querySelector('input');
                cb.checked = !cb.checked;
            });

            questionsContainer.appendChild(div);
        });

        handleScoreFromURL();
    });

window.calculateScore = function () {
    const checkboxes = document.querySelectorAll('input[type="checkbox"]');
    let checks = Array.from(checkboxes).filter(cb => cb.checked).length;
    window.location.href = `${window.location.pathname}/yapt/?score=${checks}`;
};

function handleScoreFromURL() {
    const checks = new URLSearchParams(window.location.search).get('score');
    if (checks === null) return;

    questionsMain.style.display = 'none';
    scoreMain.style.display = 'block';

    document.getElementById('score-value').textContent = `${Math.round(((totalQuestions - Number(checks)) / totalQuestions) * 100)}%`;

}
