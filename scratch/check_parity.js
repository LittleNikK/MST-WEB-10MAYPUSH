const fs = require('fs');
const path = require('path');

const hiDir = path.join(__dirname, '..', 'src/i18n/hi');
const idDir = path.join(__dirname, '..', 'src/i18n/id');

const files = fs.readdirSync(hiDir);

const report = {};

files.forEach(file => {
  const hiPath = path.join(hiDir, file);
  const idPath = path.join(idDir, file);

  if (!fs.existsSync(idPath)) {
    report[file] = 'MISSING FILE';
    return;
  }

  try {
    const hiData = JSON.parse(fs.readFileSync(hiPath, 'utf8'));
    const idData = JSON.parse(fs.readFileSync(idPath, 'utf8'));

    const missingKeys = [];

    function compare(obj1, obj2, prefix = '') {
      for (const key in obj1) {
        const fullKey = prefix ? `${prefix}.${key}` : key;
        if (!(key in obj2)) {
          missingKeys.push(fullKey);
        } else if (typeof obj1[key] === 'object' && obj1[key] !== null) {
          compare(obj1[key], obj2[key], fullKey);
        }
      }
    }

    compare(hiData, idData);

    if (missingKeys.length > 0) {
      report[file] = missingKeys;
    }
  } catch (e) {
    report[file] = `ERROR: ${e.message}`;
  }
});

fs.writeFileSync('parity_report.json', JSON.stringify(report, null, 2));
console.log('Parity report generated in parity_report.json');
