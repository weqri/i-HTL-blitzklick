if (localStorage.getItem("shopmoney") != null) {
    shopmoney = Number(localStorage.getItem("shopmoney"));
}
function addGuthaben(shoppoints) {
    shopmoney += shoppoints;
    localStorage.setItem("shopmoney", shopmoney);
    showGuthaben();
}
function showGuthaben() {
    let guthaben = document.getElementById("guthaben");
    if (guthaben != null){
        guthaben.innerText = "Guthaben: " + shopmoney + "€";
    }
}
showGuthaben();