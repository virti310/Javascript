// $(document).ready(function () {
//     $('button[data-bs-toggle="tab"]').click(function () {
//         var targetid = $(this).attr("data-bs-target")
//         var id = $(this).attr('id')
//         $('.nav-link').removeClass('active');
//         $(id).addClass('active');
//         $('.tab-pane').removeClass('show');
//         $('.tab-pane').removeClass('active');
//         $(targetid).addClass('show');
//         $(targetid).addClass('active');
//         $('.nav-link').removeclass('active');

//     });
// }); 

// $(document).ready(function () {
//  $("#home-tab").click(function () { 
//     $("#home-tab-pane").show();
//     $("#profile-tab-pane").hide();
//     $("#contact-tab-pane").hide();
//  });   
//  $("#profile-tab").click(function () { 
//     $("#profile-tab-pane").show();
//     $("#home-tab-pane").hide();
//     $("#contact-tab-pane").hide();
//  });   
//  $("#contact-tab").click(function () { 
//     $("#contact-tab-pane").show();
//     $("#home-tab-pane").hide();
//     $("#profile-tab-pane").hide();
//  });   

// });

$(document).ready(function () {
   $(".nav-link").click(function () { 
     $(".tab-pane").hide();
      var target = $(this).attr("data-bs-target");
       $(target).show();
        console.log(target);
        });
});