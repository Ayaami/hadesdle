let dailyPlayer;
function initDailyPlayer() {

    fetch("./dailyPlayer.json")
        .then(response => {
            if (!response.ok) {
                throw new Error("HTTP error " + response.status);
            }
            return response.json();
        })
        .then(json => savePlayer(json));
}

function savePlayer(player) {
    dailyPlayer = player;
}


const db = JSON.parse('{"players" : [' +
    '{ "name":"BrokenBlade", "nationality": ["Germany","Turkey"], "birthyear":"2000", "team":"G2 Esports", "role":"Top Laner"},' +
    '{ "name":"Yike", "nationality": ["Sweden","Peru"], "birthyear":"2000", "team":"G2 Esports", "role":"Jungler"},' +
    '{ "name":"Caps", "nationality": ["Denmark"], "birthyear":"1999", "team":"G2 Esports", "role":"Mid Laner"},' +
    '{ "name":"Hans Sama", "nationality": ["France"], "birthyear":"1999", "team":"G2 Esports", "role":"Bot Laner"},' +
    '{ "name":"Mikyx", "nationality": ["Slovenia"], "birthyear":"1998", "team":"G2 Esports", "role":"Support"},' +
    '{ "name":"Adam", "nationality": ["France"], "birthyear":"2001", "team":"Team BDS", "role":"Top Laner"},' +
    '{ "name":"Sheo", "nationality": ["France"], "birthyear":"2001", "team":"Team BDS", "role":"Jungler"},' +
    '{ "name":"nuc", "nationality": ["France"], "birthyear":"2002", "team":"Team BDS", "role":"Mid Laner"},' +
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
    '{ "name":"Jun", "nationality": ["South Korea"], "birthyear":"2000", "team":"Fnatic", "role":"Support"},' +
    '{ "name":"Photon", "nationality": ["South Korea"], "birthyear":"2001", "team":"Team Vitality", "role":"Top Laner"},' +
    '{ "name":"Daglas", "nationality": ["Poland"], "birthyear":"2005", "team":"Team Vitality", "role":"Jungler"},' +
    '{ "name":"Vetheo", "nationality": ["France"], "birthyear":"2001", "team":"Team Vitality", "role":"Mid Laner"},' +
    '{ "name":"Carzzy", "nationality": ["Czech Republic"], "birthyear":"2002", "team":"Team Vitality", "role":"Bot Laner"},' +
    '{ "name":"Hylissang", "nationality": ["Bulgaria"], "birthyear":"1995", "team":"Team Vitality", "role":"Support"},' +
    '{ "name":"Wunder", "nationality": ["Denmark"], "birthyear":"1998", "team":"Team Heretics", "role":"Top Laner"},' +
    '{ "name":"Jankos", "nationality": ["Poland"], "birthyear":"1995", "team":"Team Heretics", "role":"Jungler"},' +
    '{ "name":"Zwyroo", "nationality": ["Poland"], "birthyear":"1998", "team":"Team Heretics", "role":"Mid Laner"},' +
    '{ "name":"Flakked", "nationality": ["Spain"], "birthyear":"2001", "team":"Team Heretics", "role":"Bot Laner"},' +
    '{ "name":"Trymbi", "nationality": ["Poland"], "birthyear":"2000", "team":"Team Heretics", "role":"Support"},' +
    '{ "name":"Odoamne", "nationality": ["Romania"], "birthyear":"1995", "team":"GIANTX", "role":"Top Laner"},' +
    '{ "name":"Peach", "nationality": ["South Korea"], "birthyear":"2000", "team":"GIANTX", "role":"Jungler"},' +
    '{ "name":"Jackies", "nationality": ["Czech Republic"], "birthyear":"2004", "team":"GIANTX", "role":"Mid Laner"},' +
    '{ "name":"Patrik", "nationality": ["Czech Republic"], "birthyear":"2000", "team":"GIANTX", "role":"Bot Laner"},' +
    '{ "name":"Ignar", "nationality": ["South Korea"], "birthyear":"1996", "team":"GIANTX", "role":"Support"},' +
    '{ "name":"Finn", "nationality": ["Sweden"], "birthyear":"1999", "team":"Rogue", "role":"Top Laner"},' +
    '{ "name":"Markoon", "nationality": ["Netherlands"], "birthyear":"2002", "team":"Rogue", "role":"Jungler"},' +
    '{ "name":"Larssen", "nationality": ["Sweden"], "birthyear":"2000", "team":"Rogue", "role":"Mid Laner"},' +
    '{ "name":"Comp", "nationality": ["Greece"], "birthyear":"2001", "team":"Rogue", "role":"Bot Laner"},' +
    '{ "name":"Zoelys", "nationality": ["France"], "birthyear":"2003", "team":"Rogue", "role":"Support"},' +
    '{ "name":"Cabochard", "nationality": ["France"], "birthyear":"1997", "team":"Karmine Corp", "role":"Top Laner"},' +
    '{ "name":"Bo", "nationality": ["China"], "birthyear":"2002", "team":"Karmine Corp", "role":"Jungler"},' +
    '{ "name":"SAKEN", "nationality": ["France"], "birthyear":"1998", "team":"Karmine Corp", "role":"Mid Laner"},' +
    '{ "name":"Upset", "nationality": ["Germany"], "birthyear":"1999", "team":"Karmine Corp", "role":"Bot Laner"},' +
    '{ "name":"Targamas", "nationality": ["Belgium"], "birthyear":"2000", "team":"Karmine Corp", "role":"Support"}' +
    ']}');

const todayPlayer = db.players[Math.floor(Math.random() * db.players.length)];
console.log(todayPlayer);

let playerNames = [];
db.players.forEach(player => {playerNames.push(player.name)});


