const fs = require('fs');
const path = require('path');

const hiDir = path.join(__dirname, 'src', 'i18n', 'hi');
const ukDir = path.join(__dirname, 'src', 'i18n', 'uk');

const hiFiles = fs.readdirSync(hiDir).filter(f => f.endsWith('.json'));

let totalMissing = 0;
let report = {};

hiFiles.forEach(file => {
    const hiPath = path.join(hiDir, file);
    const ukPath = path.join(ukDir, file);

    if (!fs.existsSync(ukPath)) {
        report[file] = ["FILE MISSING"];
        totalMissing++;
        return;
    }

    try {
        const hiContent = JSON.parse(fs.readFileSync(hiPath, 'utf8'));
        const ukContent = JSON.parse(fs.readFileSync(ukPath, 'utf8'));

        const missingKeys = findMissingKeys(hiContent, ukContent);
        if (missingKeys.length > 0) {
            report[file] = missingKeys;
            totalMissing += missingKeys.length;
        }
    } catch (e) {
        console.error(`Error processing ${file}: ${e.message}`);
    }
});

function findMissingKeys(master, target, prefix = '') {
    let missing = [];
    for (const key in master) {
        const fullKey = prefix ? `${prefix}.${key}` : key;
        if (!(key in target)) {
            missing.push(fullKey);
        } else if (typeof master[key] === 'object' && master[key] !== null && !Array.isArray(master[key])) {
            missing = missing.concat(findMissingKeys(master[key], target[key], fullKey));
        }
    }
    return missing;
}

if (totalMissing === 0) {
    console.log('✅ ALL UKRAINIAN LOCALE FILES ARE IN FULL PARITY!');
} else {
    console.log(`❌ Found ${totalMissing} missing gaps across ${Object.keys(report).length} files.`);
    console.log(JSON.stringify(report, null, 2));
}
