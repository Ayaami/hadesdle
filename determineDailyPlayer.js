const fs = require('fs');
const db = JSON.parse(fs.readFileSync('/home/raspberry/database.json','utf8'));
const player = db.players[Math.floor(Math.random() * db.players.length)];
fs.writeFile('/var/www/html/dailyPlayer.json', JSON.stringify(player), (error) => {
    if (error) {
        throw error;
    }
});
