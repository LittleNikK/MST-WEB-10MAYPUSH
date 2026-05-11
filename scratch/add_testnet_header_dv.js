const fs = require('fs');
const dvPath = 'c:/new-mst-portal-web-staging-dev/src/i18n/dv/header.json';
const dv = JSON.parse(fs.readFileSync(dvPath, 'utf8'));

dv.buildMenu.links1.testnet = "ޓެސްޓްނެޓް";

fs.writeFileSync(dvPath, JSON.stringify(dv, null, 2));
console.log('Added missing testnet link to header.json in Dhivehi');
