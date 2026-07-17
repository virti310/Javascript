function btn1click(){
    if(txt1.value==""||txt2.value==""||txt3.value==""||txt4.value==""||txt5.value=="")
        {
     lbl4.innerHTML="please enter the marks!!";
    }
    else
    {
     if(txt1.value>=100||txt2.value>=100||txt3.value>=100||txt4.value>=100||txt5.value>=100)
        { 
          lbl4.innerHTML="please re-enter marks!!";
          lbl.innerHTML="0";
          lbl2.innerHTML="0";
          lbl3.innerHTML="--";
        }
        else if(txt1.value<=35||txt2.value<=35||txt3.value<=35||txt4.value<=35||txt5.value<=35)
        {
             if(txt1.value<=35)
             {
                lbl5.innerHTML=35-txt1.value;
             }
             else
             {
                lbl5.innerHTML="0";
             }
             if(txt2.value<=35)
                {
                   lbl6.innerHTML=35-txt2.value;
                }
                else
                {
                   lbl6.innerHTML="0";
                }
                if(txt3.value<=35)
                    {
                       lbl7.innerHTML=35-txt3.value;
                    }
                    else
                    {
                       lbl7.innerHTML="0";
                    }
                    if(txt4.value<=35)
                        {
                           lbl8.innerHTML=35-txt4.value;
                        }
                        else
                        {
                           lbl8.innerHTML="0";
                        }
                        if(txt5.value<=35)
                            {
                               lbl9.innerHTML=35-txt5.value;
                            }
                            else
                            {
                               lbl9.innerHTML="0";
                            }
                           var gracetotal=parseInt(lbl5.innerHTML)+parseInt(lbl6.innerHTML)+parseInt(lbl7.innerHTML)+parseInt(lbl8.innerHTML)+parseInt(lbl9.innerHTML);           
                            if(gracetotal<6)
                             {
                            lbl4.innerHTML="result";
                            lbl1.innerHTML=parseInt(txt1.value)+parseInt(txt2.value)+parseInt(txt3.value)+parseInt(txt4.value)+parseInt(txt5.value);
                            lbl3.innerHTML="pass with grace";
                          }
                          else
                          {
                           lbl4.innerHTML="Needs improvetment!!";
                           lbl2.innerHTML="--";
                           lbl1.innerHTML=parseInt(txt1.value)+parseInt(txt2.value)+parseInt(txt3.value)+parseInt(txt4.value)+parseInt(txt5.value);
                           lbl3.innerHTML="Fail";
                          }
                       
      }
      else
      {
         lbl4.innerHTML="result";
         lbl1.innerHTML=parseInt(txt1.value)+parseInt(txt2.value)+parseInt(txt3.value)+parseInt(txt4.value)+parseInt(txt5.value);
         var percent=parseInt(lbl1.innerHTML)/5;
           if(percent>=70)
            {
               lbl2.innerHTML="A";
            }    
            else if(percent>=60)
            {
               lbl2.innerHTML="B";
            }
            else if(percent>=50)
               {
                  lbl2.innerHTML="D";
               }
               else if(percent>=40)
                  {
                     lbl2.innerHTML="E";
                  }
                  else if(percent>=30)
                     {
                        lbl2.innerHTML="f";
                     }
                     else if(percent>=20)
                        {
                           lbl2.innerHTML="fail";
                        }
      }
    }
    }