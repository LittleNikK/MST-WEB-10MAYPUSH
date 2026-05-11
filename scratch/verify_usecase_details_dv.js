const fs = require('fs');
const hi = JSON.parse(fs.readFileSync('c:/new-mst-portal-web-staging-dev/src/i18n/hi/usecase_details.json', 'utf8'));
const dv = JSON.parse(fs.readFileSync('c:/new-mst-portal-web-staging-dev/src/i18n/dv/usecase_details.json', 'utf8'));

const getKeys = (obj, prefix = '') => {
    let keys = [];
    for (let k in obj) {
        keys.push(prefix + k);
        if (typeof obj[k] === 'object' && obj[k] !== null && !Array.isArray(obj[k])) {
            keys = keys.concat(getKeys(obj[k], prefix + k + '.'));
        }
    }
    return keys;
};

const hiKeys = getKeys(hi);
const dvKeys = getKeys(dv);

console.log('--- Keys in HI but not in DV (usecase_details.json) ---');
let missing = 0;
hiKeys.forEach(k => {
    if (!dvKeys.includes(k)) {
        console.log(k);
        missing++;
    }
});
if (missing === 0) console.log('NONE');
