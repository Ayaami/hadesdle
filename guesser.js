const params = ["name","team","nationality","role","birthyear"];

function guess() {
    let guess;
    let rightGuess = true;
    for (var i = 0; i < db.players.length; i++) {
        if (db.players[i].name === $('#guess').val()) {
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
        }
        else {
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

