const params = ["name","team","nationality","role","birthyear"];
let guesses = [];

function initializeGuesses() {
    if (document.cookie.length !== 0) {
        let cookies = document.cookie.split(";");
        let cookieGuesses = cookies[0].substring(8).split(",");
        for (let i = 0; i < cookieGuesses.length; i++) {
            guess(cookieGuesses[i]);
        }
    }
}


function guess(name = "") {
    let guessedName;
    if (!name) {
        guessedName = $('#guess').val();
    } else {
        guessedName = name;
    }
    console.log(guessedName);
    if (guesses.includes(guessedName)) {
        return;
    } else {
        guesses.push(guessedName);
        playerNames.splice(playerNames.indexOf(guessedName), 1);

        let c = new Date();
        c.setHours(23,59,59);
        console.log("guesses=" + guesses.toString() + "; expires=" + c.toUTCString());
        document.cookie = "guesses=" + guesses.toString() + "; expires=" + c.toUTCString() +";";
        console.log(decodeURIComponent(document.cookie).toString());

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
    } $('#guess').val('');
}

function autocomplete(inp) {
    /*the autocomplete function takes two arguments,
    the text field element and an array of possible autocompleted values:*/
    var currentFocus;
    /*execute a function when someone writes in the text field:*/
    inp.addEventListener("input", function(e) {
        var a, b, i, val = this.value;
        /*close any already open lists of autocompleted values*/
        closeAllLists();
        if (!val) { return false;}
        currentFocus = -1;
        /*create a DIV element that will contain the items (values):*/
        a = document.createElement("DIV");
        a.setAttribute("id", this.id + "autocomplete-list");
        a.setAttribute("class", "autocomplete-items");
        /*append the DIV element as a child of the autocomplete container:*/
        this.parentNode.appendChild(a);
        /*for each item in the array...*/
        for (i = 0; i < playerNames.length; i++) {
            /*check if the item starts with the same letters as the text field value:*/
            if (playerNames[i].substr(0, val.length).toUpperCase() == val.toUpperCase()) {
                /*create a DIV element for each matching element:*/
                b = document.createElement("DIV");
                /*make the matching letters bold:*/
                b.innerHTML = "<strong>" + playerNames[i].substr(0, val.length) + "</strong>";
                b.innerHTML += playerNames[i].substr(val.length);
                /*insert a input field that will hold the current array item's value:*/
                b.innerHTML += "<input type='hidden' value='" + playerNames[i] + "'>";
                /*execute a function when someone clicks on the item value (DIV element):*/
                b.addEventListener("click", function(e) {
                    /*insert the value for the autocomplete text field:*/
                    inp.value = this.getElementsByTagName("input")[0].value;
                    /*close the list of autocompleted values,
                    (or any other open lists of autocompleted values:*/
                    closeAllLists();
                });
                a.appendChild(b);
            }
        }
    });
    /*execute a function presses a key on the keyboard:*/
    inp.addEventListener("keydown", function(e) {
        var x = document.getElementById(this.id + "autocomplete-list");
        if (x) x = x.getElementsByTagName("div");
        if (e.keyCode == 40) {
            /*If the arrow DOWN key is pressed,
            increase the currentFocus variable:*/
            currentFocus++;
            /*and and make the current item more visible:*/
            addActive(x);
        } else if (e.keyCode == 38) { //up
            /*If the arrow UP key is pressed,
            decrease the currentFocus variable:*/
            currentFocus--;
            /*and make the current item more visible:*/
            addActive(x);
        } else if (e.keyCode == 13) {
            /*If the ENTER key is pressed, prevent the form from being submitted,*/
            e.preventDefault();
            if (currentFocus > -1) {
                /*and simulate a click on the "active" item:*/
                if (x) x[currentFocus].click();
            }
        }
    });
    function addActive(x) {
        /*a function to classify an item as "active":*/
        if (!x) return false;
        /*start by removing the "active" class on all items:*/
        removeActive(x);
        if (currentFocus >= x.length) currentFocus = 0;
        if (currentFocus < 0) currentFocus = (x.length - 1);
        /*add class "autocomplete-active":*/
        x[currentFocus].classList.add("autocomplete-active");
    }
    function removeActive(x) {
        /*a function to remove the "active" class from all autocomplete items:*/
        for (var i = 0; i < x.length; i++) {
            x[i].classList.remove("autocomplete-active");
        }
    }
    function closeAllLists(elmnt) {
        /*close all autocomplete lists in the document,
        except the one passed as an argument:*/
        var x = document.getElementsByClassName("autocomplete-items");
        for (var i = 0; i < x.length; i++) {
            if (elmnt != x[i] && elmnt != inp) {
                x[i].parentNode.removeChild(x[i]);
            }
        }
    }
    /*execute a function when someone clicks in the document:*/
    document.addEventListener("click", function (e) {
        closeAllLists(e.target);
    });
}