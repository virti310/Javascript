window.onload=function()
{
var lbl = document.createElement("label");
lbl.innerHTML = "5x2=?";
document.getElementById("box").appendChild(lbl);

for (let i = 1; i < 4; i++) {
    var br = document.createElement("br");
    document.getElementById("box").appendChild(br);
 }
 
//   rdo1-create for---male
 var rdo1 = document.createElement("input");
 rdo1.type = "radio";
 rdo1.id = "answer1";
 rdo1.name = "Answer";
 document.getElementById("box").appendChild(rdo1);
 
//   label2 crate for---male label

var lbl2 = document.createElement("label");
lbl2.innerHTML = "10";
document.getElementById("box").appendChild(lbl2);

//  rdo2-create for---female
var rdo2 = document.createElement("input");
rdo2.type = "radio";
rdo2.id = "answer2";
rdo2.name = "Answer";
document.getElementById("box").appendChild(rdo2);

//   label3 crate for---female label

var lbl3 = document.createElement("label");
lbl3.innerHTML = "20";
document.getElementById("box").appendChild(lbl3);

var rdo2 = document.createElement("input");
rdo2.type = "radio";
rdo2.id = "answer3";
rdo2.name = "Answer";
document.getElementById("box").appendChild(rdo2);

//   label3 crate for---female label

var lbl4 = document.createElement("label");
lbl4.innerHTML = "30";
document.getElementById("box").appendChild(lbl4);

for (let i = 1; i < 4; i++) {
    var br = document.createElement("br");
    document.getElementById("box").appendChild(br);
 }
// button-2 create for radiobutton-selection

var btn2 = document.createElement("button");
btn2.innerHTML = "Click";
document.getElementById("box").appendChild(btn2);

for (let i = 1; i < 4; i++) {
   var br = document.createElement("br");
   document.getElementById("box").appendChild(br);
}

//label-4 for rdo value print 
var lbl5 = document.createElement("label");
lbl5.innerHTML = "label";
document.getElementById("box").appendChild(lbl5);

btn2.onclick = function()
{
   if (rdo1.checked==true) {
       lbl5.innerHTML = "your answer is correct";  
   }

   else  {
       lbl5.innerHTML = "incorrect answer";  
   }
}

// br point

for (let i = 1; i < 4; i++) {
   var br = document.createElement("br");
   document.getElementById("box").appendChild(br);
}
}