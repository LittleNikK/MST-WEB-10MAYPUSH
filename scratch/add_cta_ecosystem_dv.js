const fs = require('fs');
const dvPath = 'c:/new-mst-portal-web-staging-dev/src/i18n/dv/ecosystem.json';
const dv = JSON.parse(fs.readFileSync(dvPath, 'utf8'));

dv.platformsSection.cta = "އިތުރަށް ދަސްކުރައްވާ";

fs.writeFileSync(dvPath, JSON.stringify(dv, null, 2));
console.log('Added missing cta to ecosystem.json in Dhivehi');
