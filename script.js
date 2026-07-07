

const flashcards = [
    {
        question: "What is the currency used in Fortnite?",
        answer: "V-Bucks"
    },
    {
        question: "Who invented the telephone?",
        answer: "Alexander Graham Bell"
    },
    {
        question: "What is the capital of Australia?",
        answer: "Canberra"
    },
    {
        question: "What is the currency of the United Kingdom?",
        answer: "Pound Sterling"
    },
    {
        question: "What does NPC stand for in gaming?",
        answer: "Non-Player Character"
    },
    {
        question: "Which game features characters called Agents?",
        answer: "Valorant"
    },
    {
        question: "Which company developed GTA V?",
        answer: "Rockstar Games"
    },
    {
        question: "Who wrote the Indian National Anthem?",
        answer: "Rabindranath Tagore"
    },
];


const flashcard = document.getElementById("flashcard");
const question = document.getElementById("question");
const answer = document.getElementById("answer");

const showBtn = document.getElementById("showBtn");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");


const addBtn = document.getElementById("addBtn");
addBtn.addEventListener("click", () => {

    const questionText = prompt("Enter Question:");

    const answerText = prompt("Enter Answer:");

    flashcards.push({
        question: questionText,
        answer: answerText
    });

});

const deleteBtn = document.getElementById("deleteBtn");

deleteBtn.addEventListener("click", () => {

    flashcards.splice(currentIndex, 1);

    if(currentIndex >= flashcards.length){
        currentIndex = flashcards.length - 1;
    }

    displayCard();
});

const editBtn = document.getElementById("editBtn");

editBtn.addEventListener("click", () => {

    const newQuestion =
        prompt("Edit Question:", flashcards[currentIndex].question);

    const newAnswer =
        prompt("Edit Answer:", flashcards[currentIndex].answer);

    flashcards[currentIndex].question = newQuestion;
    flashcards[currentIndex].answer = newAnswer;

    displayCard();
});


let currentIndex = 0;


function displayCard() {
    question.textContent =
        flashcards[currentIndex].question;

    answer.textContent =
        flashcards[currentIndex].answer;


    flashcard.classList.remove("flip");
}


showBtn.addEventListener("click", () => {
    flashcard.classList.toggle("flip");
});


nextBtn.addEventListener("click", () => {

    currentIndex++;

    if (currentIndex >= flashcards.length) {
        currentIndex = 0;
    }

    displayCard();
});


prevBtn.addEventListener("click", () => {

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = flashcards.length - 1;
    }

    displayCard();
});



displayCard();