
var itemCount = 0;

var deleteButton = "<span class='del'>Remove</span>";

$(document).ready(function() {

    // Add items to shopping cart
    $(".add").click(function() {

        itemCount++;

        if (itemCount > 0) {
            $("#empty").hide();
        }

        var itemName = $(this).attr("name");
        var itemID = $(this).attr("id");

        var cartLink = "<li class='cartItem' name='" + itemID + "'>" 
                     + itemName + " " + deleteButton + "</li>";

        $("#cart").append(cartLink);

        $(this).hide();

    });

    // Remove items from shopping cart
    $("#cart").on("click", ".del", function() {

        var itemID = $(this).parent().attr("name");

        $(this).parent().remove();

        itemCount--;

        if (itemCount === 0) {
            $("#empty").show();
        }

        $("#" + itemID).show();

    });

    // Star rating functionality
    $(".rating img").click(function() {

        $(this).siblings().attr("src", "staroff.gif");

        $(this).attr("src", "staron.gif");

        $(this).prevAll().attr("src", "staron.gif");

    });

});
