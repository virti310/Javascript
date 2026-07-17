
function getRandomSixDigit(){
return Math.floor(Math.random()*(999999-100000+1))+100000;}
let randomSixDigit=getRandomSixDigit();
console.log(randomSixDigit);
lbl1.innerHTML= randomSixDigit;
//query string
function btn1click()
{
    var t1 =lbl1.innerHTML;
    if(lbl1.innerHTML==txt1.value)
    {
    window.location.href="Welcome.html?otp"+t1;
    }
    else 
    {
        txt1.value="Wrong otp!!!";
    }
}