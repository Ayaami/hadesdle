let guesses = 0;
const params = ["team","country","role","birthyear"];

function guess() {
    let guess = db.get($('#guess').val());
    let res = "<div class='flex-container'>";
    if (guess.team === todayData.team) {
        res += "<div class='right-guess'>" + guess.team + "</div>";
    } else {
        res += "<div class='wrong-guess'>" + guess.team + "</div>";
    }
    if (guess.country === todayData.country) {
        res += "<div class='right-guess'>" + guess.country + "</div>";
    } else {
        res += "<div class='wrong-guess'>" + guess.country + "</div>";
    }
    if (guess.role === todayData.role) {
        res += "<div class='right-guess'>" + guess.role + "</div>";
    } else {
        res += "<div class='wrong-guess'>" + guess.role + "</div>";
    }
    if (guess.birthyear === todayData.birthyear) {
        res += "<div class='right-guess'>" + guess.birthyear + "</div>";
    } else {
        res += "<div class='wrong-guess'>" + guess.birthyear + "</div>";
    }
    res += "</div>"
    $('#guess-container').append(res);
    guesses++;
}

