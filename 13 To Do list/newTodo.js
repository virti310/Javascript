var reglistArry = [];
var completearray = [];
var deletearray = [];

window.onload = function () {
    LoadAllTable();
    LoadTableComplete();
    LoadTableDelete();
}

// btn Add & Edit Update
function LoadAllTable() {

    if (localStorage.getItem("TaskboxData") != null) {
        document.getElementById("AddRow").innerHTML = "";
        var JsonData = localStorage.getItem("TaskboxData");
        reglistArry = JSON.parse(JsonData);
        for (let i = 0; i < reglistArry.length; i++) {
            var singledata = reglistArry[i];
            LoadTable(singledata, i);
        }
    }
}
//complitbox fll
function LoadTableComplete() {

    if (localStorage.getItem("completeboxData") != null) {
        document.getElementById("Addcomplete").innerHTML = "";
        var JsonData = localStorage.getItem("completeboxData");
        completearray = JSON.parse(JsonData);
        for (let i = 0; i < completearray.length; i++) {
            var single = completearray[i];
            completeLoadTable(single, i);
        }
    }
}
function LoadTableDelete() {
debugger;
    if (localStorage.getItem("DeleteboxData") != null) {
        document.getElementById("AddDelete").innerHTML = "";
        var JsonData = localStorage.getItem("DeleteboxData");
        deletearray = JSON.parse(JsonData);
        for (let i = 0; i < deletearray.length; i++) {
            var singleDelete = deletearray[i];
            deleteLoadTable(singleDelete);
        }
    }
}


function BtnAdd() {

    var regdata = {
        task: txt1.value,
    };
    reglistArry.push(regdata);
    var JsonData = JSON.stringify(reglistArry);
    localStorage.setItem("TaskboxData", JsonData);
    LoadAllTable();
    txt1.value = "";
}

// 1st array

function LoadTable(RegDataObj, index) {
    var Div = document.createElement("Div");
    Div.style.backgroundColor = "white";
    Div.style.width = "195px";
    Div.style.height = "85px";
    Div.style.marginBottom = "15px";
    Div.style.boxShadow = "0 8px 28px rgba(0, 0, 0, 0.1)";
    document.getElementById("AddRow").appendChild(Div);

    var lbl1 = document.createElement("label");
    lbl1.innerHTML = RegDataObj.task;
    lbl1.style.color = "grey";
    lbl1.style.fontFamily = "Arial, Helvetica, sans-serif";
    Div.appendChild(lbl1);

    var txtbox = document.createElement("input");
    txtbox.style.margin = "2px 15px";
    txtbox.style.display = "none";
    Div.appendChild(txtbox);

    var br = document.createElement("br");
    Div.appendChild(br);

    // Edit Button
    var EditBtn = document.createElement("button");
    EditBtn.type = "button";
    EditBtn.style.backgroundColor = "green";
    EditBtn.style.marginTop = "10px";
    EditBtn.style.height = "25px";
    EditBtn.style.width = "50px";
    EditBtn.style.marginRight = "20px";
    EditBtn.style.float = "left";
    EditBtn.innerHTML = "Edit";
    EditBtn.onclick = function () {
        txtbox.style.display = "block";
        lbl1.style.display = "none";
        txtbox.value = lbl1.innerHTML;
        EditBtn.style.display = "none";
        update.style.display = "inline-block";
    };
    Div.appendChild(EditBtn);

    // Update Button
    var update = document.createElement("button");
    update.style.backgroundColor = "green";
    update.style.marginTop = "10px";
    update.style.height = "25px";
    update.style.width = "50px";
    update.style.marginLeft = "5px";
    update.style.marginRight = "20px";
    update.type = "button";
    update.style.display = "none";
    update.innerHTML = "Update";
    update.setAttribute("data-index", index);
    update.onclick = function () {
        var taskIndex = update.getAttribute("data-index");
        reglistArry[taskIndex].task = txtbox.value;
        var JsonData = JSON.stringify(reglistArry);
        localStorage.setItem("TaskboxData", JsonData);

        lbl1.style.display = "block";
        txtbox.style.display = "none";
        EditBtn.style.display = "block";
        update.style.display = "none";
        LoadAllTable();
    };
    Div.appendChild(update);

    // Done Button
    var Donebtn = document.createElement("button");
    Donebtn.type = "button";
    Donebtn.style.backgroundColor = "green";
    Donebtn.style.height = "25px";
    Donebtn.style.width = "50px";
    Donebtn.style.marginTop = "10px";
    Donebtn.innerHTML = "Done";
    Div.appendChild(Donebtn);

    Donebtn.onclick = function () {
        var comdata = {
            complete: lbl1.innerHTML
        };

        completearray.push(comdata);
        var completeData = JSON.stringify(completearray);
        localStorage.setItem("completeboxData", completeData);


        reglistArry.splice(index, 1);
        var regData = JSON.stringify(reglistArry);
        localStorage.setItem("TaskboxData", regData);

        LoadAllTable();
        LoadTableComplete();
    };
}

// 2nd array
// done
function completeLoadTable(RegDataObj, index) {
    var Div1 = document.createElement("Div");
    Div1.style.backgroundColor = "white";
    Div1.style.width = "195px";
    Div1.style.height = "85px";
    Div1.style.marginBottom = "15px";
    Div1.style.boxShadow = "0 8px 28px rgba(0, 0, 0, 0.1)";
    document.getElementById("Addcomplete").appendChild(Div1);

    var lbl2 = document.createElement("label");
    lbl2.innerHTML = RegDataObj.complete;
    lbl2.style.color = "grey";
    lbl2.style.fontFamily = "Arial, Helvetica, sans-serif";
    Div1.appendChild(lbl2);

    var br = document.createElement("br");
    Div1.appendChild(br);
// recoverbtn
    var recoverBtn = document.createElement("button");
    recoverBtn.type = "button";
    recoverBtn.style.backgroundColor = "green";
    recoverBtn.style.color = "white";
    recoverBtn.style.height = "25px";
    recoverBtn.style.fontWeight = "bold";
    recoverBtn.style.width = "60px";
    recoverBtn.style.marginTop = "10px";
    recoverBtn.style.marginRight = "10px";
    recoverBtn.innerHTML = "recover";
    Div1.appendChild(recoverBtn);

    recoverBtn.onclick = function () {
        var regData = {
            task: lbl2.innerHTML
        };

        reglistArry.push(regData);
        var regData = JSON.stringify(reglistArry);
        localStorage.setItem("TaskboxData", regData);

        completearray.splice(index, 1);
        var comdata = JSON.stringify(completearray);
        localStorage.setItem("completeboxData", comdata);

        LoadAllTable();
        LoadTableComplete();
    }



    // Delete Button
    var Deletebtn = document.createElement("button");
    Deletebtn.type = "button";
    Deletebtn.style.backgroundColor = "red";
    Deletebtn.style.color = "white";
    Deletebtn.style.fontWeight = "bold";
    Deletebtn.style.height = "25px";
    Deletebtn.style.width = "60px";
    Deletebtn.style.marginTop = "10px";
    Deletebtn.innerHTML = "delete";
    Div1.appendChild(Deletebtn);
    Deletebtn.onclick = function () {
        debugger;
        var deletedata = {
            delete:lbl2.innerHTML
        };
        deletearray.push(deletedata);
        var regData = JSON.stringify(deletearray);
        localStorage.setItem("DeleteboxData", regData);

        completearray.splice(index, 1);
        var comdata = JSON.stringify(completearray);
        localStorage.setItem("completeboxData", comdata);
        LoadTableComplete();
        deleteLoadTable()
        
    }

}

// 3rd array
function deleteLoadTable(RegDataObj) {
    var Div2 = document.createElement("Div");
    Div2.style.backgroundColor = "white";
    Div2.style.width = "195px";
    Div2.style.height = "85px";
    Div2.style.marginBottom = "15px";
    Div2.style.boxShadow = "0 8px 28px rgba(0, 0, 0, 0.1)";
    document.getElementById("AddDelete").appendChild(Div2);

    var lbl3 = document.createElement("label");
    lbl3.innerHTML = RegDataObj.delete;
    lbl3.style.color = "grey";
    lbl3.style.fontFamily = "Arial, Helvetica, sans-serif";
    Div2.appendChild(lbl3);


}