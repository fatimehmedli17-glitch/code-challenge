const questions = [

    {
        category: "HTML FORMS",
        question: "&lt;input&gt; elementində adi mətn daxil etmək üçün hansı type istifadə olunur?",
        answers: [
            "password",
            "text",
            "email",
            "number"
        ],
        correct: 1
    },

    {
        category: "HTML FORMS",
        question: "Şifrə daxil etmək üçün hansı input tipi istifadə olunur?",
        answers: [
            "text",
            "email",
            "password",
            "number"
        ],
        correct: 2
    },

    {
        category: "HTML FORMS",
        question: "E-poçt ünvanı daxil etmək üçün hansı input tipi istifadə olunur?",
        answers: [
            "mail",
            "email",
            "address",
            "text-email"
        ],
        correct: 1
    },

    {
        category: "HTML FORMS",
        question: "Rəqəm daxil etmək üçün hansı input tipi istifadə olunur?",
        answers: [
            "digit",
            "numeric",
            "number",
            "integer"
        ],
        correct: 2
    },

    {
        category: "HTML FORMS",
        question: "Bir neçə variantın eyni anda seçilməsinə imkan verən input tipi hansıdır?",
        answers: [
            "radio",
            "checkbox",
            "multiple",
            "select"
        ],
        correct: 1
    },

    {
        category: "HTML FORMS",
        question: "Variantlardan yalnız birini seçmək üçün hansı input tipi istifadə olunur?",
        answers: [
            "checkbox",
            "radio",
            "single",
            "option"
        ],
        correct: 1
    },

    {
        category: "HTML FORMS",
        question: "Form məlumatlarını göndərmək üçün hansı input tipi istifadə olunur?",
        answers: [
            "send",
            "submit",
            "post",
            "upload"
        ],
        correct: 1
    },

    {
        category: "HTML FORMS",
        question: "Formdakı məlumatları ilkin vəziyyətə qaytarmaq üçün hansı input tipi istifadə olunur?",
        answers: [
            "clear",
            "delete",
            "reset",
            "remove"
        ],
        correct: 2
    },

    {
        category: "HTML FORMS",
        question: "form elementində action atributu nəyi müəyyən edir?",
        answers: [
            "Formun rəngini",
            "Məlumatların göndəriləcəyi ünvanı",
            "Inputun tipini",
            "Formun ölçüsünü"
        ],
        correct: 1
    },

    {
        category: "HTML FORMS",
        question: "İstifadəçiyə rəng seçməyə imkan verən input tipi hansıdır?",
        answers: [
            "paint",
            "colour",
            "color",
            "rgb"
        ],
        correct: 2
    },

    {
        category: "HTML FORMS",
        question: "İl və həftə seçmək üçün hansı input tipi istifadə olunur?",
        answers: [
            "week",
            "date",
            "month",
            "calendar"
        ],
        correct: 0
    },

    {
        category: "HTML FORMS",
        question: "Tarix seçmək üçün hansı input tipi istifadə olunur?",
        answers: [
            "calendar",
            "day",
            "date",
            "datetime"
        ],
        correct: 2
    },

    {
        category: "HTML FORMS",
        question: "İl və ay seçmək üçün hansı input tipi istifadə olunur?",
        answers: [
            "month",
            "date",
            "week",
            "calendar"
        ],
        correct: 0
    },

    {
        category: "HTML FORMS",
        question: "Səhifə açıldıqda input sahəsinin avtomatik fokuslanması üçün hansı atribut istifadə olunur?",
        answers: [
            "focus",
            "autofocus",
            "auto",
            "selected"
        ],
        correct: 1
    },

    {
        category: "HTML FORMS",
        question: "Sürüşdürmə çubuğu yaratmaq üçün hansı input tipi istifadə olunur?",
        answers: [
            "slider",
            "range",
            "scroll",
            "scale"
        ],
        correct: 1
    },

    {
        category: "HTML FORMS",
        question: "Input daxilində nümunə və ya izah mətnini göstərmək üçün hansı atribut istifadə olunur?",
        answers: [
            "hint",
            "placeholder",
            "example",
            "text"
        ],
        correct: 1
    },

    {
        category: "HTML FORMS",
        question: "Input sahəsinə əvvəlcədən müəyyən edilmiş dəyər vermək üçün hansı atribut istifadə olunur?",
        answers: [
            "default",
            "placeholder",
            "value",
            "text"
        ],
        correct: 2
    },

    {
        category: "HTML FORMS",
        question: "Input sahəsinin doldurulmasını məcburi etmək üçün hansı atribut istifadə olunur?",
        answers: [
            "must",
            "required",
            "important",
            "validate"
        ],
        correct: 1
    },

    {
        category: "HTML FORMS",
        question: "&lt;label&gt; elementi əsasən hansı məqsədlə istifadə olunur?",
        answers: [
            "Form məlumatlarını göndərmək üçün",
            "Input sahəsinə ad və ya izah vermək üçün",
            "Şəkil göstərmək üçün",
            "Formu sıfırlamaq üçün"
        ],
        correct: 1
    },

    {
        category: "HTML FORMS",
        question: "label elementinin for atributu hansı atributla əlaqələndirilir?",
        answers: [
            "name",
            "class",
            "id",
            "value"
        ],
        correct: 2
    },

    {
        category: "HTML FORMS",
        question: "Radio düymələrinin eyni qrupda olması üçün hansı atributun dəyəri eyni olmalıdır?",
        answers: [
            "id",
            "value",
            "name",
            "class"
        ],
        correct: 2
    },

    {
        category: "HTML FORMS",
        question: "Bir neçə seçimin eyni anda işarələnməsi üçün hansı input tipi daha uyğundur?",
        answers: [
            "radio",
            "checkbox",
            "range",
            "number"
        ],
        correct: 1
    },

    {
        category: "HTML FORMS",
        question: "Form məlumatları save.php faylına göndərilirsə, action atributunda nə yazılmalıdır?",
        answers: [
            "index.html",
            "save.php",
            "style.css",
            "script.js"
        ],
        correct: 1
    },

    {
        category: "HTML FORMS",
        question: "Inputun boş buraxılmasına icazə verməmək üçün hansı atribut istifadə olunur?",
        answers: [
            "value",
            "required",
            "autofocus",
            "placeholder"
        ],
        correct: 1
    },

    {
        category: "HTML FORMS",
        question: "0-dan 100-ə qədər sürüşdürülə bilən seçim yaratmaq üçün hansı input tipi istifadə olunur?",
        answers: [
            "text",
            "number",
            "range",
            "slider"
        ],
        correct: 2
    }

];


// ========================================
// DƏYİŞƏNLƏR
// ========================================

let currentQuestion = 0;
let score = 0;
let answered = false;

// 5 dəqiqə = 300 saniyə
let totalTime = 300;
let totalTimer;


// ========================================
// HTML ELEMENTLƏRİ
// ========================================

const questionTitle =
    document.querySelector("h1");

const category =
    document.querySelector(
        ".question-info span:first-child"
    );

const questionNumber =
    document.querySelector(
        ".question-info span:last-child"
    );

const answerButtons =
    document.querySelectorAll(
        ".answers button"
    );

const nextButton =
    document.querySelector(".next");

const scoreText =
    document.querySelector(".score");

const progressBar =
    document.querySelector(".progress-bar");

const timerElement =
    document.querySelector(".timer");


// ========================================
// 5 DƏQİQƏLİK TIMER
// ========================================

function startTotalTimer() {

    clearInterval(totalTimer);

    totalTime = 300;

    timerElement.innerHTML = "⏱️ 05:00";

    timerElement.style.color = "#22d3ee";


    totalTimer = setInterval(function () {

        totalTime--;

        const minutes =
            Math.floor(totalTime / 60);

        const seconds =
            totalTime % 60;


        timerElement.innerHTML =
            "⏱️ " +
            String(minutes).padStart(2, "0") +
            ":" +
            String(seconds).padStart(2, "0");


        // Son 30 saniyə
        if (totalTime <= 30) {

            timerElement.style.color =
                "#ef4444";

        }


        // Vaxt bitdikdə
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

    const question =
        questions[currentQuestion];


    answered = false;


    questionTitle.innerHTML =
        question.question;


    category.innerText =
        question.category;


    questionNumber.innerText =
        `Sual ${currentQuestion + 1} / ${questions.length}`;


    answerButtons.forEach(
        function (button, index) {

            button.innerHTML =
                String.fromCharCode(65 + index) +
                ") " +
                question.answers[index];


            button.style.background =
                "#1f2937";


            button.style.borderColor =
                "#374151";


            button.classList.remove(
                "correct",
                "wrong"
            );


            button.disabled = false;

        }
    );


    // Növbəti düyməsi gizli
    nextButton.style.display =
        "none";


    // Progress
    const progress =
        ((currentQuestion + 1) /
            questions.length) * 100;


    progressBar.style.width =
        progress + "%";
}


// ========================================
// CAVABLAR
// ========================================

answerButtons.forEach(
    function (button, index) {

        button.addEventListener(
            "click",
            function () {

                if (answered) {
                    return;
                }


                answered = true;


                const question =
                    questions[currentQuestion];


                // Düzgün cavab
                if (index === question.correct) {

                    button.classList.add(
                        "correct"
                    );

                    score += 4;

                }

                // Səhv cavab
                else {

                    button.classList.add(
                        "wrong"
                    );


                    // Düzgün cavabı göstər
                    answerButtons[
                        question.correct
                    ].classList.add(
                        "correct"
                    );

                }


                // Xalı göstər
                scoreText.innerHTML =
                    "⭐ " + score + " xal";


                // Cavabları deaktiv et
                answerButtons.forEach(
                    function (button) {

                        button.disabled = true;

                    }
                );


                // Növbəti düyməsini göstər
                nextButton.style.display =
                    "block";

            }
        );

    }
);


// ========================================
// NÖVBƏTİ SUAL
// ========================================

nextButton.addEventListener(
    "click",
    function () {

        currentQuestion++;


        if (
            currentQuestion <
            questions.length
        ) {

            showQuestion();

        }

        else {

            finishQuiz();

        }

    }
);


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


    let resultMessage;


    if (score >= 90) {

        resultMessage =
            "🏆 Möhtəşəm nəticə!";

    }

    else if (score >= 70) {

        resultMessage =
            "🎉 Çox yaxşı nəticə!";

    }

    else if (score >= 50) {

        resultMessage =
            "👍 Yaxşı nəticə!";

    }

    else {

        resultMessage =
            "📚 Mövzuları bir az da təkrar et!";

    }


    document.querySelector(
        ".answers"
    ).innerHTML = `

        <div style="
            grid-column: 1 / -1;
            text-align: center;
            padding: 35px;
            font-size: 26px;
        ">

            ⭐ ${score} / 100 xal

            <br><br>

            ${resultMessage}

            <br><br>

            <span style="
                font-size: 16px;
                color: #94a3b8;
            ">
                25 sual tamamlandı
            </span>

        </div>

    `;


    nextButton.style.display =
        "none";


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