const fs = require('fs');
const path = require('path');

const dvDir = 'c:/new-mst-portal-web-staging-dev/src/i18n/dv';
const files = fs.readdirSync(dvDir).filter(f => f.endsWith('.json'));

const latinRegex = /[a-zA-Z]/;
const thaanaRegex = /[\u0780-\u07BF]/;

files.forEach(f => {
    const content = fs.readFileSync(path.join(dvDir, f), 'utf8');
    let dv;
    try {
        dv = JSON.parse(content);
    } catch (e) {
        console.log(`[ERROR] Parsing ${f}: ${e.message}`);
        return;
    }

    const checkObj = (obj, prefix = '') => {
        for (let k in obj) {
            const val = obj[k];
            const currentPath = prefix ? `${prefix}.${k}` : k;

            if (typeof val === 'string') {
                // Skip URLs, tech terms, etc.
                if (val.startsWith('http') || val.length < 5) continue;
                
                // If it has Latin but NO Thaana, it's probably untranslated English
                if (latinRegex.test(val) && !thaanaRegex.test(val)) {
                    // Check if it's a known tech term or address
                    const technicalTerms = ['MST', 'Blockchain', 'EVM', 'Hardhat', 'MetaMask', 'Solidity', 'JSON', 'API', 'Web3', 'KYC', 'AML', 'DAO', 'MPC', 'PoSA', 'TPS', 'MSTScan', 'MSTC'];
                    const isTech = technicalTerms.some(term => val.includes(term)) && val.length < 50;
                    
                    if (!isTech) {
                        console.log(`[ENGLISH DETECTED] File: ${f}, Key: ${currentPath}, Value: "${val}"`);
                    }
                }
            } else if (typeof val === 'object' && val !== null && !Array.isArray(val)) {
                checkObj(val, currentPath);
            } else if (Array.isArray(val)) {
                val.forEach((item, index) => {
                    if (typeof item === 'string') {
                         if (latinRegex.test(item) && !thaanaRegex.test(item)) {
                             console.log(`[ENGLISH DETECTED] File: ${f}, Key: ${currentPath}[${index}], Value: "${item}"`);
                         }
                    } else if (typeof item === 'object') {
                        checkObj(item, `${currentPath}[${index}]`);
                    }
                });
            }
        }
    };

    checkObj(dv);
});
