function addAcccountAdvChange() {
    
    $('#addAccDialog .advLogin').hide();
    var adv  =  $('#addAccDialog .selectAdv').val();
    if(adv == "yd" || adv == "ym") {
        //$('#addAccDialog .advLogin').show();
    }
}


function accountsDeleteCert(id,login) {
    $(".delCertLogin").text(login);
    $(".delCert_direct_login").val(login);
    $(".delCert_cert_id").val(id);
    
    $(".deleteInProgres").hide();
    $('#deleteCertDialog').modal('show');
    
}


function accountsDeleteCertConfirm() {
    var id      =   $("input.delCert_cert_id").val();
    var login   =   $("input.delCert_direct_login").val();
    $(".deleteInProgres").show();
    $.ajax({
        url: "/accounts/deleteYD/",
        data: {login:login},
        dataType: "json"
    }).done(function( data ) {
        if(data.status) {
            $('#deleteCertDialog').modal('hide');
            $("tr.account_"+id).remove();
        }
        
        if($("#clientsTable tbody tr").length > 0) {
            
        } else {            
            $("#clientsTable").hide();
        }
        
    });         
}




$(document).ready(function () {
    $('.selectAdv').change(function () {
        $('#addAccDialog .desc').hide();
        value = $(this).val();
        sel = !value ? 'yd' : value;
        $('#addAccDialog .desc.' + sel).show();
        addAcccountAdvChange();
        $('#addAccDialog .advLogin').val("");
    });
    //Добавление аккаунта
    
    addAcccountAdvChange();
    
    
    function addOAuthAcc(adv,login)
    {
        var url  =  "/user/oauth/add?adv="+adv+"&login="+login;
        location.href  =  url;
        //api.popUp(url)                        
    }
    
    /*
    $('#AddAccountBtn2').click(function () {
        
        adv = "yd";
        login = "";
        addOAuthAcc(adv,login);
    });
    */
    /*
    $('#AddAccountBtn').click(function () {
        
        adv = $('.selectAdv').val();
        login = $('.advLogin').val();
        
        $('.advLogin').removeClass("inputArr");
        try {
           // $('#addAccDialog').modal('hide');    
        } catch(e) {
            
        }
        
        
        if (Counters != undefined && !Counters.camps) {
            $('.ProjectText').hide();
            $('.CampsText').hide();
            $('.loadingText').show();
            addOAuthAcc(adv,login);
            //setTimeout(addOAuthAcc, 1, adv);
        } else {
            addOAuthAcc(adv,login)
            //loadCamps(adv);
        }
    });
    */
    
    $('#AddAccountBtn_old').click(function () {
        $('#addAccDialog').modal('hide');
        adv = $('.selectAdv').val();
        if (!Counters.camps) {
            $('.ProjectText').hide();
            $('.CampsText').hide();
            $('.loadingText').show();
            setTimeout(loadCamps, 4000, adv);
        } else {
            loadCamps(adv);
        }
    });
});