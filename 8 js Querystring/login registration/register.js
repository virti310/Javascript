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
     setCookie("Email",txt2.value,10);
   setCookie("password",txt3.value,10);
   var gender;
    if (rdo1.checked == true) {
        gender = "Male.";
    } else if (rdo2.checked == true) {
     gender = "Female.";
      }
    setCookie("Gender",gender,10);
    setCookie("Date of birth",drop1.value,5);
    setCookie("Date of birth",drop2.value,5)
    setCookie("Date of birth",drop3.value,5)
    window.location.href= "login.html";
    
}