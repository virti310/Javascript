

$(document).ready(function () {
 $(".btn").hover(function () { 
  $("p").css({"opacity":"1"});
  $(".btn").mouseleave(function(){
    $("p").css({"opacity":"0"});  
  });
  });
  });

