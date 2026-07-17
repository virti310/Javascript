
$(document).ready(function () {
    $(document).ready(function () {
        $("#loader").fadeOut(5000);
    });
    $("#btn1").click(function () {
        window.location.href = "https://www.javatpoint.com/";
    });
    $("#btn2").click(function () {
        window.location.href = "xeon.html";
    });


$("#rightbtn").click(function () {
    $("#content1").css({ "opacity": "0" });
    $("#content2").css({ "opacity": "1" });
});
$("#leftbtn").click(function () {
    $("#content1").css({ "opacity": "1" });
    $("#content2").css({ "opacity": "0" });
});
  $("a[rel^='prettyPhoto']").prettyPhoto({
      social_tools:false
    });
});
//     $("div").click(function () {
//                  $(".item").remove(".Active");
//                  var targetid = $(this).attr("");
//                 //  $(targetid).addClass(".Active");
//                  console.log(targetid);

// });
$(window).scroll(function () {
    var sctop = $(window).scrollTop();
    // console.log(sctop)
    var menu = $(".menu li a");
    $.each(menu, function (index, SingleATag) {
        var SectionBoxId = $(SingleATag).attr("href");
        var SectionBox = $(SectionBoxId).offset().top - 40;
        var scrollPosition = $(window).scrollTop();
        if (sctop >= SectionBox) {
            $(".menu li").removeClass("Active");
             $(SingleATag).parent().addClass("Active");
        } 
    });
   
});

$(document).ready(function(){
    debugger;
  
  });