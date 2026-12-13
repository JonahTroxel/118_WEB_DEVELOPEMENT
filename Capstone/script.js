

let currentQuestionIndex = 0;
let score = 0;
let shuffledQuestions = [];
let currentAnswers = [];
let missedQuestions = [];
let originalQuestionCount = 0;
let isReview = false;

const minimumQuestionsForReview = 12;
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultsScreen = document.getElementById("result-screen");

const progressEl = document.getElementById("progress");
const progressBarEl = document.getElementById("progress-bar");
const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const feedbackEl = document.getElementById("feedback");
const scoreTextEl = document.getElementById("score-text");
const difficultyEl = document.getElementById("difficulty");
const explanationEl = document.getElementById("explanation");
const questionCountEl = document.getElementById("question-count");

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");
const reviewBtn = document.getElementById("review-btn");

function shuffle(array) {
    const copy = array.slice();
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const temp = copy[i];
        copy[i] = copy[j];
        copy[j] = temp;
    }
    return copy;
}

function showStartScreen() {
    resultsScreen.classList.add("hidden");
    startScreen.classList.remove("hidden");
}

// Return only the questions that match a difficulty level
function getQuestionsForLevel(level) {
    const result = [];
    for (let i = 0; i < questions.length; i++) {
    if (questions[i].level === level) {
        result.push(questions[i]);
    }
    }
    return result;
}

// Show how many questions the chosen difficulty has
function updateQuestionCount() {
    questionCountEl.textContent = getQuestionsForLevel(difficultyEl.value).length;
}

function startQuiz() {
    shuffledQuestions = shuffle(getQuestionsForLevel(difficultyEl.value));
    missedQuestions = [];
    originalQuestionCount = shuffledQuestions.length;
    isReview = false;
    progressBarEl.max = shuffledQuestions.length;
    progressBarEl.value = 0;
    currentQuestionIndex = 0;
    score = 0;
    startScreen.classList.add("hidden");
    resultsScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");
    showQuestion();
}

function showQuestion() {
    const current = shuffledQuestions[currentQuestionIndex];

    progressEl.textContent = 
    "Question " + (currentQuestionIndex + 1) + " of " + shuffledQuestions.length;
    questionEl.textContent = current.question;
    feedbackEl.textContent = "";
    explanationEl.textContent = "";
    answersEl.innerHTML = "";
    nextBtn.classList.add("hidden");

    const taggedAnswers = [];
    for (let i = 0; i < current.answers.length; i++) {
        taggedAnswers.push({
            text: current.answers[i],
            isCorrect: i === current.correct

        });
    }
    currentAnswers = shuffle(taggedAnswers);

    for (let i = 0; i < currentAnswers.length; i++) {
        const button = document.createElement("button");
        button.textContent = currentAnswers[i].text;
        button.addEventListener("click", function () {
            checkAnswer(i);
        });
        answersEl.appendChild(button);
    }
}

function checkAnswer(chosenIndex) {
    const current = shuffledQuestions[currentQuestionIndex];
    progressBarEl.value = currentQuestionIndex + 1;
    const buttons = answersEl.querySelectorAll("button");

    buttons.forEach(function (button) {
        button.disabled = true;
    });

    if (currentAnswers[chosenIndex].isCorrect) {
        score++;
        buttons[chosenIndex].classList.add("correct");
        feedbackEl.textContent = "Correct!";
    } else {
        buttons[chosenIndex].classList.add("wrong");
        buttons[currentAnswers.findIndex(answer => answer.isCorrect)].classList.add("correct");
        feedbackEl.textContent = "Not quite. the correct answer is highlighted.";
        missedQuestions.push(current);
    }

    if (current.explanation) {
        explanationEl.textContent = current.explanation;
    }

    if (currentQuestionIndex === shuffledQuestions.length - 1) {
        nextBtn.textContent = "See Results";
    } else {
        nextBtn.textContent = "Next Question";
    }
    nextBtn.classList.remove("hidden");
}

function nextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < shuffledQuestions.length) {
        showQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    quizScreen.classList.add("hidden");
    resultsScreen.classList.remove("hidden");
    const modeName = difficultyEl.options[difficultyEl.selectedIndex].text;
    const scoreLabel = isReview ? "Review score: " : "Your score: ";
    scoreTextEl.textContent =
    scoreLabel + score + " out of " + shuffledQuestions.length + " in " + modeName + " mode.";
    if (score === shuffledQuestions.length) {
    scoreTextEl.textContent += " Perfect score!";
    }
    if (originalQuestionCount >= minimumQuestionsForReview && missedQuestions.length > 0) {
        reviewBtn.classList.remove("hidden");
    } else {
        reviewBtn.classList.add("hidden");
    }
}

function startReview() {
    shuffledQuestions = shuffle(missedQuestions);
    missedQuestions = [];
    isReview = true;
    currentQuestionIndex = 0;
    score = 0;
    progressBarEl.max = shuffledQuestions.length;
    progressBarEl.value = 0;

    resultsScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");
    showQuestion();
}

startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", showStartScreen);
reviewBtn.addEventListener("click", startReview);
difficultyEl.addEventListener("change", updateQuestionCount);
updateQuestionCount();