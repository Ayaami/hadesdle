function guess() {
    let guess = db.get($('#guess').val());
    $('#result').html(guess.team);
}



