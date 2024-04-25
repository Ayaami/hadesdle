function guess(name = "") {
    let guessedName;
    if (!name) {
        guessedName = $('#guess').val();
    } else {
        guessedName = name;
    }
    if (guesses.includes(guessedName)) {
        return;
    } else {
        guesses.push(guessedName);
        playerNames.splice(playerNames.indexOf(guessedName), 1);
        let c = new Date();
        c.setHours(23,59,59);
        document.cookie = "guesses=" + guesses.toString() + "; expires=" + c.toUTCString() +";";
    }
    guessedName = guessedName.toUpperCase();
    let guess;
    let rightGuess = true;
    for (var i = 0; i < db.players.length; i++) {
        if (db.players[i].name.toUpperCase() === guessedName) {
            guess = db.players[i];
            i = db.players.length;
        }
    }
    if (guess === undefined) {
        return;
    }
    let res = "<div class='flex-container'>";
    params.forEach(function (param) {
        let paramValue = guess[param];
        let todayPlayerValue = todayPlayer[param];
        if (param === "nationality") {
            if (paramValue.length === todayPlayerValue.length && paramValue.toString() === todayPlayerValue.toString()) {
                res += "<div class='right-guess'>" + paramValue + "</div>";
            } else if (paramValue.filter(value => todayPlayerValue.includes(value)).length > 0) {
                res += "<div class='partly-guess'>" + paramValue + "</div>";
            } else {
                res += "<div class='wrong-guess'>" + paramValue + "</div>";
                rightGuess = false;
            }
        } else if (paramValue === todayPlayerValue) {
            res += "<div class='right-guess'>" + paramValue + "</div>";
        } else if (param === "birthyear") {
            if (paramValue < todayPlayerValue) {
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
        if ($('#guess').val() !== "") {
            incrementStreak();
        }
    } $('#guess').val('');
}

function incrementStreak() {
    streak ++;
    let date = new Date();
    date.setDate(date.getDate() + 1);
    date.setHours(23,59,59);
    document.cookie = "streak=" + streak.toString() + "; expires=" + date.toUTCString() +";";
    $('#streak').html(("&#128293; " + streak));
}

