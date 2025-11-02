import {PageSet} from "../model/model.js"



function initListeners() {
    
    console.log("app.js is linked")
    $(window).on("hashchange", PageSet)
}

$(document).ready(function () {
    
    PageSet()
    initListeners();
})