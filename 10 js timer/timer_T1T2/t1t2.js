var Count = 0;
var plus =0;
var Timer1 = undefined;
var Timer2 = undefined;

function Timer1Fun() {
  lbl1.innerHTML = ++Count;  
 if(Count==10)
  {
    clearInterval(Timer1);
  }
  
}
function Timer2Fun()
{  
    
      if(lbl1.innerHTML==10)
    {
     lbl2.innerHTML = ++plus;
     if(plus==10)
     {
      clearInterval(Timer2);
    }
   }
}

function btn1Start() {
  debugger;
    if (Timer1 == undefined) {
    Timer1 = setInterval(Timer1Fun, 1000);
  }

 
  if (Timer2 == undefined) 
    {
    Timer2 = setInterval(Timer2Fun, 1000);
    }
  
  console.log(Timer1);
  console.log(Timer2);
 
}