function setCookie(Key, Value, Days)
{
    var CookieKeyVal = Key+"="+Value;
    var dt1 = new Date();
    dt1.setTime(dt1.getTime()+(1000*60*60*24*Days));
    var ExpireTime = "expires="+dt1.toUTCString();
    var Domain = "path=/";
    var Cookie1 = CookieKeyVal+";"+ExpireTime+";"+Domain;
    document.cookie = Cookie1;
}

function btn1Click()
{
    setCookie("Name",txt1.value,20);
    setCookie("Gender",txt2.value,10);
    setCookie("caste",txt3.value,20);
    setCookie("Email",txt4.value,10);
    setCookie("Date of birth",txt5.value,20);
    setCookie("Mobile number",txt6.value,10);
    setCookie("Address",txt7.value,20);
    setCookie("Landline number",txt8.value,10);
    setCookie("Annual income",txt9.value,20);
    setCookie("State",txt10.value,10);
    setCookie("city",txt11.value,20);
    setCookie("pincode",txt12.value,10);
    setCookie("Payment option",txt13.value,20);
    setCookie("Employment status",txt14.value,10);
    setCookie("Work Experience",txt15.value,20);
    window.location.href= "cookie1.html";
    
}