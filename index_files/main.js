$(document).ready(function(){
    $('#feedbackFormBtn').click(function(){
        $('#typeCallModel').modal('show');
    });
    $('#openCareServiseButton').click(function (){
        $('#typeCareServiceModal').modal('show');
    })
    $('#closeCareServiceModal').click(function (){
        $('#typeCareServiceModal').modal('hide');
    })
    $('#okButtonCareService').click(function (){
        $('#typeCareServiceModal').modal('hide');
    })
    $('#typeCallModel').on('shown.bs.modal', function(){
        $('.emptyTypeCall').css('display', 'none');
    });
    $('#executeCall').click(function(){
        var type = $('#typeCall').val();
        if (type == '') {
            $('.emptyTypeCall').css('display', 'block');
        } else {
            $('.emptyTypeCall').css('display', 'none');
            $('.mainForm').css('display', 'none');
            $('.typeFromLoader').css('display', 'block');
            $.ajax({
                url : '/feedback/feedbackFormClient',
                type : 'post',
                data : {type : type},
                success: function(response) {
                    $('.emptyTypeCall').css('display', 'none');
                    $('#typeCall').val('');
                    $('#typeCallModel').modal('hide');
                    $('.typeBtn').removeClass('active');
                    $('#myModal').modal();
                    $('.mainForm').css('display', 'block');
                    $('.typeFromLoader').css('display', 'none');
                },
                error : function(response) {
                    $('#typeCall').val('');
                    $('.mainForm').css('display', 'block');
                    $('.typeFromLoader').css('display', 'none');
                    $('#typeCallModel').modal('hide');
                    bootbox.alert('Произошла ошибка, попробуйте повторить запрос позже!');
                }
            });
        }
    });
    $('.typeBtn').click(function(){
        var type = $(this).attr('data-type');
        $('.typeBtn').removeClass('active');
        $(this).addClass('active');
        $('#typeCall').val(type);
    });
});

function showEventCall() {
    $.ajax({
        url: '/service/eventCall',
        type: 'get',
        dataType: 'json',
        success: function (response) {
            //Если что то есть то рендер виджета js-ом
        },
        error: function (response) {
        }
    });
}