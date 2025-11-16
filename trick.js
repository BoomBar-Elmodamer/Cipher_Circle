document.addEventListener('DOMContentLoaded', function() {

    // Check if this is the system page or trick page
    const isSystemPage = document.getElementById('generate-system-screen') !== null;
    const isTrickPage = document.getElementById('generate-trick-screen') !== null;

    if (isSystemPage) {
        const generateButton = document.getElementById('generate-system-button');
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
            const randomIndex = Math.floor(Math.random() * systems.length);
            systemTextDisplay.textContent = systems[randomIndex];
            systemLabel.style.display = "block";
            generateButton.textContent = "System Generated!";
            setTimeout(() => { generateButton.textContent = "Generate System"; }, 1000);
        }

        generateButton.addEventListener('click', generateRandomSystem);
        systemTextDisplay.textContent = "";

    } else if (isTrickPage) {
        const generateButton = document.getElementById('generate-trick-button');
        const trickTextDisplay = document.getElementById('random-trick-text');
        const trickLabel = document.getElementById('trick-label');

        const tricks = [
            "Silent Gesture Trick: You must act silently and others guess the action.",
            "Color Swap Trick: Mention a color and respond opposite to the actual object color.",
            "Question Switch: Answer a question with a question back.",
            "Number Trick: Respond with numbers only.",
            "Opposite Mood: Reply with the opposite emotion of the question.",
            "Alphabet Rule: First letter of your answer skips one letter in the alphabet from the last letter of the question.",
            "Agree with Sarcasm: Always agree but add a sarcastic comment.",
            "Letter S Only: Use only words containing the letter 'S'."
        ];

        function generateRandomTrick() {
            const randomIndex = Math.floor(Math.random() * tricks.length);
            trickTextDisplay.textContent = tricks[randomIndex];
            trickLabel.style.display = "block";
            generateButton.textContent = "Trick Generated!";
            setTimeout(() => { generateButton.textContent = "Generate Trick"; }, 1000);
        }

        generateButton.addEventListener('click', generateRandomTrick);
        trickTextDisplay.textContent = "";
    }

});
