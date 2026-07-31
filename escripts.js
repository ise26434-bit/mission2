function loadQuestion(){

    answers.innerHTML="";

    let q = quiz[currentQuestion];

    question.textContent=q.question;

    q.answers.forEach((answer,index)=>{

        const btn=document.createElement("button");

        btn.textContent=answer;

        btn.classList.add("answer");

        btn.onclick=()=>checkAnswer(btn,index);

        answers.appendChild(btn);

    });

}

function checkAnswer(button,index){

    const buttons=document.querySelectorAll(".answer");

    buttons.forEach(btn=>btn.disabled=true);

    if(index===quiz[currentQuestion].correct){

        button.classList.add("correct");

        score++;

    }else{

        button.classList.add("incorrect");

        buttons[quiz[currentQuestion].correct]
            .classList.add("correct");

    }

    scoreText.textContent="Score: "+score;

}

nextBtn.addEventListener("click",()=>{

    currentQuestion++;

    if(currentQuestion<quiz.length){

        loadQuestion();

    }else{

        question.textContent="Quiz Finished!";

        answers.innerHTML="<h3>Your Score: "+score+
        " / "+quiz.length+"</h3>";

    }

});

restartBtn.addEventListener("click",()=>{

    currentQuestion=0;

    score=0;

    scoreText.textContent="Score: 0";

    loadQuestion();

});

loadQuestion();