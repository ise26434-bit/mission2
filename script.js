const question = document.getElementById("question");
const answers = document.getElementById("answers");
const score = document.getElementById("score");

let points = 0;



question.textContent = "What does HTML stand for?";



let answer1 = document.createElement("button");
answer1.textContent = "Hyper Text Markup Language";
answers.appendChild(answer1);



let answer2 = document.createElement("button");
answer2.textContent = "High Text Machine Language";
answers.appendChild(answer2);



let answer3 = document.createElement("button");
answer3.textContent = "Home Tool Language";
answers.appendChild(answer3);




answer1.addEventListener("click", function(){

    answer1.classList.add("correct");

    points++;

    score.textContent = "Score: " + points;

});


answer2.addEventListener("click", function(){

    answer2.classList.add("incorrect");

});


answer3.addEventListener("click", function(){

    answer3.classList.add("incorrect");

}); 



