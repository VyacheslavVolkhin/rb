UL = new function () {
    this.type = '';
}

UL.init = function (type) {
}

UL.managerLoginOnAir = false;
UL.managerLogin = function (id, page) {
    if (!UL.managerLoginOnAir) {
        UL.managerLoginOnAir = true;
        var url = document.location.href
        document.location = "/login/managerLogin/?user_id=" + id + "&url=" + url + "&page=" + page;
    }
}

UL.showEmploeeClients = function (id) {
    ECSD.show(id);
}

UL.deleteUser = function (type, id, theme) {
    UL.deleteId = id;
    var titlenew = "УДАЛЕНИЕ "
    var text = "Вы действительно хотите удалить ";
    switch (type) {
        case 'client':
            text = text + "клиента";
            titlenew = titlenew + "КЛИЕНТА";
            break;
        case 'emploee':
            text = text + "сотрудника";
            titlenew = titlenew + "СОТРУДНИКА";
            break;
        case 'agency':
            text = text + "агенство";
            titlenew = titlenew + "АГЕНТСВО";
            break;
        default :
            text = text + "пользователя";
            titlenew = titlenew + "ПОЛЬЗОВАТЕЛЯ";
            break;
    }
    text = text + "?";

var claok = "btn-success";
    var clano = "btn-default";
    if(theme ==1) {
        claok = "btn-ok font14_semi bsizeok";
        clano = "btn-cancel font14_semi bsizecl";
    }else{
        titlenew ="Вы уверены?";
    }

console.log(theme)

    bootbox.dialog({
        message: text,
        title: titlenew,
        buttons: {
            yes: {
                label: "Удалить",
                className: claok,
                callback: function () {
                    try {
                        jQuery('#userDelLoader_' + UL.deleteId).show();
                        jQuery('#userDel_' + UL.deleteId).hide();
                        jQuery.post('/user_administration/userManage/deleteUser/', {
                            id: UL.deleteId
                        }, function (ans) {
                            jQuery('#userDelLoader_' + UL.deleteId).hide();
                            jQuery('#userDel_' + UL.deleteId).show();
                            if (ans.status != 'ok') {
                                bootbox.alert(ans.message, function () {

                                });
                            } else {
                                jQuery('#userRow_' + UL.deleteId).remove();
                            }
                            UCD.createUser.checkErrors();
                        }, 'json');
                    } catch (error) {
                        jQuery('#userDelLoader_' + UL.deleteId).hide();
                        jQuery('#userDel_' + UL.deleteId).show();
                    }
                }
            },
            no: {
                label: "Отмента",
                className: clano,
                callback: function () {

                }
            },
        }
    });
}

UL.manager = {
    set: function (uid, action, el) {
        var element = el;
        jQuery.ajax({
            url: "/user_administration/userManage/managerSet/",
            method: "POST",
            data: {
                action: action,
                uid: uid
            },
            dataType: "json",
            success: function (ans) {
                if (ans.status == 'ok') {
                    if (ans.html) {
                        jQuery(element).closest('td').html(ans.html);
                    }
                }
                if (ans.status == 'error' && ans.message) {
                    bootbox.alert(ans.message);
                }
            },
            error: function (jqXHR, textStatus, errorThrown) {
                bootbox.alert("Произошла непредвиденная ошибка. Попробуйте обновить страницу...");
            }
        });
    }
}

UL.filter = function () {
    jQuery('.canBeFiltered').each(function () {
        show = true;
        elem = jQuery(this);
        other = false;
        jQuery('.filtering').each(function () {
            var ftype = jQuery(this).attr('ftype');
            var ffield = jQuery(this).attr('fval');
            var field = elem.attr(ffield);
            switch (ftype) {
                case 'equl':
                    var fval = jQuery(this).find('option:selected').val();
                    if (fval.trim() != '' && show) {
                        if (field == fval) {
                            show = true;
                        } else {
                            show = false;
                        }
                    }
                    break;
                case 'substr':
                    var fval = jQuery(this).val().toLowerCase();
                    if (fval.trim() != '' && show) {
                        if (field.toLowerCase().indexOf(fval) + 1) {
                            show = true;
                        } else {
                            show = false;
                        }
                    }
                    break;
                case 'more':
                    var fval = jQuery(this).val();
                    if (fval.trim() != '' && show) {
                        if (parseFloat(fval) <= parseFloat(field)) {
                            show = true;
                        } else {
                            show = false;
                        }
                    }
                    break;
                case 'less':
                    var fval = jQuery(this).val();
                    if (fval.trim() != '' && show) {
                        if (parseFloat(fval) >= parseFloat(field)) {
                            show = true;
                        } else {
                            show = false;
                        }
                    }
                    break;
            }
        });
        if (show) {
            jQuery(this).show();
        } else {
            jQuery(this).hide();
        }
    });

}

UL.showFullAccountList = function (al) {
    bootbox.dialog({
        message: '<div id="hTableHolder">' + al + '</div>',
        title: "Полный список подключенных аккаунтов",
        closeButton: true,
        backdrop: true,
        onEscape: function () {
        },
    });
};
UL.settings = {
    data: function () {
        if (typeof($.cookie('settings_' + _activeItem)) == "undefined") {
            let $filters = []
            jQuery('input[type=checkbox].checkbox_settings').each(function (key, value) {
                let $el = jQuery(value)
                $filters.push($el.attr('name'))
            })
            $.cookie("settings_" + _activeItem, $filters, {path: '/'})
        }
        return $.cookie('settings_' + _activeItem).split(',')
    },
    el: {
        icon: function () {
            return jQuery('span.iconSettings')
        },
        table: function () {
            return jQuery('div.block__settings_user_list_widget')
        }
    },
    saveSettings: function () {
        var $filters = []
        jQuery('input[type=checkbox].checkbox_settings').each(function (key, value) {
            var $el = jQuery(value)
            if ($el.prop('checked') == true) {
                $filters.push($el.attr('name'))
            }
        })
        $.cookie("settings_" + _activeItem, $filters, {path: '/'})
        this.toggle()
        UL.filterDataAll.send({target: jQuery('#InputFindAll')}, true)
        return $filters
    },
    toggle: function () {
        if (this.el.table().is(":visible")) {
            this.el.table().css('display', 'none')
        } else {
            this.el.table().find('ul li input[type=checkbox]').each(function (key, value) {
                var $el = jQuery(value)
                if (UL.settings.data().indexOf($el.attr('name')) != -1) {
                    $el.prop('checked', true)
                } else {
                    $el.prop('checked', false)
                }
            })
            this.el.table().css('display', 'flex')
        }
    }
}
UL.filterDataAll = {
    boolsend: true,
    oldValue: '',
    send: function (event, settingsSend) {
        var value = jQuery(event.target).val()
        if (settingsSend == false) {
            if (this.oldValue == value) {
                return false;
            } else {
                this.oldValue = value
            }
            if (this.boolsend == false) {
                return false
            } else {
                this.boolsend = false
            }
        }
        jQuery('#userslist').addClass('grid-view-loading')
        jQuery('#userslist .gridloader').show()
        jQuery('#userslist table').css('opacity', '0.3')
        jQuery('#InputFindAll').prop('disabled', true)
        url = window.location.href.split('/').splice(4, 5).join('/')
        if(url !== '') {
            url += '/'
        }
        jQuery.ajax({
            method: "GET",
            url: "/user_administration/" + url + "?" + jQuery('[name^="FiltersUsers"]').serialize() + "&FiltersUsers%5Ball%5D=" + value,
            success: function (ans) {
                jQuery('#InputFindAll').prop('disabled', false)
                UL.filterDataAll.boolsend = true
                jQuery("#userslist").html(jQuery(ans).find("#userslist").html()).removeClass('grid-view-loading')
            },
            error: function (jqXHR, textStatus, errorThrown) {
                jQuery('#InputFindAll').prop('disabled', false)
                UL.filterDataAll.boolsend = true
                // bootbox.alert("Произошла непредвиденная ошибка. Попробуйте обновить страницу...");
            }
        });
    },
    input: function (event, el) {
        if (event.which == 13) {
            el.blur();
            // this.send(event)
        }
    }
}

ECSD = {};

ECSD.beforeShow = function (id) {
    jQuery('.empHiddable').hide();
    jQuery('.empHiddable_' + id).show();
}

ECSD.show = function (id) {
    ECSD.beforeShow(id);
    jQuery('#EmploeeClientsDialog').modal('show');
}

jQuery(document).ready(function () {
    jQuery('input.filtering').keyup(function () {
        UL.filter();
    });
    jQuery('select.filtering').change(function () {
        UL.filter();
    });
});
