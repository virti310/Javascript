window.onload=function()
{
var txt1 = document.createElement("input");
txt1.type = "text";
txt1.id = "txt1";
document.getElementById("box").appendChild(txt1)

/*br point*/ 
for (let i = 1; i < 4; i++)
{
 var br = document.createElement("br");
 document.getElementById("box").appendChild(br);        
}
var txt2 = document.createElement("input");
txt2.type = "text";
txt2.id = "txt1";
document.getElementById("box").appendChild(txt2)

/*br point*/ 
for (let i = 1; i < 4; i++)
{
 var br = document.createElement("br");
 document.getElementById("box").appendChild(br);        
}
var txt3 = document.createElement("input");
txt3.type = "text";
txt3.id = "txt1";
document.getElementById("box").appendChild(txt3)

/*br point*/ 
for (let i = 1; i < 4; i++)
{
 var br = document.createElement("br");
 document.getElementById("box").appendChild(br);        
}
/*button-1 create*/ 
var btn1 = document.createElement("button")
btn1.innerHTML = "Click here";
document.getElementById("box").appendChild(btn1);

/*br point*/ 

for (let i = 1; i < 4; i++) {
    var br = document.createElement("br");
    document.getElementById("box").appendChild(br);  
}

/*label-1 create*/
var lbl1 = document.createElement("label");
lbl1.innerHTML = "label";
document.getElementById("box").appendChild(lbl1)

/*label-1 create*/
var lbl2 = document.createElement("label");
lbl2.innerHTML = "label";
document.getElementById("box").appendChild(lbl2)

/*label-1 create*/
var lbl3 = document.createElement("label");
lbl3.innerHTML = "label";
document.getElementById("box").appendChild(lbl3)

/*On-click create*/ 

btn1.onclick = function()
{
lbl1.innerHTML = txt1.value+"&nbsp;";
lbl2.innerHTML = txt2.value+"&nbsp;";
lbl3.innerHTML = txt3.value+"&nbsp;";
}
}