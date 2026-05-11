const fs = require('fs');
const path = require('path');

const hiDir = 'c:/new-mst-portal-web-staging-dev/src/i18n/hi';
const dvDir = 'c:/new-mst-portal-web-staging-dev/src/i18n/dv';

const hiFiles = fs.readdirSync(hiDir).filter(f => f.endsWith('.json'));
const dvFiles = fs.readdirSync(dvDir).filter(f => f.endsWith('.json'));

console.log('--- Missing in DV ---');
hiFiles.forEach(f => {
    if (!dvFiles.includes(f)) console.log(f);
});

console.log('--- Missing in HI ---');
dvFiles.forEach(f => {
    if (!hiFiles.includes(f)) console.log(f);
});

console.log('\n--- Deep Key Check ---');
hiFiles.forEach(f => {
    if (dvFiles.includes(f)) {
        const hi = JSON.parse(fs.readFileSync(path.join(hiDir, f), 'utf8'));
        const dv = JSON.parse(fs.readFileSync(path.join(dvDir, f), 'utf8'));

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

        const missing = hiKeys.filter(k => !dvKeys.includes(k));
        if (missing.length > 0) {
            console.log(`\nFile: ${f} (${missing.length} keys missing)`);
            missing.forEach(k => console.log(`  - ${k}`));
        }
    }
});
