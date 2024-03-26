const conf = require('./config.json');
const { Client } = require('pg');
let todayPlayer;
const con = new Client({
    user: conf.user,
    password: conf.password,
    port: conf.port,
    database: conf.database,
});
con.connect();
con.query('SELECT * FROM players ORDER BY random() LIMIT 1;', (err, result) => {
    if (err) {
        console.log(err);
        return
    }
    todayPlayer = result.rows[0];
    console.log(todayPlayer);
});
/*
function guess() {
    let guess = $('#guess').innerText;
    con.query('SELECT * FROM players WHERE name = ' + guess, (err, result) => {
        if (err) {
            console.log(err);
        }
        $('#test').innerText(result);
    });
}

 */


