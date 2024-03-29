
const db = new Map([
    ['BrokenBlade', new Entry(['Germany','Turkey'],2000 ,'G2 Esports','Top Laner',['LEC 2024 Winter','LEC 2023 Finals','LEC 2023 Summer','LEC 2023 Winter','LEC 2022 Spring','LCS 2020 Summer'])],
    ['Yike', new Entry(['Sweden','Peru'],2000,'G2 Esports', 'Jungler',['LEC 2024 Winter','LEC 2023 Finals','LEC 2023 Summer','LEC 2023 Winter','LFL 2022 Summer','LFL 2022 Spring'])],
    ['Caps', new Entry(['Denmark'], 1999,'G2 Esports', 'Mid Laner',['LEC 2024 Winter', 'LEC 2023 Finals', 'LEC 2023 Summer', 'LEC 2023 Winter', 'LEC 2022 Spring','LEC 2020 Summer','LEC 2020 Spring','LEC 2019 Summer','Rift Rivals 2019','MSI 2019','LEC 2019 Spring','EU LCS 2018 Summer','Rift Rivals 2018','EU LCS 2018 Spring','EU Regional Finals 2017','EU LCS 2017 Summer','TCL 2016 Summer'])],
    ['Hans Sama', new Entry(['France'], 1999, 'G2 Esports','Bot Laner', ['LEC 2024 Winter','LEC 2023 Finals','LEC 2023 Summer','LEC 2023 Winter','LCS 2022 Spring','LCS 2022 Lock in',''])],
    ['Mikyx', new Entry(['Slovenia'],1998,'G2 Esports','Support',['LEC 2024 Winter','LEC 2023 Finals', 'LEC 2023 Summer', 'LEC 2023 Winter','LEC 2020 Summer','LEC 2020 Spring','LEC 2019 Summer','Rift Rivals 2019','MSI 2019','LEC 2019 Spring','EU Regional Finals 2016'])],
]);
const keyList = Array.from(db.keys());
const todayPlayer = keyList[Math.floor(Math.random() * keyList.length)];
const todayData = db.get(todayPlayer);

/*
fetch(http lösung)
.then(response => respone.json())
.then(json => console.log(json))
 */
