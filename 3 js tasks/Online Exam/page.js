function btn1click()
{
    var attend=0,unattend=0,right=0,wrong=0;
    if(rdo2.checked==true)
    {
        attend++;
        right++;
    }
    else if(rdo1.checked == true||rdo3.checked==true||rdo4.checked==true)
    {
        attend++;
        wrong++;
    }
    else
    {
      unattend++;
    }
  if(rdo5.checked==true)
  {
    attend++;
    right++;
  }
  else if(rdo6.checked==true||rdo7.checked==true||rdo8.checked==true)
  {
   attend++;
   wrong++;
  }
  else
  {
    unattend++;
  }
  if(rdo11.checked==true)
    {
        attend++;
        right++;
    }
    else if(rdo9.checked==true||rdo10.checked==true||rdo12.checked==true)
    {
        attend++;
        wrong++;
    }
    else
    {
      unattend++;
    }
  if(rdo14.checked==true)
  {
    attend++;
    right++;
  }
  else if (rdo13.checked==true||rdo15.checked==true||rdo16.checked==true)
  {
   attend++;
   wrong++;
  }
  else
  {
    unattend++;
  }
    if(rdo17.checked==true)
    {
      attend++;
      right++;
    }
    else if (rdo18.checked==true||rdo19.checked==true||rdo20.checked==true)
    {
     attend++;
     wrong++;
    }
    else
    {
      unattend++;
    }

    lbl2.innerHTML=unattend;
    lbl1.innerHTML=attend;
    lbl3.innerHTML=wrong;
    lbl4.innerHTML=right;
    var result=right*2;
    lbl5.innerHTML=result;
}