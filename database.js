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
    '{ "name":"Mikyx", "nationality": ["Slovenia"], "birthyear":"1998", "team":"G2 Esports", "role":"Support"},' +
    '{ "name":"Adam", "nationality": ["France"], "birthyear":"2001", "team":"Team BDS", "role":"Top Laner"},' +
    '{ "name":"Sheo", "nationality": ["France"], "birthyear":"2001", "team":"Team BDS", "role":"Jungler"},' +
    '{ "name":"Ice", "nationality": ["South Korea"], "birthyear":"2001", "team":"Team BDS", "role":"Bot Laner"},' +
    '{ "name":"Labrov", "nationality": ["Greece"], "birthyear":"2002", "team":"Team BDS", "role":"Support"},' +
    '{ "name":"Irrelevant", "nationality": ["Germany"], "birthyear":"2001", "team":"SK Gaming", "role":"Top Laner"},' +
    '{ "name":"ISMA", "nationality": ["France","Belgium"], "birthyear":"2001", "team":"SK Gaming", "role":"Jungler"},' +
    '{ "name":"Nisqy", "nationality": ["Belgium","Turkey"], "birthyear":"1998", "team":"SK Gaming", "role":"Mid Laner"},' +
    '{ "name":"Exakick", "nationality": ["France"], "birthyear":"2003", "team":"SK Gaming", "role":"Bot Laner"},' +
    '{ "name":"Doss", "nationality": ["Denmark"], "birthyear":"1999", "team":"SK Gaming", "role":"Support"},' +
    '{ "name":"Myrwn", "nationality": ["Spain"], "birthyear":"2003", "team":"MAD Lions KOI", "role":"Top Laner"},' +
    '{ "name":"Elyoya", "nationality": ["Spain"], "birthyear":"2000", "team":"MAD Lions KOI", "role":"Jungler"},' +
    '{ "name":"Fresskowy", "nationality": ["Poland"], "birthyear":"1999", "team":"MAD Lions KOI", "role":"Mid Laner"},' +
    '{ "name":"Alvaro", "nationality": ["Poland"], "birthyear":"2003", "team":"MAD Lions KOI", "role":"Support"},' +
    '{ "name":"Oscarinin", "nationality": ["Spain"], "birthyear":"2003", "team":"Fnatic", "role":"Top Laner"},' +
    '{ "name":"Razork", "nationality": ["Spain"], "birthyear":"2000", "team":"Fnatic", "role":"Jungler"},' +
    '{ "name":"Humanoid", "nationality": ["Czech Republic"], "birthyear":"2000", "team":"Fnatic", "role":"Mid Laner"},' +
    '{ "name":"Noah", "nationality": ["South Korea"], "birthyear":"2001", "team":"Fnatic", "role":"Bot Laner"},' +
    '{ "name":"Jun", "nationality": ["South Korea"], "birthyear":"2000", "team":"Fnatic", "role":"Support"}' +
    ']}');

const todayPlayer = db.players[Math.floor(Math.random() * db.players.length)];
console.log(todayPlayer);

let playerNames = [];
db.players.forEach(player => {playerNames.push(player.name)});


