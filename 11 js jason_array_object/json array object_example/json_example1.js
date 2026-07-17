
function btn1Click()
 {
    // single use
  var RegData = {
    Name: "virti",
    Email: "v@gmail.com",
    Mobile: 123456,
    Data: function (a,b)
    {
     return a + b;
    },
    height:10.2,
  };
  lbl1.innerHTML=RegData.Name+"<br>";
  lbl1.innerHTML+=RegData.Email+"<br>";
  lbl1.innerHTML+=RegData.Mobile+"<br>";
  lbl1.innerHTML+=RegData.height+"<br>";
  lbl1.innerHTML+=RegData.Data(20,40)+"<br>";
  console.log(RegData);
}