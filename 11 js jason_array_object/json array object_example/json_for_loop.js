var RegList=[];
function btn1Click()
{
    
  var RegData = {
    Name: txt1.value,
    Email: txt2.value,
    Mobile:txt3.value,
  };
  RegList.push(RegData);
  console.log(RegList);
//for print multiple data
lbl1.innerHTML = "";
for (const SingleObject of RegList) {
  for (const key in SingleObject) {
    lbl1.innerHTML += SingleObject[key] + " , ";
  }
  lbl1.innerHTML += "<br>";
}
}