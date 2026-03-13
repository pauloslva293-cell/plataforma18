function enterSite(){

    document.getElementById("ageModal").style.display = "none"
    
    localStorage.setItem("ageVerified","true")
    
    }
    
    function exitSite(){
    
    window.location.href="https://google.com"
    
    }
    
    window.onload = function(){
    
    if(localStorage.getItem("ageVerified") === "true"){
    
    document.getElementById("ageModal").style.display="none"
    
    }
    
    }