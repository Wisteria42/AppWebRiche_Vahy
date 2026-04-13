function myFunction(){
    document.getElementById("MyfooterJS2").style.fontSize="20px";
    document.getElementById("MyfooterJS2").style.color="black";
    document.getElementById("MyfooterJS2").style.backgroundColore="lightblue";
    document.getElementById("MyfooterJS2").innerHTML="17 Bd Flandres Dunkerque 1940, 56100 Lorient";
}

document.getElementById("button-myfooter-information").addEventListener("click", function () { 
    document.getElementById("consultation").textContent = 
        new Date().toLocaleString("fr-FR", { 
            weekday: "long", 
            year: "numeric", 
            month: "long", 
            day: "numeric", 
            hour: "2-digit", 
            minute: "2-digit", 
            second: "2-digit"
    });
});