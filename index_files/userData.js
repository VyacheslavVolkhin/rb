UserData = {
    formButton: false,
    changePassword: {
        send: function () {
            jQuery.ajax({
                url: "/user_administration/userManage/userChangePassword/",
                method: "POST",
                data: jQuery('#chnage-password-form').serialize(),
                dataType: "json",
                success: function (ans) {
                    if (ans.html) {
                        jQuery('#UserChangePasswordDialog .modal-body').html(ans.html);
                    }
                    if (ans.status == 'ok' || ans.message) {
                        jQuery('#UserChangePasswordDialog').modal('hide');
                    }
                    if (ans.status == 'error' && ans.message) {
                        bootbox.alert(ans.message);
                    }
                },
                error: function (jqXHR, textStatus, errorThrown) {
                    bootbox.alert("Произошла непредвиденная ошибка. Попробуйте обновить страницу...");
                }
            });
        },
        clearError: function () {
            jQuery(this).removeClass('error').closest('.form-group').removeClass('has-error').find('.help-block').html('');
        },
        open: function () {
            jQuery('#UserChangePasswordDialog .form-group').removeClass('has-error').find('.help-block').html('');
            jQuery('#UserChangePasswordDialog .form-control').removeClass('error');
            jQuery('#UserChangePasswordDialog').modal('show');
        }
    },
    getTemplate: function (template, params) {
        tid = '#template_' + template;
        return jQuery(tid).html();
    },
    getAllUserData: function (formId) {
        var data = {
            workDoer: jQuery('.workDoer:checked').length ? 1 : 0,
            UserModel: UserData.getFormData(formId),
            UserContacts: UserData.contacts.getFormData(formId)
        }
        if (jQuery('.clientEmploeeControlAve:checked').length > 0) {
            data.VARS = {};
            data.VARS.CLE_control = jQuery('.clientEmploeeControlAve:checked').attr('value');
        }
        return data;
    },
    showErrors: function (formId, errors) {
        formSelector = '#' + formId;
        if (errors.userdata) {
            for (var field in errors.userdata)
                if (errors.userdata.hasOwnProperty(field)) {
                    errorElement = jQuery(formSelector + ' .userdataform [field=' + field + ']');
                    errorText = errors.userdata[field].join('<br>');
                    errorElement.closest('.form-group').addClass('has-error').find('.help-block').html(errorText);
                }
        }
        if (errors.contacts) {
            UserData.contacts.showErrors(formId, errors.contacts);
        }
    },
    save: function (formId) {
        formSelector = '#' + formId;
        url = jQuery(formSelector).attr('action');
        if (!url) {
            return bootbox.alert("form action not set");
        }
        data = UserData.getAllUserData(formId);
        if (UserData.formButton) {
            UserData.formButton.attr('disabled', 'disabled');
        }
        jQuery.ajax({
            url: url,
            method: "POST",
            data: data,
            dataType: "json",
            success: function (ans) {
                if (UserData.formButton) {
                    UserData.formButton.attr('disabled', null);
                }
                if (ans.status == 'ok') {
                    bootbox.alert("Данные успешно сохранены");
                } else if (ans.status == 'error') {
                    if (ans.errors) {
                        UserData.showErrors(formId, ans.errors);
                    } else if (ans.message) {
                        bootbox.alert(ans.message);
                    } else {
                        bootbox.alert("Произошла неизвестная ошибка. Обратитесь в службу поддержки");
                    }
                }
            },
            error: function (jqXHR, textStatus, errorThrown) {
                if (UserData.formButton) {
                    UserData.formButton.attr('disabled', null);
                }
                bootbox.alert("Произошла непредвиденная ошибка. Попробуйте обновить страницу...");
            }
        });
    },
    getFormData: function (formId) {
        formSelector = '#' + formId;
        data = {};
        jQuery(formSelector + ' .userdataform .form-control').each(function (i, el) {
            field = jQuery(el).attr('field');
            val = jQuery(el).val();
            data[field] = val;
        });
        return data;
    },
    changeFormControl: function (event) {
        $('#UserCreateDialog .form-control').each(function() {
            var validateElement = $(this);
            var data = {
                block: validateElement.closest('[validateBlock]').attr('validateBlock'),
                field: validateElement.attr('field'),
                value: validateElement.val()
            };
            if (data.block == 'userdata') {
                data.data = UserData.getFormData(validateElement.closest('form').attr('id'));
            }
            jQuery.ajax({
                url: "/user_administration/userManage/validateField/",
                method: "POST",
                data: data,
                dataType: "json",
                success: function (ans) {
                    if (ans.status == 'ok') {
                        validateElement.closest('.form-group').removeClass('has-error').find('.help-block').html('');
                        if (UserData.formButton) { //Если установлена кнопка формы, то значит нужно проверить есть вообще ошибки в форме и выставить соответствующий класс
                            UserData.validateAllUserData(validateElement.closest('form').attr('id'));
                        }
                    } else if (ans.status == 'error' && ans.message) {
                        validateElement.closest('.form-group').addClass('has-error').find('.help-block').html(ans.message);
                        if (UserData.formButton) { //Если установлена кнопка формы, значит нужно выставить класс
                            UserData.formButton.removeClass('btn-success').addClass('btn-default');
                        }
                    }
                },
                error: function (jqXHR, textStatus, errorThrown) {
                    //bootbox.alert("Произошла непредвиденная ошибка. Попробуйте обновить страницу...");
                }
            });
        });
    },
    validateAllUserData: function (formId) {
        data = UserData.getAllUserData(formId);
        jQuery.ajax({
            url: "/user_administration/userManage/validateUserData/",
            method: "POST",
            data: data,
            dataType: "json",
            success: function (ans) {
                if (ans.status == 'ok') {
                    if (UserData.formButton) {
                        UserData.formButton.removeClass('btn-default').addClass('btn-success');
                    }
                } else if (ans.status == 'error' && ans.message) {
                    if (UserData.formButton) { //Если установлена кнопка формы, значит нужно выставить класс
                        UserData.formButton.removeClass('btn-success').addClass('btn-default');
                    }
                }
            },
            error: function (jqXHR, textStatus, errorThrown) {
                //bootbox.alert("Произошла непредвиденная ошибка. Попробуйте обновить страницу...");
            }
        });
    },
    contacts: {
        addContact: function (el) {
            erow = $(el).closest('.form-group');
            erow.before(UserData.getTemplate('newContact'));
            if (jQuery(el).closest('.ucoform').find('.tmbnal').length >= UserData.contacts.max) {
                jQuery(el).closest('.ucoform').find('.addContact').hide();
            }
            UserData.contacts.checkDelButton(jQuery(el).closest('.ucoform'));
            return false;
        },
        delContact: function (el) {
            ucoblock = jQuery(el).closest('.ucoform');
            $(el).closest('.tmbnal').remove();
            if (ucoblock.find('.tmbnal').length < UserData.contacts.max) {
                ucoblock.find('.addContact').show();
            }
            UserData.contacts.checkDelButton(ucoblock);
            return false;
        },
        checkDelButton: function (el) {
            ucoblock = el;
            if (ucoblock.find('.tmbnal').length > 1) {
                $('[onclick="UserData.contacts.delContact(this);return false;"]').show();
            } else {
                $('[onclick="UserData.contacts.delContact(this);return false;"]').hide();
            }
        },
        addEmail: function (el) {
            erow = $(el).closest('.form-group').clone();
            $(erow).removeClass('has-error')
            $(erow).find('.help-block').html('')
            erow.find('.addEmail').parent().html(UserData.getTemplate('delRowBtn'));
            erow.find('input').val('');
            $(el).closest('.mails').append(erow);
            return false;
        },
        addPhone: function (el) {
            erow = $(el).closest('.form-group').clone();
            $(erow).find('.help-block').html('')
            erow.find('.addPhone').parent().html(UserData.getTemplate('delRowBtn'));
            erow.find('input').val('');
            $(el).closest('.phones').append(erow);
            return false;
        },
        delRow: function (el) {
            $(el).closest('.form-group').remove();
        },
        getTemplate: function (template, params) {
            tid = '#template_' + template;
            return jQuery(tid).html();
        },
        getFormData: function (formId) {
            formSelector = '#' + formId;
            var data = [];
            jQuery(formSelector + ' .ucoform .tmbnal').each(function (i, el) {
                contact = {
                    title: jQuery('[field="title"]', el).val(),
                    fio: jQuery('[field="fio"]', el).val(),
                    mails: [],
                    phones: [],
                    qualifications: jQuery('[field="qualifications"]', el).val()
                };
                contactIdEl = jQuery('[field="id"]', el);
                if (contactIdEl.length > 0) {
                    contact.id = contactIdEl.val();
                }
                jQuery('[field="mail"]', el).each(function (i2, el2) {
                    contact.mails.push(jQuery(el2).val());
                });
                jQuery('[field="phone"]', el).each(function (i2, el2) {
                    contact.phones.push(jQuery(el2).val());
                });
                data.push(contact);
            });
            return data;
        },
        showErrors: function (formId, errors) {
            formSelector = '#' + formId;
            for (var contactNum in errors)
                if (errors.hasOwnProperty(contactNum)) {
                    contactBlock = jQuery(formSelector + ' .ucoform .tmbnal').eq(contactNum);
                    for (var field in errors[contactNum])
                        if (errors[contactNum].hasOwnProperty(field)) {
                            if (field == 'mails' || field == 'phones') {
                                for (var i in errors[contactNum][field])
                                    if (errors[contactNum][field].hasOwnProperty(i)) {
                                        for (var subfield in errors[contactNum][field][i])
                                            if (errors[contactNum][field][i].hasOwnProperty(subfield)) {
                                                errorElement = jQuery('.' + field + ' [field=' + subfield + ']', contactBlock).eq(i);
                                                errorText = errors[contactNum][field][i][subfield].join('<br>');
                                                errorElement.closest('.form-group').addClass('has-error').find('.help-block').html(errorText);
                                            }
                                    }
                            } else {
                                errorElement = jQuery('[field=' + field + ']', contactBlock);
                                errorText = errors[contactNum][field].join('<br>');
                                errorElement.closest('.form-group').addClass('has-error').find('.help-block').html(errorText);
                            }
                        }
                }
        }
    },
    block: function (e) {
        el = jQuery(e.target);
        jQuery.ajax({
            url: "/user_administration/userManage/block/",
            method: "POST",
            data: {
                uid: el.attr('uid'),
                action: el.prop('checked') ? 'block' : 'unblock',
            },
            dataType: "json",
            success: function (ans) {
                if (ans.status == 'ok') {

                } else if (ans.status == 'error' && ans.message) {
                    bootbox.alert("Ошибка при изменении блокировки. " + ans.message);
                }
            },
            error: function (jqXHR, textStatus, errorThrown) {
                bootbox.alert("Ошибка при изменении блокировки. Попробуйте обновить страницу...");
            }
        });
    },
    norefil: function (e) {
        el = jQuery(e.target);
        jQuery.ajax({
            url: "/user_administration/userManage/norefil/",
            method: "POST",
            data: {
                uid: el.attr('uid'),
                action:  el.prop('checked') ? '1' : '0'
            },
            dataType: "json",
            success: function (ans) {
                if (ans.status == 'ok') {

                } else if (ans.status == 'error' && ans.message) {
                    bootbox.alert("Ошибка при изменении доступов. " + ans.message);
                }
            },
            error: function (jqXHR, textStatus, errorThrown) {
                bootbox.alert("Ошибка при изменении доступов. Попробуйте обновить страницу...");
            }
        });
    },
    nowithdrawal: function (e) {
        el = jQuery(e.target);
        jQuery.ajax({
            url: "/user_administration/userManage/nowithdrawal/",
            method: "POST",
            data: {
                uid: el.attr('uid'),
                action: el.prop('checked') ? '1' : '0'
            },
            dataType: "json",
            success: function (ans) {
                if (ans.status == 'ok') {

                } else if (ans.status == 'error' && ans.message) {
                    bootbox.alert("Ошибка при изменении доступов. " + ans.message);
                }
            },
            error: function (jqXHR, textStatus, errorThrown) {
                bootbox.alert("Ошибка при изменении доступов. Попробуйте обновить страницу...");
            }
        });
    },
    chPartner: function (e) {
        el = jQuery(e.target);
        jQuery.ajax({
            url: "/user_administration/userManage/chPartner/",
            method: "POST",
            data: {
                uid: el.attr('uid'),
                partnership: el.prop('checked') ? '1' : '0',
            },
            dataType: "json",
            success: function (ans) {
                if (ans.status == 'ok') {

                } else if (ans.status == 'error' && ans.message) {
                    bootbox.alert("Ошибка при изменении статуса партнерства. " + ans.message);
                }
            },
            error: function (jqXHR, textStatus, errorThrown) {
                bootbox.alert("Ошибка при изменении статуса партнерства. Попробуйте обновить страницу...");
            }
        });
    },
    chNatAveBlock: function (e) {
        el = jQuery(e.target);
        jQuery.ajax({
            url: "/user_administration/userManage/chNatAve/",
            method: "POST",
            data: {
                uid: el.attr('uid'),
                natave: el.prop('checked') ? '0' : '1',
            },
            dataType: "json",
            success: function (ans) {
                if (ans.status == 'ok') {

                } else if (ans.status == 'error' && ans.message) {
                    bootbox.alert("Ошибка при изменении статуса управления объемами. " + ans.message);
                }
            },
            error: function (jqXHR, textStatus, errorThrown) {
                bootbox.alert("Ошибка при изменении статуса управления объемами. Попробуйте обновить страницу...");
            }
        });
    },
    chAccessKmBlock: function (e) {
        el = jQuery(e.target);
        jQuery.ajax({
            url: "/user_administration/userManage/chAccessKm/",
            method: "POST",
            data: {
                uid: el.attr('uid'),
                access: el.prop('checked') ? '0' : '1',
            },
            dataType: "json",
            success: function (ans) {
                if (ans.status == 'ok') {
                    bootbox.alert('Доступ в КМ изменён.');
                } else if (ans.status == 'error' && ans.message) {
                    bootbox.alert("Ошибка при изменении статуса управления объемами. " + ans.message);
                }
            },
            error: function (jqXHR, textStatus, errorThrown) {
                bootbox.alert("Ошибка при изменении статуса управления объемами. Попробуйте обновить страницу...");
            }
        });
    },
    chLearnGoodkeyBlock: function (e) {
        el = jQuery(e.target);
        jQuery.ajax({
            url: "/user_administration/userManage/chLearnGoodkey/",
            method: "POST",
            data: {
                uid: el.attr('uid'),
                learn: el.prop('checked') ? '0' : '1',
            },
            dataType: "json",
            success: function (ans) {
                if (ans.status == 'ok') {

                } else if (ans.status == 'error' && ans.message) {
                    bootbox.alert("Ошибка при изменении статуса управления объемами. " + ans.message);
                }
            },
            error: function (jqXHR, textStatus, errorThrown) {
                bootbox.alert("Ошибка при изменении статуса управления объемами. Попробуйте обновить страницу...");
            }
        });
    },
    chNoAccountBlock: function (e) {
        el = jQuery(e.target);
        jQuery.ajax({
            url: "/user_administration/userManage/chNoAccountBlock/",
            method: "POST",
            data: {
                uid: el.attr('uid'),
                noaccountblock: el.prop('checked') ? '1' : '0',
            },
            dataType: "json",
            success: function (ans) {
                if (ans.status == 'ok') {

                } else if (ans.status == 'error' && ans.message) {
                    bootbox.alert("Ошибка при изменении снятия блокировки аккаунтов. " + ans.message);
                }
            },
            error: function (jqXHR, textStatus, errorThrown) {
                bootbox.alert("Ошибка при изменении снятия блокировки аккаунтов. Попробуйте обновить страницу...");
            }
        });
    },
    chSwitchBlock: function (e) {
        let el = jQuery(e.target);
        let id = el.data('id');
        let value = el.prop('checked') ? '1' : '0';
        let uid = el.attr('uid');

        jQuery.ajax({
            url: "/user_administration/userManage/chSwitchBlock/",
            method: "POST",
            data: {
                uid: el.attr('uid'),
                value: value,
                id: id,
            },
            dataType: "json",
            success: function (ans) {
                if (ans.status == 'ok') {
                    if(id === 'referrer') {
                        UserData.showReferrerLink(value, uid);
                    }
                    // referrer-block-link
                } else if (ans.status == 'error' && ans.message) {
                    bootbox.alert("Ошибка при изменении снятия блокировки аккаунтов. " + ans.message);
                }
            },
            error: function (jqXHR, textStatus, errorThrown) {
                bootbox.alert("Ошибка при изменении снятия блокировки аккаунтов. Попробуйте обновить страницу...");
            }
        });
    },
    showReferrerLink: function (val, uid) {
        let el = jQuery('.referrer-block-link');
        let linkBlock = el.children('a');
        let link = linkBlock.attr('href');
        if(link === '') {
            jQuery.ajax({
                url: "/user_administration/userManage/getReferrerLink/",
                method: "POST",
                data: {uid: uid},
                dataType: "json",
                success: function (ans) {
                    if (ans.status == 'ok') {
                        link = ans.link;
                        linkBlock.attr('href', link).html(link)
                        el.toggle();
                    } else if (ans.status == 'error' && ans.message) {
                        bootbox.alert("Ошибка при изменении снятия блокировки аккаунтов. " + ans.message);
                    }
                },
            });
        } else {
            el.toggle();
        }
    },
    chTariffAt: function (e) {
        el = jQuery(e.target);
        jQuery.ajax({
            url: "/user_administration/userManage/chTariffAt/",
            method: "POST",
            data: {
                uid: el.attr('uid'),
                value: el.prop('checked') ? '1' : '0',
            },
            dataType: "json",
            success: function (ans) {
                if (ans.status == 'ok') {

                } else if (ans.status == 'error' && ans.message) {
                    bootbox.alert("Ошибка при изменении Тарифа АТ. " + ans.message);
                }
            },
            error: function (jqXHR, textStatus, errorThrown) {
                bootbox.alert("Ошибка при изменении Тарифа АТ. Попробуйте обновить страницу...");
            }
        });
    },
    chTariffAdvFilter: function (e){
        el = jQuery(e.target);
        jQuery.ajax({
            url: "/user_administration/userManage/chTariffAdvFilter/",
            method: "POST",
            data: {
                uid: el.attr('uid'),
                value: el.prop('checked') ? '1' : '0',
            },
            dataType: "json",
            success: function (ans) {
                if (ans.status == 'ok') {

                } else if (ans.status == 'error' && ans.message) {
                    bootbox.alert("Ошибка при изменении Тарифа АТ. " + ans.message);
                }
            },
            error: function (jqXHR, textStatus, errorThrown) {
                bootbox.alert("Ошибка при изменении Тарифа АТ. Попробуйте обновить страницу...");
            }
        });
    }
};

UserCard = {
    getCard: function (el) {
        return $(el).closest('.clientCard');
    },
    getBlock: function (el) {
        return $(el).closest('[userCardBlock]');
    },
    getInput: function ($block) {
        return $('.userCardBlockInput', $block);
    },
    contactsList: {
        contactRow: function (el) {
            return $(el).closest('.contact-item');
        },

        addRow: function () {
            var $newRow = $('#newRowTemplate .contact-item').clone();
            var $list = $('#contactsList');

            $.ajax({
                cache: false,
                url: "/user_administration/contactsList/addContact/?_=" + new Date().getTime(),
                method: "POST",
                data: {
                    contact: {
                        uid: $list.data('uid')
                    }
                },
                dataType: "json",
                success: function (ans) {
                    $newRow.data('cid', ans.data.id);
                    $list.append($newRow);
                },
                error: function (jqXHR, textStatus, errorThrown) {

                }
            });
        },
        dropRow: function (el) {
            var $contact = UserCard.contactsList.contactRow(el);
            $contact.hide();

            $.ajax({
                cache: false,
                url: "/user_administration/contactsList/deleteContact/?_=" + new Date().getTime(),
                method: "POST",
                data: {
                    contact: {
                        uid: $('#contactsList').data('uid'),
                        cid: $contact.data('cid')
                    }
                },
                dataType: "json",
                error: function (jqXHR, textStatus, errorThrown) {}
            });
        },
        edit: function (el) {
            var $el = $(el);
            var value = $el.attr('value');
            var fieldId = $el.attr('fieldId');
            var $block = UserCard.getBlock(el);
            $('.userCardBlockEdit input', $block).attr('fieldId', fieldId);
            $('.userCardBlockDisplay', $block).hide();
            $('.userCardBlockEdit input', $block).val(value);
            $('.userCardBlockEdit', $block).show();
        },
        keypress: function (e) {
            var keyCode = getKeyCode(e);

            if (keyCode == KEY_CODE_ENTER) {
                UserCard.contactsList.save(e.target);
                return false;
            }
        },
        save: function (el) {
            var $block = UserCard.getBlock(el);
            var $input = UserCard.getInput($block);
            var $contact = UserCard.contactsList.contactRow(el);

            var blockData = {
                uid: $('#contactsList').data('uid'),
                cid: $contact.data('cid'),
                rid: $input.attr('fieldId'),
                name: $block.attr('usercardblock'),
                value: $input.val(),
            };
            jQuery.ajax({
                cache: false,
                url: "/user_administration/contactsList/saveAttribute/?_=" + new Date().getTime(),
                method: "POST",
                data: {
                    attribute: blockData
                },
                context: $contact,
                dataType: "json",
                beforeSend: function () {
                    $('input', this).attr('disabled', 'disabled');
                    $('button', this).attr('disabled', 'disabled');
                    $('.userCardBlockSaveBtn', this).html(loader.spinner16);
                },
                success: function (ans) {
                    if (ans.status == 'ok') {
                        $(this).html($(ans.html).html());

                    } else if (ans.status == 'error' && ans.message) {
                        $('.userCardBlockEdit .error', $block).html(ans.message);
                    }
                },
                error: function (jqXHR, textStatus, errorThrown) {
                    $('.userCardBlockEdit .error', $block).html('Непредвиденная ошибка. ' + jqXHR.responseText);
                },
                complete: function () {
                    $('input', this).attr('disabled', false);
                    $('button', this).attr('disabled', false);
                    $('.userCardBlockSaveBtn', this).html('OK');
                }
            });
        },
        delete: function (el) {
            var $block = UserCard.getBlock(el);
            var $contact = UserCard.contactsList.contactRow(el);
            var fieldId = $(el).attr('fieldId');

            var blockData = {
                uid: $('#contactsList').data('uid'),
                cid: $contact.data('cid'),
                rid: fieldId,
                name: $block.attr('usercardblock'),
            };
            jQuery.ajax({
                cache: false,
                url: "/user_administration/contactsList/deleteAttribute/?_=" + new Date().getTime(),
                method: "POST",
                data: {
                    attribute: blockData,
                },
                context: el,
                dataType: "json",
                beforeSend: function () {
                    $(this).closest('li').remove();
                },
                success: function (ans) {
                    if (ans.status == 'ok') {
                        $(this).html($(ans.html).html());
                    } else if (ans.status == 'error' && ans.message) {
                        bootbox.alert(ans.message);
                    }
                },
                error: function (jqXHR, textStatus, errorThrown) {
                    bootbox.alert('Непредвиденная ошибка. ' + jqXHR.responseText);
                }
            });
        }
    },
    blocks: {
        edit: function (el) {
            var $el = $(el);
            var value = $el.attr('value');
            var fieldId = $el.attr('fieldId');
            var $block = UserCard.getBlock(el);
            $('.userCardBlockEdit input', $block).attr('fieldId', fieldId);
            $('.userCardBlockDisplay', $block).hide();
            $('.userCardBlockEdit input', $block).val(value);
            $('.userCardBlockEdit', $block).show();
            $('.js-toggle-component', $block).hide();
            $('[usercardblock="' + $block.data('linkedblock') + '"]').css('visibility', 'hidden');
        },
        editCustom: function (el) {
            var $el = $(el);
            $('#block'+$el.attr('data-block')).css('display', 'block');
            $('#block'+$el.attr('data-block')+' input').attr('fieldId', $el.attr('fieldId'));
            $('#block'+$el.attr('data-block')+' input').val($el.attr('value'));
        },
        keypress: function (e) {
            var keyCode = getKeyCode(e);
            console.log(keyCode);
            if (keyCode == KEY_CODE_ENTER) {
                let btnEl = $(e.target).parent().find('.userCardBlockSaveBtn');
                if($(e.target).hasClass('userCardBlockInputCustom')) {
                    UserCard.blocks.saveCustom(btnEl);
                } else {
                    UserCard.blocks.save(btnEl);
                }
                return false;
            }
        },
        save: function (el) {
            var $block = UserCard.getBlock(el);
            var $card = UserCard.getCard($block);
            var $input = UserCard.getInput($block);
            var $inputId = $block.attr('usercardblock');
            var $linkedBlock = $('[usercardblock="' + $block.data('linkedblock') + '"]');

            var blockInfo = {
                id: $block.attr('usercardblock'),
                uid: $card.attr('uid')
            };
            var blockData = {
                value: $input.val(),
                id: $input.attr('fieldId')
            };
            jQuery.ajax({
                url: "/user_administration/personal/userCardBlockSave/",
                method: "POST",
                data: {
                    block: blockInfo,
                    data: blockData
                },
                context: $block,
                dataType: "json",
                beforeSend: function () {
                    $('input', this).attr('disabled', 'disabled');
                    $('button', this).attr('disabled', 'disabled');
                    $('.userCardBlockSaveBtn', this).html(loader.spinner16);
                },
                success: function (ans) {
                    if (ans.status == 'ok') {
                        $(this).html($(ans.html).html());
                        $('.js-toggle-component', this).show();

                        if ($inputId === 'mainPhone' || $inputId === 'mainMail') {
                            window.RBAPP.trigger("toggleComponent:reinitialize");
                        }
                    } else if (ans.status == 'error' && ans.message) {
                        $('.userCardBlockEdit .error', this).html(ans.message);
                        $('.userCardBlockSaveBtn', this).html('OK');
                    }
                },
                error: function (jqXHR, textStatus, errorThrown) {
                    bootbox.alert('Непредвиденная ошибка.');
                    $('.userCardBlockSaveBtn', this).html('OK');
                },
                complete: function () {
                    $('input', this).attr('disabled', false);
                    $('button', this).attr('disabled', false);
                    var linkedInput = $linkedBlock.find('.userCardBlockInput');

                    if (linkedInput.length) {
                        linkedInput[0].value = null;
                        UserCard.blocks.save(linkedInput[0]);
                    }
                    $linkedBlock.css('visibility', 'visible');
                }
            });
        },
        saveCustom: function (el) {
            $(el).prop('disabled', true);
            var blockId = $(el).attr('data-block');
            var input = $('#block'+blockId+' input');
            var block = {
                id: blockId,
                uid: $('div.clientCard').attr('uid'),
            }
            var data = {
                value: input.val(),
                id: input.attr('fieldId')
            }
            jQuery.ajax({
                url: "/user_administration/personal/userCardBlockSaveCustom/",
                method: "POST",
                data: {
                    block: block,
                    data: data
                },
                dataType: "json",
                success: function (ans) {
                    if (ans.status == 'ok') {
                        $('.blockFields[data-block="'+block.id+'"]').html(ans.html);
                        $('#block'+block.id).css('display', 'none');
                        $('#block'+block.id+' input').val('');
                        $('#block'+block.id+' input').attr('fieldId', '');
                        $('.'+block.id).css('display', 'none');
                        $('#block'+block.id+' .error').html('');
                        if (block.id == 'mainPhone') {
                            $('.areaPhones').css('bottom', '20px');
                            $('#addMainPhoneBtn a').css('display', 'none');
                        }
                        $(el).prop('disabled', false);
                        if(ans.html == '') {
                            $('.blockFields[data-block="'+block.id+'"]').append('<a onclick="UserCard.blocks.editCustom(this);return false;" data-block="'+block.id+'" class="js-block-link" href="#">+добавить</a>');
                        } else {
                            if ($('.blockFields[data-block="'+block.id+'"] .hiddenBlock').length <= 0) {
                                $('.blockFields[data-block="'+block.id+'"]').append('<a onclick="UserCard.blocks.editCustom(this);return false;" data-block="'+block.id+'" class="js-block-link hiddenBlock" href="#">+добавить</a>');
                            }
                        }
                    } else if (ans.status == 'error' && ans.message) {
                        $(el).prop('disabled', false);
                        $('#block'+block.id+' .error').html(ans.message);
                    }
                },
                error: function (jqXHR) {
                    bootbox.alert('Непредвиденная ошибка.');
                },
            });
        },
        delete: function (el) {
            var $block = UserCard.getBlock(el);
            var $card = UserCard.getCard($block);
            var $input = $('.userCardBlockInput', $block);
            var blockInfo = {
                id: $block.attr('usercardblock'),
                uid: $card.attr('uid'),
            };
            var fieldId = $(el).attr('fieldId');
            jQuery.ajax({
                url: "/user_administration/personal/userCardBlockDelete/",
                method: "POST",
                data: {
                    block: blockInfo,
                    fieldId: fieldId
                },
                context: el,
                dataType: "json",
                beforeSend: function () {
                    $(this).closest('li').remove();
                },
                success: function (ans) {
                    if (ans.status == 'ok') {
                        $(this).html($(ans.html).html());
                    } else if (ans.status == 'error' && ans.message) {
                        bootbox.alert(ans.message);
                    }
                },
                error: function (jqXHR, textStatus, errorThrown) {
                    bootbox.alert('Непредвиденная ошибка.');
                }
            });
        },
        deleteCustom: function (el) {
            var blockInfo = {
                id: $(el).attr('data-block'),
                uid: $('div.clientCard').attr('uid'),
            };
            var fieldId = $(el).attr('fieldId');
            jQuery.ajax({
                url: "/user_administration/personal/userCardBlockDelete/",
                method: "POST",
                data: {
                    block: blockInfo,
                    fieldId: fieldId
                },
                dataType: "json",
                success: function (ans) {
                    if (ans.status == 'ok') {
                        $('.blockField[data-field="'+fieldId+'"]').remove();
                        $('.blockFields[data-block="'+blockInfo.id+'"] .hiddenBlock').css('display', 'block');
                        if ($('.blockFields[data-block="'+blockInfo.id+'"] .blockField').length <= 0) {
                            $('.blockFields[data-block="'+blockInfo.id+' .addBlockArea"]').html('<a onclick="UserCard.blocks.editCustom(this);return false;" data-block="'+blockInfo.id+'" class="js-block-link " href="#">+добавить</a>');
                        }
                    } else if (ans.status == 'error' && ans.message) {
                        bootbox.alert(ans.message);
                    }
                },
                error: function (jqXHR, textStatus, errorThrown) {
                    bootbox.alert('Непредвиденная ошибка.');
                }
            });
        },
        deleteCustomHead: function(el) {
            var block = $(el).attr('data-block');
            var block = {
                id: block,
                uid: $('div.clientCard').attr('uid'),
            }
            var data = {
                value: '',
            }
            jQuery.ajax({
                url: "/user_administration/personal/userCardBlockSaveCustom/",
                method: "POST",
                data: {
                    block: block,
                    data: data
                },
                dataType: "json",
                success: function (ans) {
                    if (ans.status == 'ok') {
                        $('.blockFields[data-block="'+block.id+'"]').html(ans.html);
                        if (block.id == 'mainPhone') {
                            $('.areaPhones').css('bottom', '0');
                            $('#addMainPhoneBtn a').css('display', 'block');
                        }
                    } else if (ans.status == 'error' && ans.message) {
                        $('.userCardBlockEdit .error', this).html('Непредвиденная ошибка. '.ans.message);
                    }
                },
                error: function (ans) {
                    bootbox.alert('Непредвиденная ошибка.');
                },
            });
        },
    },
    tariff: {
        change: false,
        openModal: function(el) {
            var dataDays = $(el).attr('data-days');
            var tariffId = $(el).attr('data-tariff-id');
            if (dataDays !== undefined && dataDays !== '') {
                $('#available').val(dataDays);
                $('#addTariff').text('Изменить')
                this.change = true
            }
            if (tariffId !== undefined && tariffId !== '') {
                $('select#tariff').val(tariffId)
                $('#addTariff').text('Изменить')
                this.change = true
            }
            $('#tariffModal').modal('show');
        },
        sendForm: function() {
            var data = $('#tariffForm').serializeObject();
            data.change = this.change
            $.ajax({
                type: 'post',
                url: '/user_administration/clients/addIndividualTariff',
                dataType: 'json',
                data: data,
                success: function(response) {
                    window.location.reload();
                },
                error: function() {
                    bootbox.alert('Произошла ошибка, попробуйте позже!');
                }
            });
        },
        onControl: function(el, type) {
            var uid = $(el).attr('uid');
            var available = $(el).attr('available');
            var onControl = 'off';
            if (type == 'on') {
                onControl = 'on';
            }
            $.ajax({
                type: 'post',
                url: '/user_administration/clients/addIndividualTariff',
                dataType: 'json',
                data: {off: onControl, uid: uid, available: available},
                success: function(response) {
                    window.location.reload();
                },
                error: function() {
                    bootbox.alert('Произошла ошибка, попробуйте позже!');
                }
            });
        }
    }
    ,
};

UserFieldLine = {
    createLine: function(uid) {
        if (uid !== null || uid !== undefined) {
            $.ajax({
                url: '/user_administration/lineFields/create',
                type: 'post',
                data: {userId: uid},
                dataType: 'json',
                success: function (response) {
                    $('#personalInfo table').append(response.html);
                },
                error: function (response) {
                    bootbox.alert(response.responseText);
                }
            });
        } else {
            bootbox.alert('Отстутствуют обязательные параметры');
        }
    },
    showForm: function(block, id, value) {
        if(value === undefined) {
            value = null;
        }
        if (value != null) {
            $('.fieldValueForm[data-block="'+block+'"][data-id="'+id+'"] input[type="text"]').val(value);
        }
        $('.fieldValueForm[data-block="'+block+'"][data-id="'+id+'"]').css('display', 'block');
    },
    updateField: function(btn) {
        var form = $(btn).parents('form.formLineField'),
        params = $(form).serializeObject();
        if (params === null || params === undefined) {
            bootbox.alert('Не верные параметры!');
        } else {
            $.ajax({
                url: '/user_administration/lineFields/update',
                type: 'post',
                data: params,
                dataType: 'json',
                success: function (response) {
                    $('.lineField[data-id="'+params.fieldId+'"] td.field[data-type="'+params.type+'"]').html(response.html)
                },
                error: function (response) {
                    bootbox.alert(response.responseText);
                }
            });
        }
    },
    delete: function(id) {
        if (id !== null || id !== undefined) {
            $.ajax({
                url: '/user_administration/lineFields/delete',
                type: 'post',
                data: {id: id},
                dataType: 'json',
                success: function () {
                    $('.lineField[data-id="'+id+'"]').remove();
                },
                error: function (response) {
                    bootbox.alert(response.responseText);
                }
            });
        } else {
            bootbox.alert('Отстутствуют обязательные параметры');
        }
    },
    deleteField: function(id, type) {
        if (id !== null || id !== undefined) {
            $.ajax({
                url: '/user_administration/lineFields/deleteField',
                type: 'post',
                data: {id: id, type: type},
                dataType: 'json',
                success: function (response) {
                    $('.lineField[data-id="'+id+'"] td[data-type="'+type+'"]').html(response.html);
                },
                error: function (response) {
                    bootbox.alert(response.responseText);
                }
            });
        } else {
            bootbox.alert('Отстутствуют обязательные параметры');
        }
    },
};

jQuery(document).ready(function () {
    //jQuery('.userdataform').on('change', '.form-control', UserData.changeFormControl);
    jQuery('#chnage-password-form').on('change', '.form-control', UserData.changePassword.clearError);
    //jQuery('.ucoform').on('change', '.form-control', UserData.changeFormControl);
    jQuery(document).on('change', '.blockUser', UserData.block);
    jQuery(document).on('change', '.norefilBlock', UserData.norefil);
    jQuery(document).on('change', '.nowithdrawalBlock', UserData.nowithdrawal);
    jQuery(document).on('change', '.partnerBlock', UserData.chPartner);
    jQuery(document).on('change', '.noAccountBlock', UserData.chNoAccountBlock);
    jQuery(document).on('change', '.natAveBlock', UserData.chNatAveBlock);
    jQuery(document).on('change', '.accessKm', UserData.chAccessKmBlock);
    jQuery(document).on('change', '.learnGoodkeyBlock', UserData.chLearnGoodkeyBlock);
    jQuery(document).on('keypress', '.clientCard .userCardBlockEdit input', UserCard.blocks.keypress);
    jQuery(document).on('keypress', '#contactsList .userCardBlockEdit input', UserCard.contactsList.keypress);
    jQuery(document).click(function () {
        jQuery('.userCardBlockInput:visible').focus();
    });
    jQuery(document).on('change', '.switchBlockChange', UserData.chSwitchBlock);
    jQuery(document).on('change', '.tariffAt', UserData.chTariffAt);
    jQuery(document).on('change', '.advFilter', UserData.chTariffAdvFilter);
});
