document.addEventListener('DOMContentLoaded', function() {
    const generateButton = document.getElementById('generate-button');
    const systemTextDisplay = document.getElementById('random-system-text');
    const systemLabel = document.getElementById('system-label');

const systems = [
  "Must have a color you wear in your answer.",
  "Do a sad emotion or feeling in your answer.",
  "Touch your face before answering.",
  "Count to 3 silently before speaking.",
  "Blink rapidly 2 times before answering.",
  "Smile before giving your answer.",
  "Include two unrelated things together.",
  "Only answer with 3 words.",
  "Say hmm (think) then answer.",
  "Look at your phone while the one before you is answering.",
  "Say your answer with a calm voice.",
  "Make a long story in your answer.",
  "Place hand on chest while answering.",
  "Freeze like a statue for 2 seconds before answering.",
  "Include a country, city, or landmark in your answer.",
  "Include a happy emotion.",
  "Pause for 2 seconds between each word or two words.",
  "Include exactly 5 words.",
  "Look down at the floor before answering.",
  "Rub your hands together before answering.",
  "Hold anything while answering.",
  "Look right before answering.",
  "Start a personal pronoun but don't use 'I', 'He', 'She', 'It', 'They', 'We', 'You'.",
  "Answer the question that the person before you has asked.",
  "Hold an imaginary object in your hands while answering.",
  "Be surprised while answering.",
  "Tell a joke in your answer.",
  "Speak slowly.",
  "Speak quickly.",
  "Speak your answer as if it’s a secret.",
  "Say your answer in a high pitch.",
  "Say your answer in a low pitch.",
  "Start your answer with 'I think…'.",
  "End your answer with 'maybe'.",
  "Take a deep breath before giving your answer.",
  "Make a sad fake story.",
  "Repeat the middle word of your answer.",
  "Answer using a 'question tone' even if it’s not a question.",
  "Speak your answer while slowly tapping your fingers.",
  "Begin your answer with a filler word like 'Well...', 'Look...', 'Now...'.",
  "Speak your answer while slightly nodding your head.",
  "Speak your answer while slightly shaking your head.",
  "Repeat the first word of your answer twice."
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

