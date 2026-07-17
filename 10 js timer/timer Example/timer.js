var count=0;
window.onload= function()
{
    // only for onetime
    setTimeout(btn1Click,1000)
}
function btn1Click()
{
    lbl1.innerHTML= ++count;
}