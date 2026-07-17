var Count = 0;
var Timer1 = undefined;
function Timer1Fun() {

       if(Count !=10)
       {
        Count++;
        lbl1.innerHTML=Count;
       }
       else if(lbl1.innerHTML !=0)
       {
        lbl1.innerHTML =lbl1.innerHTML -1;
       }
       else
       {
        Count=0;
       }    
}

function btn1Start()
 {
    if (Timer1 == undefined) {
        Timer1 = setInterval(Timer1Fun, 100);
    }
}