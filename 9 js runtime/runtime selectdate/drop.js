window.onload=function()
{
//  drop-down 1---->date

var drop1 = document.createElement("select");
drop1.id = "date";

for (let i = 1; i <= 31;i++){
    var option = document.createElement("option");
    option.value = i;
    option.innerHTML = i;
   drop1.appendChild(option);
}
document.getElementById("box").appendChild(drop1);

// drop-down 2-------->month
var drop2 = document.createElement("select")
drop2.id = "month";

for (let i = 1; i <= 12; i++) {
   var option = document.createElement("option");
   option.value = i;
   option.innerHTML = i;
   drop2.appendChild(option);
}
document.getElementById("box").appendChild(drop2);

// drop-down 3-------->year
var drop3 = document.createElement("select")
drop3.id = "year";

for (let i = 2000; i <= 2024; i++) {
   var option = document.createElement("option");
   option.value = i;
   option.innerHTML = i;
   drop3.appendChild(option);
}
document.getElementById("box").appendChild(drop3);


for (let i = 1; i < 4; i++) {
    var br = document.createElement("br");
    document.getElementById("box").appendChild(br);
}
// btn3 craete for dropdown
var btn3 = document.createElement("button");
btn3.innerHTML = "click";
document.getElementById("box").appendChild(btn3);

for (let i = 1; i < 4; i++) {
    var br = document.createElement("br");
    document.getElementById("box").appendChild(br);
}

// label create 
var lbl5 = document.createElement("label");
lbl5.innerHTML = "label";
document.getElementById("box").appendChild(lbl5);

btn3.onclick = function () {
    lbl5.innerHTML = drop1.value  + "/" + drop2.value + "/" + drop3.value; 
}
}