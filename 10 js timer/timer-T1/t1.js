var Count = 0;
var plus =0;
var Timer1 = undefined;

function Timer1Fun()
 { 
  if(lbl1.innerHTML>=0 && lbl1.innerHTML<10)
  {
    lbl1.innerHTML = ++Count;
  }
    
  if(lbl1.innerHTML==10)
  {
    if(lbl2.innerHTML>=0 && lbl2.innerHTML<10)
    {
    lbl2.innerHTML = ++plus;
    }
    if(lbl2.innerHTML==10)
        {
            clearInterval(Timer1);
            Timer1=undefined;
        }
    }
}

function btn1Start() {
 
    if (Timer1 == undefined)
  {
     Timer1 = setInterval(Timer1Fun, 100);
  }
  console.log(Timer1);
 
}