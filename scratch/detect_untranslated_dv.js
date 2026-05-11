const fs = require('fs');
const path = require('path');

const dvDir = 'c:/new-mst-portal-web-staging-dev/src/i18n/dv';
const files = fs.readdirSync(dvDir).filter(f => f.endsWith('.json'));

const hindiRegex = /[\u0900-\u097F]/;

files.forEach(f => {
    const content = fs.readFileSync(path.join(dvDir, f), 'utf8');
    const dv = JSON.parse(content);

    const checkObj = (obj, prefix = '') => {
        for (let k in obj) {
            const val = obj[k];
            const currentPath = prefix ? `${prefix}.${k}` : k;

            if (typeof val === 'string') {
                if (hindiRegex.test(val)) {
                    console.log(`[HINDI DETECTED] File: ${f}, Key: ${currentPath}, Value: "${val}"`);
                }
            } else if (typeof val === 'object' && val !== null && !Array.isArray(val)) {
                checkObj(val, currentPath);
            } else if (Array.isArray(val)) {
                val.forEach((item, index) => {
                    if (typeof item === 'string' && hindiRegex.test(item)) {
                        console.log(`[HINDI DETECTED] File: ${f}, Key: ${currentPath}[${index}], Value: "${item}"`);
                    } else if (typeof item === 'object') {
                        checkObj(item, `${currentPath}[${index}]`);
                    }
                });
            }
        }
    };

    checkObj(dv);
});
