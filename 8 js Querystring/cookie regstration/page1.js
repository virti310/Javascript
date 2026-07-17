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
  
      if (getCookie("Gender") != null) {
          lbl2.innerHTML = getCookie("Gender");
      }
      if (getCookie("caste") != null) {
        lbl3.innerHTML = getCookie("caste");
    }

    if (getCookie("Email") != null) {
        lbl4.innerHTML = getCookie("Email");
    }
    if (getCookie("Date of birth") != null) {
        lbl5.innerHTML = getCookie("Date of birth");
    }

    if (getCookie("Mobile number") != null) {
                lbl6.innerHTML = getCookie("Mobile number");
    }
    if (getCookie("Address") != null) {
        lbl7.innerHTML = getCookie("Address");
    }

    if (getCookie("Landline number") != null) {
        lbl8.innerHTML = getCookie("Landline number");
    }
    if (getCookie("Annual income") != null) {
        lbl9.innerHTML = getCookie("Annual income");
    }

    if (getCookie("State") != null) {
        lbl10.innerHTML = getCookie("State");
    }
    if (getCookie("city") != null) {
        lbl11.innerHTML = getCookie("city");
    }

    if (getCookie("pincode") != null) {
        lbl12.innerHTML = getCookie("pincode");
    }
    if (getCookie("Payment option") != null) {
        lbl13.innerHTML = getCookie("Payment option");
    }

    if (getCookie("Employment status") != null) {
        lbl14.innerHTML = getCookie("Employment status");
    }
    if (getCookie("Work Experience") != null) {
        lbl15.innerHTML = getCookie("Work Experience");
    }
  }