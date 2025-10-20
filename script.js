$(document).ready(function() {
  $(".click").on("click", function() {
    alert("Button was clicked!");
  });
});

$(document).ready(function() {
  $(".hide").on("click", function() {
    $(".close").hide(function() {
    });
  });
});

$(document).ready(function() {
  $(".show").on("click", function() {
    $(".now").show(function() {

    });
  });
});

$(document).ready(function() {
      $(".toggle").on("click", function() {
        $(".tags").toggle();
      });
    });


 $(document).ready(function() {
      $( ".down" ).on( "click", function() {
  $( ".slidedown" ).slideDown(function() {
  
  });
});
    });

 $(document).ready(function() {
      $( ".up" ).on( "click", function() {
  $( ".slideup" ).slideUp(function() {
  
  });
});
    });

$(document).ready(function() {
      $( ".slidetoggle" ).on( "click", function() {
  $( ".slide" ).slideToggle(function() {
  
  });
});
    });
    
$(document).ready(function() {
      $( ".fadein" ).on( "click", function() {
  $( ".fade" ).fadeIn( "slow", function() {
 
  });
});
    });


$(document).ready(function() {
      $( ".fadeout" ).on( "click", function() {
  $( ".out" ).fadeOut( "slow", function() {
 
  });
});
    });

