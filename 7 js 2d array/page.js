function btn1Click()
{
    var a = [];
    a[0] = [];
    a[0][0] = txt1.value;
    a[0][1] = txt2.value;
    a[0][2] = txt3.value;
    a[1] = [];
    a[1][0] = txt4.value;
    a[1][1] = txt5.value;
    a[1][2] = txt6.value;
    a[2] = [];
    a[2][0] = txt7.value;
    a[2][1] = txt8.value;
    a[2][2] = txt9.value;
    console.log(a);
    lbl1.innerHTML = "";
    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            lbl1.innerHTML += a[i][j] + "&nbsp;";
        }
        lbl1.innerHTML += "<br>";
    }

}
function btn2Click()
{

    var a = [];
a[0] = [];
a[0][0] = txt10.value;
a[0][1] = txt11.value;
a[0][2] = txt12.value;
a[1] = [];
a[1][0] = txt13.value;
a[1][1] = txt14.value;
a[1][2] = txt15.value;
a[2] = [];
a[2][0] = txt16.value;
a[2][1] = txt17.value;
a[2][2] = txt18.value;

console.log(a);

lbl2.innerHTML = "";
for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
        lbl2.innerHTML += a[i][j] + "&nbsp;";
    }
    lbl2.innerHTML += "<br>";
}

var temp;

for (let i = 0; i < 3; i++)
{
    for (let j = 0; j < 3; j++)
    {
        for (let k = 0; k < 3; k++)
        {
            for (let l = 0; l < 3; l++)
            {



                if (a[i][j] < a[k][l])
                {
                    temp = a[i][j];
                    a[i][j] = a[k][l];
                    a[k][l] = temp;
                }
            }
        }

    }

}
lbl3.innerHTML = "";
for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
        lbl3.innerHTML += a[i][j] + "&nbsp;";
    }
    lbl3.innerHTML += "<br>";
}
}
function btn3Click()
{
    var a = [,];
    a[0] = [];
    a[0][0] =txt19.value;
    a[0][1] = txt20.value;
    a[0][2] = txt21.value;
    a[1] = [];
    a[1][0] = txt22.value;
    a[1][1] = txt23.value;
    a[1][2] = txt24.value;
    a[2] = [];
    a[2][0] = txt25.value;
    a[2][1] = txt26.value;
    a[2][2] = txt27.value;
    // console.log(a);
    lbl4.innerHTML = "";
    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            lbl4.innerHTML += a[i][j] ;
        }
        lbl4.innerHTML += "<br>";
    }
     var max = 0;
     for (let i = 0; i < 3; i++) {
         for (let j = 0; j < 3; j++) {
             if (a[i][j] > max)
             {
                 max = a[i][j];
             }
             
         }
     }
       lbl5.innerHTML= max;
}
function btn4Click()
{
    var a = [,];
    a[0] = [];
    a[0][0] =txt28.value;
    a[0][1] = txt29.value;
    a[0][2] = txt30.value;
    a[1] = [];
    a[1][0] = txt31.value;
    a[1][1] = txt32.value;
    a[1][2] = txt33.value;
    a[2] = [];
    a[2][0] = txt34.value;
    a[2][1] = txt35.value;
    a[2][2] = txt36.value;
    // console.log(a);
    lbl6.innerHTML = "";
    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            lbl6.innerHTML += a[i][j] ;
        }
        lbl6.innerHTML += "<br>";
    }
     var min = a[1,1];
     for (let i = 0; i < 3; i++) {
         for (let j = 0; j < 3; j++) {
             if (a[i][j] < min)
             {
                 min = a[i][j];
             }
             
         }
     }
       lbl7.innerHTML= min;
}
 function btn5Click()
{
    var a = [,];
    a[0] = [];
    a[0][0] =txt37.value;
    a[0][1] = txt38.value;
    a[0][2] = txt39.value;
    a[1] = [];
    a[1][0] = txt40.value;
    a[1][1] = txt41.value;
    a[1][2] = txt42.value;
    a[2] = [];
    a[2][0] = txt43.value;
    a[2][1] = txt44.value;
    a[2][2] = txt45.value;
    // console.log(a);
    lbl8.innerHTML = "";
    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            lbl8.innerHTML += a[i][j]+"&nbsp;" ;
        }
        lbl8.innerHTML += "<br>";
    }
    var temp;
    for (let i = 0; i < 3; i++)
    {
        for (let j = 0; j < 3; j++)
        {
            for (let k =j+1; k < 3; k++)
            {
                    if (a[i][j] > a[i][k])
                    {
                        temp = a[i][j];
                        a[i][j] = a[i][k];
                        a[i][k] = temp;
                    }   
            }
        }
        
    }
    for (let i = 0; i < 3; i++)
    {
        for (let j = 0; j < 3; j++)
        {
            lbl9.innerHTML+=a[i][j]+",";
        }
        lbl9.innerHTML+="<br>";
    }
}
function btn6Click()
{
    var a = [,];
    a[0] = [];
    a[0][0] = txt46.value;
    a[0][1] = txt47.value;
    a[0][2] = txt48.value;
    a[1] = [];
    a[1][0] = txt49.value;
    a[1][1] = txt50.value;
    a[1][2] = txt51.value;
    a[2] = [];
    a[2][0] = txt52.value;
    a[2][1] = txt53.value;
    a[2][2] = txt54.value;
    // console.log(a);
    lbl10.innerHTML = "";
    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            lbl10.innerHTML += a[i][j] ;
        }
        lbl10.innerHTML += "<br>";
    }
    for (var i = 0; i < 3; i++)
    {
        for (var j = 0; j < 3; j++)
        {
            lbl10.innerHTML+=a[i][j];
        }
        lbl10.innerHTML+="<br>";
    }
    var temp = 0;
    for (var i = 0; i < 3; i++)
    {
        for (var j = 0; j < 3; j++)
        {
            if (a[i, j] != a[j, i])
            {

                temp = 1;
                break;
            }
        }
        if (temp == 1)
        {
            break;
        }
    }
    if (temp == 0)
    {
        lbl12.innerHTML="This is Symetric";
    }
    else
    {
        lbl12.innerHTML="This is Not Symetric";
    }
    
}
function btn7Click()
{
    var a = [,];
    a[0] = [];
    a[0][0] = txt55.value;
    a[0][1] = txt56.value;
    a[0][2] = txt57.value;
    a[1] = [];
    a[1][0] = txt58.value;
    a[1][1] = txt59.value;
    a[1][2] = txt60.value;
    a[2] = [];
    a[2][0] = txt61.value;
    a[2][1] = txt62.value;
    a[2][2] = txt63.value;
    // console.log(a);
    lbl10.innerHTML = "";
    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            lbl13.innerHTML += a[i][j] ;
        }
        lbl13.innerHTML += "<br>";
    }
    for (let i = 0; i < 3; i++)
        {
            for (let j = 0; j < 3; j++)
            {
                lbl14.innerHTML+= a[j][i];
            }
            lbl14.innerHTML+="<br>";
        }
}
function btn8Click()
{
    var a = [,];
    a[0] = [];
    a[0][0] = txt64.value;
    a[0][1] = txt65.value;
    a[0][2] = txt66.value;
    a[1] = [];
    a[1][0] = txt67.value;
    a[1][1] = txt68.value;
    a[1][2] = txt69.value;
    a[2] = [];
    a[2][0] = txt70.value;
    a[2][1] = txt71.value;
    a[2][2] = txt72.value;
    lbl15.innerHTML = "";
    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            lbl15.innerHTML += a[i][j] ;
        }
        lbl15.innerHTML += "<br>";
    }
    var positive = 0, negative = 0, odd = 0, even = 0, zero = 0;
            for (let i = 0; i < 3; i++)
            {
                for (let j = 0; j < 3; j++)
                {
                    if (a[i][j] == 0)
                    {
                        zero++;
                    }
                    else if (a[i][j] % 2 == 0)
                    {
                        even++;
                    }
                    
                    if (a[i][j] > 0)
                    {
                        positive++;
                    }
                    
                      if (a[i][j] < 0)
                     {
                         negative++;

                     }
                      else if (a[i][j] != 0)
                      {
                          odd++;
                      }
                }
            }
            lbl16.innerHTML=even;
            lbl17.innerHTML=odd;
            lbl18.innerHTML=negative;
            lbl19.innerHTML=positive;
            lbl20.innerHTML=zero;
    
        }