window.onload=Function()
{
    /************************************** text-box-1 **************************************/ 
    /*label-1 create*/
    var lbl1 = document.createElement("label");
    lbl1.innerHTML = "Shopping Details";
    document.getElementById("box").appendChild(lbl1)

    for (let i = 1; i < 4; i++) {
        var br = document.createElement("br");
        document.getElementById("box").appendChild(br);  
    }
        /*label-1 create*/
        var lbl1 = document.createElement("label");
        lbl1.innerHTML = "Customer Name:"+"&nbsp;";
        document.getElementById("box").appendChild(lbl1)

       var txt1 = document.createElement("input");
       txt1.type = "text";
       txt1.id = "txt1";
       document.getElementById("box").appendChild(txt1)
    
       var br = document.createElement("br");
       document.getElementById("box").appendChild(br);        

     /*label-2 create*/
     var lbl2 = document.createElement("label");
     lbl2.innerHTML = "Product Name:"+"&nbsp;";
     document.getElementById("box").appendChild(lbl2)

    var txt2 = document.createElement("input");
    txt2.type = "text";
    txt2.id = "txt2";
    document.getElementById("box").appendChild(txt2)

    var br = document.createElement("br");
    document.getElementById("box").appendChild(br);        

    /*label-3 create*/
     var lbl3 = document.createElement("label");
     lbl3.innerHTML = "Product Price:"+"&nbsp;";
     document.getElementById("box").appendChild(lbl3)

    var txt3 = document.createElement("input");
    txt3.type = "text";
    txt3.id = "txt3";
    document.getElementById("box").appendChild(txt3)

    var br = document.createElement("br");
    document.getElementById("box").appendChild(br);        
    
    /*label-4 create*/
     var lbl4 = document.createElement("label");
     lbl4.innerHTML = "product qty :"+"&nbsp;";
     document.getElementById("box").appendChild(lbl4)

    var txt4 = document.createElement("input");
    txt4.type = "text";
    txt4.id = "txt4";
    document.getElementById("box").appendChild(txt4)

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

    /*label-5 create*/
    var lbl5 = document.createElement("label");
    lbl5.innerHTML = "Total:"+"&nbsp;";
    document.getElementById("box").appendChild(lbl5)

       /*label-6 create*/
       var lbl6 = document.createElement("label");
       lbl6.innerHTML = "label";
       document.getElementById("box").appendChild(lbl6)

       var br = document.createElement("br");
        document.getElementById("box").appendChild(br);   
       
       /*label-7 create*/
    var lbl7 = document.createElement("label");
    lbl7.innerHTML = "Discount:"+"&nbsp;";
    document.getElementById("box").appendChild(lbl7)

       /*label-8 create*/
       var lbl8 = document.createElement("label");
       lbl8.innerHTML = "label";
       document.getElementById("box").appendChild(lbl8)

       var br = document.createElement("br");
       document.getElementById("box").appendChild(br);  

          /*label-9 create*/
    var lbl9 = document.createElement("label");
    lbl9.innerHTML = "Net Amount:"+"&nbsp;";
    document.getElementById("box").appendChild(lbl9)

      /*label-10 create*/
      var lbl10 = document.createElement("label");
      lbl10.innerHTML = "label";
      document.getElementById("box").appendChild(lbl10)

      var br = document.createElement("br");
      document.getElementById("box").appendChild(br);  

      /*label-11 create*/
      var lbl11 = document.createElement("label");
      lbl11.innerHTML = "Thanks"+"&nbsp;";
      document.getElementById("box").appendChild(lbl11)
           /*label-13 create*/
           var lbl13 = document.createElement("label");
           lbl13.innerHTML = "label"+"&nbsp;";
           document.getElementById("box").appendChild(lbl13)
      /*label-12 create*/
      var lbl12 = document.createElement("label");
      lbl12.innerHTML = " for shopping"+"&nbsp;";
      document.getElementById("box").appendChild(lbl12)
         /*label-14 create*/
         var lbl14 = document.createElement("label");
         lbl14.innerHTML = "label"+"&nbsp;";
         document.getElementById("box").appendChild(lbl14)
    
    /*On-click create*/ 

   btn1.onclick = function()
   {
     lbl6.innerHTML=parseInt(txt3.value)*parseInt(txt4.value);
     lbl8.innerHTML=lbl6.innerHTML/10;
     lbl10.innerHTML=lbl6.innerHTML-lbl8.innerHTML;
     lbl13.innerHTML=txt1.value;
     lbl14.innerHTML=txt2.value;    
   }
}