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
        charNames.splice(charNames.indexOf(guessedName), 1);
        let c = new Date();
        c.setHours(23,59,59);
        document.cookie = "guesses=" + guesses.toString() + "; expires=" + c.toUTCString() +";";
    }
    guessedName = guessedName.toUpperCase();
    let guess;
    let rightGuess = true;
    for (var i = 0; i < db.chars.length; i++) {
        if (db.chars[i].name.toUpperCase() === guessedName) {
            guess = db.chars[i];
            i = db.chars.length;
        }
    }
    if (guess === undefined) {
        return;
    }
    let res = "<div class='flex-container'>";
    params.forEach(function (param) {
        let paramValue = guess[param];
        let todayCharValue = todayChar[param];
        if (param === "game") {
            let text;
            if (paramValue.length === 2) {
                text = "1 & 2"
            } else {
                text = paramValue;
            }
            res +=
                "<div class='flip-card'>" +
                "   <div class='flip-card-inner'>" +
                "       <div class='flip-card-front'></div>" +
                "       <div class='flip-card-back'>";

            if (paramValue.length === todayCharValue.length && paramValue.toString() === todayCharValue.toString()) {
               res += "<div class='right-guess'>" + text + "</div>";
            } else if (paramValue.filter(value => todayCharValue.includes(value)).length > 0) {
                res += "<div class='partly-guess'>" + text + "</div>";
            } else {
                res += "<div class='wrong-guess'>" + text + "</div>";
                rightGuess = false;
            }
            res +=
                "       </div>" +
                "   </div>" +
                "</div>";
        } else if (param === "name") {
            res += "<div style='background-color: lightgray; '>" + "<img src='CharImgs/" + paramValue + ".webp' alt='Hades' style='object-fit: contain; max-height: 100%; max-width: 100%;'>" + "</div>";
        } else if (paramValue === todayCharValue) {
                //res += "<div class='right-guess'>" + paramValue + "</div>";
            res +=
                "<div class='flip-card'>" +
                "   <div class='flip-card-inner'>" +
                "       <div class='flip-card-front'></div>" +
                "       <div class='flip-card-back'>" +
                "           <div class='right-guess'>" + paramValue + "</div>" +
                "       </div>" +
                "   </div>" +
                "</div>";
        }
        else {
            //res += "<div class='wrong-guess'>" + paramValue + "</div>";
            res +=
                "<div class='flip-card'>" +
                "   <div class='flip-card-inner'>" +
                "       <div class='flip-card-front'></div>" +
                "       <div class='flip-card-back'>" +
                "           <div class='wrong-guess'>" + paramValue + "</div>" +
                "       </div>" +
                "   </div>" +
                "</div>";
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
    window.scrollTo(0, document.body.scrollHeight);
}

function incrementStreak() {
    streak ++;
    let date = new Date();
    date.setDate(date.getDate() + 1);
    date.setHours(23,59,59);
    document.cookie = "streak=" + streak.toString() + "; expires=" + date.toUTCString() +";";
    $('#streak').html(("&#128293; " + streak));
}

