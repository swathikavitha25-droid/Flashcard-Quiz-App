let flashcards = [
    {
        question: "What is HTML?",
        answer: "HTML is a markup language."
    },
    {
        question: "What is CSS?",
        answer: "CSS is used for styling."
    },
    {
        question: "What is JavaScript?",
        answer: "JavaScript adds interactivity."
    }
];

let currentCard = 0;

function displayCard() {
    document.getElementById("question").innerText =
        flashcards[currentCard].question;

    document.getElementById("answer").innerText =
        flashcards[currentCard].answer;

    document.getElementById("answer").classList.add("hidden");
}

function showAnswer() {
    document.getElementById("answer").classList.remove("hidden");
}

function nextCard() {
    currentCard++;

    if (currentCard >= flashcards.length) {
        currentCard = 0;
    }

    displayCard();
}

function prevCard() {
    currentCard--;

    if (currentCard < 0) {
        currentCard = flashcards.length - 1;
    }

    displayCard();
}

function addCard() {
    let question = document.getElementById("newQuestion").value;
    let answer = document.getElementById("newAnswer").value;

    if (question && answer) {
        flashcards.push({
            question: question,
            answer: answer
        });

        document.getElementById("newQuestion").value = "";
        document.getElementById("newAnswer").value = "";

        alert("Flashcard Added!");
    }
}

function editCard() {
    let question = document.getElementById("newQuestion").value;
    let answer = document.getElementById("newAnswer").value;

    if (question && answer) {
        flashcards[currentCard].question = question;
        flashcards[currentCard].answer = answer;

        displayCard();

        alert("Flashcard Updated!");
    }
}

function deleteCard() {

    if (flashcards.length > 1) {
        flashcards.splice(currentCard, 1);

        currentCard = 0;

        displayCard();

        alert("Flashcard Deleted!");
    } else {
        alert("At least one flashcard required!");
    }
}

displayCard();