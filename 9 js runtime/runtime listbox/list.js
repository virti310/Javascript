window.onload = function () {
    var t1 = document.createElement("input");
    t1.type = "text";
    t1.value = "Java";
    document.getElementById("button").appendChild(t1);

    var b1 = document.createElement("input");
    b1.type = "button";
    b1.value = "Add";
    document.getElementById("button").appendChild(b1);
    b1.onclick = function(){
    var option=document.createElement("option");
    option.value=t1.value;
    option.innerHTML=t1.value;
    document.getElementById("select1").appendChild(option);
    }

    for (let i = 1; i <= 3; i++) {
        var br1 = document.createElement("br");
        document.getElementById("button").appendChild(br1);
      }
  
     
      var b2 = document.createElement("input");
      b2.type = "button";
      b2.value = ">";
      b2.onclick = function(){
          moveSelectedOptions('select1','select2');
      }
      document.getElementById("button").appendChild(b2);
      

      var b3 = document.createElement("input");
      b3.type = "button";
      b3.value = ">>";
      b3.onclick = function(){
        moveAllOptions('select1','select2');
    }
      document.getElementById("button").appendChild(b3);

      var b4 = document.createElement("input");
      b4.type = "button";
      b4.value = "<";
      b4.onclick = function(){
        moveSelectedOptions('select2','select1');
    }
      document.getElementById("button").appendChild(b4);

      var b5 = document.createElement("input");
      b5.type = "button";
      b5.value = "<<";
      b5.onclick = function(){
        moveAllOptions('select2','select1');
    }
      document.getElementById("button").appendChild(b5);

        function moveSelectedOptions(fromSelectId, toSelectId) {
            var fromSelect = document.getElementById(fromSelectId);
            var toSelect = document.getElementById(toSelectId);
            var selectedOptions = Array.from(fromSelect.selectedOptions);

            selectedOptions.forEach(option => {
                toSelect.appendChild(option);
            });
        }

        function moveAllOptions(fromSelectId, toSelectId) {
            var fromSelect = document.getElementById(fromSelectId);
            var toSelect = document.getElementById(toSelectId);
            var allOptions = Array.from(fromSelect.options);

            allOptions.forEach(option => {
                toSelect.appendChild(option);
            });
        }
   
}