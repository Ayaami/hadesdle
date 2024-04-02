/*
let dailyPlayer;
fetch("dailyPlayer.json")
.then(response => response.json())
.then(json => dailyPlayer = JSON.parse(json));

console.log(dailyPlayer);
*/

const db = JSON.parse('{"players" : [' +
    '{ "name":"BrokenBlade", "nationality": ["Germany","Turkey"], "birthyear":"2000", "team":"G2 Esports", "role":"Top Laner"},' +
    '{ "name":"Yike", "nationality": ["Sweden","Peru"], "birthyear":"2000", "team":"G2 Esports", "role":"Jungler"},' +
    '{ "name":"Caps", "nationality": ["Denmark"], "birthyear":"1999", "team":"G2 Esports", "role":"Mid Laner"},' +
    '{ "name":"Hans Sama", "nationality": ["France"], "birthyear":"1999", "team":"G2 Esports", "role":"Bot Laner"},' +
    '{ "name":"Mikyx", "nationality": ["Slovenia"], "birthyear":"1998", "team":"G2 Esports", "role":"Support"}' +
    ']}');

const todayPlayer = db.players[Math.floor(Math.random() * db.players.length)];
console.log(todayPlayer);

let playerNames = [];
db.players.forEach(player => {playerNames.push(player.name)});


