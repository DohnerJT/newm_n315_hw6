import {PageSet} from "../model/model.js"
import {UserLogin, UserSignUp} from "../lib/user.js"



function initListeners() {
    
    console.log("app.js is linked")
    $(window).on("hashchange", PageSet)

    $("#linkBox_mobil").on("click", function(){
        $("#menu_mobile").toggle()
    })

    $("a").on("click", function(){
        $("#menu_mobile").hide()
    })

    $("#contentBody").on("click", "#login_btn", UserLogin)
    
    $("#contentBody").on("click", "#signUp_btn", UserSignUp)
    
}

$(document).ready(function () {
    

    PageSet()
    initListeners();
})