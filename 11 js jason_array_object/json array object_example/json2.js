function btn1Click()
{
    // single use
  var RegData = {
    Name: txt1.value,
    Email: txt2.value,
    Mobile:txt3.value,
  };
  lbl1.innerHTML=RegData.Name+","+RegData.Email+","+RegData.Mobile;
  console.log(RegData);
}