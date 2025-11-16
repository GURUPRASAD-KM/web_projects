$(document).ready(function(){
  $("#year").text(new Date().getFullYear());

  // Hover animation for cards
  $("section div").hover(
    function(){ $(this).addClass("scale-105"); },
    function(){ $(this).removeClass("scale-105"); }
  );
});
