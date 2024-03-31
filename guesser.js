const params = ["name","team","nationality","role","birthyear"];
let guesses = [];

function guess() {
    const guessedName = $('#guess').val();
    if (guesses.includes(guessedName)) {
        return;
    } else {
        guesses.push(guessedName);
    }
    let guess;
    let rightGuess = true;
    for (var i = 0; i < db.players.length; i++) {
        if (db.players[i].name === guessedName) {
            guess = db.players[i];
            i = db.players.length;
        }
    }
    let res = "<div class='flex-container'>";
    params.forEach(function (param) {
        let paramValue = guess[param];
        if (paramValue === todayPlayer[param]) {
            res += "<div class='right-guess'>" + paramValue + "</div>";
        } else if (param === "nationality" && paramValue.filter(value => todayPlayer[param].includes(value)).length > 0) {
            res += "<div class='partly-guess'>" + paramValue + "</div>";
        } else if (param === "birthyear") {
            if (paramValue < todayPlayer[param]) {
                res += "<div class='wrong-guess'>" + paramValue + "&#9&#8593" + "</div>";
            } else {
                res += "<div class='wrong-guess'>" + paramValue + "&#9&#8595" + "</div>";
            }
        } else {
            res += "<div class='wrong-guess'>" + paramValue + "</div>";
            rightGuess = false;
        }
    });
    res += "</div>"
    $('#guess-container').append(res);
    if (rightGuess) {
        $('#guess').prop('disabled', true);
        $('#submit').prop('disabled', true);
    } $('#guess').val('');
}

