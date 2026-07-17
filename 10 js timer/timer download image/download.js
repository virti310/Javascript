var Count = 1;
var Timer1 = undefined;

function Timer1Fun() {
if(Count!= 0)
{
 lbl1.innerHTML=lbl1.innerHTML-1
}
if(lbl1.innerHTML==0){
    lbl2.innerHTML="http://127.0.0.1:5500/download.html";
    lbl3.innerHTML="now you can download here.";
    clearInterval(Timer1);
    Timer1=undefined;
}
}

function btn1click()
 {
  if (Timer1 == undefined) {
    Timer1 = setInterval(Timer1Fun, 100);
  }
  console.log(Timer1);
  debugger;
  lbl1.innerHTML=(Count*20);
  Count=Count*20;
  lbl2.innerHTML="";
  lbl3.innerHTML="";
}
