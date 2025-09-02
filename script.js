let counter=document.getElementById("counter")
let value=0
function increaseBtn(){
    value+=1
    counter.textContent=value
}
function resetBtn(){
    value=0
    counter.textContent=value
}
function decreaseBtn(){
    if(value>0){
    value-=1
    counter.textContent=value
    }
}