UCOC = new function (){
    this.type = '';
}

UCOC.init = function(type){
    
}

UCOC.getData = function(){
    var data = {};
    var manager;
    if(jQuery('#managerAssignCl').length == 0){
        manager = '';
    }else{
        manager = jQuery('#managerAssignCl').val();
    }
    if(manager.trim() != ''){
        data.manager = manager;
    }
    return data;
}
