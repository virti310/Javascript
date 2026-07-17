function btn1click()
{
    lbl1.innerHTML="";
    for (var i = 1; i <= 4; i++)
        {
            for (var k = 1; k <= 4 - i; k++)
            {
                lbl1.innerHTML+="&nbsp;";
            }
            for (var j = i; j >= 1; j--)
            {
                lbl1.innerHTML+=" * ";
            }
            lbl1.innerHTML+="<br>";
        }
        for (var i = 3; i >= 1; i--)
        {
            for (var k = 1; k <= 4 - i; k++)
            {
                lbl1.innerHTML+="&nbsp;";
            }
            for (var j = 1; j <= i; j++)
            {
                lbl1.innerHTML+=" * ";
            }
            lbl1.innerHTML+="<br>";
}
}
function btn2click()
{
    lbl2.innerHTML=" ";
   for (var i = 4; i >= 1; i--)
    {
        for (var k = 1; k <= 4 - i; k++)
        {
            lbl2.innerHTML+="&nbsp;";
        }
        for (var j = 1; j <= i; j++)
        {
            lbl2.innerHTML+=" *  ";
        }
        lbl2.innerHTML+="<br>";
    }
    for (var i = 2; i <= 4; i++)
    {
        for (var k = 1; k <= 4 - i; k++)
        {
            lbl2.innerHTML+="&nbsp;";
        }
        for (var j = i; j >= 1; j--)
        {
           lbl2.innerHTML+=" *  ";
        }
        lbl2.innerHTML+="<br>";
    }
}
function btn3click()
{
    lbl3.innerHTML="";
    for (var i = 1; i <= 4; i++)
        {
            for (var j =1; j <= i; j++)
            {
                lbl3.innerHTML+="  *  ";
            }
            lbl3.innerHTML+="<br>";
        }
         for (var i = 3; i >= 1; i--)
         {
             for (var j = 1; j <= i; j++)
             {
                lbl3.innerHTML+="  *  ";
             }
             lbl3.innerHTML+="<br>";
}
}

function btn4click()
{
    lbl4.innerHTML="";
    for (var i = 1; i <= 4; i++)
        {
            for (var j = i; j >= 1; j--)
            {
                lbl4.innerHTML+= j;
            }
            for (var j = 1; j <= 4-i; j++)
            {
                lbl4.innerHTML+="1";
            }
            lbl4.innerHTML+="<br>";
        }
}
function btn5click()
{
    lbl5.innerHTML="";
    for (var i = 1; i <= 4; i++)
        {
            for (var j = 1; j <= 4-i;j++ )
            {
                 lbl5.innerHTML+="1";
            }
                       
                for (var j = 1; j <= i; j++)
                {
                    lbl5.innerHTML+= j;
                }
                lbl5.innerHTML+="<br>";
        }
        
    }
    function btn6click()
{
    lbl6.innerHTML="";
    for (var i = 1; i <= 4; i++)
        {
            for (var j = 1; j <= 4; j++)
            {
                if (i == 1 || j == 1 || i == 4 || j == 4)
                {
                    lbl6.innerHTML+=" 1 ";
                }
                else
                {
                    lbl6.innerHTML+=j*i;
                }
            }
                lbl6.innerHTML+="<br>";
        }
        
    }
    function btn7click()
    {
        lbl7.innerHTML="";
        for (var i = 4; i >= 1; i--)
            {
                for (var k = 1; k <= 5 - i; k++)
                {
                    lbl7.innerHTML+="&nbsp;";
                }
                for (var j = 5 - i; j <= 4; j++)
                {
                    lbl7.innerHTML+=j;
                }
                lbl7.innerHTML+="<br>";
            }         
            for (var i = 1; i <= 4; i++)
            {
                for (var k = 1; k <= 5 - i; k++)
                {
                    Console.Write("\t");
                }
                for (var j = i; j >= 1; j--)
                {
                    lbl7.innerHTML+="*";
                }    
                   lbl7.innerHTML+="<br>";
            }
             
            }
            function btn8click()
            {
                lbl8.innerHTML="";
                for (var i = 1; i <= 3; i++)
                    {
                        for (var k = 1; k <= 5 - i; k++)
                        {
                            lbl8.innerHTML+="&nbsp;";
                        }
                        for (var j = 4; j >= 5 - i; j--)
                        {
                            lbl8.innerHTML+=j;
                        }
                        lbl8.innerHTML+="<br>";
                    }
                    for (var i = 4; i >= 1; i--)
                    {
                        for (var k = 1; k <= 5 - i; k++)
                        {
                            lbl8.innerHTML+="&nbsp;";
                        }
                        for (var j = 4; j >= 5-i; j--)
                        {
                            lbl8.innerHTML+=j;
                        }      
                        lbl8.innerHTML+="<br>";
                    }
            }
            function btn9click()
            {
                lbl9.innerHTML="";
                for (var i = 1; i <= 5; i++)
                    {
                        for (var j = 1; j <= 5-i;j++ )
                        {
                            lbl9.innerHTML+="5";
                        }
                            for (var j = 6-i; j <= 5; j++)
                            {
                                lbl9.innerHTML+=j;
                            }
                            lbl9.innerHTML+="<br>";
                    }
                
                }
                function btn10click()
            {
                lbl10.innerHTML="";
                for (var i = 1; i <=5; i++)
                    {
                        for (var j = 1; j <= i; j++)
                        {
                            lbl10.innerHTML+=j%2;
                            
                        }
                        
                        lbl10.innerHTML+="<br>";
                    }
                    
                }
                function btn11click()
                {
                    lbl11.innerHTML="";
                    for (var i = 1; i <=5; i++)
                        {
                            for (var j = i; j >= 1; j--)
                            {
                                lbl11.innerHTML+= j%2 ;
                            }
            
                            lbl11.innerHTML+="<br>";
                        }
                    }