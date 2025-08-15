/* 
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 * 
 * {
 * url:'',
 * callErrors:{call:"Ошбика",send:"Ошибка отправки",ans: "Не верный ответ"},
 * processResult:function(ans){},
 * setError:function(text,type){},
 * validate: function(){},
 * beforeCall: function(){},
 * afterCall: function(){},
 * }
 */




AJAX_CALL = {
    debug: false,
    callUnits: {},
    constructCallUnit: function (key, params) {
        return {
            //Ключ сетится автоматом
            key: key,
            //Это блок повторов
            onAir: false,
            //Урл запроса, сетистя из params.url
            url: params.url,
            alternatives: undefined,
            data: {},
            //Тексты ошибок, по умолчанию вот эти
            callErrors: (typeof (params.callErrors) != 'object') ? {
                call: "Произошла непредвиденная ошибка, обновите страницу...",
                send: "Не корректный ответ, обновите страницу...",
                ans: "Ошибка выполнения...",
            } : params.callErrors,
            processResult: (typeof (params.processResult) != 'function') ? function (ans, data) {
                return ans;
            } : params.processResult,
            setError: (typeof (params.setError) != 'function') ? function (type, text) {
                bootbox.alert((typeof (text) != 'undefined') ? text : this.callErrors[type]);
                this.onAir = false;
            } : params.setError,
            validate: (typeof (params.validate) != 'function') ? function (data) {
                return true;
            } : params.validate,
            beforeCall: (typeof (params.beforeCall) != 'function') ? function (data) {
                return true;
            } : params.beforeCall,
            afterCall: (typeof (params.afterCall) != 'function') ? function (data) {
                return true;
            } : params.afterCall,
            noSpamStop: (isUndefined(params.noSpamStop)) ? false : params.noSpamStop,
            call: function (data, method, alternatives) {
                if (AJAX_CALL.debug) {
                    debugger;
                }
                if (typeof (method) == 'undefined') {
                    method = 'POST';
                }
                if (!this.onAir || this.noSpamStop) {
                    this.data = data;
                    this.alternatives = alternatives;
                    if (isUndefined(this.alternatives)) {
                        this.alternatives = {};
                    }
                    if (isUndefined(this.alternatives.validate)) {
                        if (!this.validate(this.data)) {
                            return false;
                        }
                    } else {
                        if (!this.alternatives.validate(this.data)) {
                            return false;
                        }
                    }
                    this.onAir = true;
                    if (isUndefined(this.alternatives.beforeCall)) {
                        this.beforeCall(this.data);
                    } else {
                        this.alternatives.beforeCall(this.data);
                    }
                    try {
                        var callUrl = this.url;
                        if (method == 'GET') {
                            callUrl = AJAX_CALL.extended.extendGetParams(callUrl, data);
                            data = {};
                        }
                        jQuery.ajax({
                            key: this.key,
                            url: callUrl,
                            data: data,
                            type: method,
                            dataType: "json",
                            success: function (ans) {
                                if (AJAX_CALL.debug) {
                                    debugger;
                                }
                                if (ans.status == 'ok') {
                                    if (isUndefined(AJAX_CALL.callUnits[this.key].alternatives.processResult)) {
                                        AJAX_CALL.callUnits[this.key].processResult(ans, AJAX_CALL.callUnits[this.key].data);
                                    } else {
                                        AJAX_CALL.callUnits[this.key].alternatives.processResult(ans, AJAX_CALL.callUnits[this.key].data);
                                    }
                                } else {
                                    if (isUndefined(AJAX_CALL.callUnits[this.key].alternatives.setError)) {
                                        AJAX_CALL.callUnits[this.key].setError('ans', ans.message);
                                    } else {
                                        AJAX_CALL.callUnits[this.key].alternatives.setError('ans', ans.message);
                                    }
                                }
                                AJAX_CALL.callUnits[this.key].onAir = false;
                                if (isUndefined(AJAX_CALL.callUnits[this.key].alternatives.afterCall)) {
                                    AJAX_CALL.callUnits[this.key].afterCall(AJAX_CALL.callUnits[this.key].data);
                                } else {
                                    AJAX_CALL.callUnits[this.key].alternatives.afterCall(AJAX_CALL.callUnits[this.key].data);
                                }
                            },
                            error: function (jqXHR, textStatus, errorThrown) {
                                if (isUndefined(AJAX_CALL.callUnits[this.key].alternatives.setError)) {
                                    AJAX_CALL.callUnits[this.key].setError('send');
                                } else {
                                    AJAX_CALL.callUnits[this.key].alternatives.setError('send');
                                }
                                if (isUndefined(AJAX_CALL.callUnits[this.key].alternatives.afterCall)) {
                                    AJAX_CALL.callUnits[this.key].afterCall(AJAX_CALL.callUnits[this.key].data);
                                } else {
                                    AJAX_CALL.callUnits[this.key].alternatives.afterCall(AJAX_CALL.callUnits[this.key].data);
                                }
                            }
                        });
                    } catch (error) {
                        if (isUndefined(this.alternatives.setError)) {
                            this.setError('call');
                        } else {
                            this.alternatives.setError('call');
                        }
                        if (isUndefined(this.alternatives.afterCall)) {
                            this.afterCall(this.data);
                        } else {
                            this.alternatives.afterCall(this.data);
                        }
                        this.onAir = false;
                    }
                } else {
                    this.setError('call', 'Дождитесь окончания операции...');
                }
            },
        };
    },
    init: function (key, params) {
        AJAX_CALL.callUnits[key] = AJAX_CALL.constructCallUnit(key, params);
        return AJAX_CALL.getUnit(key);
    },
    getUnit: function (key) {
        return AJAX_CALL.callUnits[key];
    },
    call: function (key, data) {
        AJAX_CALL.getUnit(key).call(data);
    },
    extended: {
        extendGetParams: function (url, params) {
            for (var name in params) {
                if (isType(params[name], 'object')) {
                    url = url + name + '/' + JSON.stringify(params[name]) + '/';
                } else {
                    url = url + name + '/' + params[name] + '/';
                }
            }
            return url;
        },
    }
}
