function setMode(mode) {
    document.body.className = "";
    document.body.classList.add(mode);

    document.getElementById("backLink").style.display = "block";
}

function resetMode() {
    document.body.className = "";
    document.getElementById("backLink").style.display = "none";
}
