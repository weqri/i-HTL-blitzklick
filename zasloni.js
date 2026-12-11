function showScreen(screenName) {
    console.log("Showing screen: " + screenName);
    document.getElementById("start").style.display = "none";
    document.getElementById("igra").style.display = "none";
    document.getElementById("shop").style.display = "none";
    document.getElementById(screenName).style.display = "block";
}
function updateHud() {
    console.log("Updating HUD");
}
const gumba = document.getElementById("timed-mode");
gumba.addEventListener("click", openTimedMode);

function openTimedMode() {
    console.log("Opening timed mode")
    mode=1;
    running=true;
    showScreen("igra");
    startGame();
}
const gumbaInfinite = document.getElementById("infinite-mode");
gumbaInfinite.addEventListener("click", openInfiniteMode);

function openInfiniteMode() {
    console.log("Opening infinite mode")
    mode=2;
    running=true;
    showScreen("igra");
    startGame();
}