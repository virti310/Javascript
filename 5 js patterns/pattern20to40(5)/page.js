function btn1click()
{
    lbl1.innerHTML="";
    for (var i = 4; i >= 1; i--)
        {
            for (var j = 1; j <=  i; j++)
            {
                lbl1.innerHTML+="*";
            }
            lbl1.innerHTML+="<br>";
}
}
function btn2click()
{
    lbl2.innerHTML="";
    for (var i = 4; i >= 1; i--)
        {
            for (var j = 1; j <=  i; j++)
            {
                lbl2.innerHTML+=i;
            }
            lbl2.innerHTML+="<br>";
}
}
function btn3click()
{
    lbl3.innerHTML="";
    for (var i = 1; i <= 4; i++)
        {
            for (var j = i; j <=  4; j++)
            {
                lbl3.innerHTML+=j;
            }
            lbl3.innerHTML+="<br>";
}
}
function btn4click()
{
    lbl4.innerHTML="";
    for (var i = 1; i <= 4; i++)
        {
            for (var k = 1; k <= 4 - i; k++)
            {
                lbl4.innerHTML+="&nbsp;"+"&nbsp;";
            }
            for (var j = i; j >= 1; j--)
            {
                lbl4.innerHTML+= i;
            }
            lbl4.innerHTML+="<br>";
}
}
function btn5click()
{
    lbl5.innerHTML="";
    for (var i = 4; i >= 1; i--)
        {
            for (var k = 1; k <= 5 - i; k++)
            {
                lbl5.innerHTML+="&nbsp;"+"&nbsp;";
            }
            for (var j = 5-i; j <= 4; j++)
            {
                lbl5.innerHTML+= j;
            }
            lbl5.innerHTML+="<br>";
}
}