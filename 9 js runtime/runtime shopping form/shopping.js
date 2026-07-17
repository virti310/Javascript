var count=1;

window.onload=function()
{
var btn = document.createElement("Button")
btn.innerHTML="ADD";
document.getElementById("main").appendChild(btn);
btn.onclick=function()
{
    var tr = document.createElement("tr")
    document.getElementById("TBody").appendChild(tr);
     // No//td1
     var td1 = document.createElement("td")
     tr.appendChild(td1);
      td1.innerHTML=count++;
     // product//td2
     var td2 = document.createElement("td")
     tr.appendChild(td2)

     var txt = document.createElement("input");
     txt.type = "text";
     txt.id = "txt";
     document.getElementById("TBody").appendChild(txt)
     
     td2.appendChild(txt);

     // price//td3
     var td3 = document.createElement("td")
     tr.appendChild(td3);
     var txt1 = document.createElement("input");
     txt1.type = "text";
     txt1.id = "txt";
     document.getElementById("TBody").appendChild(txt1)
     
     td3.appendChild(txt1);
     // Quanity//td4
     var td4 = document.createElement("td")
     tr.appendChild(td4);
     var txt2 = document.createElement("input");
     txt2.type = "text";
     txt2.id = "txt";
     document.getElementById("TBody").appendChild(txt2)
    debugger;
     // product*price=total
     txt2.onkeyup = function () {
        if (txt1.value != null && txt2.value != null) {
            lbl.innerHTML = parseInt(txt1.value) * parseInt(txt2.value);
            GrandTotal();
        }
    }
     td4.appendChild(txt2);

     // total//td5
     var td5 = document.createElement("td")
     tr.appendChild(td5);
     var lbl = document.createElement("label");
        lbl.id = "lbl" + count;
        td5.appendChild(lbl);
    
    //  remove
    var td5 = document.createElement("td")
    tr.appendChild(td5);

    var btn1 =document.createElement("button")
    btn1.innerHTML="Delete";
    td5.appendChild(btn1);

    btn1.onclick=function(){
    document.getElementById("TBody").removeChild(tr);   
    GrandTotal();    
}

}
}
function GrandTotal() {
    var grandtotal = 0;
    var singlrlbl = document.querySelectorAll("#TBody>tr>td:nth-child(5)>label")
    console.log(singlrlbl)
    for (let i = 0; i < singlrlbl.length; i++) {
        grandtotal = grandtotal + parseInt(singlrlbl[i].innerHTML)
    }
    console.log(grandtotal)  /*console.log--->check karva run thayel result ma console ma value chech karva*/
    result.innerHTML = grandtotal;
    var Discount=0;
    if (grandtotal >= 15000) {
        Discount = grandtotal * 15 / 100;
    }
    else if (grandtotal <= 15000 || grandtotal >= 10000) {
        Discount = grandtotal * 10 / 100;
    }
    else if (grandtotal <= 10000 || grandtotal >= 5000) {
        Discount = grandtotal * 5 / 100;
    }
    else if (grandtotal <= 1500) {
        Discount = grandtotal * 2 / 100;
    }


    /*--------discount,grandtotal print--------*/ 
    resultDiscount.innerHTML = Discount;
    netamt.innerHTML = grandtotal - Discount;




}

