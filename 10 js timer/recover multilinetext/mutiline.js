var timer1 =undefined;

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
    console.log(cookieKeyValArray[1]);
    txt1.value = cookieKeyValArray[1];
  }
  return null;
}
function Timer1Fun()
{
  
  if (txt1.value != "") {


    SetCookie("Name", txt1.value, 20);

  }


}

function SetCookie(Key, Value, Days) {
  var CookieKeyVal = Key + "=" + Value;
  var dt1 = new Date();
  dt1.setTime(dt1.getTime() + (1000 * 60 * 60 * 24 * Days));
  var ExpireTime = "expires=" + dt1.toUTCString();
  var Domain = "path=/";
  var Cookie1 = CookieKeyVal + ";" + ExpireTime + ";" + Domain;
  document.cookie = Cookie1;
}

function CookieSto() {

  
}

window.onload = function () {
timer1 =setInterval (Timer1Fun,1000)
  if (getCookie("Name") != null) {
    if (confirm("do you want to recover text?") == true) {
      txt1.value = getCookie("Name");
    }
    else if (confirm("do you want to recover text?") == false) {
      txt1.value = "";
    }
  }

}


