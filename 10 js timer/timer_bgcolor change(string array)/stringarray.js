var Count = 0;
var Timer1 = undefined;
var color=["red","blue","green","yellow","black","purple"]

function Timer1Fun() {
   document.getElementById("bodyid").style.backgroundColor= color[Count++]
  if(Count==6)
  {
    Count=0;
  }
}

 window.onload=function()
 {
    setInterval(Timer1Fun, 1000);
}
