function press(value){
document.getElementById("display").value += value
}

function calculate(){

let display = document.getElementById("display")

try{
display.value = eval(display.value)
}
catch{
display.value = "Error"
}

}

function clearDisplay(){
document.getElementById("display").value = ""
}

document.addEventListener("keydown", function(event){

let key = event.key

if("0123456789+-*/".includes(key)){
press(key)
}

if(key === "Enter"){
calculate()
}

if(key === "Backspace"){
let display = document.getElementById("display")
display.value = display.value.slice(0,-1)
}

})