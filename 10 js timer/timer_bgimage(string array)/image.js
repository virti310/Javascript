var Count = 0;
var Timer1 = undefined;
var img=["img1.jpg","img2.jpg","img3.jpg","img4.jpg"]

function Timer1Fun() {
    document.body.style.backgroundImage="url('/img/"+img[Count++]+" ')"
//    document.getElementById("bodyid").style.backgroundImage = img[Count++];

  if(Count==4)
  {
    Count=0;
  }
}

 window.onload=function()
 {
    setInterval(Timer1Fun, 1000);
}
