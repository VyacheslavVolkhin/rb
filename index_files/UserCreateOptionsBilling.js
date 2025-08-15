UCOB = new function (){
    this.type = '';
}

UCOB.init = function(type){

}

UCOB.getData = function(){
    return jQuery('.clientEmploeeControlBilling:checked').attr('value');
}