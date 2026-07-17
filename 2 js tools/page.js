function btn1Click(){
    lbl1.innerHTML = txt1.value;
}
// concate
function btn2click(){
    lbl2.innerHTML= txt2.value +" "+ txt3.value;
}
// sum
function btn3click(){
    lbl3.innerHTML=parseInt(txt4.value)+parseInt(txt5.value);
}
// radiobtn
function btn4Click(){
    if (rdo1.checked == true) {
        lbl4.innerHTML = "You Have Selected Male.";
    } else if (rdo2.checked == true) {
        lbl4.innerHTML = "You Have Selected Female.";
      } else {
        lbl4.innerHTML = "Please Select Any Option.";
      }
        }
  // dropdownlist
  function btn5Click(){
    lbl5.innerHTML=drop1.value
  }
//   loop
function btn6Click(){
    var i=1;
    lbl6.innerHTML="";
    while(i<=10)
    {
        lbl6.innerHTML += i +",";
        i++;
    }
}