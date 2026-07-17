var k=getCookie("K");
function getCookie(Key) {
    var allCookie = document.cookie.trim();
    var allCookieArray = allCookie.split(";");
    for (let i = 0; i < allCookieArray.length; i++) {
      const singleCookie = allCookieArray[i].trim();
      var cookieKeyValArray = singleCookie.split("=");
      for (let j = 0; j < cookieKeyValArray.length; j++) {
        if (cookieKeyValArray[0] == Key) {
          return cookieKeyValArray[1];
        } 
      }
      // console.log(cookieKeyValArray);
    }
    return null;
  }
  window.onload = function () {
      if (getCookie("Name") != null) {
          lbl1.innerHTML = getCookie("Name");
      }
  
      if (getCookie("Email") != null) {
          lbl2.innerHTML = getCookie("Email");
      }
      if (getCookie("password") != null) {
        lbl3.innerHTML = getCookie("password");
    }

    if (getCookie("Gender") != null) {
        lbl4.innerHTML = getCookie("Gender");
    }
    if (getCookie("Date of birth") != null) {
        lbl5.innerHTML = getCookie("Date of birth");
    }
    debugger;
    if(k==0)
    {
      if (getCookie("loginEmail") != null) {
        TxtEmail.value = getCookie("loginEmail");
    }
    if (getCookie("loginpassword") != null) {
      TxtPassword.value = getCookie("loginpassword");
  }
    }
    else
    {
      console.log("no data")
    }
  }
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
  
  var email=getCookie("Email");
  var logpass=getCookie("password");
  if(check1.checked==true)
    {
      k=0;
      setCookie("loginEmail",email,5);
      setCookie("loginpassword",logpass,5);
      
    }
    else
    {
     k=1; 
    setCookie("loginEmail",email,5);
    setCookie("loginpassword",logpass,5);
      
    }

    setCookie("K",k,5);

    if(TxtEmail.value == getCookie("Email") && TxtPassword.value == getCookie("password"))
    {
        window.location.href="index.html";
    }
    else if( TxtEmail.value != getCookie("Email"))
    {
        TxtEmail.value ="incorrect email!!!";
    }    
    else if(TxtPassword.value != getCookie("password"))
    {
        TxtPassword.value ="incorrect password!!!";
    }

}