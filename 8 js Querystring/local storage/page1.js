window.onload = function()
{
    if (localStorage.getItem("s1") != null) {
        lbl1.innerHTML = localStorage.getItem("s1");
    }
    
    if (localStorage.getItem("s2") != null) {
        lbl2.innerHTML = localStorage.getItem("s2");       
}

if (localStorage.getItem("s3") != null) {
    lbl3.innerHTML = localStorage.getItem("s3");
}

if (localStorage.getItem("s4") != null) {
    lbl4.innerHTML = localStorage.getItem("s4");
}

if (localStorage.getItem("s5") != null) {
    lbl5.innerHTML = localStorage.getItem("s5");
}

if (localStorage.getItem("s6") != null) {
    lbl6.innerHTML = localStorage.getItem("s6");
}

if (localStorage.getItem("s7") != null) {
    lbl7.innerHTML = localStorage.getItem("s7");
}

if (localStorage.getItem("s8") != null) {
    lbl8.innerHTML = localStorage.getItem("s8");
}

if (localStorage.getItem("s9") != null) {
    lbl9.innerHTML = localStorage.getItem("s9");
}

if (localStorage.getItem("s10") != null) {
    lbl10.innerHTML = localStorage.getItem("s10");
}

if (localStorage.getItem("s11") != null) {
    lbl11.innerHTML = localStorage.getItem("s11");
}

if (localStorage.getItem("s12") != null) {
    lbl12.innerHTML = localStorage.getItem("s12");
}

if (localStorage.getItem("s13") != null) {
    lbl13.innerHTML = localStorage.getItem("s13");
}

if (localStorage.getItem("s14") != null) {
    lbl4.innerHTML = localStorage.getItem("s14");
}

if (localStorage.getItem("s15") != null) {
    lbl15.innerHTML = localStorage.getItem("s15");
}
}
function btn2Click()
{
    localStorage.removeItem("s1");
    localStorage.removeItem("s2");
    localStorage.removeItem("s3");
    localStorage.removeItem("s4");
    localStorage.removeItem("s5");
    localStorage.removeItem("s6");
    localStorage.removeItem("s7");
    localStorage.removeItem("s8");
    localStorage.removeItem("s9");
    localStorage.removeItem("s10");
    localStorage.removeItem("s11");
    localStorage.removeItem("s12");
    localStorage.removeItem("s13");
    localStorage.removeItem("s14");
    localStorage.removeItem("s15");
    window.location.reload();
}