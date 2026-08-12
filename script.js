const questions = [
    {
        category: "HTML",
        question: "&lt;button&gt; - Bu HTML kodu nə edir?",
        answers: [
            "Şəkil göstərir",
            "Düymə yaradır",
            "Video açır",
            "Mətn yaradır"
        ],
        correct: 1
    },

    {
        category: "HTML",
        question: "Şəkil əlavə etmək üçün hansı element istifadə olunur?",
        answers: [
            "video",
            "image",
            "img",
            "picture-box"
        ],
        correct: 2
    },

    {
        category: "CSS",
        question: "CSS nə üçün istifadə olunur?",
        answers: [
            "Veb səhifənin dizaynı üçün",
            "Database yaratmaq üçün",
            "Server qurmaq üçün",
            "Video montaj etmək üçün"
        ],
        correct: 0
    },

    {
        category: "HTML",
        question: "Ən böyük başlıq üçün hansı element istifadə olunur?",
        answers: [
            "h6",
            "head",
            "title",
            "h1"
        ],
        correct: 3
    },

    {
        category: "CSS",
        question: "Mətni qırmızı etmək üçün hansı CSS yazılır?",
        answers: [
            "text: red",
            "font: red",
            "color: red",
            "red: text"
        ],
        correct: 2
    },

    {
        category: "JavaScript",
        question: "JavaScript əsasən nə üçün istifadə olunur?",
        answers: [
            "Veb səhifəyə interaktivlik vermək",
            "Yalnız şəkil yaratmaq",
            "Yalnız rəng dəyişmək",
            "Kompüter formatlamaq"
        ],
        correct: 0
    },

    {
        category: "JavaScript",
        question: "JavaScript-də dəyişən yaratmaq üçün hansı açar sözdən istifadə olunur?",
        answers: [
            "let",
            "style",
            "html",
            "design"
        ],
        correct: 0
    },

    {
        category: "HTML",
        question: "Link yaratmaq üçün hansı element istifadə olunur?",
        answers: [
            "link",
            "url",
            "a",
            "href"
        ],
        correct: 2
    },

    {
        category: "CSS",
        question: "Elementi dairə formasına salmaq üçün hansı xüsusiyyət istifadə olunur?",
        answers: [
            "border",
            "radius",
            "border-radius",
            "circle"
        ],
        correct: 2
    },

    {
        category: "JavaScript",
        question: "JavaScript-də şərt yoxlamaq üçün hansı ifadədən istifadə olunur?",
        answers: [
            "if",
            "for",
            "style",
            "class"
        ],
        correct: 0
    }
];


// ========================================
// DƏYİŞƏNLƏR
// ========================================

let currentQuestion = 0;
let score = 0;
let answered = false;

let totalTime = 60;
let totalTimer;


// ========================================
// HTML ELEMENTLƏRİ
// ========================================

const questionTitle = document.querySelector("h1");

const category = document.querySelector(
    ".question-info span:first-child"
);

const questionNumber = document.querySelector(
    ".question-info span:last-child"
);

const codeBox = document.querySelector(".code-box");

const answerButtons = document.querySelectorAll(
    ".answers button"
);

const nextButton = document.querySelector(".next");

const scoreText = document.querySelector(".score");

const progressBar = document.querySelector(".progress-bar");

const timerElement = document.querySelector(".timer");


// ========================================
// TIMER
// ========================================

function startTotalTimer() {

    clearInterval(totalTimer);

    totalTime = 60;

    timerElement.innerHTML = "⏱️ 01:00";
    timerElement.style.color = "#22d3ee";

    totalTimer = setInterval(function () {

        totalTime--;

        const minutes = Math.floor(totalTime / 60);
        const seconds = totalTime % 60;

        timerElement.innerHTML =
            "⏱️ " +
            String(minutes).padStart(2, "0") +
            ":" +
            String(seconds).padStart(2, "0");

        if (totalTime <= 10) {
            timerElement.style.color = "#ef4444";
        }

        if (totalTime <= 0) {

            clearInterval(totalTimer);

            finishQuiz();
        }

    }, 1000);
}


// ========================================
// SUALI GÖSTƏR
// ========================================

function showQuestion() {

    const question = questions[currentQuestion];

    answered = false;

    questionTitle.innerHTML = question.question;

    category.innerText = question.category;

    questionNumber.innerText =
        `Sual ${currentQuestion + 1} / ${questions.length}`;


    if (codeBox) {
        codeBox.style.display = "none";
    }


    answerButtons.forEach(function (button, index) {

        button.innerText =
            String.fromCharCode(65 + index) +
            ") " +
            question.answers[index];

        button.style.background = "#1f2937";

        button.style.borderColor = "#374151";

        button.disabled = false;
    });


    nextButton.style.display = "none";


    const progress =
        ((currentQuestion + 1) / questions.length) * 100;

    progressBar.style.width = progress + "%";
}


// ========================================
// CAVABLAR
// ========================================

answerButtons.forEach(function (button, index) {

    button.addEventListener("click", function () {

        if (answered) {
            return;
        }

        answered = true;

        const question = questions[currentQuestion];


        if (index === question.correct) {

            button.style.background = "#166534";

            button.style.borderColor = "#22c55e";

            score += 10;

        } else {

            button.style.background = "#7f1d1d";

            button.style.borderColor = "#ef4444";


            answerButtons[
                question.correct
            ].style.background = "#166534";

            answerButtons[
                question.correct
            ].style.borderColor = "#22c55e";
        }


        scoreText.innerHTML =
            "⭐ " + score + " xal";


        answerButtons.forEach(function (button) {

            button.disabled = true;

        });


        nextButton.style.display = "block";
    });
});


// ========================================
// NÖVBƏTİ SUAL
// ========================================

nextButton.addEventListener("click", function () {

    currentQuestion++;

    if (currentQuestion < questions.length) {

        showQuestion();

    } else {

        finishQuiz();
    }
});


// ========================================
// TESTİ BİTİR
// ========================================

function finishQuiz() {

    clearInterval(totalTimer);

    questionTitle.innerText =
        "🏆 Test tamamlandı!";

    category.innerText =
        "NƏTİCƏ";

    questionNumber.innerText =
        `${questions.length} / ${questions.length}`;


    if (codeBox) {
        codeBox.style.display = "none";
    }


    document.querySelector(".answers").innerHTML = `

        <div style="
            grid-column: 1 / -1;
            text-align: center;
            padding: 35px;
            font-size: 26px;
        ">

            ⭐ ${score} / 100 xal

            <br><br>

            ${
                score >= 80
                    ? "Əla nəticə!"
                    : score >= 50
                    ? "Yaxşı nəticə!"
                    : "Bir az da məşq et!"
            }

        </div>

    `;


    nextButton.style.display = "none";

    timerElement.innerHTML =
        "🏆 Test bitdi!";

    timerElement.style.color =
        "#22c55e";
}


// ========================================
// TESTİ BAŞLAT
// ========================================

showQuestion();

startTotalTimer();