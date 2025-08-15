WCD = {
    mode: 'normal',
    isNoFrame: false,
    init: function () {
    },
    beforeOpen: function () {
        jQuery('#WorkCreateDialog').find('.help1').show();
        jQuery('#WorkCreateDialog').find('.help2').hide();
        jQuery('#WorkCreateDialog').find('#createWork').show();
        jQuery('#WorkCreateDialog').find('#workShow').hide();
        jQuery('#WorkCreateDialog').find('#workDiaClose').html("Отмена");
        jQuery('#WorkCreateDialog').find('.hidableForm').show();
        jQuery('#WorkCreateDialogGoToSubtask').hide();

        jQuery('#WorkCreateDialog').find('#WCD_name').val('');
        jQuery('#WorkCreateDialog').find('#WCD_about').val('');
        FM.clear(0);

        jQuery('#WorkCreateDialog').find('.modeView').hide();
        jQuery('#WorkCreateDialog').find('.modeView_' + WCD.mode).show();
        FM.init();
    },

    open: function (el) {
        WCD.mode = 'normal';
        WCD.parentId = 0;
        WCD.beforeOpen();
        WCD.executor_id = jQuery(el).attr('executor_id');
        //UCD.buttonSwitch(true);
        jQuery('#WorkCreateDialog').modal('show');
    },
    close: function () {
        jQuery('#WorkCreateDialog').modal('hide');
    },
    buttonSwitch: function (on) {
        if (on) {
            jQuery('#createWork').removeClass('btn-default').addClass('btn-success').removeAttr('disabled');
        } else {
            jQuery('#createWork').removeClass('btn-success').addClass('btn-default').attr('disabled', true);
        }
    },
    sender: {
        onAir: false,
        data: {},
        afterTC: false,
        setData: function () {
            WCD.sender.data.status = 'new';
            WCD.sender.data.title = jQuery('#WorkCreateDialog').find('#WCD_name').val();
            WCD.sender.data.about = jQuery('#WorkCreateDialog').find('#WCD_about').val();
            WCD.sender.data.flow = 'client';
            WCD.sender.data.status = 'inqueue';
            jQuery('#WorkCreateDialog').find('#WCD_name').val('');
            jQuery('#WorkCreateDialog').find('#WCD_about').val('');
            WCD.sender.afterTC = jQuery('#WorkCreateDialog').find('.afterTC').prop('checked');
            jQuery('#WorkCreateDialog').find('.afterTC').prop('checked', false);
        },
        validate: function () {
            WCD.sender.setData();
            var clear = true;
            if (WCD.sender.data.title == '') {
                jQuery('#WorkCreateDialog').find('#WCD_name').closest('.form-group').addClass('has-error');
                clear = false;
            }
            if (clear) {
                jQuery('#WorkCreatetDialogError').hide();
            } else {
                jQuery('#WorkCreatetDialogError').show();
            }
            return clear;
        },
        send: function (support) {
            if (!WCD.sender.onAir && WCD.sender.validate()) {
                WCD.sender.onAir = true;
                jQuery('#WorkCreatetDialogLoader').show();
                jQuery('#WorkCreatetDialogLoaderNF').show();
                jQuery('#WCDLNFSB').attr('disabled', true);
                var data = {
                    TaskData: WCD.sender.data,
                    FileData: FM.getLoadedByWorks(0),
                };
                try {
                    jQuery.ajax({
                        url: "/tasks/item/createOrUpdateTask/",
                        data: data,
                        type: 'POST',
                        dataType: "json",
                        success: function (ans) {
                            if (ans.status == 'ok') {
                                jQuery('#WorkCreateDialog').find('.help1').hide();
                                jQuery('#WorkCreateDialog').find('.help2').html("Поставлена задача <span style=\"font-size:25px;\">№ " + ans.tid + "</span>.");
                                jQuery('#WorkCreateDialog').find('.help2').show();
                                jQuery('#WorkCreateDialog').find('#createWork').hide();
                                jQuery('#WorkCreateDialog').find('#workDiaClose').html("Закрыть");
                                jQuery('#WorkCreateDialog').find('.hidableForm').hide();
                                if (WCD.sender.afterTC) {
                                    if (window.location.pathname == '/tasks/') {
                                        jQuery('#WorkCreateDialog').modal('hide');
                                        api.tasks.card.show(ans.tid);
                                    } else {
                                        window.location = '/tasks/#tc_' + ans.tid;
                                    }
                                }
                                FM.clear(0);
                            } else {
                                error = '<span class="red">' + ans.message + '</span>';
                                bootbox.alert(error);
                            }
                            WCD.sender.onAir = false;
                            jQuery('#WorkCreatetDialogLoader').hide();
                            jQuery('#WorkCreatetDialogLoaderNF').hide();
                            jQuery('#WCDLNFSB').removeAttr('disabled');
                        },
                        error: function (jqXHR, textStatus, errorThrown) {
                            error = '<span class="red">Произошла непредвиденная ошибка. Не создать задачу. Попробуйте обновить страницу...</span>';
                            bootbox.alert(error);
                            WCD.sender.onAir = false;
                            jQuery('#WorkCreatetDialogLoader').hide();
                            jQuery('#WorkCreatetDialogLoaderNF').hide();
                            jQuery('#WCDLNFSB').removeAttr('disabled');
                        }
                    });
                } catch (error) {
                    bootbox.alert("Произошла ошибка");
                    WCD.sender.onAir = false;
                    jQuery('#WorkCreateDialogLoader').hide();
                    jQuery('#WorkCreatetDialogLoaderNF').hide();
                    jQuery('#WCDLNFSB').removeAttr('disabled');
                }
            }
        }
    }
};
jQuery(document).ready(function () {
    jQuery('#WorkCreateDialog').find('.form-control').change(function () {
        jQuery(this).closest('.form-group').removeClass('has-error');
    });
    jQuery('#exeTimeFrom').click(function () {
        jQuery(this).closest('.form-group').removeClass('has-error');
    });
    jQuery('#exeTimeTo').click(function () {
        jQuery(this).closest('.form-group').removeClass('has-error');
    });
    jQuery('#WCD_name_noFrame').change(function () {
        jQuery(this).closest('.form-group').removeClass('has-error');
    });
    jQuery('#WCD_about_noFrame').change(function () {
        jQuery(this).closest('.form-group').removeClass('has-error');
    });
});
