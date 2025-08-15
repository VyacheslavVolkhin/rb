/* 
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

AACM = {
    addAddition: function (account, adv, type, elem) {
        $(elem).hide();
        $(elem).closest('.AACM_holder').find('.AACM_form').show();
    },
    editAddition: function (account, adv, type, elem) {
        $(elem).closest('.AACM_holder').find('.AACM_form').find('input').val($(elem).html());
        this.addAddition(account, adv, type, elem);
    },
    send: function (account, adv, type, elem) {
        var value = $(elem).closest('.AACM_form').find('input').val();
        $(elem).closest('.AACM_form').hide();
        $(elem).closest('.AACM_form').parent().find('.AACM_loader').show();
        try {
            jQuery.ajax({
                url: '/accounts/editOrCreateAddition/',
                data: {
                    ident: account,
                    adv: adv,
                    type: type,
                    value: value
                },
                method: "POST",
                dataType: "json",
                success: function (ans) {
                    if (ans.status != 'ok') {
                        bootbox.alert("Произошла неизвестная ошибка. Обратитесь в службу поддержки");
                    } else {
                        $('.AACM_holder[key="' + ans.key + '"]').replaceWith(ans.html);
                    }

                },
                error: function (jqXHR, textStatus, errorThrown) {
                    bootbox.alert("Произошла непредвиденная ошибка. Попробуйте обновить страницу...");
                }
            });
        } catch (error) {

        }
    }
}