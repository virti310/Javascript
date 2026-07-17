var Count = 0;
var Timer1 = undefined;

function Timer1Fun() {
    var bgcolor = Math.floor(Math.random()*(111111+999999)-111111);
    console.log(bgcolor);
    document.getElementById("bodyid").style.backgroundColor = "#"+ bgcolor;
}

 window.onload=function()
 {
    setInterval(Timer1Fun, 1000);
}
