function btn1Click() {
    lbl1.innerHTML = "";
    for (let i = 0; i < 10; i++) {
        lbl1.innerHTML += i + " , ";
      }
  }
  function btn2Click(){
    lbl2.innerHTML = "";
    for (let i = 10; i >=0; i--) {
        lbl2.innerHTML += i + " , ";
      }
  }
  function btn3click()
  {
    lbl3.innerHTML="";
    var a=parseInt(txt1.value),b=parseInt(txt2.value);
    // lbl3.innerHTML+=a+b;
    for (let i = a; i <= b; i++) 
      {
        lbl3.innerHTML += i +",";
      }
  }
  function btn4click()
  {
    lbl4.innerHTML="";
    lbl5.innerHTML="";
    var a=parseInt(txt3.value),addition=0;
    for (let i = 0; i <= a; i++) 
      {
       addition=i+addition;
       lbl4.innerHTML+=i+",";
      }
      lbl5.innerHTML=addition;
  }
  function btn5click()
  {
    lbl6.innerHTML="";
    lbl7.innerHTML="";
    var a=parseInt(txt4.value),multiplication=1;
    for (let i = 1; i <= a; i++) 
      {
       multiplication=i * multiplication;
       lbl6.innerHTML+=i+",";
      }
      lbl7.innerHTML=multiplication;
  }
  function btn6click()
  {
    lbl8.innerHTML="";
    var a=parseInt(txt5.value),multiplication=1;
    for (let i = 1; i <= 10; i++) 
      {
      lbl8.innerHTML+=a+"x"+i+"="+a*i+"<br>";
      }
  }
  function btn7click()
  {
    var no=parseInt(txt6.value),odd=0,even=0;
    lbl9.innerHTML="";
    lbl10.innerHTML="";
    for (let i = 1; i <= 10; i++) 
      {
    if(i%2==0)
    {
     lbl9.innerHTML+=i+","+"<br>";
    }
    else
    {
      lbl10.innerHTML+=i+",";
    }
  }
  }
  function btn8click()
  {
    lbl11.innerHTML="";
    var a=parseInt(txt7.value),b=parseInt(txt8.value),multiplication=1;
    for (let i = 1; i <=10; i++) 
      {
        for(let j = a; j <= b; j++)
      {
        lbl11.innerHTML+=j+"x"+i+"="+j*i+"&nbsp;";
      }
      lbl11.innerHTML+="<br>";
      }
  }
  function btn9click()
  {
            var a=parseInt(txt9.value),sum=0;
            lbl12.innerHTML="";
            lbl13.innerHTML="";
            for (let i = 1; i < a; i++)
            {
               
                if (a%i==0)
            {
                sum =sum+i;
                lbl12.innerHTML+= i+",";
            }

            }
                if (sum==a)
                {
                lbl13.innerHTML+=("pefect number");
                }
                else
                {
                lbl13.innerHTML+=("not perfect number");
                
                }
                
  }
  function btn10click()
  {
    var a=txt10.value,sum=0;
    for (let i = 1; i <=a; i++)
    {
        if (a%i==0)
        {
            sum++;  
        }
    }
     if (sum==2)
{
 lbl14.innerHTML="prime"
}
        else
        {
            lbl14.innerHTML="Not prime"

        }
  }
  function btn11click()
  {
    var a=txt11.value;
    lbl15.innerHTML="";
    for (let i = 1; i <=a; i++)
    {
      var sum = 0
        for (let j = 1; j < i; j++)
        {
            if (i % j == 0)
            {
               
                sum = sum + j;

            }
                 }
         if (sum == i)
        {
            lbl15.innerHTML+=i+",";
        }
    }
  }
  function btn12click()
  {
    var a=txt12.value;
    lbl16.innerHTML=" ";
    for (let i = 2; i <=a; i++)
      {
          var sum = 0;
          for (let j = 2; j <i; j++)
          {
              if (i % j == 0)
              {
                  sum=1;
                  
              }
          }
          if (sum == 0)
          {
              lbl16.innerHTML+=i+",";
          }
      }
  }