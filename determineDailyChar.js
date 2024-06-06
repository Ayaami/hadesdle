const fs = require('fs');
const db = JSON.parse(fs.readFileSync('/home/raspberry/hdatabase.json','utf8'));
const char = db.chars[Math.floor(Math.random() * db.chars.length)];
fs.writeFile('/var/www/html/dailyChar.json', JSON.stringify(player), (error) => {
    if (error) {
        throw error;
    }
});
