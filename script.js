let currentStep = 1;
const totalSteps = 3;

const container = document.getElementById('main-container');

container.addEventListener('click', () => {
    if (currentStep < totalSteps) {
        // Seleziona lo step corrente e quello successivo
        const currentCard = document.getElementById(`step${currentStep}`);
        const nextCard = document.getElementById(`step${currentStep + 1}`);

        // Nascondi il corrente
        currentCard.classList.remove('active');
        currentCard.classList.add('hidden');

        // Mostra il prossimo
        nextCard.classList.remove('hidden');
        nextCard.classList.add('active');

        currentStep++;
    }
});
