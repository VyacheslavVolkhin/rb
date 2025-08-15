/* 
 * Пузырьковый редактор
 * author Alexander Galaktionov <alkadar.galaktionov@gmail.com>
 */
var isBubbleEditDocumentBinded = false;
(function ($) {
    jQuery.fn.bubbleEdit = function (options) {
        var elements = []
        //Создаем пространство имен методов
        var privateMethods = {
            getUnicBlockId: function (elem) {

            },
            setUpPaletteContent: function (elemPlank) {
                var content = '<ul class="paletteUl" style="min-width:500px;">';
                for (i = 0; i < options.bubblePaletteContent.length; i++) {
                    content += '<li><span class="paletteButton" onclick="jQuery(this).closest(\'.mainBubbleEditHolder\').bubbleEdit(\'addBubble\', jQuery(this).html(), {});">' + options.bubblePaletteContent[i].name + '</span>';
                    if (typeof (options.bubblePaletteContent[i].hint) != 'undefined' && options.bubblePaletteContent[i].hint.trim() != '') {
                        content += '- <span class="paletteHint">' + options.bubblePaletteContent[i].hint + '</span>';
                    }
                    content += '</li>';
                }
                content += "</ul>";
                jQuery(elemPlank).attr('data-content', content);
            },
            makeDefaultControlElements: function (elem) {
                var plank = jQuery.parseHTML('<div></div>');
                plank = jQuery(plank).addClass('blinkPlank').hide().html('|');
                $(elem).append(plank);

                //Часть с палитрой для ввода
                if (options.bubblePalette) {
                    privateMethods.setUpPaletteContent($(elem).find('.blinkPlank'));
                    $(elem).find('.blinkPlank').popover({
                        animation: false,
                        html: true,
                        placement: 'top',
                    });
                    $(elem).parent().find
                }
            },
            setUpEventLiseners: function (elem) {
                jQuery(elem).click(options.onClick);
                jQuery(elem).click(function (event) {
                    //Превентируем действие
                    event.preventDefault();
                    event.stopPropagation();
                    jQuery('.blinkPlank').hide();
                    jQuery('.blinkPlank').closest('.mainBubbleEditHolder').attr('focused', 0);
                    jQuery('.blinkPlank').popover('hide');
                    jQuery(this).attr('focused', 1).find('.blinkPlank').show();
                    jQuery(this).find('.blinkPlank').popover('show');
                });
                //Если уже инициализировали плагин 1 раз весить лисенер не нужно много раз
                if (jQuery('.blinkPlank').length == 1 && !isBubbleEditDocumentBinded) {
                    isBubbleEditDocumentBinded = true;
                    if (!options.fixedBlur) {
                        jQuery(document).click(function (event) {
                            var focusedElem = jQuery.getActiveBubbleEdit();
                            jQuery(focusedElem).bubbleEdit('trigger', 'change');
                            jQuery('.blinkPlank').hide().closest('.mainBubbleEditHolder').attr('focused', 0);
                            jQuery('.blinkPlank').popover('hide');
                        });
                    } else {
                        jQuery(elem).trigger('click');
                    }
                    //Подключаем управление клавиотурой
                    if (options.keyboardControl) {

                        jQuery(document).bind("keypress", function (event) {
                            var activeBubble = jQuery.getActiveBubbleEditWithKeyboardInput();
                            if (activeBubble.length > 0) {
                                //console.log(event);
                                switch (event.keyCode) {
                                    case 37:
                                        event.preventDefault();
                                        event.stopPropagation();
                                        var prevElem = jQuery(activeBubble).find('.blinkPlank').prev('.bubble,.bubbleText');
                                        if (prevElem.length > 0) {
                                            jQuery(activeBubble).find('.blinkPlank').popover('hide');
                                            jQuery(activeBubble).find('.blinkPlank').insertBefore(prevElem);
                                            jQuery(activeBubble).find('.blinkPlank').popover('show');
                                        }
                                        break;
                                    case 39:
                                        event.preventDefault();
                                        event.stopPropagation();
                                        var nextElem = jQuery(activeBubble).find('.blinkPlank').next().next('.bubble,.bubbleText');
                                        if (nextElem.length > 0) {
                                            jQuery(activeBubble).find('.blinkPlank').popover('hide');
                                            jQuery(activeBubble).find('.blinkPlank').insertAfter(nextElem);
                                            jQuery(activeBubble).find('.blinkPlank').popover('show');
                                        }
                                        break;
                                    case 8:
                                        event.preventDefault();
                                        event.stopPropagation();
                                        var prevElem = jQuery(activeBubble).find('.blinkPlank').prev('.bubble,.bubbleText');
                                        if (prevElem.length > 0) {
                                            jQuery(activeBubble).find('.blinkPlank').popover('hide');
                                            prevElem.remove();
                                            jQuery(activeBubble).find('.blinkPlank').popover('show');
                                        }
                                        break;
                                    /*case 46:
                                        event.preventDefault();
                                        event.stopPropagation();
                                        //Проверка гарантирует что это хром
                                        //В движке "." определяется как символ n46 в других браузерах это delete
                                        if (!!window.chrome && !!window.chrome.webstore) {
                                            jQuery(activeBubble).find('.blinkPlank').popover('hide');
                                            publicMethods.addTextBubble('.');
                                            jQuery(activeBubble).find('.blinkPlank').popover('show');
                                        } else {
                                            var nextElem = jQuery(activeBubble).find('.blinkPlank').next().next('.bubble,.bubbleText');
                                            if (nextElem.length > 0) {
                                                nextElem.remove();
                                            }
                                            break;
                                        }*/
                                    case 9, 13:
                                        event.preventDefault();
                                        event.stopPropagation();
                                        var activeEdit = jQuery.getActiveBubbleEditWithKeyboardInput();
                                        activeEdit.next('.mainBubbleEditHolder').trigger('click');
                                        break;
                                    default:
                                        if (String.fromCharCode(event.charCode) != "" && event.type == 'keypress') {
                                            event.preventDefault();
                                            event.stopPropagation();
                                            jQuery(activeBubble).find('.blinkPlank').popover('hide');
                                            publicMethods.addTextBubble(String.fromCharCode(event.charCode));
                                            jQuery(activeBubble).find('.blinkPlank').popover('show');
                                        }
                                        break;
                                }
                            }
                        });
                        jQuery(document).bind("keydown", function (event) {
                            var activeBubble = jQuery.getActiveBubbleEditWithKeyboardInput();
                            if (activeBubble.length > 0) {
                                switch (event.keyCode) {
                                    case 37:
                                        event.preventDefault();
                                        event.stopPropagation();
                                        var prevElem = jQuery(activeBubble).find('.blinkPlank').prev('.bubble,.bubbleText');
                                        if (prevElem.length > 0) {
                                            jQuery(activeBubble).find('.blinkPlank').popover('hide');
                                            jQuery(activeBubble).find('.blinkPlank').insertBefore(prevElem);
                                            jQuery(activeBubble).find('.blinkPlank').popover('show');
                                        }
                                        break;
                                    case 39:
                                        event.preventDefault();
                                        event.stopPropagation();
                                        var nextElem = jQuery(activeBubble).find('.blinkPlank').next().next('.bubble,.bubbleText');
                                        if (nextElem.length > 0) {
                                            jQuery(activeBubble).find('.blinkPlank').popover('hide');
                                            jQuery(activeBubble).find('.blinkPlank').insertAfter(nextElem);
                                            jQuery(activeBubble).find('.blinkPlank').popover('show');
                                        }
                                        break;
                                    case 8:
                                        event.preventDefault();
                                        event.stopPropagation();
                                        var prevElem = jQuery(activeBubble).find('.blinkPlank').prev('.bubble,.bubbleText');
                                        if (prevElem.length > 0) {
                                            jQuery(activeBubble).find('.blinkPlank').popover('hide');
                                            prevElem.remove();
                                            jQuery(activeBubble).find('.blinkPlank').popover('show');
                                        }
                                        break;
                                    /*case 46:
                                        event.preventDefault();
                                        event.stopPropagation();
                                        var nextElem = jQuery(activeBubble).find('.blinkPlank').next().next('.bubble,.bubbleText');
                                        if (nextElem.length > 0) {
                                            nextElem.remove();
                                        }
                                        break;*/
                                    case 9, 13:
                                        event.preventDefault();
                                        event.stopPropagation();
                                        var activeEdit = jQuery.getActiveBubbleEditWithKeyboardInput();
                                        activeEdit.next('.mainBubbleEditHolder').trigger('click');
                                        break;
                                    default:
                                        if (String.fromCharCode(event.charCode) != "" && event.type == 'keypress') {
                                            event.preventDefault();
                                            event.stopPropagation();
                                            jQuery(activeBubble).find('.blinkPlank').popover('hide');
                                            publicMethods.addTextBubble(String.fromCharCode(event.charCode));
                                            jQuery(activeBubble).find('.blinkPlank').popover('show');
                                        }
                                        break;
                                }
                            }
                        });
                    }
                }
                jQuery(elem).sortable({
                    items: "div:not(.blinkPlank,.popover,.popover-content,.popover-title,.arrow)",
                    helper: "clone",
                    forceHelperSize: true,
                    forcePlaceholderSizeType: true,
                    //axis: "x",
                    cursor: 'move',
                    update: function (event, ui) {
                    }
                });
            },
            make: function () { //Метод создающий визуальную часть
                // реализация работы метода с отдельным элементом страницы
                $(this).css({
                    'min-width': options.width,
                    'min-height': options.height
                }).addClass('mainBubbleEditHolder').attr('focused', 0).on('onclick', options.click).on('onchange', options.change);
                //Подключаем управление с клавиотуры
                if (options.keyboardControl) {
                    $(this).attr("keyboard", 1);
                } else {
                    $(this).attr("keyboard", 0);
                }

                privateMethods.makeDefaultControlElements(this);
                privateMethods.setUpEventLiseners(this);
            },
            getLastBubble: function (elem) {
                return jQuery(elem).find('.bubble').last();
            },
            getLastBubbleContent: function () {
                return privateMethods.getLastBubble(this).find('.bubbleContainer').html();
            },
            getBubbles: function (elems) {
                elements = [];
                jQuery(elems).find('.bubbleContainer').each(function () {
                    if (val = jQuery(this).attr('value')) {
                        elements.push(val);
                    } else {
                        elements.push(jQuery(this).html());
                    }
                });
                return elements;
            },
            callMethod: function () {
                if (publicMethods[method]) {
                    return publicMethods[ method ].apply(this, args);
                } else if (typeof (publicMethods[method]) == "undefined") {
                    //Если нет такого метогда, то модифицируем опции
                    if (options[method]) {
                        options[method] = args[0];
                    }
                } else {
                    $.error('Метод с именем ' + method + ' не существует для jQuery.bubbleEdit');
                }
            }
        }

        var assistFunctions = {
            replacer: function () {
                var input = jQuery.parseHTML('<input />');
                input = jQuery(input).attr("type", "text").val(jQuery(this).html()).addClass('bubbleInput');
                jQuery(this).replaceWith(input)
                jQuery(input).focus();
                jQuery(input).focusout(assistFunctions.backReplacer);
            },
            backReplacer: function () {
                var content = jQuery(this).val().replace(',', '.');
                if (content.trim() == '' || (isNaN(content) && isNaN(parseFloat(content)))) {
                    jQuery(this).closest('.bubble').remove();
                } else {
                    content = parseFloat(content);
                    var container = jQuery.parseHTML("<span></span>");
                    container = jQuery(container).addClass('bubbleContainer').html(content);
                    jQuery(this).replaceWith(container);
                    if (!isNaN(content)) {
                        jQuery(container).addClass('editableBubble').click(assistFunctions.replacer);
                    }
                }
            },
            addAttrs: function (container, attrs) {
                //Если передали атрибуты, то нужно вставить их в контейнер
                if (attrs instanceof Object) {
                    for (var i in attrs)
                        if (attrs.hasOwnProperty(i)) {
                            container.attr(i, attrs[i]);
                        }
                }
                return container;
            }
        }

        var publicMethods = {
            change: function () {

            },
            click: function () {

            },
            trigger: function (event) {
                jQuery(this).trigger('on' + event);
            },
            getContentAsText: function () {
                var result = "";
                jQuery(this).children().each(function () {
                    if (jQuery(this).hasClass('bubbleText')) {
                        cont = jQuery(this).html();
                        if (cont == '&nbsp;') {
                            cont = ' ';
                        }
                        if (cont == '&amp;') {
                            cont = '&';
                        }
                        result += cont;
                    }
                    if (jQuery(this).hasClass('bubble') && jQuery(this).find('.bubbleContainer').length > 0) {
                        result += "{" + jQuery(this).find('.bubbleContainer').html() + "}";
                    }
                });
                return result.trim();
            },
            editLastBubble: function (content, attrs) {
                var bubble = privateMethods.getLastBubble(this);
                container = jQuery(bubble).find('.bubbleContainer').html(content);
                container = assistFunctions.addAttrs(container, attrs);
            },
            addBubble: function (content, attrs) {
                var bubble = jQuery.parseHTML("<div></div>");
                bubble = jQuery(bubble).addClass('bubble');
                var container = jQuery.parseHTML("<span></span>");
                container = jQuery(container).addClass('bubbleContainer').html(content);
                container = assistFunctions.addAttrs(container, attrs);
                var delButton = jQuery.parseHTML("<span></span>");
                delButton = jQuery(delButton).addClass('delBubble').addClass('glyphicon').addClass('glyphicon-remove');
                bubble = jQuery(bubble).append(container).append(delButton);
                jQuery(this).find('.blinkPlank').before(bubble);

                //Если в ечейке число, то нужно навернуть иветн лисенер для редактирования
                if (!isNaN(content)) {
                    jQuery(container).addClass('editableBubble').click(assistFunctions.replacer);
                }
                bubble = jQuery(bubble).find('.delBubble').click(function () {
                    jQuery(this).closest('.bubble').remove();
                });
            },
            restoreFromText: function (text) {
                var i;
                var bubbleInput = false;
                var bubbleLoad = "";
                for (i = 0; i < text.length; i++) {
                    //Начинается пузырек
                    if (text[i] == '{') {
                        var bubbleLoad = "";
                        bubbleInput = true;
                    }
                    //Пузырек кончился
                    if (text[i] == '}') {
                        bubbleInput = false;
                        jQuery(this).bubbleEdit('addBubble', bubbleLoad);
                    }
                    //Просто текст
                    if (text[i] != '{' && text[i] != '}') {
                        if (!bubbleInput) {
                            jQuery(this).bubbleEdit('addTextBubble', text[i], this);
                        } else {
                            bubbleLoad += text[i];
                        }
                    }
                }
            },
            addTextBubble: function (content, input) {
                if (typeof (input) != 'undefined') {
                    activeEdit = input;
                } else {
                    var activeEdit = jQuery.getActiveBubbleEditWithKeyboardInput();
                }

                var bubble = jQuery.parseHTML("<div></div>");
                bubble = jQuery(bubble).addClass('bubbleText');
                if (content == ' ') {
                    content = "&nbsp;";
                }
                if (content == '&') {
                    content = "&amp;";
                }
                bubble = jQuery(bubble).append(content);

                jQuery(activeEdit).find('.blinkPlank').before(bubble);

            }
        }
        //Если передали объкт то делаем инициализацию
        if (typeof (options) === 'object') {
            // соответствующие значения по умолчанию
            options = $.extend({
                width: 100,
                height: 32,
                fixedBlur: false,
                bubbleColor: 'default',
                editableBubbles: true,
                bubblePalette: false,
                bubblePaletteContent: [],
                keyboardControl: false,
                click: function () {},
                change: function () {},
            }, options);
            //Отдаем назад элементы уже обработанные визуальной частью
            return this.each(privateMethods.make);
        } else {

            var method = options;
            var args = Array.prototype.slice.call(arguments, 1);
            if (method == 'elements') {
                return privateMethods.getBubbles(this);
            }
            if (method == 'getLastBubbleContent') {
                return privateMethods.getLastBubbleContent.apply(this, args);
            }
            if (method == 'getContentAsText') {
                return publicMethods.getContentAsText.apply(this);
            }
            //Предпологаем что нужно вызвать метод
            return this.each(privateMethods.callMethod);

        }
    };
    jQuery.getActiveBubbleEdit = function () {
        return jQuery('.mainBubbleEditHolder[focused="1"]');
    };
    jQuery.getActiveBubbleEditWithKeyboardInput = function () {
        var abubbleEdit = jQuery('.mainBubbleEditHolder[focused="1"]');
        if (abubbleEdit.attr('keyboard')) {
            return abubbleEdit;
        }
        return [];
    };
})(jQuery);