const fs = require('fs');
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

console.log('--- Key Count Comparison ---');
hiFiles.forEach(f => {
    if (dvFiles.includes(f)) {
        try {
            const hi = JSON.parse(fs.readFileSync(`${hiDir}/${f}`, 'utf8'));
            const dv = JSON.parse(fs.readFileSync(`${dvDir}/${f}`, 'utf8'));
            
            const countKeys = (obj) => {
                let count = 0;
                for (let k in obj) {
                    count++;
                    if (typeof obj[k] === 'object' && obj[k] !== null && !Array.isArray(obj[k])) {
                        count += countKeys(obj[k]);
                    }
                }
                return count;
            };

            const hiCount = countKeys(hi);
            const dvCount = countKeys(dv);
            
            if (hiCount !== dvCount) {
                console.log(`${f}: HI=${hiCount}, DV=${dvCount} (DIFF: ${hiCount - dvCount})`);
            }
        } catch (e) {
            console.log(`Error reading ${f}: ${e.message}`);
        }
    }
});
