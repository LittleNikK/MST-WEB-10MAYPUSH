const fs = require('fs');
const hiDir = 'c:/new-mst-portal-web-staging-dev/src/i18n/hi';
const idDir = 'c:/new-mst-portal-web-staging-dev/src/i18n/id';

const hiFiles = fs.readdirSync(hiDir).filter(f => f.endsWith('.json'));
const idFiles = fs.readdirSync(idDir).filter(f => f.endsWith('.json'));

console.log('--- Missing in ID ---');
hiFiles.forEach(f => {
    if (!idFiles.includes(f)) console.log(f);
});

console.log('--- Key Count Comparison (HI vs ID) ---');
hiFiles.forEach(f => {
    if (idFiles.includes(f)) {
        try {
            const hi = JSON.parse(fs.readFileSync(`${hiDir}/${f}`, 'utf8'));
            const id = JSON.parse(fs.readFileSync(`${idDir}/${f}`, 'utf8'));
            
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
            const idCount = countKeys(id);
            
            if (hiCount !== idCount) {
                console.log(`${f}: HI=${hiCount}, ID=${idCount} (DIFF: ${hiCount - idCount})`);
            }
        } catch (e) {
            console.log(`Error reading ${f}: ${e.message}`);
        }
    }
});
