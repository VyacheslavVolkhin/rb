FM = {
    baseUrl: '/tasks/attachments/',
    getUrl: function (postfix) {
        return FM.baseUrl + postfix;
    },
    current: false,
    loadedByWorks: {},
    addLoadedByWorks: function (id) {
        wid = FM.getCurrentWorkId();
        if (!FM.loadedByWorks[wid]) {
            FM.loadedByWorks[wid] = [];
        }
        FM.loadedByWorks[wid].push(id);
    },
    getLoadedByWorks: function (wid) {
        if (!FM.loadedByWorks[wid]) {
            return [];
        }
        return FM.loadedByWorks[wid];
    },
    getCurrentWorkId: function () {
        wid = jQuery(FM.current).attr('wid');
        return wid ? wid : 0;
    },
    clear: function (wid) {
        FM.loadedByWorks[wid] = [];
        jQuery('.FileManager[data-wid="' + wid + '"]').find('.fileRow').remove();
        jQuery('.FileManager[data-wid="' + wid + '"]').find('.noFilesHint').show();
    },
    addFile: function (el) {
        FM.current = jQuery(el).closest('.FileManager');
        FM.current.find('.fmUpload').trigger('click');
        return false;
    },
    init: function () {
    },
    delFile: function (elem) {
        var fmcurrent = jQuery(elem).closest('.FileManager');
        var list = jQuery(elem).closest('.aFileList');
        var row = jQuery(elem).closest('.fileRow');
        var aid = row.attr('aid');
        jQuery.ajax({
            url: FM.getUrl("delete/"),
            data: {
                aid: aid
            },
            type: 'POST',
            dataType: "json",
            success: function (ans) {
                //
            },
            error: function (jqXHR, textStatus, errorThrown) {
                console.log(errorThrown);
            }
        });
        row.remove();
        if ($('.aFileList .fileRow', fmcurrent).length == 0) {
            $(".aFileList-table").hide();
            var fm = $(list).closest(".FileManager");
            $(".noFilesHint", fm).show();
            list.prev('.noFilesHint').show();
        }
    },
    loader: {
        onAir: false,
        setProgress: function (el, current, total) {
            if (!total) {
                current = total = 0;
                var procent = 0;
            } else {
                var procent = current * 100 / total;
            }
            procent = procent.toFixed(2);
            jQuery(el).find('.progress-bar').attr('aria-valuenow', procent).attr('style', "width:" + procent + "%");
            jQuery(el).find('.complition').html(procent);
        },
        getErrorHtml: function (raw) {
            return '<span class="error red">' + raw + '</span>';
        },
        fileupload: function (row, file) {
            $(".aFileList-table").show();
            var progressEl = jQuery(row).find('.uploadProgress');
            var xhr = new XMLHttpRequest();
            // зануляем прогресс
            FM.loader.setProgress(progressEl);
            // обработчик для закачки
            xhr.upload.onprogress = function (event) {
                FM.loader.setProgress(progressEl, event.loaded, event.total);
            }
            // обработчики успеха и ошибки
            // если status == 200, то это успех, иначе ошибка
            xhr.onload = xhr.onerror = function () {
                if (this.status == 200) {
                    try {
                        var ans = jQuery.parseJSON(this.response);
                        if (ans.status == 'ok') {
                            message = jQuery(progressEl).find('.fnNameProgress').text();
                            message = '<a href="' + FM.getUrl("getFile/path/") + ans.path + '/">' + message + '</a>'
                            jQuery(progressEl).closest('.fileRow').attr('aid', ans.aid);
                            jQuery(progressEl).closest('.fileRow').find('.fnDate').text(ans.date);
                            jQuery(progressEl).closest('.fileRow').find('.fnUser').text(ans.user);
                            if (ans.html) {
                                jQuery(progressEl).closest('.fileRow').html($(ans.html).html());
                            }
                            FM.addLoadedByWorks(ans.aid);
                        } else {
                            if (ans.status == 'error') {
                                message = FM.loader.getErrorHtml(ans.message);
                            } else {
                                message = FM.loader.getErrorHtml("Не удалось загрузить файл. Произошла непредвиденная ошибка 2");
                            }
                        }
                    } catch (error) {
                        console.log(error);
                        message = FM.loader.getErrorHtml("Не удалось загрузить файл. Произошла непредвиденная ошибка");
                    }
                } else {
                    message = FM.loader.getErrorHtml("Не удалось загрузить файл. Ошибка " + this.status);
                }
                jQuery(progressEl).closest('.fnName').html(message);
            };
            xhr.open("POST", FM.getUrl("uploadFile/?") + jQuery.param($(FM.current).data()), true);
            var formData = new FormData();
            formData.append("file[]", file);
            formData.append("ajax", 1)
            xhr.send(formData);
        }
    },
    getListRow: function () {
        var listrow = jQuery(FM.current).find('.aFileList:last');
        if (listrow.find('div.fileRow').length == 2) {
            listrow.after('<div class="aFileList row"></div>');
            listrow = jQuery(FM.current).find('.aFileList:last');
        }
        return listrow;
    },
    uploadFile: function (index, filedata) {
        var size = filedata.size;
        if ((size / (1024 * 1024)) > 15) {
            row = '<tr><td colspan="4"><div class="alert alert-danger">Нельзя добавить файл более 15мб (' + filedata.name + ' ' + size + ')<button type="button" class="close" data-dismiss="alert" aria-hidden="true" onclick="$(this).closest(\'tr\').remove();return false;">&times;</button></div></td></tr>';
            FM.getListRow().append(row);
            jQuery(FM.current).find('.noFilesHint').hide();
            $(".aFileList-table").show();
            return false;
        }
        console.log(index, filedata);
        var row = jQuery('.fmDefaultFile .fileRow', FM.current).clone();
        jQuery(row).removeAttr('id');
        jQuery(row).find('.fnNameProgress').html(filedata.name);
        if (size < 1024 * 1024) {
            size = number_format(size / 1024, 3, ',') + ' кб.';
        } else {
            size = number_format(size / (1024 * 1024), 3, ',') + ' мб.';
        }
        jQuery(row).find('.fnSize').html(size);
        jQuery(row).show();
        FM.getListRow().append(row);
        FM.loader.fileupload(row, filedata);
        jQuery(FM.current).find('.noFilesHint').hide();
    },
    preview: {
        showError: function (el, message) {
            $(el).html(message);
        },
        types: {
            image: function () {
                $(this).append('<div class="attachment-preview-holder"><img src="/tasks/attachments/preview/aid/' + $(this).attr('aid') + '" /></div>');
                return false;
            },
            html: function () {
                jQuery.ajax({
                    url: FM.getUrl("preview/"),
                    data: {
                        aid: $(this).attr('aid')
                    },
                    type: 'POST',
                    dataType: "json",
                    context: this,
                    beforeSend: function () {
                        $(this).append('<div class="attachment-preview-holder"></div>');
                    },
                    success: function (ans) {
                        if (ans.status == 'error') {
                            return FM.preview.showError(this, 'Ошибка. ' + ans.message);
                        }
                        $('.attachment-preview-holder', this).html(ans.html);
                    },
                    error: function (jqXHR, textStatus, errorThrown) {
                        FM.preview.showError(this, 'Ошибка. Не удалось загрузить превью');
                    }
                });
            }
        }
    }
};

jQuery(document).on('change', '.fmUpload', function () {
    jQuery.each(jQuery(this).get(0).files, FM.uploadFile);
});

jQuery(document).on('click', function (e) {
    if (!e.attachmentPreview) {
        $('.attachment-preview-holder').remove();
    }
});
jQuery(document).on('click', '.attachment-preview-holder', function (e) {
    e.attachmentPreviewRemoved = true;
    $(this).remove();
});
jQuery(document).on('click', '.attachment-preview', function (e) {
    if (!e.attachmentPreviewRemoved) {
        var type = $(this).attr('previewType');
        $('.attachment-preview-holder').remove();
        FM.preview.types[type].call(this);
        e.attachmentPreview = true;
    }
});
