window.onload = function()
{
    if (sessionStorage.getItem("s1") != null) {
        lbl1.innerHTML = sessionStorage.getItem("s1");
    }
    
    if (sessionStorage.getItem("s2") != null) {
        lbl2.innerHTML = sessionStorage.getItem("s2");       
}

if (sessionStorage.getItem("s3") != null) {
    lbl3.innerHTML = sessionStorage.getItem("s3");
}

if (sessionStorage.getItem("s4") != null) {
    lbl4.innerHTML = sessionStorage.getItem("s4");
}

if (sessionStorage.getItem("s5") != null) {
    lbl5.innerHTML = sessionStorage.getItem("s5");
}

if (sessionStorage.getItem("s6") != null) {
    lbl6.innerHTML = sessionStorage.getItem("s6");
}

if (sessionStorage.getItem("s7") != null) {
    lbl7.innerHTML = sessionStorage.getItem("s7");
}

if (sessionStorage.getItem("s8") != null) {
    lbl8.innerHTML = sessionStorage.getItem("s8");
}

if (sessionStorage.getItem("s9") != null) {
    lbl9.innerHTML = sessionStorage.getItem("s9");
}

if (sessionStorage.getItem("s10") != null) {
    lbl10.innerHTML = sessionStorage.getItem("s10");
}

if (sessionStorage.getItem("s11") != null) {
    lbl11.innerHTML = sessionStorage.getItem("s11");
}

if (sessionStorage.getItem("s12") != null) {
    lbl12.innerHTML = sessionStorage.getItem("s12");
}

if (sessionStorage.getItem("s13") != null) {
    lbl13.innerHTML = sessionStorage.getItem("s13");
}

if (sessionStorage.getItem("s14") != null) {
    lbl4.innerHTML = sessionStorage.getItem("s14");
}

if (sessionStorage.getItem("s15") != null) {
    lbl15.innerHTML = sessionStorage.getItem("s15");
}
}
function btn1Click()
{
    sessionStorage.removeItem("s1");
    sessionStorage.removeItem("s2");
    sessionStorage.removeItem("s3");
    sessionStorage.removeItem("s4");
    sessionStorage.removeItem("s5");
    sessionStorage.removeItem("s6");
    sessionStorage.removeItem("s7");
    sessionStorage.removeItem("s8");
    sessionStorage.removeItem("s9");
    sessionStorage.removeItem("s10");
    sessionStorage.removeItem("s11");
    sessionStorage.removeItem("s12");
    sessionStorage.removeItem("s13");
    sessionStorage.removeItem("s14");
    sessionStorage.removeItem("s15");
    window.location.reload();
}

