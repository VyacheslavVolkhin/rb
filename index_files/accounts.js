api.accounts = {
    extendAddUrl: function (url) {
        var addon = '';
        if ($('#addAccDialog').attr('addto')) {
            addon = '?addto=' + $('#addAccDialog').attr('addto');
        }
        return url + addon;
    },
    add: {//содержит кастомные методы добавления аккаунтов различных площадок
        pv: function () { //добавление аккаунта прайсвы
            jQuery('#AddAccountBtn2_1').attr('disabled', 'disabled');
            jQuery.ajax({
                url: api.accounts.extendAddUrl("/accounts/addPriceva"),
                dataType: "json",
                data: jQuery('.pv-data').serialize(),
                success: function (ans) {
                    if (ans.status == 'error') {
                        api.accounts.add.error(ans.message);
                    } else if (ans.status == 'ok') {
                        api.accounts.add.success("Аккаунт успешно добавлен");
                    } else if (ans.status != 'ok') {
                        api.accounts.add.error("Неизвестная ошибка");
                    }
                },
                error: function (jqXHR, textStatus, errorThrown) {
                    api.accounts.add.error("Произошла непредвиденная ошибка. Попробуйте обновить страницу...");
                }
            });
        },
        rs: function () { //добавление аккаунта roiStat
            jQuery.ajax({
                url: api.accounts.extendAddUrl("/accounts/addRoistat"),
                dataType: "json",
                data: jQuery('.rs-data').serialize(),
                beforeSend: function () {
                    jQuery('#AddAccountBtn2_1').attr('disabled', 'disabled');
                },
                success: function (ans) {
                    if (ans.status === 'error') {
                        api.accounts.add.error(ans.message);
                    } else if (ans.status === 'ok') {
                        api.accounts.add.success("Аккаунт успешно добавлен");
                    } else if (ans.status !== 'ok') {
                        api.accounts.add.error("Неизвестная ошибка");
                    }
                },
                error: function (jqXHR, textStatus, errorThrown) {
                    api.accounts.add.error("Произошла непредвиденная ошибка. Попробуйте обновить страницу...");
                },
                complete: function () {
                    jQuery('#AddAccountBtn2_1').attr('disabled', false);
                }
            });
        },
        // other_vk: function () { //Добавление площадки vk
        //     jQuery.ajax({
        //         url: api.accounts.extendAddUrl("/accounts/addOtherVk"),
        //         dataType: "json",
        //         data: jQuery('.ovk-data').serialize(),
        //         beforeSend: function () {
        //             jQuery('#AddAccountBtn2_1').attr('disabled', 'disabled');
        //         },
        //         success: function (ans) {
        //             if (ans.status === 'error') {
        //                 api.accounts.add.error(ans.message);
        //             } else if (ans.status === 'ok') {
        //                 api.accounts.add.success("Аккаунт успешно добавлен");
        //             } else if (ans.status !== 'ok') {
        //                 api.accounts.add.error("Неизвестная ошибка");
        //             }
        //         },
        //         error: function (jqXHR, textStatus, errorThrown) {
        //             api.accounts.add.error("Произошла непредвиденная ошибка. Попробуйте обновить страницу...");
        //         },
        //         complete: function () {
        //             jQuery('#AddAccountBtn2_1').attr('disabled', false);
        //         }
        //     });
        // },
        other_custom: function () { //Добавление своей площадки
            jQuery.ajax({
                url: api.accounts.extendAddUrl("/accounts/addOtherCustom"),
                dataType: "json",
                data: jQuery('.oc-data').serialize(),
                beforeSend: function () {
                    jQuery('#AddAccountBtn2_1').attr('disabled', 'disabled');
                },
                success: function (ans) {
                    if (ans.status === 'error') {
                        api.accounts.add.error(ans.message);
                    } else if (ans.status === 'ok') {
                        api.accounts.add.success("Аккаунт успешно добавлен");
                    } else if (ans.status !== 'ok') {
                        api.accounts.add.error("Неизвестная ошибка");
                    }
                },
                error: function (jqXHR, textStatus, errorThrown) {
                    api.accounts.add.error("Произошла непредвиденная ошибка. Попробуйте обновить страницу...");
                },
                complete: function () {
                    jQuery('#AddAccountBtn2_1').attr('disabled', false);
                }
            });
        },
        error: function (message) {
            bootbox.alert({
                message: message,
                buttons: {
                    ok: {
                        label: "Ok",
                        className: "btn-cancel font14_semi bsizecl",

                    }
                }
            });
            jQuery('#AddAccountBtn2_1').attr('disabled', false);
        },
        success: function (message) {
            bootbox.alert(message);
            document.location.reload();
        },
    },
    clearError: function () {
        jQuery('#addAccDialog .desc .error').html('');
    }
};

api.accounts.rs = {

    tplProjectFields: function ( {id, name}) {
        id = id ? id : '';
        name = name ? name : '';
        var onClick = 'api.accounts.rs.removeBlock(this); return false;';
        return '<div class="form-group projectsRow">' +
                '            <div class="col-sm-5">' +
                '                <input type="text" class="form-control rs-data" name="rs[project][id][]" placeholder="№" value="' + id + '">' +
                '            </div>' +
                '            <div class="col-sm-6">' +
                '                <input type="text" class="form-control rs-data" name="rs[project][name][]" placeholder="Название" value="' + name + '">' +
                '            </div>' +
                '            <div class="col-sm-1">' +
                '                <a href="#" onclick="' + onClick + '"><span class="glyphicon glyphicon-remove"></span></a>' +
                '            </div>' +
                '         </div>';
    },

    addProjectLine: function (el) {
        var prow = $("#rsProjectRowTemplate").html();
        $(el).closest('.addProjectsRow').prev('.rsProjects').append(prow);
    },
    editBlockAddProjectLine: function ( {el}) {
        var $$container = $(el).closest('#editRoistatAccount');
        var str = api.accounts.rs.tplProjectFields({});
        $$container.find('.rsProjects').append(str);
    },

    loadAccountCard: function (id) {
        api.accounts.rs.error('');
        $.ajax({
            url: "/accounts/GetRoistatProjectList",
            dataType: "json",
            data: {id: id},
            success: function ( {status, message, projects}) {
                if (status === false) {
                    bootbox.alert(message);
                    return false;
                }
                var $$container = $('#editRoistatAccount');
                $$container.find('input[name="rs[id]"]').val(id);
                var prow = '';
                projects.forEach(function (project, i, arr) {
                    prow += api.accounts.rs.tplProjectFields({id: project.id, name: project.name});
                });
                var rsProjects = $$container.find('.rsProjects');
                rsProjects.html("");
                rsProjects.append(prow);

                $$container.modal('show');
                // location.reload();
            },
            error: function (jqXHR, textStatus, errorThrown) {
                bootbox.alert("Произошла непредвиденная ошибка. Попробуйте обновить страницу...");
            }
        });
    },

    update: function () {
        var $$container = $('#editRoistatAccount');
        jQuery.ajax({
            url: "/accounts/updateRoistat",
            dataType: "json",
            data: $$container.find('.rs-data').serialize(),
            beforeSend: function () {
                jQuery('#AddAccountBtn2_1').attr('disabled', 'disabled');
            },
            success: function ( {status, message}) {
                api.accounts.rs.error('');
                if (status === 'error') {
                    api.accounts.rs.error(message);
                } else if (status === 'ok') {
                    api.accounts.rs.success("Аккаунт успешно обновлен");
                    $$container.modal('hide');
                } else if (status !== 'ok') {
                    api.accounts.rs.error("Неизвестная ошибка");
            }
            },
            error: function (jqXHR, textStatus, errorThrown) {
                api.accounts.rs.error("Произошла непредвиденная ошибка. Попробуйте обновить страницу...");
            },
            complete: function () {
                jQuery('#AddAccountBtn2_1').attr('disabled', false);
            }
        });
    },

    removeBlock: function (el) {
        var container = $(el).closest('.projectsRow');
        container.remove();
    },
    error: function (message) {
        $('#editRoistatAccount').find('.error').html(message);
    },
    success: function (message) {
        bootbox.alert(message);
    },
    clearForm: function () {
        $('#addRoiStatForm input[type="text"]').val('');
        $('#addRoiStatForm .rsProjects .projectsRow').each(function () {
            //todo удалить все ряды кроме первого
        });
    }
};

api.accounts.addMasterToken = function (id, login) {
    $('#addMasterToken .master_token_account_login').text(login);
    $('#addMasterToken .master_token_account_id').val(id);
    $('#addMasterToken .master_token_account_login').val(login);
    $('#addMasterToken').modal('show');
};

api.accounts.mode = 'original';

api.accounts.saveMasterToken = function () {

    var id = $('#addMasterToken .master_token_account_id').val();
    var login = $('#addMasterToken .master_token_account_login').val();
    var token = $('#addMasterToken .master-token').val();
    token = $.trim(token);///accounts/AddMasterToken

    $.ajax({
        url: "/accounts/AddMasterToken",
        dataType: "json",
        data: {login: login, id: id, token: token},
        success: function (ans) {
            if (ans.status === false) {
                bootbox.alert(ans.message);
                return false;
            }
            location.reload();
        },
        error: function (jqXHR, textStatus, errorThrown) {
            bootbox.alert("Произошла непредвиденная ошибка. Попробуйте обновить страницу...");
        }
    });

};


api.accounts.saveEditBlockRoistat = function () {

    var id = $('#addMasterToken .master_token_account_id').val();
    var login = $('#addMasterToken .master_token_account_login').val();
    var token = $('#addMasterToken .master-token').val();
    token = $.trim(token);///accounts/AddMasterToken

    $.ajax({
        url: "/accounts/AddMasterToken",
        dataType: "json",
        data: {login: login, id: id, token: token},
        success: function (ans) {
            if (ans.status === false) {
                bootbox.alert(ans.message);
                return false;
            }
            location.reload();
        },
        error: function (jqXHR, textStatus, errorThrown) {
            bootbox.alert("Произошла непредвиденная ошибка. Попробуйте обновить страницу...");
        }
    });

};


api.accounts.accountsCreateCertConfirm = function () {

    var login = $("input.loginyd").val();
    var fromlogin = $("input.fromaccount").val();
    var inn = $("input.inn").val();
    var email = $("input.email").val();
    $(".createInProgres").show();
    var url = "/accounts/createAcc/";

    $.ajax({
        url: url,
        data: {login: login, fromlogin: fromlogin, inn: inn, email:email},
        dataType: "json"
    }).done(function (data) {
        if (data.status == "Ok") {
            $("input.loginyd").val("");
            $("input.fromaccount").val("");
            $("input.inn").val("");
             $("input.email").val("");
            $(".createInProgres").hide();
            $('#createAccDialog').modal('hide');
            var mess = "Логин:" + data.result.Login + "<br> Пароль:" + data.result.Password+ "<br> Email:" + data.result.Email+ "<br>";
            bootbox.alert(mess);
        }else if(data.status == "error"){
            $('#createAccDialog').modal('hide');
            $(".createInProgres").hide();
            bootbox.alert(data.result);
        } else{
            $('#createAccDialog').modal('hide');
            $(".createInProgres").hide();
            bootbox.alert(data.message);
        }

        if ($("input.delCert_adv").val() == 'yd' && jQuery('#AddAccountTestEndBtn').length > 0) {
            window.location.reload();
        }

    });



};



api.accounts.accountsDeleteCertConfirm = function () {
    var id = $("input.delCert_cert_id").val();
    var login = $("input.delCert_direct_login").val();
    var uid = $("input.delCert_direct_uid").val();
    var adv = $("input.delCert_adv").val();
    $(".deleteInProgres").show();
    var url = '';
    switch (adv) {
        case 'adwords':
            url = "/user/oauthadwords/delete/id/" + id;
            break;
        case 'ga':
            url = "/user/oauthga/delete/id/" + id;
            break;
        case 'yd':
            url = "/accounts/deleteYD/";
            break;
        case 'other':
            url = "/accounts/deleteOther/";
            break;
        case 'pv':
            url = "/accounts/deleteDefault/";
            break;
        case 'rs':
            url = "/accounts/deleteRoistatAccount/id/" + id;
            break;
    }
    $.ajax({
        url: url,
        data: {login: login, uid: uid},
        dataType: "json"
    }).done(function (data) {
        if (data.status) {
            $('#deleteCertDialog').modal('hide');
            $("tr.account_" + id).remove();
            $("tr.child_" + id).remove();
        }else{
            $('#deleteCertDialog').modal('hide');
            bootbox.alert(data.message);
        }

        if ($("#clientsTable tbody tr").length > 0) {

        } else {
            jQuery('#blockTS').hide();
            jQuery('#addAccountBlockTS').show();
            $("#clientsTable").hide();
        }

        if ($("input.delCert_adv").val() == 'yd' && jQuery('#AddAccountTestEndBtn').length > 0) {
            window.location.reload();
        }

    });



};
api.accounts.pCountDCR = 0;
api.accounts.accountsDeleteCertRegistration = function (id, login, adv, elem) {
    api.accounts.pCountDCR++;
    jQuery(elem).replaceWith("<span class=loader></span>");
    var uid = $("input.delCert_direct_uid").val();
    var url = '';
    switch (adv) {
        case 'adwords':
            url = "/user/oauthadwords/delete/id/" + id;
            break;
        case 'ga':
            url = "/user/oauthga/delete/id/" + id;
            break;
        case 'yd':
            url = "/accounts/deleteYD/";
            break;
        case 'other':
            url = "/accounts/deleteOther/";
            break;
        case 'pv':
            url = "/accounts/deleteDefault/";
            break;
    }
    $.ajax({
        url: url,
        data: {login: login, uid: uid},
        dataType: "json"
    }).done(function (data) {
        if (window.REGM && REGM.launchAdd) {
            api.accounts.addOAuthAcc(REGM.launchAdd, '');
        } else {
            api.accounts.pCountDCR--;
            if (api.accounts.pCountDCR == 0) {
                window.location.reload();
            }
        }
    });
};

api.accounts.addOAuthAcc = function (adv, login) {
    var otherTest = adv.split('_');
    if($('#addAccDialog .check-required:visible').find('input[required]:visible').length > 0) {
        let err = false;
        $.each($('#addAccDialog .check-required:visible').find('input[required]:visible'), function (index, value) {
            let elem = $(value);
            if($(elem).val() === '') {
                err = true;
            }
        });
        if(err) {
            bootbox.alert(
                {
                    message: 'Не заполнены обязательные поля!',
                    buttons: {
                        ok: {
                            label: "Ok",
                            className: "btn-cancel font14_semi bsizecl",

                        }
                    }
                });
            return;
        }
    }
    var url = '/user/oauth/add?';
    if ($('#addAccDialog').attr('addto')) {
        url = url + '&addto=' + $('#addAccDialog').attr('addto') + '&';
        console.log('url if: ' + url);
    }
    if($('#addAccDialog .desc:visible').find('input').length > 0) {
        let params = {};
        $.each($('#addAccDialog .desc:visible').find('input'), function (key, value) {
            let elem = $(value);
            let val = '' + elem.val() + '';
            val = val.replace("#","%23");
            params[elem.attr('name')] = val;
        })
        if(Object.keys(params).length > 0) {
            url += 'params=' + JSON.stringify(params) + '&';
        }
    }
    if (otherTest[0] == 'other') {
        if (otherTest[1] == 'avito') {
            var login = jQuery('#otherLogin').val();
            if (!/^[0-9]+$/.test(login)) {
                bootbox.alert(
                    {
                        message: 'Аккаунт должен содержать только цифры',
                        buttons: {
                            ok: {
                                label: "Ok",
                                className: "btn-cancel font14_semi bsizecl",

                            }
                        }
                    })
                return;
            }
        }
    }
    if (otherTest[0] == 'other') {
        if (otherTest[1] == 'colltach') {
            var error = false;
            var project_id = jQuery('#ctIdProject').val();
            if (project_id == '') {
                bootbox.alert(
                    {
                        message: 'Не заполнено ID проекта!',
                        buttons: {
                            ok: {
                                label: "Ok",
                                className: "btn-cancel font14_semi bsizecl",

                            }
                        }
                    });
                error = true;
            }
            var apiKey = jQuery('#ctApiKey').val();
            if (apiKey == '') {
                error = true;
                bootbox.alert(
                    {
                        message: 'Не заполнено Ключ API!',
                        buttons: {
                            ok: {
                                label: "Ok",
                                className: "btn-cancel font14_semi bsizecl",

                            }
                        }
                    });
            }
            if (error === false) {
                url = "/user/oauthcalltouch/add";
                jQuery.ajax({
                    url : url,
                    type : 'post',
                    dataType: 'json',
                    data : {projectId : project_id, apiKey : apiKey},
                    success: function(response) {
                        if (response.status == 'ok') {
                            window.location.reload();
                        } else {
                            bootbox.alert(response.message);
                        }
                    },
                    error : function() {
                        bootbox.alert('Произошла внутренняя ошибка! Попробуйте перезагрузить страницу!');
                    }
                });
                return true;
            } else {
                return  false;
            }
        } else {
            adv = otherTest[0];
            var otype = otherTest[1];
            var login = jQuery('#otherLogin').val();
            if (otype == 'other') {
                login = jQuery('#otherWorksLogin').val();
            }
            if (login.trim() == '') {
                bootbox.alert(
                    {
                        message: "Нужно указать логин",
                        buttons: {
                            ok: {
                                label: "Ok",
                                className: "btn-cancel font14_semi bsizecl",

                            }
                        }
                    });
                return false;
            }
            login = login.replace("#","%23");
            url = url + "adv=" + adv + "&login=" + login + "&otype=" + otype + "&back_url=" + location.href;
        }
    } else {
        url = url + "adv=" + adv + "&login=" + login + "&back_url=" + location.href;
    }
    if (api.accounts.bu) {
        url = url + '&bu=' + api.accounts.bu;
    }
    url = url + '&amode=' + api.accounts.mode;
    location.href = url;
    //api.popUp(url)
};

api.accounts.addAcccountAdvChange = function () {

    $('#addAccDialog .advLogin').hide();
    var adv = $('#addAccDialog .selectAdv').val();
    if (adv == "yd" || adv == "ym") {
        //$('#addAccDialog .advLogin').show();
    }
}

api.accounts.accountsDeleteCert = function (id, login, adv, uid = null) {
    console.log(uid);
    $(".delCertLogin").text(login);
    $(".delCert_direct_login").val(login);
    $(".delCert_direct_uid").val(uid);
    $(".delCert_cert_id").val(id);
    $(".delCert_adv").val(adv);

    $(".deleteInProgres").hide();
    $('#deleteCertDialog').modal('show');

};

api.accounts.addAccountSimple = function () {
    adv = $('.selectAdv').val();
    if (api.accounts.add[adv]) {
        return api.accounts.add[adv]();
    }
    login = $('#clientLogin').val();
    api.accounts.addOAuthAcc(adv, login);
};

api.accounts.addVkAccount = function(data) {
   if (data != null && data != undefined && data != '') {
       var params = getUrlVars(data);
       if (params != undefined) {
           let url = '/user/oauthvk/saveAccount';
           url += '?params=' + JSON.stringify(params) + '&';
           location.href = url;

           // $.ajax({
           //     url : '/user/oauthvk/saveAccount',
           //     type : 'post',
           //     dataType: 'json',
           //     data: {params: params},
           //     success: function(response) {
           //         if (response.status == 'ok') {
           //             window.location.href = response.address;
           //         } else {
           //             bootbox.alert(response.message);
           //         }
           //     }
           // });
       }
   }
}
api.accounts.updateVkAccount = function(vk_id, element) {
    $(element).parents('.user-account-full').prepend('<div class="bgFull"></div>');
    $(element).parents('.user-account-full').prepend(loader.image48);
    $.ajax({
        url : '/user/oauthvk/updateAccount/',
        type : 'post',
        dataType : 'json',
        data : {vk_id : vk_id},
        success : function (response) {
            if (response.status == 'ok') {
                window.location.reload();
            } else {
                $('.user-account-full .bgFull').remove();
                $('.user-account-full .loaderImg').remove();
                bootbox.alert(
                    {
                        message: 'Произошла ошибка, попробуйте повторить позже!',
                        buttons: {
                            ok: {
                                label: "Ok",
                                className: "btn-cancel font14_semi bsizecl",

                            }
                        }
                    }
                    );
            }
        },
        error : function (response) {
            $('.user-account-full .bgFull').remove();
            $('.user-account-full .loaderImg').remove();
            bootbox.alert(response.responseText);
        }
    });
}
api.accounts.updateAccount = function(id, platform, element) {
    $(element).parents('.user-account-full').prepend('<div class="bgFull"></div>');
    $(element).parents('.user-account-full').prepend(loader.image48);
    $.ajax({
        url : '/user/oauth/updateAccount/',
        type : 'post',
        dataType : 'json',
        data : {id : id, platform: platform},
        success : function (response) {
            if (response.status == 'ok') {
                window.location.reload();
            } else {
                $('.user-account-full .bgFull').remove();
                $('.user-account-full .loaderImg').remove();
                bootbox.alert('Произошла ошибка, попробуйте повторить позже!');
            }
        },
        error : function (response) {
            $('.user-account-full .bgFull').remove();
            $('.user-account-full .loaderImg').remove();
            bootbox.alert(response.responseText);
        }
    });
}
api.accounts.deleteVkAccount = function(vk_id) {
    $.ajax({
        url : '/user/oauthvk/deleteAccount/',
        type : 'post',
        dataType : 'json',
        data : {vk_id : vk_id},
        success : function (response) {
            if (response.status == 'ok') {
                window.location.reload();
            } else {
                bootbox.alert('Произошла ошибка, попробуйте повторить позже!');
            }
        },
        error : function (response) {
            bootbox.alert(response.responseText);
        }
    });
}

api.accounts.updateClient = function(vk_id, client_id) {
    $.ajax({
        url : '/user/oauthvk/updateClient/',
        type : 'post',
        dataType : 'json',
        data : {vk_id : vk_id, client_id : client_id},
        success : function (response) {
            if (response.status == 'ok') {
                window.location.reload();
            } else {
                bootbox.alert('Произошла ошибка, попробуйте повторить позже!');
            }
        },
        error : function (response) {
            bootbox.alert(response.responseText);
        }
    });
}
api.accounts.deleteClient = function(vk_id, client_id) {
    $.ajax({
        url : '/user/oauthvk/deleteClient/',
        type : 'post',
        dataType : 'json',
        data : {vk_id : vk_id, client_id : client_id},
        success : function (response) {
            if (response.status == 'ok') {
                window.location.reload();
            } else {
                bootbox.alert('Произошла ошибка, попробуйте повторить позже!');
            }
        },
        error : function (response) {
            bootbox.alert(response.responseText);
        }
    });
}
function getUrlVars(url) {
    var vars = {};
    var parts = url.replace(/[?#&]+([^=&]+)=([^&]*)/gi, function(m,key,value) {
        vars[key] = value;
    });
    return vars;
}
$(document).ready(function () {

    var vkUrl = location.hash;
    if (vkUrl != null) {
        api.accounts.addVkAccount(vkUrl);
    }

    $(document).on('change', '.selectAdv', function () {
        jQuery('.other_calltouch').css('display', 'none');
        $('#addAccDialog .desc').hide();
        value = $(this).val();
        sel = !value ? 'yd' : value;
        //Если валуй делится и в первой части other значит у нас аккаунт пустышка
        var otherTest = sel.split('_');
        if (sel == 'other_avito') {
            $('.other_avito_account').show();
            $('.other_desc_text').hide();
        } else {
            $('.other_desc_text').show();
            $('.other_avito_account').hide();
        }
        if (otherTest.length > 1 && otherTest[0] == 'other') {
            var otherName = jQuery('option[value="' + sel + '"]').html();
            var otherType = otherTest[1];
            if (otherName == 'CallTouch') {
                jQuery('.other_calltouch').css('display', 'block');
            } else {
                $('.platformHolder').html(otherName);
                $('#otherType').val(otherType);
                sel = 'other'
                if (['other', 'custom'/*, 'vk'*/].includes(otherType)) {
                    sel = 'other_' + otherType;
                }
                jQuery('.other_calltouch').css('display', 'none');
            }

        }
        $('#addAccDialog .desc.' + sel).show();
        api.accounts.addAcccountAdvChange();
        $('#addAccDialog .advLogin').val("");
    });
    //Добавление аккаунта
    api.accounts.addAcccountAdvChange();
    $('.selectAdv').trigger('change');

    /*
     $('#AddAccountBtn2').click(function () {
     adv = "yd";
     login = "";
     api.accounts.addOAuthAcc(adv,login);
     });
     */

    $('#AddAccountBtn').click(function () {

        adv = $('.selectAdv').val();
        login = $('.advLogin').val();

        $('.advLogin').removeClass("inputArr");
        /*
         if(adv == "yd"  || adv == "ym") {
         login  = $.trim(login);
         if(login == null || login.length < 3) {

         $('.advLogin').addClass("inputArr");
         return false;
         }
         }
         */
        /*
         try {
         // $('#addAccDialog').modal('hide');
         } catch(e) {

         }
         */

        if (typeof Counters != "undefined" && !Counters.camps) {
            $('.ProjectText').hide();
            $('.CampsText').hide();
            $('.loadingText').show();
            api.accounts.addOAuthAcc(adv, login);
            //setTimeout(addOAuthAcc, 1, adv);
        } else {
            api.accounts.addOAuthAcc(adv, login)
            //loadCamps(adv);
        }
    });

    $('#AddAccountBtn_old').click(function () {
        $('#addAccDialog').modal('hide');
        adv = $('.selectAdv').val();
        if (!Counters.camps) {
            $('.ProjectText').hide();
            $('.CampsText').hide();
            $('.loadingText').show();
            setTimeout(loadCamps, 4000, adv);
        } else {
            loadCamps(adv);
        }
    });

    $(document).on('click', '.yd-account-toggle', function() {
        if($(this).is('.collapsed')) {
            $(this).removeClass('collapsed');
            $(this).closest('tr').nextAll('[ydclient]').each(function(index, item) {
              $item = $(item)
              if($item.attr('ydclient') != '')
                $item.show()
              else return false;
            })
        } else {
            $(this).addClass('collapsed');
            $(this).closest('tr').nextAll('[ydclient]').each(function(index, item) {
              $item = $(item)
              if($item.attr('ydclient') != '')
                $item.hide()
              else return false;
            })
        }
    })
});
