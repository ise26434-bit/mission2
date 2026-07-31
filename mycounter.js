const result=document.getElementById("jvs")
function myCounter(){
    let counter = 0;
    return function(){
        counter+=1;
        return counter;
    }
}
const add = myCounter()

function myFun() {
    result.innerHTML= add();

}