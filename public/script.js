async function ask() {
    const question = document.getElementById('question').value;
    const answerEl = document.getElementById('answer');
    const loadingEl = document.getElementById('loading');

    // Clear previous answer and show spinner
    answerEl.innerText = '';
    loadingEl.style.display = 'inline-block';

    try {
        const response = await fetch('/ask', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ question }),
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        answerEl.innerText = data.answer;
    } catch (err) {
        answerEl.innerText = 'Error getting answer.';
        console.error(err);
    } finally {
        loadingEl.style.display = 'none';
    }
}

// Clear answer when user types a new question
document.getElementById('question').addEventListener('input', () => {
    document.getElementById('answer').innerText = '';
});
