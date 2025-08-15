
$(document).on('click', '#lcTablen thead .isImportant .glyphicon', function () {
    var link = $(this);
    $.ajax({
        url: '/billing/default/filter',
        dataType: 'json',
        method: 'post',
        data: {
            important: link.attr('data-important')
        },
        success: function (data) {
            link.removeClass('starb');
            link.removeClass('staryellow');
            if (data.isImportant) {
                link.addClass('staryellow');
                link.attr('data-important', 0);
                $('#lcTablen tbody tr[data-important=\"0\"]').css('display', 'none');
            } else {
                link.addClass('starb');
                link.attr('data-important', 1);
                $('#lcTablen tbody tr[data-important=\"0\"]').css('display', 'table-row');
            }
        },
        error: function () {
            alert('Что то пошло не так, попробуйте позже!');
        }
    });
    return false;
});

$(document).on('focus', 'tr', function () {
    $(".loginuser",this).css("color","#0FA7C1")
})

$(document).on('blur', 'tr', function () {
    $(".loginuser",this).css("color","#333")
})

$(document).on('click', '#lcTablen tbody td .glyphicon', function () {
    var link = $(this);
    $.ajax({
        url: '/billing/default/important',
        dataType: 'json',
        method: 'post',
        data: {
            id: link.attr('data-id')
        },
        success: function (data) {
            link.removeClass('starb');
            link.removeClass('staryellow');
            if (data.isImportant) {
                link.addClass('staryellow');
                link.parent().parent().attr('data-important', 1);
            } else {
                link.addClass('starb');
                link.parent().parent().attr('data-important', 0);
            }
        },
        error: function () {
            alert('Что то пошло не так, попробуйте позже!');
        }
    });
    return false;
});



$(document).on('click', "#sidebarCollapse", function () {

    $("#rectangle").toggleClass('active', 400);
    let remOpenMenu = $.cookie('remOpenMenu');
    if ($("#rectangle").is('.active')) {
        $.cookie("OpenMenu", "notactive", {path: '/'});
    } else {
        $.cookie("OpenMenu", "active", {path: '/'});

    }


    $(".linkmenu").each(function () {
        $(this).toggleClass('active', 400);
    });
    $(".menu-hover").toggleClass('active', 200);
    $("#sidebarCollapse").toggleClass('active', 400);
    $("#logo").toggleClass('active', 400);
    $("#add-account").toggleClass('active', 400);
    $("#auto-layer-row-dac").toggleClass('active', 400);
    $("#content").toggleClass('active', 400);
    $(".ellipse").toggleClass('active', 400);
    $(".manager").toggleClass('active', 400);
    $(".tutnicaccaunta").toggleClass('active', 400);
    $(".blockTitleacc").toggleClass('active', 400);
    //$("#txticoquest").toggleClass('active', 400);
    $("#iconq").toggleClass('active', 400);
    $("#iconv").toggleClass('active', 400);
    $(".icon").each(function () {
        $(this).toggleClass('active', 400);
    });
    $(".txtico").each(function () {
        $(this).toggleClass('active', 200).removeAttr('style');
    });
    $(".txticob").each(function () {
        $(this).toggleClass('active', 200).removeAttr('style');
    });
    $(".activepunct").each(function () {
        $(this).toggleClass('active', 200).removeAttr('style');
    });
    $(".submenuactive").each(function () {
        $(this).toggleClass('active', 200).removeAttr('style');
    });
    $(".quest").each(function () {
        $(this).toggleClass('active', 400).removeAttr('style');
    });
    $(".chevron-right").each(function () {
        $(this).toggleClass('active', 400);
    });
    $(".chevron-down-w").each(function () {
        $(this).toggleClass('active', 400);
    });
    //$(".lisst-unstyled").removeClass("showz").addClass("closed").slideUp(200);
    $(".facollapse").toggleClass('fa-angle-right');

    $(".facollapse").toggleClass('fa-angle-left');

    if ($("#rectangle").is('.active')) {
        $("#"+remOpenMenu).slideDown(200).addClass('showz')

        $(".chevron").each(function () {
            if ($(this).data("id") == remOpenMenu){
                $(this).removeClass('chevron-right').addClass('chevron-down-w');
            }else{
                $(this).removeClass('chevron-down-w').addClass('chevron-right');
            }
        })

    }

});

$(document).on('click', ".dropdown-toggle", function (e) {
    var OpenMenu = $.cookie('OpenMenu');

    if (OpenMenu == "active") {
        $("#rectangle").addClass('.active')
    }
    var idel = $('.showz').attr('id');
    $("#" + idel).slideUp(200);
    $("#" + idel).toggleClass('showz', 200);
    $.cookie("OpenMenu_" + "#" + idel, "hiden", {path: '/'});

    $('.chevron-down-w').each(function () {
        $(this).toggleClass('chevron-right chevron-down-w', 200);
    })

    e.preventDefault()
    if (!$("#rectangle").is('.active')) {
        if ($($(this).attr("href")).is('.showz')) {
            $($(this).attr("href")).slideUp(200)
            $($(this).attr("href")).toggleClass('showz', 400);
            $.cookie("OpenMenu_" + $(this).attr("href"), "hiden", {path: '/'});
            //$("#chevron",this).toggleClass('chevron-right chevron-down-w', 400);
        } else {
            $("#chevron", this).toggleClass('chevron-right chevron-down-w', 200);
            $($(this).attr("href")).slideDown(200)
            $.cookie("OpenMenu_" + $(this).attr("href"), "block", {path: '/'});
            $($(this).attr("href")).toggleClass('showz', 200);

        }
    } else {
        window.open($(this).attr("data-url"), '_self');
    }
})

$(document).on('click', ".docclose", function (e) {
    e.preventDefault()
    $('.docCardRerty').hide()
})

$(function () {

    var OpenMenu = $.cookie('OpenMenu');
    console.log(OpenMenu);
    if(OpenMenu == "active"){
        $(".blockTitleacc").addClass('active');

   }
        $(document).on("click", ".updown",function(){
            LOANS.load(999999999);
        });
});

/*
$(document).on('click', "#foodSubmenus",function (e) {

    e.preventDefault()
    console.log($(this).attr("href"));
    $($(this).attr("href")).toggleClass('show', 400);

})*/
