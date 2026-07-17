var Count = 0;
var Timer1 = undefined;

function Timer1Fun() {
  lbl1.innerHTML = ++Count;
}

function btn1Start() {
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
}