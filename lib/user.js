

export function UserLogin(params) {

    let userEmail = $("input[name = 'login_email']").val()
    let userPword = $("input[name = 'login_pword']").val()

    let userfound = LookUpUser(userEmail, userPword)

    if(!userfound){
        $("#login_Fail").show()
        $('#loginFields').css('border', '2px solid red');
        return
    }

    //Set Loged In

    //Navigate back to home Page
    window.location.hash = "home"
    console.log("!!!You've Logedin")
}

export function UserSignUp(params) {

    let userFname = $("input[name = 'signUp_fName']").val()
    let userlName = $("input[name = 'signUp_lName']").val()
    let userEmail = $("input[name = 'signUp_email']").val()
    let userPword = $("input[name = 'signUp_pword']").val()

    //Reset Faile
    
    FaileReset()

    let NameCheck = CheckName(userFname, userlName)
    let EmailCheck = CheckEmail(userEmail)
    let PwordCheck = CheckPword(userPword)

    if(NameCheck && EmailCheck && PwordCheck){
        console.log("!!!New User is Aproved")
        console.log("\tUsers Name : " + userFname + " " + userlName)
        console.log("\tUser Email: " + userEmail)
        console.log("\tUser Password: " + userPword)
        console.log("\tuser Sign Up Active")
    }
    else{
        $("#field_fail").show()
    }

}

function FaileReset() {
    $("#field_fail").empty()
    $("input[name='signUp_fName']").removeAttr('style')
    $("input[name='signUp_lName']").removeAttr('style')
    $("input[name='signUp_email']").removeAttr('style')
    $("input[name='signUp_pword']").removeAttr('style')
}

function CheckName(newFirst, newLast) {
    
    let nameOK = true

    if (newFirst.length < 1) {
        nameOK = false
        NewUserFieldFail("fName", "First name is Required")
    }
    
    if (newLast.length < 1) {
        nameOK = false
        NewUserFieldFail("lName", "Last name is Required")
    }

    return nameOK
}

function LookUpUser(uEmail, ePword) {

    let storedUser = {
        email: "jdoe@email.com",
        password: "Password!2"
    }

    if(storedUser.email === uEmail){
        if (storedUser.password === ePword) {
            return true
        }
        
    }
    return false
    
}

function CheckEmail(newEmail) {

    let emailOK = true

    if(!newEmail.includes('@')){
        emailOK = false
    }
    if(!newEmail.includes('.')){
        emailOK = false
    }

    if(!emailOK){
        NewUserFieldFail("email", "Invalid Email") 
    }

    return emailOK
    
}

function CheckPword(newPword) {
    
    let pwordOk = true
    
    //Length 8 char + 
    if(newPword.length < 8 ){
        NewUserFieldFail("pword", "Password Must be 8 characters or more")
        pwordOk = false
    }
    
    let pwordChar = newPword.split('')
    let upper = false
    let num = false
    
    for (let i = 0; i < pwordChar.length; i++) {
        if (/[A-Z]/.test(pwordChar[i])) {
            upper = true
        }
        if(/\d/.test(pwordChar[i])){
            num = true
        }
        
    }
    //One Upper
    
    if (!upper || !num) {
        pwordOk = false
        if(!upper){
            NewUserFieldFail("pword", "Password Must Have a Upper Case")
        }
        if(!num){
            NewUserFieldFail("pword", "Password Must Have a Number")
        }
    }
    return pwordOk
}

function NewUserFieldFail(field, msg) {

    $(`input[name="signUp_${field}"]`).css("border", "2px solid red")
    $("#field_fail").append(`<li>${msg}</li>`)
}