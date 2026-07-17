function btn1click()
{
    lbl1.innerHTML="";
    for (var i = 1; i <= 4; i++)
        {
            for (var j = 1; j <= 4; j++)
            {
                lbl1.innerHTML+="*";
            }
            lbl1.innerHTML+="<br>";
}
}
function btn2click()
{
    
    lbl2.innerHTML="";
    for (var i = 1; i <= 4; i++)
        {
            for (var j = 1; j <= 4; j++)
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
            for (var j = 1; j <= i; j++)
            {
                lbl3.innerHTML+="&nbsp;"+"*"+"&nbsp;";
            }
            lbl3.innerHTML+="<br>";
}
}
function btn4click()
{
    
    lbl4.innerHTML="";
    for (var i = 1; i <= 4; i++)
        {
            for (var j = 1; j <= i; j++)
            {
                lbl4.innerHTML+=i+"&nbsp;";
            }
            lbl4.innerHTML+="<br>";
}
}
function btn5click()
{
    
    lbl5.innerHTML="";
    for (var i = 1; i <= 4; i++)
        {
            for (var j = 1; j <= i; j++)
            {
                lbl5.innerHTML+=j*i+"&nbsp;";
            }
            lbl5.innerHTML+="<br>";
}
}