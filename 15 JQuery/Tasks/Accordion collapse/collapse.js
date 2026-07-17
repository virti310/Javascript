

// $(document).ready(function () {
//     $('button[data-bs-toggle="collapse"]').click(function () {
//         var targetid = $(this).attr("data-bs-target")
//         //    $(".collapse").removeClass("show");
//         //    $(targetid).addClass("show");
//         $(".collapse").slideUp(); 
//         $(targetid).slideDown();

//     });
// });

// $(document).ready(function(){  
//     $("#1").click(function(){  
//         $("#collapseOne").slideDown("slow"); 
//         $("#collapseTwo").slideUp("slow");
//         $("#collapseThree").slideUp("slow"); 
//     });
    
//     $("#2").click(function(){  
//         $("#collapseTwo").slideDown("slow");    
//         $("#collapseOne").slideUp("slow");
//         $("#collapseThree").slideUp("slow");
//     });

//     $("#3").click(function(){  
//         $("#collapseThree").slideDown("slow");    
//         $("#collapseTwo").slideUp("slow");
//         $("#collapseOne").slideUp("slow");
//     });

// });  
$(document).ready(function () {
    $(".accordion-button").click(function () { 
     $(".accordion-collapse").slideUp();
    var target = $(this).attr("data-bs-target");
    $(target).slideDown();
    
    
});

});