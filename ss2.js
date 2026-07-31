// Get HTML elements
let question = document.getElementById("question");
let answers = document.getElementById("answers");
let scoreText = document.getElementById("score");
let nextBtn = document.getElementById("nextBtn");
let restartBtn = document.getElementById("restartBtn");

// Quiz questions
let quiz = [
    {
        question: "What does DOM stand for?",
        answers: [
            "Document Object Model",
            "Data Object Method",
            "Digital Object Manager"
        ],
        correct: 0
    },

    {
        question: "Which method selects an element by ID?",
        answers: [
            "getElementById()",
            "createElement()",
            "appendChild()"
        ],
        correct: 0
    },

    {
        question: "Which property changes text inside an element?",
        answers: [
            "textContent",
            "style",
            "classList"
        ],
        correct: 0
    }
];


let currentQuestion = 0;
let score = 0;


// Load question
function loadQuestion(){

    answers.innerHTML = "";

    let q = quiz[currentQuestion];

    question.textContent = q.question;


    for(let i = 0; i < q.answers.length; i++){

        let button = document.createElement("button");

        button.textContent = q.answers[i];

        button.className = "answer";


        button.onclick = function(){

            checkAnswer(button, i);

        };


        answers.appendChild(button);

    }

}


// Check answer
function checkAnswer(button, index){

    let buttons = document.querySelectorAll(".answer");


    for(let i = 0; i < buttons.length; i++){

        buttons[i].disabled = true;

    }


    if(index == quiz[currentQuestion].correct){

        button.className = "answer correct";

        score++;

    }

    else{

        button.className = "answer incorrect";

        buttons[quiz[currentQuestion].correct].className = "answer correct";

    }


    scoreText.textContent = "Score: " + score;

}



// Next button
nextBtn.onclick = function(){

    currentQuestion++;


    if(currentQuestion < quiz.length){

        loadQuestion();

    }

    else{

        question.textContent = "Quiz Finished!";

        answers.innerHTML = 
        "<h3>Your Score: " + score + "/" + quiz.length + "</h3>";

    }

};



// Restart button
restartBtn.onclick = function(){

    currentQuestion = 0;

    score = 0;

    scoreText.textContent = "Score: 0";

    loadQuestion();

};


// Start quiz
loadQuestion();