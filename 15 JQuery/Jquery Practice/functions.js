$(document).ready(()=> {
    $("#btn1").click(function () {
      var t1 = $("#txt1").val();
      $("#lbl1").html(t1);
    });
     /*Hide */
  $("#btnHide").click(()=>{
    $(".box").hide(1000);
  });
  /*Show */
  $("#btnShow").click(()=>{
    $(".box").show(1000);
  });
  /*Toggle */
  $("#btnToggle").click(()=>{
    $(".box").toggle(1000);
  });
  /*btnFadeOut */
  $("#btnFadeOut").click(()=>{
    $(".box").fadeOut(1000);
  });
  /*btnFadeIn */
  $("#btnFadeIn").click(()=>{
    $(".box").fadeIn(1000);
  });
  /*btnFadeToggle */
  $("#btnFadeToggle").click(function(){
    $(".box").fadeToggle(1000);
  });
  /*btnFadeTo */
  $("#btnFadeTo").click(function(){
    $(".box").fadeTo(1000,0.5);
  });
  /*btnFadeTo */
  $("#btnSlideUp").click(function(){
    $(".box").slideUp(1000);
  });
  /*btnFadeTo */
  $("#btnSlideDown").click(function(){
    $(".box").slideDown(1000);
  });
  /*btnFadeTo */
  $("#btnSlideToggle").click(function(){
    $(".box").slideToggle(1000);
  });
});  