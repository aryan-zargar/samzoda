const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname);

const users = JSON.parse(fs.readFileSync(path.join(dataDir, 'users.json'), 'utf8'));
const worklist = JSON.parse(fs.readFileSync(path.join(dataDir, 'worklist.json'), 'utf8'));
const works = JSON.parse(fs.readFileSync(path.join(dataDir, 'works.json'), 'utf8'));

const db = { users, worklist, work: works };

fs.writeFileSync(path.join(dataDir, '_db.json'), JSON.stringify(db, null, 2), 'utf8');

console.log('Database merged: users.json + worklist.json + works.json -> _db.json');
