const quizData = [
    {
        question: "Which language is used for styling web pages?",
        answers: ["HTML", "CSS", "JavaScript", "Python"],
        correct: 1
    },
    {
        question: "Which is not a JavaScript framework?",
        answers: ["React", "Angular", "Vue", "Django"],
        correct: 3
    },
    {
        question: "Which tag is used to link JS file?",
        answers: ["<style>", "<link>", "<script>", "<js>"],
        correct: 2
    }
];

let currentQuestion = 0;
let score = 0;

function loadQuestion() {
    const questionEl = document.getElementById("question");
    const answersEl = document.getElementById("answers");

    questionEl.textContent = quizData[currentQuestion].question;
    answersEl.innerHTML = "";

    quizData[currentQuestion].answers.forEach((answer, index) => {
        const btn = document.createElement("button");
        btn.textContent = answer;
        btn.onclick = () => checkAnswer(index);
        answersEl.appendChild(btn);
    });
}

function checkAnswer(selected) {
    if (selected === quizData[currentQuestion].correct) {
        score++;
    }
}

function nextQuestion() {
    currentQuestion++;
    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        document.getElementById("quiz").innerHTML = "Quiz Completed!";
        document.getElementById("score").textContent = "Your Score: " + score;
    }
}

loadQuestion();


// ================= API SECTION =================

async function getJoke() {
    try {
        const response = await fetch("https://official-joke-api.appspot.com/random_joke");
        const data = await response.json();
        document.getElementById("joke").textContent =
            data.setup + " - " + data.punchline;
    } catch (error) {
        document.getElementById("joke").textContent =
            "Failed to fetch joke. Try again.";
    }
}