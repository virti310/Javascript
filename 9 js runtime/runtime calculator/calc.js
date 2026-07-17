window.onload=Function()
{
    var txt1 = document.createElement("input");
    txt1.type = "text";
    txt1.id = "txt1";
    document.getElementById("calc").appendChild(txt1)

    /*br point*/ 
    for (let i = 1; i < 4; i++)
    {
     var br = document.createElement("br");
     document.getElementById("calc").appendChild(br);        
    }
    var txt2 = document.createElement("input");
    txt2.type = "text";
    txt2.id = "txt2";
    document.getElementById("calc").appendChild(txt2)
    for (let i = 1; i < 4; i++)
        {
         var br = document.createElement("br");
         document.getElementById("calc").appendChild(br);        
        }
    /*button-1 create*/ 
    var btn1 = document.createElement("button")
    btn1.innerHTML = "+";
    document.getElementById("calc").appendChild(btn1);        
    
        /*button-2 create*/ 
        var btn2 = document.createElement("button")
        btn2.innerHTML = "-";
        document.getElementById("calc").appendChild(btn2);

            /*button-3 create*/ 
           var btn3 = document.createElement("button")
          btn3.innerHTML = "*";
          document.getElementById("calc").appendChild(btn3);

        /*button-4 create*/ 
        var btn4 = document.createElement("button")
        btn4.innerHTML = "/";
        document.getElementById("calc").appendChild(btn4);
    
    /*br point*/ 

    for (let i = 1; i < 4; i++) {
        var br = document.createElement("br");
        document.getElementById("calc").appendChild(br);  
    }

    /*label-1 create*/
    var lbl1 = document.createElement("label");
    lbl1.innerHTML = "label";
    document.getElementById("calc").appendChild(lbl1)

    /*On-click create*/ 

   btn1.onclick = function()
   {
    lbl1.innerHTML = parseInt(txt1.value) + parseInt(txt2.value);
   }

   btn2.onclick = function()
   {
    lbl1.innerHTML = parseInt(txt1.value) - parseInt(txt2.value);
   }

   btn3.onclick = function()
   {
    lbl1.innerHTML = parseInt(txt1.value) * parseInt(txt2.value);
   }

   btn4.onclick = function()
   {
    lbl1.innerHTML = parseInt(txt1.value) / parseInt(txt2.value);
   }

   /************************************** radio-button **************************************/ 

   for (let i = 1; i < 4; i++) {
    var br = document.createElement("br");
    document.getElementById("box").appendChild(br);
   }
}
