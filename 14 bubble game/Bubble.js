var count = 0;
var box=0;
var Timer1 = undefined;
var Timer2 = undefined;
var characters = "abcdefghijklmopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890";
window.onload = function () {
  if (localStorage.getItem("lastscore") != null) {
    lbllast_score.innerHTML = localStorage.getItem("lastscore").toString();
  }
  if (localStorage.getItem("highscore") != null) {
    lblhighest_score.innerHTML = localStorage.getItem("highscore");
  }
  


}
// width and height declare globally
var windowheight = window.innerHeight;
var windowwidth = window.innerWidth;

function Timer1Fun() {
  var xpos = Math.floor(Math.random() * windowwidth - 200);
  var ypos = Math.floor(Math.random() * windowheight - 50);

  var bubble = document.createElement("span")
  bubble.classList.add("Singbubble");
  bubble.style.left = xpos + "px";
  bubble.style.bottom = 0 + "px";

  // position

  var random = Math.floor(Math.random() * characters.length);
  bubble.innerText = characters[random];
  bubble.style.textAlign = "center";
  document.getElementById("bubbledesign").appendChild(bubble);

}

function Timer2fun() {
  var bubbleclass = document.querySelectorAll(".Singbubble")
  console.log(bubbleclass)
  for (let index = 0; index < bubbleclass.length; index++) {

    var movebubble = bubbleclass[index]
    var bpos = parseInt(movebubble.style.bottom);
    movebubble.style.bottom = (bpos + 1) + "px";
    
   if(movebubble.style.bottom == windowheight+"px" )
    {
  box++;
  timelbl.innerHTML=box;
  if(box==1)
  {
    document.getElementById("box1").style.backgroundColor="white";
  }
  if(box==2)
    {
      document.getElementById("box2").style.backgroundColor="white";
    }
    if(box==3)
      {
        document.getElementById("box3").style.backgroundColor="white";
      }
      if(box==4)
        {
          document.getElementById("box4").style.backgroundColor="white";
        }
        if(box==5)
          {
            document.getElementById("box5").style.backgroundColor="white";  
          }
          if(box==6)
          {
            clearInterval(Timer1);
            Timer1=undefined;
            clearInterval(Timer2);
            Timer2=undefined;
            window.location.reload();
            alert("Game Over")
          }
    }
  }

}



function mykey(event) {
  var Key = event.key;
  var bubbleselect = document.querySelectorAll(".Singbubble");
  for (let i = 0; i < bubbleselect.length; i++) {

    var removebubble = bubbleselect[i];
    if (removebubble.innerHTML == Key) {
      document.getElementById("bubbledesign").removeChild(removebubble);
      count++;
      lblscore.innerHTML = count;
      lbllast_score.innerHTML=lblscore.innerHTML
        localStorage.setItem("lastscore", lbllast_score.innerHTML)
      

    }
  }


  if (parseInt(lbllast_score.innerHTML) > parseInt(lblhighest_score.innerHTML)) {
    localStorage.setItem("highscore", lbllast_score.innerHTML)
    lblhighest_score.innerHTML = lbllast_score.innerHTML;
  }

}

function btn1start() {

  if (Timer1 == undefined) {
    Timer1 = setInterval(Timer1Fun, 1000);
  }
  if (Timer2 == undefined) {
    Timer2 = setInterval(Timer2fun, 20);
  }
  document.getElementById("startbtn").style.display = "none"
  document.getElementById("stopbtn").style.display = "block";
  document.getElementById("cancelbtn").style.display = "block";
  console.log(Timer1);

}
// stopbtn
function btn1stop() {
  clearInterval(Timer1);
  Timer1 = undefined;
  clearInterval(Timer2);
  Timer2 = undefined;
}
// resetbtn
function btn1cancel() {
  lblscore.innerHTML = "0";
  Timer1 = undefined;
  Timer2 = undefined;
  window.location.reload();

}
