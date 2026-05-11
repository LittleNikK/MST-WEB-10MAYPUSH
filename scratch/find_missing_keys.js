const fs = require('fs');
const path = require('path');

const hiPath = 'c:/new-mst-portal-web-staging-dev/src/i18n/hi/usecase_details.json';
const dvPath = 'c:/new-mst-portal-web-staging-dev/src/i18n/dv/usecase_details.json';

const hi = JSON.parse(fs.readFileSync(hiPath, 'utf8'));
const dv = JSON.parse(fs.readFileSync(dvPath, 'utf8'));

const result = {};

for (const section in hi) {
    result[section] = {};
    for (const key in hi[section]) {
        if (dv[section] && dv[section][key]) {
            result[section][key] = dv[section][key];
        } else {
            result[section][key] = `MISSING: ${hi[section][key]}`;
        }
    }
}

fs.writeFileSync('c:/new-mst-portal-web-staging-dev/dv_missing_keys.json', JSON.stringify(result, null, 2));
console.log('Missing keys map generated at c:/new-mst-portal-web-staging-dev/dv_missing_keys.json');
