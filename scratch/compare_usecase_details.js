const fs = require('fs');

const hi = JSON.parse(fs.readFileSync('src/i18n/hi/usecase_details.json', 'utf8'));
const dv = JSON.parse(fs.readFileSync('src/i18n/dv/usecase_details.json', 'utf8'));

const hiModules = Object.keys(hi);
const dvModules = Object.keys(dv);

console.log('Comparing modules...');
hiModules.forEach(m => {
    if (!dv[m]) {
        console.log(`[MISSING MODULE] ${m} exists in HI but NOT in DV`);
    } else {
        const hiKeys = Object.keys(hi[m]);
        const dvKeys = Object.keys(dv[m]);
        if (hiKeys.length !== dvKeys.length) {
            console.log(`[KEY COUNT MISMATCH] Module ${m}: HI has ${hiKeys.length} keys, DV has ${dvKeys.length} keys`);
            const missingInDv = hiKeys.filter(k => !dvKeys.includes(k));
            if (missingInDv.length > 0) {
                console.log(`  Missing in DV: ${missingInDv.join(', ')}`);
            }
        }
    }
});

dvModules.forEach(m => {
    if (!hi[m]) {
        console.log(`[EXTRA MODULE] ${m} exists in DV but NOT in HI`);
    }
});
