UCD = {
    type: '',
    formId: 'create-user-form',
    emploeeType: 'original',
    noClientsBanCH: false,
    noClientsBan: false,
    saveClient: false,
    reload: true,
    requests: [],
    notes: [],
    accept: false,
}

UCD.levels;

UCD.activateClientsBan = function () {
    UCD.noClientsBan = true;
    UCD.clientsBanCheck();
};

UCD.disableClientsBan = function () {
    UCD.noClientsBan = false;
    jQuery('#createUser').removeClass('disabled');
};

UCD.clientsBanCheck = function () {
    if (UCD.noClientsBan) {
        if (jQuery('#clientContainer').find('.serializeInput').length > 0) {
            jQuery('#createUser').removeClass('disabled');
        }else{
            // jQuery('#createUser').addClass('disabled');
        }
    }
}

UCD.init = function (levels) {
    UCD.levels = levels;
}

UCD.beforeOpen = function (type) {
    UCD.type = type;
    if(UCD.noClientsBanCH){
        if(UCD.type == 'client'){
            UCD.activateClientsBan();
        }else{
            UCD.disableClientsBan();
        }
    }
    jQuery('#UserCreateDialog').find('.hidable').hide();
    jQuery('#UserCreateDialog').find('.hidable_' + type).show();
    jQuery('#level').val(UCD.levels[type]);
    jQuery('[name="newCrmId"]').change(function () {
        div = jQuery(this).closest('.form-group');
        div.removeClass('has-error');
        div.find('.help-block').html('');
        if (jQuery('[name="newCrmId"]:checked').val() == '1') {
            jQuery('#userData_crmid').show();
        } else {
            jQuery('#userData_crmid').hide();
        }
    });
}

UCD.open = function (type, phone, qualifications, email) {
    if(phone === undefined) {
        phone = null;
    }
    if (phone !== null) {
        UCD.reload = false;
        $('.mails input').val(email);
    }

    if (email !== null) {
        UCD.reload = false;
        $('.phones input').val(phone);
    }

    if (qualifications !== null) {
        UCD.reload = false;
        $('input#qualifications').val(qualifications);
    }
    UCD.beforeOpen(type);
    UCD.buttonSwitch(true);
    $('#UserCreateDialog').modal('show');
}

UCD.close = function () {
    $('#UserCreateDialog').modal('hide')
}

UCD.buttonSwitch = function (on) {
    if (on) {
        jQuery('#createUser').removeClass('btn-default').addClass('btn-success').removeAttr('disabled');
    } else {
        jQuery('#createUser').removeClass('btn-success').addClass('btn-default').attr('disabled', true);
    }
}


UCD.createUser = {
    onAir: false,
    errors: 0,
    checkUserExists: function () {
        var login = jQuery('#UserCreateDialog').find('#UCF-login').val();
        jQuery('#UserCreateDialog').find('#userData_login').parent().removeClass('has-success');
        jQuery('#UserCreateDialog').find('#userData_login').parent().removeClass('has-error');
        try {
            jQuery.post('/user_administration/userManage/checkLogin/', {
                login: login
            }, function (ans) {
                if (ans.status != 'ok') {
                    jQuery('#UserCreateDialog').find('#userData_login').parent().removeClass('has-success');
                    jQuery('#UserCreateDialog').find('#userData_login').parent().addClass('has-error');
                } else {
                    jQuery('#UserCreateDialog').find('#userData_login').parent().removeClass('has-error');
                    jQuery('#UserCreateDialog').find('#userData_login').parent().addClass('has-success');
                }
                UCD.createUser.checkErrors();
            }, 'json');
        } catch (error) {
            UCD.createUser.checkErrors();
            jQuery('#UserCreateDialog').find('#userData_login').parent().removeClass('has-success');
            jQuery('#UserCreateDialog').find('#userData_login').parent().addClass('has-error');
        }
    },
    checkUserEmail: function () {
        if (jQuery('#UserCreateDialog').find('#UCF-email').val().trim().length > 0) {
            jQuery('#UserCreateDialog').find('#UCF-email').parent().removeClass('has-error');
            jQuery('#UserCreateDialog').find('#UCF-email').parent().addClass('has-success');
        } else {
            jQuery('#UserCreateDialog').find('#UCF-email').parent().removeClass('has-success');
            jQuery('#UserCreateDialog').find('#UCF-email').parent().addClass('has-error');
        }
        UCD.createUser.checkErrors();
    },
    checkUserPassword: function () {
        var pass = jQuery('#UserCreateDialog').find('#UCF-pass').val().trim();
        var passAg = jQuery('#UserCreateDialog').find('#UCF-pass-ag').val().trim();
        if (pass == passAg) {
            jQuery('#UserCreateDialog').find('#UCF-pass').parent().removeClass('has-error');
            jQuery('#UserCreateDialog').find('#UCF-pass').parent().addClass('has-success');
            jQuery('#UserCreateDialog').find('#UCF-pass-ag').parent().removeClass('has-error');
            jQuery('#UserCreateDialog').find('#UCF-pass-ag').parent().addClass('has-success');
            if (pass == '') {
                jQuery('#UserCreateDialog').find('#UCF-pass').parent().removeClass('has-success');
                jQuery('#UserCreateDialog').find('#UCF-pass').parent().addClass('has-error');
            } else {
                jQuery('#UserCreateDialog').find('#UCF-pass').parent().removeClass('has-error');
                jQuery('#UserCreateDialog').find('#UCF-pass').parent().addClass('has-success');
            }
            if (passAg == '') {
                jQuery('#UserCreateDialog').find('#UCF-pass-ag').parent().removeClass('has-success');
                jQuery('#UserCreateDialog').find('#UCF-pass-ag').parent().addClass('has-error');
            } else {
                jQuery('#UserCreateDialog').find('#UCF-pass-ag').parent().removeClass('has-error');
                jQuery('#UserCreateDialog').find('#UCF-pass-ag').parent().addClass('has-success');
            }
        } else {
            jQuery('#UserCreateDialog').find('#UCF-pass').parent().removeClass('has-success');
            jQuery('#UserCreateDialog').find('#UCF-pass').parent().addClass('has-error');
            jQuery('#UserCreateDialog').find('#UCF-pass-ag').parent().removeClass('has-success');
            jQuery('#UserCreateDialog').find('#UCF-pass-ag').parent().addClass('has-error');
        }
        UCD.createUser.checkErrors();
    },
    checkErrors: function () {
        if (jQuery('#UserCreateDialog .userdataform').find('.form-group.has-error').length > 0) {
            UCD.createUser.errors = 1;
            UCD.accept = false;
            jQuery('.check_user_account_block_accept').css('display', 'none');
            //UCD.buttonSwitch(false);
        } else {
            jQuery('.check_user_account_block_accept').css('display', 'inline-block');
            UCD.createUser.errors = 0;
            //UCD.buttonSwitch(true);
        }
    },
    validate: function () {
        UCD.createUser.checkUserPassword();
        UCD.createUser.checkUserEmail();
        UCD.createUser.checkUserExists();
        return (UCD.createUser.errors == 0);
    },
    getData: function () {
        var data = jQuery('#UserCreateDialog .hidable_' + UCD.type).serializeObject();

        if (jQuery("#UserCreateDialog .serializeInput input").length > 0) {
            data.CLIENTS2 = {};
            jQuery("#UserCreateDialog .serializeInput").each(function (index, row) {
                var tmp = {};
                jQuery("input", row).each(function (index, elm) {
                    var ref = jQuery(elm).attr("ref");
                    var ref_id = jQuery(elm).attr("ref_id");
                    tmp[ref] = ref_id;
                    if (jQuery(elm).is(":checkbox")) {
                        if (jQuery(elm).is(":checked")) {
                            tmp[ref] = true;
                        } else {
                            tmp[ref] = false;
                        }
                    }
                    if (jQuery(elm).hasClass("params")) {
                        tmp['direct_login'] = jQuery(elm).attr('acc');
                        tmp['client'] = jQuery(elm).attr('login');
                        tmp['network'] = jQuery(elm).attr('data-network');
                        if(tmp['network']=="adwords") {
                            tmp['parent_name'] = jQuery(elm).attr('data-parent-name');
                        }
                    }
                });
                data.CLIENTS2[tmp.id] = tmp;
                //var input
            });
        }

         data.UserModel = UserData.getFormData(UCD.formId);
        data.UserContacts = UserData.contacts.getFormData(UCD.formId);
        if (UCD.type == 'emploee') {
            //data.CLIENTS = UCOE.getFormData();
            data.emploeeType = UCD.emploeeType;
        }
        if (UCD.type == 'agency' || UCD.type == 'client') {
            data.newCrmId = jQuery('[name="newCrmId"]:checked').val()
        }
        if (UCD.type == 'agency') {
            data.UserModel.manager = UCOA.getData().manager;
        }
        if (UCD.type == 'client') {
            data.UserModel.manager = UCOC.getData().manager;
        }
        if (UCD.type == 'client_emploee') {
            data.VARS = {};
            data.VARS.CLE_control = UCOCE.getData();
        }
        data.controlBillingEmployee = {};
        data.controlBillingEmployee = UCOB.getData();

        data.contrcontrolAccessClientolAccessClient = {};
        data.controlAccessClient = UCOAC.getData();

        data.contrcontrolAccessClientolAccessClientList = {};
        data.controlAccessClientList = UCOAC.getDataList();

        data.notes = UCD.notes;
        return data;
    },
    send: function () {
        if (!UCD.createUser.onAir) {
            if (UCD.accept == false) {
                UCD.accept = true;
                jQuery('.check_user_account_block').css('display', 'inline-block');
                UserData.changeFormControl();
                jQuery('.check_user_account_block').css('display', 'none');
                setTimeout(function () {
                    UCD.createUser.checkErrors();
                }, 500)
            } else {
                UCD.createUser.onAir = true;
                jQuery('.check_user_account_block_accept').css('display', 'none');
                console.log(UCD.createUser.getData())
                try {
                    jQuery.ajax({
                        url: '/user_administration/userManage/editOrCreateUser/',
                        data: UCD.createUser.getData(),
                        method: "POST",
                        dataType: "json",
                        success: function (ans) {
                            if (ans.status != 'ok') {
                                if (ans.status == 'error') {
                                    UCD.accept = false;
                                    if (ans.errors) {
                                        UserData.showErrors(UCD.formId, ans.errors);
                                    } else if (ans.message) {
                                        bootbox.alert(ans.message);
                                    } else {
                                        bootbox.alert("Произошла неизвестная ошибка. Обратитесь в службу поддержки");
                                    }
                                }
                            } else {
                                //UCD.close();
                                // location.reload();
                                UCD.successCreate(ans);
                            }
                            UCD.createUser.onAir = false;
                            jQuery('.check_user_account_block').css('display', 'none');
                        },
                        error: function (jqXHR, textStatus, errorThrown) {
                            jQuery('.check_user_account_block').css('display', 'none');
                            UCD.createUser.onAir = false;
                            bootbox.alert("Произошла непредвиденная ошибка. Попробуйте обновить страницу...");
                        }
                    });
                } catch (error) {
                    console.log(error);
                    UCD.createUser.onAir = false;
                    jQuery('.check_user_account_block').css('display', 'none');
                    jQuery('#UserCreateDialog').find('#UCF-login').parent().removeClass('has-success');
                    jQuery('#UserCreateDialog').find('#UCF-login').parent().addClass('has-error');
                }
            }
        } else {
            console.log('UCD.createUser.onAir=true');
        }
    }
}

UCD.openFile = function() {
    jQuery('#userListFile').click();
};

UCD.successCreate = function(ans) {
    if (UCD.type == 'client_emploee') {
        location.reload();
    } else {
        if (UCD.reload === true) {
            location.reload();
        } else {
            window.open(ans.url);
            UCD.close();
        }
    }
};

UCD.uploadFile = function(element) {
    jQuery('#fileModal .userRegisterStep1').css('display', 'none');
    jQuery('#fileModal .userRegisterStep2').css('display', 'none');
    jQuery('#fileModal .error').css('display', 'none');
    var form = $(element).parents('form');
    var formData = new FormData(jQuery(form)[0]);
    $.ajax({
        url: '/user_administration/clients/uploadClientsFile',
        type: 'POST',
        data: formData,
        processData: false,
        contentType: false,
        dataType: 'json',
        success: function (response) {
            if (response.status == 'ok') {
                UCD.saveClient = true;
                jQuery('#fileModal').modal();
                jQuery('#fileModal .userRegisterStep1').css('display', 'block');
                var iter = 0;
                for (var i = 0; i <= response.users.length; i++) {
                    if (response.users[i] != null && response.users[i] !== undefined) {
                        if (UCD.saveClient === true) {
                            UCD.createUserByFile(response.users[i]).then(function(done) {
                                iter++;
                                console.log(done);
                                if (iter == response.users.length) {
                                    jQuery('#fileModal .userRegisterStep1').css('display', 'none');
                                    jQuery('#fileModal .userRegisterStep2').css('display', 'block');
                                }
                            });
                        }
                    }
                }
            } else {
                jQuery('#fileModal .userRegisterStep1').css('display', 'none');
                jQuery('#fileModal .userRegisterStep2').css('display', 'none');
                jQuery('#fileModal .error').css('display', 'block');
                jQuery('#fileModal').modal();
            }
        },
        error: function(response) {
            console.log(response);
        }
    });
}

UCD.stopProcess = function() {
    UCD.saveClient = false;
    UCD.requests.forEach(function (item, i) {
        item.abort();
    });
    jQuery('#fileModal').modal('hide');
    jQuery('.infoStep1').css('display', 'none');
    jQuery('.infoStep2').css('display', 'none');
}

UCD.createUserByFile = function(user) {
    var promise = new Promise(function(resolve, reject) {
        window.setTimeout(function() {
            UCD.requests.push($.ajax({
                url: '/user_administration/clients/createUser',
                type: 'post',
                data: {'user' : user},
                dataType: 'json',
                success: function(response) {
                    resolve(true);
                }
            }));
        }, 500);
    });
    return promise;
}

UCD.openLinkModal = function() {
    jQuery('#createByGoogleDoc').modal();
}

UCD.startUserSync = function(data, element) {
    jQuery('.linkModalError').css('display', 'none');
    var link = jQuery(element).val();
    var reg = new RegExp('^(?:http(s)?:\\/\\/)?[\\w.-]+(?:\\.[\\w\\.-]+)+[\\w\\-\\._~:/?#[\\]@!\\$&\'\\(\\)\\*\\+,;=.]+$', 'gm');
    if (data.charCode == 13) {
        if (reg.test(link)) {
            jQuery.ajax({
                url : '/user_administration/clients/syncUsers',
                type : 'post',
                dataType : 'json',
                data : {
                    'link' : link,
                },
                success:function(response) {
                    if (response.status == 'ok') {
                        UCD.saveClient = true;
                        jQuery('.infoStep1').css('display', 'block');
                        var iter = 0;
                        for (var i = 0; i <= response.users.length; i++) {
                            if (UCD.saveClient === true) {
                                if (response.users[i] != null && response.users[i] !== undefined) {
                                    UCD.createUserByFile(response.users[i]).then(function(done) {
                                        iter++;
                                        console.log(done);
                                        if (iter == response.users.length) {
                                            jQuery('.infoStep1').css('display', 'none');
                                            jQuery('.infoStep2').css('display', 'block');
                                            setTimeout(function () {
                                                jQuery('.infoStep2').css('display', 'none');
                                            }, 3000)
                                        }
                                    });
                                }
                            }
                        }
                    } else {
                        jQuery('.linkModalError').css('display', 'block');
                        jQuery('.linkModalError p').text(response.error);
                    }
                }
            });
        } else {
            jQuery('.linkModalError').css('display', 'block');
            jQuery('.linkModalError p').text('Ссылка является неправильной');
        }
    }
}

jQuery(document).ready(function () {

    jQuery("#fileModal").on('hidden.bs.modal', function(e) {
        jQuery('#fileModal .userRegisterStep1').css('display', 'none');
        jQuery('#fileModal .userRegisterStep2').css('display', 'none');
        jQuery('#fileModal .error').css('display', 'none');
    });

    jQuery('#emploeeType').change(function () {
        var eType = jQuery(this).val();
        UCD.emploeeType = eType;
        if (eType != 'original') {
            jQuery('.originalEmploee').hide();
        } else {
            jQuery('.originalEmploee').show();
        }
    });
});
