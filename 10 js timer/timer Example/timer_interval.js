// continue start
var count=0;
var timer=undefined;
window.onload= function()
{
   timer=setInterval(btn1Start,10000);
   console.log(timer);
}
function btn1Start()
{
    lbl1.innerHTML= ++count;
}