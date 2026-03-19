



var num=document.getElementById('num')
var show=document.getElementById('result')
// var result=0
var firstValue = ""
var secondValue = ""
var currentOperator = ""
var ans=0

function foo(val) {
  num.value+=val
}

function operator(opt) {
  firstValue=num.value
  currentOperator=opt
  num.value=""
}

function calculate(){
  secondValue=num.value
  var a=Number(firstValue)
  var b=Number(secondValue)
  
  if (currentOperator === "+") {
    ans=a+b
  }
  else if(currentOperator ==="-"){
    ans=a - b
  }
  else if(currentOperator ==="*"){
    ans=a * b
  }
  else if(currentOperator ==="/"){
    ans=a / b
  }
  
  show.innerText=ans
  num.value=ans
}

function clearAll() {
  num.value = ""
  show.innerText = "0"
  firstValue = ""
  secondValue = ""
  currentOperator = ""
}


