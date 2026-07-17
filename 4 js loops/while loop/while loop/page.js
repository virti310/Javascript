// harmonic series 
function btn1click()
{
    var a=txt1.value,addition=0.0; 
    lbl1.innerHTML="";
    var i = 1;
    while (i<=a)
    {
        addition+=1.0/a;
        lbl1.innerHTML+=addition+",";
        i++;
    }


}
// fibonnaci series
function btn2click()
{
    lbl2.innerHTML="";
    var a=txt2.value,b=0,c=1,d;
    var i = 0;
    while (i<a)
    {
        lbl2.innerHTML+=b+"<br>";
        // Console.Write("{0}",b);
        d = b + c;
        b = c;
        c = d;

        i++;

    }
}
// reverse
function btn3click() {
    debugger;
    var a = txt3.value, divide, rev = 0;
    lbl3.innerHTML = "";
    while (a != 0)
         {
        divide = parseInt(a) % 10;
        rev = rev * 10 + divide;
        a =parseInt(a/10);
    }
    lbl3.innerHTML=rev;
}
// palindrom
function btn4click()
{
    var a=txt4.value,b,divide=0,c;
    b = parseInt(a);
    while (a != 0)
    {

        c = a % 10;
        divide = c + (divide * 10);
        a = parseInt(a / 10);
    }

    if (b==divide)
    {
    lbl4.innerHTML=("no is palidrone");
    }
    else
    {
        lbl4.innerHTML=("no is not palidrone");
    }
}
// nevine
function btn5click()
{
    var a=txt5.value, b=0, divide = 1;
    var i = parseInt(a);
    while (i!=0)
    {
        divide = i % 10;
        b = b + divide;
        i =parseInt(i / 10);
    }
    if (a % b == 0)
    {
        lbl5.innerHTML="nevine number";
    }
    else
    {
        lbl5.innerHTML="not nevine number";
    }
}
// armstrong number
function btn6click()
{
    var a=txt6.value, b = 0, divide = 1;
            var i = parseInt(a);
            while (i != 0)
            {
                divide = i % 10;
                b = b+ divide*divide*divide;
                i =parseInt(i / 10);
            }
            if (a % b == 0)
            {
                lbl6.innerHTML="armstrong number";
            }
            else
            {
                lbl6.innerHTML="not armstrong number";
            }
}
// 1to1000 armstrong number
function btn7click()
{
    var a=txt7.value;
    var j = 1;
   while (j <= 1000) 
    {
        var i = j, divide = 0, b = 0;
        
    while (i != 0)
                   
        {
                divide = i % 10;
                b = b + divide * divide * divide;
                i =parseInt(i / 10);
        }
        
        if (b==j)
        {
            lbl7.innerHTML+=j+",";
           
        }
        j++;
    }
}