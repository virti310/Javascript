function btn1Click() {
    var a = [];
    // var a = new Array();
    a[0] = parseInt(txt.value);
    a[1] = parseInt(txt2.value);
    a[2] = parseInt(txt3.value);
    a[3] = parseInt(txt4.value);
    a[4] = parseInt(txt5.value);
    lbl1.innerHTML = "";
    lbl2.innerHTML = "";
    var sum = 0;
    for (let i = 0; i < a.length; i++) {
        lbl1.innerHTML += a[i] + " + ";
    }
    for (let i = 0; i < a.length; i++) {
        sum += a[i];
    }
    lbl2.innerHTML += sum;
}

function btn2Click() {
    var a = [];
    // var a = new Array();
    a[0] = parseInt(txt6.value);
    a[1] = parseInt(txt7.value);
    a[2] = parseInt(txt8.value);
    a[3] = parseInt(txt9.value);
    a[4] = parseInt(txt10.value);
    lbl3.innerHTML = "";
    lbl4.innerHTML = "";
    var multiply = 1;
    for (let i = 0; i < a.length; i++) {
        lbl3.innerHTML += a[i] + " * ";
    }
    for (let i = 0; i < a.length; i++) {
        multiply *= a[i];
    }
    lbl4.innerHTML += multiply;
}

function btn3Click() {
    var a = [];
    // var a = new Array();
    a[0] = parseInt(txt11.value);
    a[1] = parseInt(txt12.value);
    a[2] = parseInt(txt13.value);
    a[3] = parseInt(txt14.value);
    a[4] = parseInt(txt15.value);
    lbl5.innerHTML = "";
    for (let i = 0; i < a.length; i++) {
        lbl5.innerHTML += a[i] + " , ";
    }
    var positive = 0, negative = 0, zero = 0;
    for (let i = 0; i < a.length; i++) {
        if (a[i] > 0) {
            positive++;
        }
        else if (a[i] < 0) {
            negative++;
        }
        else {
            zero++;
        }
    }
    lbl6.innerHTML = positive;
    lbl7.innerHTML = negative;
    lbl8.innerHTML = zero;

}
function btn4click() {

    var a = [];
    // var a = new Array();
    a[0] = parseInt(txt16.value);
    a[1] = parseInt(txt17.value);
    a[2] = parseInt(txt18.value);
    a[3] = parseInt(txt19.value);
    a[4] = parseInt(txt20.value);
    lbl9.innerHTML = "";
    for (let i = 0; i < a.length; i++) {
        lbl9.innerHTML += a[i] + " , ";
    }
    var zero = 0, even = 0, odd = 0;
    for (let i = 0; i < a.length; i++) {
        if (a[i] == 0) {
            zero++;
        }
        else if (a[i] % 2 == 0) {
            even++;
        }
        else if (a[i] != 0) {
            odd++;
        }

    }
    lbl12.innerHTML = zero;
    lbl10.innerHTML = even;
    lbl11.innerHTML = odd;

}
function btn5click() {
    var a = [];
    // var a = new Array();
    a[0] = parseInt(txt21.value);
    a[1] = parseInt(txt22.value);
    a[2] = parseInt(txt23.value);
    a[3] = parseInt(txt24.value);
    a[4] = parseInt(txt25.value);
    lbl13.innerHTML = "";
    for (let i = 0; i < a.length; i++) {
        lbl13.innerHTML += a[i] + " , ";
    }
    var positive = 0, negative = 0, odd = 0, even = 0, zero = 0;
    for (let i = 0; i < a.length; i++) {
        if (a[i] == 0) {
            zero++;
        }
        else if (a[i] < 0) {
            negative++;
        }
        else if (a[i] % 2 == 0) {
            even++;
        }
        else if (a[i] != 0) {
            odd++;
        }

        if (a[i] > 0) {
            positive++;
        }

    }
    lbl14.innerHTML = positive;
    lbl15.innerHTML = negative;
    lbl16.innerHTML = even;
    lbl17.innerHTML = odd;
    lbl18.innerHTML = zero;

}
function btn6click() {
 debugger;
    var a = [];
    a[0] = parseInt(txt26.value);
    a[1] = parseInt(txt27.value);
    a[2] = parseInt(txt28.value);
    a[3] = parseInt(txt29.value);
    a[4] = parseInt(txt30.value);
    a[5] = parseInt(txtt1.value);
    lbl19.innerHTML = "";
    for (let i = 0; i < a.length; i++) {
        lbl19.innerHTML += a[i] + " , ";
    }
    var temp = 0;
    for (let i = 0; i < 5; i++) {
        temp = a[i];
        a[i] = a[i + 1];
        a[i + 1] = temp;
    }
    for (let i = 0; i < a.length; ++i) {
        lbl20.innerHTML += a[i];
    }
}
function btn7click() {
    var a = [];
    // var a = new Array();
    a[0] = parseInt(txt31.value);
    a[1] = parseInt(txt32.value);
    a[2] = parseInt(txt33.value);
    a[3] = parseInt(txt34.value);
    a[4] = parseInt(txt35.value);
    lbl21.innerHTML = "";
    for (let i = 0; i < a.length; i++) {
        lbl21.innerHTML += a[i] + " , ";
    }
    var min = a[1];
    for (let i = 0; i < a.length; i++) {
        if (a[i] < min) {
            min = a[i];
        }

    }
    lbl22.innerHTML = min;
}
function btn8click() {
    var a = [];
    // var a = new Array();
    a[0] = parseInt(txt36.value);
    a[1] = parseInt(txt37.value);
    a[2] = parseInt(txt38.value);
    a[3] = parseInt(txt39.value);
    a[4] = parseInt(txt40.value);
    lbl23.innerHTML = "";
    for (let i = 0; i < a.length; i++) {
        lbl23.innerHTML += a[i] + " , ";
    }
    var temp;
    for (var i = 0; i < a.length; i++) {
        for (var j = i + 1; j < a.length; j++) {
            if (a[i] > a[j]) {
                temp = a[i];
                a[i] = a[j];
                a[j] = temp;
            }
        }
    }
    lbl24.innerHTML = "";
    for (var i = 0; i < a.length; i++) {
        lbl24.innerHTML += a[i];
    }
}
function btn9click() {
    var a = [];
    // var a = new Array();
    a[0] = parseInt(txt41.value);
    a[1] = parseInt(txt42.value);
    a[2] = parseInt(txt43.value);
    a[3] = parseInt(txt44.value);
    a[4] = parseInt(txt45.value);
    lbl23.innerHTML = "";
    for (let i = 0; i < a.length; i++) {
        lbl25.innerHTML += a[i] + " , ";
    }
    var temp;
    for (var i = 0; i < a.length; i++) {
        for (var j = i + 1; j < a.length; j++) {
            if (a[j] > a[i]) {
                temp = a[j];
                a[j] = a[i];
                a[i] = temp;
            }
        }
    }
    lbl26.innerHTML = "";
    for (var i = 0; i < a.length; i++) {
        lbl26.innerHTML += a[i]+",";
    }
}
function btn10click() {
    var a = [];
    // var a = new Array();
    a[0] = parseInt(txt46.value);
    a[1] = parseInt(txt47.value);
    a[2] = parseInt(txt48.value);
    a[3] = parseInt(txt49.value);
    a[4] = parseInt(txt50.value);
    lbl27.innerHTML = "";

    for (let i = 0; i < a.length; i++) {
        lbl27.innerHTML += a[i] + " , ";
    }

    value = parseInt(txt51.value);
    for (var i = 0; i < a.length; i++) {
        if (a[i] != value) {
            lbl28.innerHTML += a[i] + ",";
        }
    }

}
function btn11click()
{
   
    var a = [];
    // var a = new Array();
    a[0] = parseInt(txt52.value);
    a[1] = parseInt(txt53.value);
    a[2] = parseInt(txt54.value);
    a[3] = parseInt(txt55.value);
    a[4] = parseInt(txt56.value);
    lbl29.innerHTML = "";
    lbl30.innerHTML = "";
    for (let i = 0; i < a.length; i++) {
        lbl29.innerHTML += a[i] + " , ";
    }
    var value,position;
    value = parseInt(txt57.value);
    position=parseInt(txt58.value);
    debugger;
    for (var i = 6-1; i > position; i--)
        {
            a[i] = a[i - 1];
        }
        a[position] = value;
        for (var i = 0; i < 6; i++)
        {
            lbl30.innerHTML+=a[i]+" ";
        }
       
}
function btn12click()
{
    var a = [];
    // var a = new Array();
    a[0] = parseInt(txt59.value);
    a[1] = parseInt(txt60.value);
    a[2] = parseInt(txt61.value);
    a[3] = parseInt(txt62.value);
    a[4] = parseInt(txt63.value);
    lbl31.innerHTML = "";
    lbl32.innerHTML=" ";
    for (let i = 0; i < a.length; i++) {
        lbl31.innerHTML += a[i] + " , ";
    }
    var max=a[1];
   for (let i = 0; i < a.length; i++)           
   {
       if (a[i]>max)
       {
           max = a[i];
       }
       }
       lbl32.innerHTML+=max;
                                                 
}   
function btn13click()
{
           var a = [,];
           lbl33.innerHTML="";
            var rows=parseInt(txt64.value);
            for (var i = 0; i < rows; ++i)
            {
             for (var k = 1; k <= rows- i; k++)
                {
                    lbl33.innerHTML+="&nbsp;";
                }

                    for (var j = 0; j <= i; ++j)
                    {
                        if (j == 0 || i == j)
                        {
                            a[i, j] = 1;

                        }
                        else
                        {
                            a[i, j] = a[i - 1, j - 1] + a[i - 1, j];

                        }
                        lbl33.innerHTML+= a[i, j];
                    }
                    lbl33.innerHTML+="<br>";
                }               
        }
