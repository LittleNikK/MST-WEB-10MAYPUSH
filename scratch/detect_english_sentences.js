const fs = require('fs');
const path = require('path');

const dvDir = 'c:/new-mst-portal-web-staging-dev/src/i18n/dv';
const files = fs.readdirSync(dvDir).filter(f => f.endsWith('.json'));

const latinRegex = /[a-zA-Z]{10,}/; // Look for longer sequences of Latin
const thaanaRegex = /[\u0780-\u07BF]/;

files.forEach(f => {
    const content = fs.readFileSync(path.join(dvDir, f), 'utf8');
    let dv;
    try {
        dv = JSON.parse(content);
    } catch (e) {
        return;
    }

    const checkObj = (obj, prefix = '') => {
        for (let k in obj) {
            const val = obj[k];
            const currentPath = prefix ? `${prefix}.${k}` : k;

            if (typeof val === 'string') {
                if (currentPath.includes('source') || currentPath.includes('link') || currentPath.includes('url')) continue;
                if (val.length < 20) continue; // Skip short terms
                
                if (!thaanaRegex.test(val)) {
                    console.log(`[STILL ENGLISH] File: ${f}, Key: ${currentPath}, Value: "${val}"`);
                }
            } else if (typeof val === 'object' && val !== null && !Array.isArray(val)) {
                checkObj(val, currentPath);
            } else if (Array.isArray(val)) {
                val.forEach((item, index) => {
                    if (typeof item === 'string' && !thaanaRegex.test(item) && item.length > 20) {
                        console.log(`[STILL ENGLISH] File: ${f}, Key: ${currentPath}[${index}], Value: "${item}"`);
                    }
                });
            }
        }
    };

    checkObj(dv);
});
