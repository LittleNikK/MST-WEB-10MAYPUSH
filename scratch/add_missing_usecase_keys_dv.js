const fs = require('fs');
const dvPath = 'c:/new-mst-portal-web-staging-dev/src/i18n/dv/usecase_details.json';
const dv = JSON.parse(fs.readFileSync(dvPath, 'utf8'));

// EWA
dv.EWA.proofs_title = "ކޮންޓްރޯލްތަކާއި ސައްހަކަން";
dv.EWA.proofs_desc = "މި މޮޑިއުލްގައި ހިމެނޭ ހުރިހާ މުޢާމަލާތްތަކަކީ ބްލޮކްޗެއިންގައި ރައްކާތެރިކަމާއެކު ރެކޯޑް ކުރެވިފައިވާ ކަންކަމެވެ.";

// HR
dv.HR.cta_title = "ޚިދުމަތް ފައްޓަވާ";
dv.HR.cta_desc = "ޞިއްޙީ ރެކޯޑްތައް ރައްކާތެރިކަމާއެކު ބެލެހެއްޓުމަށް MST ބޭނުންކުރައްވާ.";

// LRW
dv.LRW.table_row_2_mst = "200 MST";

// LR
dv.LR.placeholder = "ބިން ނުވަތަ ޕްލޮޓް ނަންބަރު ލިޔުއްވާ...";
dv.LR.proof_3_alt = "ލޭންޑް އޮތޯރިޓީ ވެރިފިކޭޝަން";

// CCT
dv.CCT.proof_1_alt = "އެމިޝަން ރިޕޯޓް";
dv.CCT.proof_2_alt = "ކާބަން ކްރެޑިޓް ވެރިފިކޭޝަން";
dv.CCT.proof_3_alt = "ތާޑް ޕާޓީ އޮޑިޓް";

// DSP
dv.DSP.creator_flow_title = "ކްރިއޭޓަރުންގެ މަރުހަލާ";
dv.DSP.verifier_flow_title = "ވެރިފައިކުރާ ފަރާތްތަކުގެ މަރުހަލާ";

// DV
dv.DV.creator_flow_title = "ވޯޓް އިންތިޒާމްކުރާ ފަރާތުގެ މަރުހަލާ";
dv.DV.verifier_flow_title = "ވޯޓްލާ ފަރާތްތަކުގެ މަރުހަލާ";

fs.writeFileSync(dvPath, JSON.stringify(dv, null, 2));
console.log('Added missing keys to usecase_details.json in Dhivehi');
