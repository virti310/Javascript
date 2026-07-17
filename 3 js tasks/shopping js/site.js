function btn1Click(){
    lbl1.innerHTML=parseInt(txt3.value)*parseInt(txt4.value);
    lbl2.innerHTML=parseInt(lbl1.innerHTML)/10;
    lbl3.innerHTML=parseInt(lbl1.innerHTML)-parseInt(lbl2.innerHTML);
    lbl4.innerHTML=txt1.value;
    lbl5.innerHTML=txt2.value;
}