UCOAC = new function (){
    this.type = '';
}

UCOAC.init = function(type){

}

jQuery('.chosen-select').hide();
//$(".chosen-select").val('').trigger("chosen:updated");

UCOAC.getData = function(){
    return jQuery('.clientEmploeeControlAccessClient:checked').attr('value');
}

UCOAC.getDataList = function(){
    let uids = [];
    jQuery('.clientEmploeeControlAccessClientList:checked').each(function(){
        uids.push(jQuery(this).attr('value'));
    })
    return uids;
}

jQuery(document).on("click",".clientEmploeeControlAccessClient",function(){
   let type =  jQuery('.clientEmploeeControlAccessClient:checked').attr('value');
   if(type == "current"){
       jQuery('.clientECAList').show();
        /*   $(".chosen-select").chosen({
               width: "95%",
               no_results_text: "Oops, nothing found!"
           })*/
   }else{
       //$(".chosen-select").val('').trigger("chosen:updated");

       jQuery('.clientECAList').hide();

   }
})