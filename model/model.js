

export function PageSet(){

    let pageHash = window.location.hash
    pageHash = pageHash.replace("#", "")

    if(pageHash === ""){
        pageHash = "home"
    }

    //Set Main Body Class to matching class tag
    $("#mainBody").attr("class", `page_${pageHash}`)

    //Set page Selection
    $(".selected").remove()
    let linkList = $("#linkBox_desktop").children()
    
    linkList.each(function() {
        let linkAddress = $(this).attr('href')
        linkAddress = linkAddress.replace("#", "")

        if(linkAddress === pageHash)
        {
            let selected = $("<div></div>")
            selected.attr("class", "selected")

            if(linkAddress !== "login"){
                $(this).append(selected)
            }
        }
    })


    //Grab and load page contents
    //let address = 
    console.log("Hello from page Set")
}