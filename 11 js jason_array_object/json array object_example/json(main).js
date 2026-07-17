// multiple use
//Global Scope

var RegList = [];

function btn1Click() {
  var RegData = {
    Name: txt1.value,
    Email: txt2.value,
    Mobile: txt3.value,
  };
  RegList.push(RegData);
  console.log(RegList);

  //Store a Data in JsonFormate
//  localstorage data stored
  var JsonData = JSON.stringify(RegList);
  localStorage.setItem("RegDataList19122024", JsonData);

  // print multiple data
  lbl1.innerHTML = "";
  for (const SingleObject of RegList) {
    for (const key in SingleObject) {
      lbl1.innerHTML += SingleObject[key] + " , ";
    }
    lbl1.innerHTML += "<br>";
  }
}

// when refresh data stay store
window.onload = function () {
  if (localStorage.getItem("RegDataList19122024") != null) {
    var JsonData = localStorage.getItem("RegDataList19122024");
    RegList = JSON.parse(JsonData);
    lbl1.innerHTML = "";
    for (const SingleObject of RegList) {
      for (const key in SingleObject) {
        lbl1.innerHTML += SingleObject[key] + " , ";
      }
      lbl1.innerHTML += "<br>";
    }
  }
};
