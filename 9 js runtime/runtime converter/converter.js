window.onload=function()
{
    /*label-1 create*/
var lbl1 = document.createElement("label");
lbl1.innerHTML = "please enter value:"+"&nbsp;";
document.getElementById("converter").appendChild(lbl1)

var txt1 = document.createElement("input");
txt1.type = "text";
txt1.id = "txt1";
document.getElementById("converter").appendChild(txt1)

/*br point*/ 
for (let i = 1; i < 4; i++)
{
 var br = document.createElement("br");
 document.getElementById("converter").appendChild(br);        
}

/*label-2 create*/
 var lbl2 = document.createElement("label");
 lbl2.innerHTML = "your choice:"+"&nbsp;";
 document.getElementById("converter").appendChild(lbl2)

 
var txt2 = document.createElement("input");
txt2.type = "text";
txt2.id = "txt1";
document.getElementById("converter").appendChild(txt2)

/*br point*/ 

for (let i = 1; i < 4; i++) {
    var br = document.createElement("br");
    document.getElementById("converter").appendChild(br);  
}

/*button-1 create*/ 
var btn1 = document.createElement("button")
btn1.innerHTML = "Click here";
document.getElementById("converter").appendChild(btn1);
 
/*br point*/ 

for (let i = 1; i < 4; i++) {
    var br = document.createElement("br");
    document.getElementById("converter").appendChild(br);  
}

/*label-3 create*/
var lbl3 = document.createElement("label");
lbl3.innerHTML = "1> ruppees to dollar";
document.getElementById("converter").appendChild(lbl3)

var br = document.createElement("br");
document.getElementById("converter").appendChild(br);

/*label-1 create*/
var lbl4 = document.createElement("label");
lbl4.innerHTML = "2> dollar to ruppees";
document.getElementById("converter").appendChild(lbl4)

var br = document.createElement("br");
document.getElementById("converter").appendChild(br);

/*label-1 create*/
var lbl5 = document.createElement("label");
lbl5.innerHTML = "3> pound to kg";
document.getElementById("converter").appendChild(lbl5)

var br = document.createElement("br");
document.getElementById("converter").appendChild(br);

/*label-1 create*/
var lbl6 = document.createElement("label");
lbl6.innerHTML = "4> kg to pound";
document.getElementById("converter").appendChild(lbl6)

var br = document.createElement("br");
document.getElementById("converter").appendChild(br);

/*label-1 create*/
var lbl7 = document.createElement("label");
lbl7.innerHTML = "5> meter to kilometer";
document.getElementById("converter").appendChild(lbl7)

var br = document.createElement("br");
document.getElementById("converter").appendChild(br);

/*label-8 create*/
var lbl8 = document.createElement("label");
lbl8.innerHTML = "Label";
document.getElementById("converter").appendChild(lbl8)

/*label-9 create*/
var lbl9 = document.createElement("label");
lbl9.innerHTML = "Label";
document.getElementById("converter").appendChild(lbl9)

/*On-click create*/ 
btn1.onclick = function()
{
 if(txt2.value==1)
{
    lbl8.innerHTML="1> ruppees to dollar:"+"&nbsp;"+"=";
    lbl9.innerHTML=parseInt(txt1.value)*80;
}
else if(txt2.value==2)
{
    lbl8.innerHTML="2> dollar to ruppees  :"+"&nbsp;"+"=";
    lbl9.innerHTML=parseInt(txt1.value)/80;
}
else if(txt2.value==3)
    {
        lbl8.innerHTML="3> pound to kg :"+"&nbsp;"+"=";
        lbl9.innerHTML=parseInt(txt1.value)/2.205;
    }
    else if(txt2.value==4)
        {
            lbl8.innerHTML="4> kg to pound:"+"&nbsp;"+"=";
            lbl9.innerHTML=parseInt(txt1.value)*2.205;
        }
        else if(txt2.value==5)
            {
                lbl8.innerHTML="5> meter to kilometer:"+"&nbsp;"+"=";
                lbl9.innerHTML=parseInt(txt1.value)/1000;
            }


}

}