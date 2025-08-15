$(window).load(function () {
    if (!('noAdBlockEnable' in window) && jQuery('.onclose').data("on") == 0) {
        console.log('AdBlock включен!');
        jQuery('.adblockallert').show();
    } else {
        console.log('AdBlock выключен!');
        jQuery('.adblockallert').hide();
    }
});
$(document).on("click", ".closeerl", function () {

    $.post("/site/changeAlertStatus/", {
        status: 'close',
    }, function (data) {
    })
        .done(function (data) {
            jQuery('.adblockallert').hide();
        });

})
