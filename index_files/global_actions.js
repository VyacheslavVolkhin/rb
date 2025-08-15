const KEY_CODE_NUMBER_0 = 48;
const KEY_CODE_NUMBER_9 = 57;
const KEY_CODE_NUM_NUMBER_0 = 96;
const KEY_CODE_NUM_NUMBER_9 = 105;
const KEY_CODE_ENTER = 13;
const KEY_CODE_DELETE = 46;
const KEY_CODE_PLUS = 43;
const KEY_CODE_NUM_PLUS = 107;
const KEY_CODE_MINUS = 189;
const KEY_CODE_NUM_MINUS = 109;
const KEY_CODE_TAB = 9;
const KEY_CODE_BACKSPACE = 8;
const KEY_CODE_WAY_BLOCK_LEFT = 37;
const KEY_CODE_WAY_BLOCK_DOUN = 40;
const KEY_CODE_NUM_DOT = 110;
const KEY_CODE_DOT = 190;
const KEY_CODE_CTRL = 17;
const KEY_CODE_CMD = 91;
const KEY_CODE_V = 86;
const KEY_CODE_C = 67;
const KEY_CODE_44 = 44;

var ctrlDown = false;

$(window).keydown(function(e) {
    var keyCode = getKeyCode(e);
    if ([KEY_CODE_CTRL, KEY_CODE_CMD].indexOf(keyCode) !== - 1) ctrlDown = true;
}).keyup(function(e) {
    var keyCode = getKeyCode(e);
    if ([KEY_CODE_CTRL, KEY_CODE_CMD].indexOf(keyCode) !== - 1) ctrlDown = false;
});

jQuery(document).ready(function () {
    jQuery(document).on('change', '.commaCorrect', function () {
        jQuery(this).val(jQuery(this).val().replace(',', '.'));
    });
    jQuery(document).on('focus', '.zeroCorrect', function () {
        var value = jQuery(this).val();
        if (!isNaN(value) && value == 0) {
            jQuery(this).val('');
        }
    });
    jQuery(document).on('blur', '.zeroCorrect', function () {
        var value = jQuery(this).val();
        if (isNaN(value) || value == '') {
            jQuery(this).val('0');
        }
    });
    $('.int-from-to').on('input', function () {
        var val = parseInt($(this).val());
        var min = $(this).attr('min');
        var max = $(this).attr('max');
        if (!isNaN(val)) {
            if (val < min) {
                val = min;
            }
            if (val > max) {
                val = max;
            }
        } else {
            val = min;
        }
        $(this).val(val);
    });
    $('.float-from-to').on('input', function () {
        var val = parseFloat($(this).val());
        var min = $(this).attr('min');
        var max = $(this).attr('max');
        if (!isNaN(val)) {
            if (val < min) {
                val = min;
            }
            if (val > max) {
                val = max;
            }
        } else {
            val = min;
        }
        $(this).val(val);
    });
    jQuery(document).on('change', '.floatOnly', function () {
        var value = parseFloat(jQuery(this).val().replace(',', '.'));
        if (isNaN(value)) {
            value = 0;
        }
        jQuery(this).val(value);
    });
    jQuery(document).on('change', '.intOnly', function () {
        var value = parseInt(jQuery(this).val());
        if (!isNaN(value)) {
            jQuery(this).val(value);
        } else {
            jQuery(this).val(0);
        }
    });
    jQuery(document).on('change', '.unsignedIntOnly', function () {
        var value = parseInt(jQuery(this).val());
        if (!isNaN(value)) {
            if (value < 0) {
                value = -value;
            }
            jQuery(this).val(value);
        } else {
            jQuery(this).val(0);
        }
    });
    jQuery(document).on('change', '.unsignedIntOrNothingOnly', function () {
        var value = parseInt(jQuery(this).val());
        if (!isNaN(value)) {
            if (value < 0) {
                value = -value;
            }
            jQuery(this).val(value);
        } else {
            jQuery(this).val('');
        }
    });

    jQuery(document).on('change', '.js-max-hours', function () {
        var value = parseInt(jQuery(this).val());
        if (!isNaN(value)) {
            if (value > 24) {
                value = 24;
            }
            jQuery(this).val(value);
        } else {
            jQuery(this).val(0);
        }
    });
    jQuery(document).on('change', '.js-max-minutes', function () {
        var value = parseInt(jQuery(this).val());
        if (!isNaN(value)) {
            if (value > 60) {
                value = 60;
            }
            jQuery(this).val(value);
        } else {
            jQuery(this).val(0);
        }
    });
    jQuery(document).on('change', '.floatOnly.positiveOnly', function () {
        var value = parseFloat(jQuery(this).val());
        if (!isNaN(value)) {
            if (value < 0) {
                value = -value;
            }
            jQuery(this).val(value);
        } else {
            jQuery(this).val(0);
        }
    });
    jQuery(document).on('keydown', '.inputOnlyNumbers', function (e) {
        var keyCode = getKeyCode(e);
        var minus = jQuery(this).hasClass('rejectMinus');
        //Разрешаем Ctrl+c Ctrl+v
        //#comment8027-310623-u
        if(ctrlDown && [KEY_CODE_C, KEY_CODE_V].indexOf(keyCode) !== - 1) {
            return true;
        }
        if(e.key == '.' || e.key == ',') {
            return true;
        }
        accept = [KEY_CODE_DELETE, KEY_CODE_44,
            KEY_CODE_BACKSPACE, KEY_CODE_TAB, KEY_CODE_CTRL,
            KEY_CODE_CMD];
        if(minus == false) {
            accept.push(KEY_CODE_MINUS)
            accept.push(KEY_CODE_NUM_MINUS)
        }
        if ((
                (keyCode < KEY_CODE_NUMBER_0 || keyCode > KEY_CODE_NUMBER_9) && 
                (keyCode < KEY_CODE_NUM_NUMBER_0 || keyCode > KEY_CODE_NUM_NUMBER_9) && 
                (keyCode < KEY_CODE_WAY_BLOCK_LEFT || keyCode > KEY_CODE_WAY_BLOCK_DOUN)) && 
                accept.indexOf(keyCode) === - 1) {
            return false;
        }
    });
    jQuery(document).on('input', '.inputOnlyNumbers', function (e) {
        if(!jQuery.isNumeric($(this).val())) {
            //удаляем все кроме цифр, первой точки и -
            var preg = $(this).val().replace(',', '.').replace(/[^\-.\d]+/g,"").replace( /^([^\.]*\.)|\./g, '$1' );
            $(this).val(preg);
        }
    });
    jQuery(document).on('keydown', '.phoneNumber', function (e) {
        var keyCode = getKeyCode(e);
        if (!e.ctrlKey && (keyCode < KEY_CODE_NUMBER_0 || keyCode > KEY_CODE_NUMBER_9) &&
            (keyCode < KEY_CODE_NUM_NUMBER_0 || keyCode > KEY_CODE_NUM_NUMBER_9) &&
            [KEY_CODE_DELETE, KEY_CODE_44, KEY_CODE_PLUS, KEY_CODE_NUM_PLUS, KEY_CODE_BACKSPACE, KEY_CODE_TAB].indexOf(keyCode) === -1) {
            return false;
        }
    });

    jQuery(document).on('input', '.phoneNumberNew', function (e) {
        if(!jQuery.isNumeric($(this).val())) {
            //удаляем все кроме цифр и +
            var preg = $(this).val().replace(/[^\+\d]+/g,"");
            $(this).val(preg);
        }
    });
    jQuery(document).on('keyup', '.endingMode', function (key) {

        var value = parseInt(jQuery(this).val());
        //console.log(value);
        var host = jQuery(this).attr('host');
        var e1 = jQuery(this).attr('e1');
        var e2 = jQuery(this).attr('e2');
        var e5 = jQuery(this).attr('e5');
        var mode = e5;
        if (value == 1) {
            mode = e1;
        }
        if (value > 1 && value < 5) {
            mode = e2;
        }
        if (value > 20) {
            var div = value % 10;
            if (div == 1) {
                mode = e1;
            }
            if (div > 1 && div < 5) {
                mode = e2;
            }
        }
        jQuery(this).parent().find('.' + host).html(mode);
    });
    
    jQuery(document).on('change', '.volumeInput', function () {
        var val = $(this).val();
        val = parseFloat(val);
        
        if(isNaN(val) || val <= 0){
            val = 1;
        }
        $(this).val(val);
    });
    
    jQuery(document).on('keyup', '.volumeInput', function (e) {
        var val = $(this).val();
        var dot = val.slice(-1);
        if(dot === '.' || dot === ','){
            dot = '.'
        }else{
            dot = '';
        }

        val = parseFloat(val);
        
        
        if(isNaN(val) || val <= 0){
            val = 1
        }
        $(this).val(val + dot);
    });

    jQuery(document).on('click', '.monitorActionClick', function (key) {
        sendMonitorign(jQuery(this).attr('aType'), 'click', jQuery(this).attr('ident'));
    });

    jQuery(document).on('click', '.text-preview', function () {
        jQuery(this).hide();
        jQuery(this).parent().children('.text-full').show();
    });
    jQuery(document).on('click', '.text-full', function () {
        if (!jQuery(this).hasClass('no-preview')) {
            jQuery(this).hide();
            jQuery(this).parent().children('.text-preview').show();
        }
    });
});

function sendMonitorign(aType, goal, ident) {
    var data = {
        aType: aType,
        goal: goal,
    };
    if (typeof (ident) != 'undefined') {
        data.ident = ident;
    }
    jQuery.ajax({
        url: "/actionCounter/count/",
        data: data,
        type: 'POST',
        dataType: "json",
        success: function (ans) {
            if (ans.status != 'ok') {
                console.log(ans.descr);
            }
        },
        error: function (jqXHR, textStatus, errorThrown) {
            console.log('Произошла непредвиденная ошибка');
        }
    });
}

function setVar(variable, value) {
    var data = {
        var : variable,
        val: value,
    };
    jQuery.ajax({
        url: "/var/set/",
        data: data,
        type: 'POST',
        dataType: "json",
        success: function (ans) {
            if (ans.status != 'ok') {
                console.log(ans.descr);
            }
        },
        error: function (jqXHR, textStatus, errorThrown) {
            console.log('Произошла непредвиденная ошибка');
        }
    });
}

function getKeyCode(e) {
    if (e.keyCode) {
        return e.keyCode;
    } else if (window.event && window.event.keyCode) {
        return window.event.keyCode;
    } else if (e.which) {
        return e.which;
    }
}
$(document).on('hide.bs.collapse', function (e) {
    $.post('/site/toggle', {
        id: e.target.id,
        opened: 0
    });
});
$(document).on('show.bs.collapse', function (e) {
    $.post('/site/toggle', {
        id: e.target.id,
        opened: 1
    });
});
$(document).on('click', '[data-toggle="collapse"]', function (e) {
    e.preventDefault();
});
$(document).on('click', '.nav.nav-tabs .active a', function () {
    return false;
});

function isEmptyObject(obj) {
    for (var i in obj) {
        if (obj.hasOwnProperty(i)) {
            return false;
        }
    }
    return true;
}

function nonAjaxPost(action, method, values) {
    var form = $('<form/>', {
        action: action,
        method: method
    });
    $.each(values, function () {
        form.append($('<input/>', {
            type: 'hidden',
            name: this.name,
            value: this.value
        }));
    });
    form.appendTo('body').submit();
}

jQuery(window).keypress(function (e) {
    code = getKeyCode(e);
    window.inputstring += String.fromCharCode(code);
    if (window.inputstring.slice(-6) == 'source') {
        jQuery('.sourceLink').show();
    }
});

loader = {
    image48: '<img src="/images/img/ajax-loader.gif" class="loaderImg" height="48" >',
    inline: '<img src="/images/img/loader.gif" class="loaderImg" >',
    spinner16: '<img src="/images/img/spinner.gif" class="loaderImg" >',
    line: '<span class="lineLoader"></span>',
};

RbConfig = {//Здесь собираем всякие js-конфиги для различных компонентов, плагинов и т.п.
    ckEditor: function () { //возвращает конфиг визуального редактора
        return {
            extraAllowedContent: 'h1 h2 h3 p blockquote strong em u;' +
                    'div(quote);' +
                    'ul ol li;',
            height: 100,
            toolbarCanCollapse: true,
            shiftEnterMode: CKEDITOR.ENTER_BR,
            enterMode: CKEDITOR.ENTER_P,
            fullPage: false,
            forceEnterMode: false,
            toolbarGroups: [
                {
                    name: 'document',
                    groups: ['mode', 'document', 'doctools']
                },
                {
                    name: 'clipboard',
                    groups: ['clipboard', 'undo']
                },
                {
                    name: 'editing',
                    groups: ['find', 'selection', 'spellchecker', 'editing']
                },
                {
                    name: 'forms',
                    groups: ['forms']
                },
                {
                    name: 'paragraph',
                    groups: ['list', 'indent', 'blocks', 'align', 'bidi', 'paragraph']
                },
                '/',
                {
                    name: 'basicstyles',
                    groups: ['basicstyles', 'cleanup']
                },
                {
                    name: 'links',
                    groups: ['links']
                },
                {
                    name: 'insert',
                    groups: ['insert']
                },
                {
                    name: 'styles',
                    groups: ['styles']
                },
                {
                    name: 'colors',
                    groups: ['colors']
                },
                {
                    name: 'tools',
                    groups: ['tools']
                },
                {
                    name: 'others',
                    groups: ['others']
                },
                {
                    name: 'about',
                    groups: ['about']
                }
            ],
            removeButtons: 'CreateDiv,NewPage,Preview,Print,PasteText,PasteFromWord,Copy,Cut,Undo,' +
                    'Redo,Replace,Find,SelectAll,Scayt,Form,Checkbox,Radio,TextField,Textarea,Select,' +
                    'Button,ImageButton,HiddenField,Strike,Subscript,Superscript,CopyFormatting,RemoveFormat,' +
                    'Save,Templates,Paste,Link,Unlink,Anchor,Image,Flash,HorizontalRule,Table,Smiley,SpecialChar,' +
                    'PageBreak,Iframe,Styles,Format,Maximize,ShowBlocks,About,Language,Font',
            removePlugins: 'youtube,base64image,bootstrapTabs,chart,btbutton,btgrid',
            on: {
                instanceReady: function (ev) {
                    // Output paragraphs as <p>Text</p>.
                    this.dataProcessor.writer.setRules('p', {
                        // Indicates that this tag causes indentation on line breaks inside of it.
                        indent: true,
                        // Inserts a line break before the <p> opening tag.
                        breakBeforeOpen: false,
                        // Inserts a line break after the <p> opening tag.
                        breakAfterOpen: false,
                        // Inserts a line break before the </p> closing tag.
                        breakBeforeClose: false,
                        // Inserts a line break after the </p> closing tag.
                        breakAfterClose: false
                    });
                    // Output paragraphs as ul, li, ol, br.
                    this.dataProcessor.writer.setRules('ul', {
                        indent: false,
                        breakBeforeOpen: false,
                        breakAfterOpen: false,
                        breakBeforeClose: false,
                        breakAfterClose: false
                    });
                    this.dataProcessor.writer.setRules('li', {
                        indent: false,
                        breakBeforeOpen: false,
                        breakAfterOpen: false,
                        breakBeforeClose: false,
                        breakAfterClose: false
                    });
                    this.dataProcessor.writer.setRules('ol', {
                        indent: false,
                        breakBeforeOpen: false,
                        breakAfterOpen: false,
                        breakBeforeClose: false,
                        breakAfterClose: false
                    });

                    this.dataProcessor.writer.setRules('br', {
                        indent: false,
                        breakBeforeOpen: false,
                        breakAfterOpen: false,
                        breakBeforeClose: false,
                        breakAfterClose: false
                    });
                    // The character sequence to be used for line breaks.
                    this.dataProcessor.writer.lineBreakChars = '\n';
                    this.dataProcessor.writer.needsSpace = 0;
                }
            }
        };
    },

    ckEditorModelBase: function () { //возвращает конфиг визуального редактора
        return {
            extraAllowedContent: 'h1 h2 h3 p blockquote strong em u;' +
            'div(quote);' +
            'ul ol li;',
            height: 100,
            toolbarCanCollapse: true,
            shiftEnterMode: CKEDITOR.ENTER_BR,
            enterMode: CKEDITOR.ENTER_P,
            fullPage: false,
            forceEnterMode: false,
            toolbarGroups: [
                {
                    name: 'document',
                    groups: ['mode', 'document', 'doctools']
                },
                {
                    name: 'clipboard',
                    groups: ['clipboard', 'undo']
                },
                {
                    name: 'editing',
                    groups: ['find', 'selection', 'spellchecker', 'editing']
                },
                {
                    name: 'forms',
                    groups: ['forms']
                },
                {
                    name: 'paragraph',
                    groups: ['list', 'indent', 'blocks', 'align', 'bidi', 'paragraph']
                },
                '/',
                {
                    name: 'basicstyles',
                    groups: ['basicstyles', 'cleanup']
                },
                {
                    name: 'links',
                    groups: ['links','Images']
                },
                {
                    name: 'insert',
                    groups: ['insert']
                },
                {
                    name: 'styles',
                    groups: ['styles']
                },
                {
                    name: 'colors',
                    groups: ['colors']
                },
                {
                    name: 'tools',
                    groups: ['tools']
                },
                {
                    name: 'others',
                    groups: ['others']
                },
                {
                    name: 'about',
                    groups: ['about']
                }
            ],
            removeButtons: 'CreateDiv,NewPage,Preview,Print,PasteText,PasteFromWord,Copy,Cut,Undo,' +
            'Redo,Replace,Find,SelectAll,Scayt,Form,Checkbox,Radio,TextField,Textarea,Select,' +
            'Button,HiddenField,Strike,Subscript,Superscript,CopyFormatting,RemoveFormat,' +
            'Save,Templates,Paste,Link,Unlink,Anchor,Flash,HorizontalRule,Table,Smiley,SpecialChar,' +
            'PageBreak,Iframe,Styles,Format,Maximize,ShowBlocks,About,Language,Font',
            removePlugins: 'youtube,bootstrapTabs,chart,btbutton,btgrid',
            on: {
                instanceReady: function (ev) {
                    // Output paragraphs as <p>Text</p>.
                    this.dataProcessor.writer.setRules('p', {
                        // Indicates that this tag causes indentation on line breaks inside of it.
                        indent: true,
                        // Inserts a line break before the <p> opening tag.
                        breakBeforeOpen: false,
                        // Inserts a line break after the <p> opening tag.
                        breakAfterOpen: false,
                        // Inserts a line break before the </p> closing tag.
                        breakBeforeClose: false,
                        // Inserts a line break after the </p> closing tag.
                        breakAfterClose: false
                    });
                    // Output paragraphs as ul, li, ol, br.
                    this.dataProcessor.writer.setRules('ul', {
                        indent: false,
                        breakBeforeOpen: false,
                        breakAfterOpen: false,
                        breakBeforeClose: false,
                        breakAfterClose: false
                    });
                    this.dataProcessor.writer.setRules('li', {
                        indent: false,
                        breakBeforeOpen: false,
                        breakAfterOpen: false,
                        breakBeforeClose: false,
                        breakAfterClose: false
                    });
                    this.dataProcessor.writer.setRules('ol', {
                        indent: false,
                        breakBeforeOpen: false,
                        breakAfterOpen: false,
                        breakBeforeClose: false,
                        breakAfterClose: false
                    });

                    this.dataProcessor.writer.setRules('br', {
                        indent: false,
                        breakBeforeOpen: false,
                        breakAfterOpen: false,
                        breakBeforeClose: false,
                        breakAfterClose: false
                    });
                    // The character sequence to be used for line breaks.
                    this.dataProcessor.writer.lineBreakChars = '\n';
                    this.dataProcessor.writer.needsSpace = 0;
                }
            }
        };
    },


    ckEditorNewComment: function () { //возвращает конфиг визуального редактора
        var config = this.ckEditor();
        config.extraPlugins = 'autogrow,accordionList,collapsibleItem';
        config.height = 60;
        config.autoGrow_minHeight = 60;
        config.autoGrow_maxHeight = 1000;
        config.autoGrow_bottomSpace = 0;
        config.autoGrow_onStartup = false;
        config.removeButtons = 'CreateDiv,NewPage,Preview,Print,PasteText,PasteFromWord,Copy,Cut,Undo,' +
        'Redo,Replace,Find,SelectAll,Scayt,Form,Checkbox,Radio,TextField,Textarea,Select,' +
        'Button,ImageButton,HiddenField,Strike,Subscript,Superscript,CopyFormatting,RemoveFormat,' +
        'Save,Templates,Paste,Link,Unlink,Anchor,Image,Flash,HorizontalRule,Smiley,SpecialChar,' +
        'PageBreak,Iframe,Styles,Maximize,ShowBlocks,About,Language,Font,FontSize';
        config.extraAllowedContent = 'h1 h2 h3 p blockquote strong em u;' +
            'table tbody thead tr th td;' +
            'div(quote);' +
            'ul ol li;';

        return config;
    },


    ckEditorDict: function () { //возвращает конфиг визуального редактора
        var config = this.ckEditorModelBase();
        config.extraPlugins = 'autogrow,accordionList,collapsibleItem';
        config.height = 250;
        config.autoGrow_minHeight = 250;
        config.autoGrow_maxHeight = 500;
        config.autoGrow_bottomSpace = 0;
        config.autoGrow_onStartup = true;
        config.removeButtons = 'CreateDiv,NewPage,Preview,Print,PasteText,PasteFromWord,Copy,Cut,Undo,' +
            'Redo,Replace,Find,SelectAll,Scayt,Form,Checkbox,Radio,TextField,Textarea,Select,' +
            'Button,HiddenField,Strike,Subscript,Superscript,CopyFormatting,RemoveFormat,' +
            'Save,Templates,Paste,Anchor,Image,Flash,HorizontalRule,Smiley,SpecialChar,' +
            'PageBreak,Iframe,Styles,Maximize,ShowBlocks,About,Language,Font,FontSize';
        config.extraAllowedContent = 'h1 h2 h3 p blockquote strong em u img;' +
            'table tbody thead tr th td;' +
            'div(quote);' +
            'ul ol li;';

        return config;
    },

    ckEditorModel: function () { //возвращает конфиг визуального редактора
        var config = this.ckEditorModelBase();
        config.extraPlugins = 'autogrow,accordionList,collapsibleItem';
        config.height = 350;
        config.autoGrow_minHeight = 350;
        config.autoGrow_maxHeight = 1000;
        config.autoGrow_bottomSpace = 0;
        config.autoGrow_onStartup = false;
        config.removeButtons = 'CreateDiv,NewPage,Preview,Print,PasteText,PasteFromWord,Copy,Cut,Undo,' +
            'Redo,Replace,Find,SelectAll,Scayt,Form,Checkbox,Radio,TextField,Textarea,Select,' +
            'Button,HiddenField,Strike,Subscript,Superscript,CopyFormatting,RemoveFormat,' +
            'Save,Templates,Paste,Unlink,Anchor,Flash,HorizontalRule,Smiley,SpecialChar,' +
            'PageBreak,Iframe,Styles,Maximize,ShowBlocks,About,Language,Font,FontSize';
        config.extraAllowedContent = 'h1 h2 h3 p blockquote strong em u img;' +
            'table tbody thead tr th td;' +
            'div(quote);' +
            'ul ol li;';
       return config;
    },





    ckEditorEditComment: function () { //возвращает конфиг визуального редактора
        var config = this.ckEditorNewComment();
        config.autoGrow_minHeight = 100;
        config.autoGrow_onStartup = true;

        return config;
    },
    ckEditorEditAbout: function () { //возвращает конфиг визуального редактора
        var config = this.ckEditor();
        config.extraPlugins = 'autogrow,accordionList,collapsibleItem';
        config.height = 200;
        config.autoGrow_minHeight = 200;
        config.autoGrow_maxHeight = 1000;
        config.autoGrow_bottomSpace = 0;
        config.autoGrow_onStartup = false;

        return config;
    }
};
