api.sizer = {
    change : function (el) {
        var pageSize = $(el).find('option:selected').attr("value");
        var setId = $(el).attr('getId');
        var pageSizeVar = $(el).attr('pageSizeVar');
        if ($.isNumeric(pageSize)){
            $.cookie(pageSizeVar, pageSize, {path: '/'});
            var dataF = jQuery('.filters').find('.form-control').serialize();
            dataF += '&'+pageSizeVar+'=' + pageSize;
            //необходимо для сегментов адвордс
            var CurrentUrl = $("#" + setId).children(".keys").attr("title");
            if (CurrentUrl) {
                $.fn.yiiGridView.update(setId, {url: CurrentUrl, data: dataF});
            } else {
                $.fn.yiiGridView.update(setId, {data: dataF});
            }

        } else {
            console.error('Size is not a digit');
        }
    }
};