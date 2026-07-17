var Count = 10;
var Timer1 = undefined;

function Timer1Fun() {
  lbl1.innerHTML = --Count;
 if(Count==0)
  {
    clearInterval(Timer1);
  }
}

function btn1Start() {
  if (Timer1 == undefined) {
    Timer1 = setInterval(Timer1Fun, 100);
  }
  console.log(Timer1);
 
}