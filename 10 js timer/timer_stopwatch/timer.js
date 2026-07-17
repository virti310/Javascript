var Count = 0;
var Timer1 = undefined;

function Timer1Fun() {
    debugger;
  if(lbl3.innerHTML!=100)
  {
    lbl3.innerHTML= parseInt(lbl3.innerHTML)+1;
  }
  else if(lbl2.innerHTML!=60)
  {
    lbl2.innerHTML= parseInt(lbl2.innerHTML)+1;
    lbl3.innerHTML=0;
  }
  else if(lbl1.innerHTML!=60)
    {
      lbl1.innerHTML= parseInt(lbl1.innerHTML)+1;
      lbl2.innerHTML=0;
    }
}

function btn1start()
 {
  if (Timer1 == undefined) {
    Timer1 = setInterval(Timer1Fun, 100);
  }
  console.log(Timer1);
}
function btn1Stop()
{
    clearInterval(Timer1);
    Timer1 = undefined;
}
function btn1Reset()
{
    clearInterval(Timer1);
    Timer1 = undefined;
    Count = 0;
    lbl1.innerHTML = Count;
    lbl2.innerHTML = Count;
    lbl3.innerHTML = Count;
}
function btn1Lap()
{
    lbl4.innerHTML=lbl4.innerHTML+"<br>"+lbl1.innerHTML+"/"+lbl2.innerHTML+"/"+lbl3.innerHTML;
}