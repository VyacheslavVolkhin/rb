UCOA = new function (){
    this.type = '';
}

UCOA.init = function(type){
    
}

UCOA.getData = function(){
    var data = {};
    var manager;
    if(jQuery('#managerAssignAg').length == 0){
        manager = '';
    }else{
        manager = jQuery('#managerAssignAg').val();
    }
    if(manager.trim() != ''){
        data.manager = manager;
    }
    return data;
}