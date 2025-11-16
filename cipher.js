document.addEventListener('DOMContentLoaded', function() {
    const generateButton = document.getElementById('generate-button');
    const systemTextDisplay = document.getElementById('random-system-text');
    const systemLabel = document.getElementById('system-label');

    const systems = [
        "The Last Word System: You must start your answer with the last word the other person said.",
        "The Three-Vowel Rule: Your answer must contain exactly three vowels.",
        "The Color Code: If the question contains a color, answer 'No'. Otherwise, answer 'Yes'.",
        "The Alphabet Skip: The first letter of your answer must skip one letter after the last letter of the question.",
        "The Opposite Emotion: Whatever emotion you hear, your answer must reflect the opposite.",
        "The Number Trick: Even words = single word answer, odd words = full sentence.",
        "Always agree, but add a sarcastic comment.",
        "You can only use words that contain the letter 'S'."
    ];

    function generateRandomSystem() {
        if (systems.length === 0) {
            systemTextDisplay.textContent = "No systems available.";
            systemLabel.style.display = "block";
            return;
        }

        const randomIndex = Math.floor(Math.random() * systems.length);
        systemTextDisplay.textContent = systems[randomIndex];
        systemLabel.style.display = "block"; // Show "The system is" in red

        generateButton.textContent = "System Generated!";
        setTimeout(() => {
            generateButton.textContent = "Generate System";
        }, 1000);
    }

    generateButton.addEventListener('click', generateRandomSystem);
    systemTextDisplay.textContent = ""; // Initial empty
});
