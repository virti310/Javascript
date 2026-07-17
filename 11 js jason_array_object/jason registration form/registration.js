var Count = 0;
var RegList = [];

function LoadAllTable() {
    if (localStorage.getItem("RegList26122024") != null) {
        document.getElementById("AddRow").innerHTML = "";
        var JsonData = localStorage.getItem("RegList26122024");
        RegList = JSON.parse(JsonData);
        Count = 0;
        for (const singleObj of RegList) {
            LoadTable(singleObj);
            Count++;
        }
    }
}

function btnSave() {
    var GenderVal =
        rdo1.checked == true ? "Male" : rdo2.checked == true ? "Female" : "";
    var RegData = {
        No: Count,
        Name: txtName.value,
        Email: txtEmail.value,
        City: dropCity.value,
        Gender: GenderVal,
        Address: txtAddress.value,
        Date: txtDate.value,
    };
    if (btn1Save.value == "Registration Now") {
        RegList.push(RegData);
        Count++;
    }
    else {
        //for edit  
        var index = parseInt(hidIndex.value);
        RegData.No = index;
        RegList[index] = RegData;
        btn1Save = "Registration Now";
    }

    //store in jason and local
    var JsonData = JSON.stringify(RegList);
    localStorage.setItem("RegList26122024", JsonData);
    //for get item in local srorage
    LoadAllTable();
    //data empty in form
    txtAddress.value = "";
    txtDate.value = "";
    txtEmail.value = "";
    txtName.value = "";
}


//store data in one object ane call it on anoher function
function LoadTable(RegDataObj) {
    //Row
    var Row = document.createElement("tr");
    document.getElementById("AddRow").appendChild(Row);

    //NoCol
    var NoCol = document.createElement("td");
    NoCol.innerHTML = RegDataObj.No + 1;
    Row.appendChild(NoCol);

    //NameCol
    var NameCol = document.createElement("td");
    NameCol.innerHTML = RegDataObj.Name;
    Row.appendChild(NameCol);

    //EmailCol
    var EmailCol = document.createElement("td");
    EmailCol.innerHTML = RegDataObj.Email;
    Row.appendChild(EmailCol);

    //CityCol
    var CityCol = document.createElement("td");
    CityCol.innerHTML = RegDataObj.City;
    Row.appendChild(CityCol);

    //GenderCol
    var GenderCol = document.createElement("td");
    GenderCol.innerHTML = RegDataObj.Gender;
    Row.appendChild(GenderCol);

    //AddressCol
    var AddressCol = document.createElement("td");
    AddressCol.innerHTML = RegDataObj.Address;
    Row.appendChild(AddressCol);

    //DateCol
    var DateCol = document.createElement("td");
    DateCol.innerHTML = RegDataObj.Date;
    Row.appendChild(DateCol);

    //EditCol
    var EditCol = document.createElement("td");
    Row.appendChild(EditCol);
    //EditButton
    var EditButton = document.createElement("input");
    EditButton.type = "button";
    EditButton.value = "Edit";
    EditButton.setAttribute("data-index", RegDataObj.No);

    //Edit Click
    EditButton.onclick = function () {
        btn1Save.value = "Update";
        var index = EditButton.getAttribute("data-index");
        hidIndex.value = index;
        var RegDataFromArray = RegList[index];
        txtName.value = RegDataFromArray.Name;
        txtEmail.value = RegDataFromArray.Email;
        dropCity.value = RegDataFromArray.City;
        txtAddress.value = RegDataFromArray.Address;
        txtDate.value = RegDataFromArray.Date;
        RegDataFromArray.Gender == "Male"
            ? (rdo1.checked = true)
            : (rdo2.checked = true);

        console.log(RegDataFromArray);
    };
    EditCol.appendChild(EditButton);

    //DeleteCol
    var DeleteCol = document.createElement("td");
    Row.appendChild(DeleteCol);
    //DeleteButton
    var DeleteButton = document.createElement("input");
    DeleteButton.type = "button"
    DeleteButton.value = "Delete";
    DeleteButton.setAttribute("data-index", RegDataObj.No);
    //delete click
    DeleteButton.onclick = function () {
       
        var index = DeleteButton.getAttribute("data-index");

        // Remove the data from the RegList array
        RegList.splice(index, 1);

        // Update the 'No' for all records in RegList
        for (let i = 0; i < RegList.length; i++) {
            RegList[i].No = i;
        }

        // Save the updated RegList back to localStorage
        var JsonData = JSON.stringify(RegList);
        localStorage.setItem("RegList26122024", JsonData);

        // Refresh the table to reflect changes
        LoadAllTable();

    }
    DeleteCol.appendChild(DeleteButton);
}  