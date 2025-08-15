var CLSD = {}

CLSD.tmpCounter = 0;

CLSD.initial;

CLSD.buttomModal = '';

CLSD.clientContainer = '';

CLSD.typeIndicator = 'emploee';

CLSD.beforeOpen = function (sellectedIds) {
    CLSD.initial = sellectedIds;
    jQuery('.clSell').removeAttr('checked');
    jQuery(CLSD.initial).each(function(){
        jQuery('#sellCl_'+this.id).trigger('click');
    });
}

CLSD.open = function (sellectedIds, buttomModal, clientContainer) {
    CLSD.beforeOpen(sellectedIds);
    CLSD.buttomModal = buttomModal;
    CLSD.clientContainer = jQuery('#' + clientContainer);
    jQuery('#' + buttomModal).modal('hide');
    setTimeout(function(){
        jQuery('#ClientSelectDialog').modal('show');
    },400);
}

CLSD.close = function (){
    jQuery('#ClientSelectDialog').modal('hide');
    setTimeout(function(){
        jQuery('#' + CLSD.buttomModal).modal('show');
    },400);
}
CLSD.checknode = function() {
    var node = false;
    var nodeerror = false;
    jQuery('.clSell:checked').each(function(){
        var clnode = jQuery(this).attr('node');
        if(node && clnode!=node) {
            nodeerror = true;
            return false;
        }
        node = clnode;
    });
    if(nodeerror) {
        jQuery('#nodeerror').show();
        return false;
    }
    jQuery('#nodeerror').hide();
    return true;
}

CLSD.renderOutput = function(){
    
    //Сначала проверяем, что выбраны клиенты с одной ноды!
    if(!CLSD.checknode()){
        return false;
    }
    
    htmlTable = jQuery('#templateTable').clone();
    jQuery('.clSell:checked').each(function(){
        var login = jQuery(this).attr('login');
        var id = jQuery(this).attr('value');
        htmlRow = jQuery('#templateTr').clone();
        jQuery(htmlRow).find('td').first().html(login);
        jQuery(htmlRow).find('.clientControlAccess').val(0);
        CLSD.tmpCounter++;
        htmlid = 'clientControlAccessID'+CLSD.tmpCounter;
        htmlRow.find('.clientControlAccess').next().attr('for', htmlid);
        htmlRow.find('.clientControlAccess').attr('id', htmlid);
        var On = 0;
        jQuery(CLSD.initial).each(function(){
            if(this.id == id && this.access == 1){
                On = 1;
            }
        });
        jQuery(htmlRow).find('.clientControlAccess').attr('name',"CLIENTS["+id+"][control]");
        if(On){
            jQuery(htmlRow).find('.clientControlAccess').prop('checked',true);
            jQuery(htmlRow).find('.accesson').addClass('hilightedAccess');
            jQuery(htmlRow).find('.accessoff').removeClass('hilightedAccess');
        }
        jQuery(htmlRow).find('.clientControlAccess').attr('clid',id);
        jQuery(htmlRow).find('.clientControlAccess').addClass('clientControlAccessSave');
        jQuery(htmlRow).find('.clientControlAccessSave').removeClass('clientControlAccess');
        
        jQuery(htmlRow).find('.clientSetup').attr('clid',id);
        jQuery(htmlRow).find('.clientSetup').attr('name',"CLIENTS["+id+"][id]");
        jQuery(htmlRow).find('.clientSetup').attr('value',id);
        jQuery(htmlRow).find('.clientSetup').addClass('clientSetupSave');
        jQuery(htmlRow).find('.clientSetupSave').removeClass('clientSetup');
        
        jQuery(htmlRow).removeAttr('id');
        jQuery(htmlTable).find('tbody').append(htmlRow);
    });
    jQuery(htmlTable).removeAttr('id');
    jQuery(CLSD.clientContainer).html(htmlTable);
    
    jQuery(".clientControlAccessSave").unbind('change');
    jQuery(".clientControlAccessSave").bind('change', function (event) {
        if(jQuery(this).prop('checked')){
            jQuery(this).parent().parent().parent().find('.accesson').addClass('hilightedAccess');
            jQuery(this).parent().parent().parent().find('.accessoff').removeClass('hilightedAccess');
        }else{
            jQuery(this).parent().parent().parent().find('.accessoff').addClass('hilightedAccess');
            jQuery(this).parent().parent().parent().find('.accesson').removeClass('hilightedAccess');
        }
    });
     
    CLSD.close();
};

CLSD.filter = function () {
    jQuery('.filtered').each(function () {
        show = true;
        elem = jQuery(this);
        other = false;
        jQuery('.filter').each(function () {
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
                    var fval = jQuery(this).val();
                    if (fval.trim() != '' && show) {
                        if (field.toLowerCase().indexOf(fval.toLowerCase()) + 1) {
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

MSD = {
    uid : false,
    mid : false,
    element: false,
    open : function(uid,el,mid) {
        MSD.uid = uid;
        MSD.element = el;
        if(!mid){
            mid='';
        }
        MSD.mid = mid;
        
        jQuery('#ManagerSelectDialog input.clSell[value="'+mid+'"]').attr('checked','checked');
        jQuery('#ManagerSelectDialog').modal('show');
    },
    close : function() {
        jQuery('#ManagerSelectDialog').modal('hide');
    },
    setManager : function() {
        mid = jQuery('#ManagerSelectDialog input.clSell:checked').val();
        jQuery.ajax({
            url: "/user_administration/userManage/managerApply/",
            method: "POST",
            data: {
                uid: MSD.uid,
                mid: mid
            },
            dataType: "json",
            success: function (ans) {
                if(ans.status == 'ok') {
                    if(ans.html) {
                        jQuery(MSD.element).parent().html(ans.html);
                        MSD.close();
                    }
                }
                if(ans.status == 'error' && ans.message) {
                    bootbox.alert(ans.message);
                }
            },
            error: function (jqXHR, textStatus, errorThrown) {
                bootbox.alert("Произошла непредвиденная ошибка. Попробуйте обновить страницу...");
            }
        });
    }
}

jQuery(document).ready(function () {
    jQuery('input.filter').keyup(function () {
        CLSD.filter();
    });
    jQuery('select.filter').change(function () {
        CLSD.filter();
    });
    jQuery('.clSell').change(CLSD.checknode);
});