const conf = require('./config.json');
const { Client } = require('pg');
var todayPlayer;
var con = new Client({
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


