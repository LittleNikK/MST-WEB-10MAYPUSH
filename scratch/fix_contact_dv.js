const fs = require('fs');
const dvPath = 'c:/new-mst-portal-web-staging-dev/src/i18n/dv/contact.json';
const dv = JSON.parse(fs.readFileSync(dvPath, 'utf8'));

// Fix contactPage structure
const cp = dv.contactPage;
cp.headerTitle = "ގުޅޭނެ މަޢުލޫމާތު";
cp.headerDesc = "ސުވާލެއް އޮތްތަ ނުވަތަ އެހީތެރިކަމެއް ބޭނުންވޭތަ؟ އަހަރެމެން މިތިބީ އެހީވާން ތައްޔާރަށް! ވަކިވަކި ކަންކަމުގައި އެހީތެރިވުމަށް އަހަރެމެންގެ ސަޕޯޓް ޓީމާ ގުޅުއްވާ. ތިބާގެ ޚިޔާލަކީ އަހަރެމެންނަށް ވަރަށް މުހިންމު އެއްޗެކެވެ. އަހަރެމެންނާ ގުޅުމަށް މެސެޖެއް ކޮށްލައްވާ — މިއަދުވެސް ގުޅުއްވާ!";
cp.detailsBtn = "ގުޅޭނެ ތަފްޞީލު";
cp.detailsTitle = "ގުޅޭނެ ތަފްޞީލު.";
cp.detailsDesc = "ސުވާލެއް އޮތްތަ ނުވަތަ އެހީތެރިކަމެއް ބޭނުންވޭތަ؟ އަހަރެމެން މިތިބީ އެހީވާން – މިއަދުވެސް ގުޅުއްވާ!";
cp.findUsTitle = "އަހަރެމެން ހޯއްދަވާ";
cp.companyName = "M/s. މާސްޓަރސްޓްރޯކް ޓެކްނޯސޮފްޓް ޕީ. ލިމިޓެޑް";
cp.addressLine1 = "ކޮހިނޫރު ވޯލްޑް ޓަވާރސް، ޔުނިޓް ނަންބަރު 403،";
cp.addressLine2 = "ޓަވަރު 3، 4 ވަނަ ފްލޯ، އޯލްޑް ޕޫނޭ - މުމްބާއީ ހައިވޭ، ރާންކާ ޖުވެލާރސް ކުރިމަތި،";
cp.addressLine3 = "ޕިމްޕްރީ، ޕޫނޭ، އިންޑިއާ";
cp.pin = "ޕިން: 411018";
cp.contactUsTitle = "އަހަރެމެންނާ ގުޅުއްވާ";
cp.emailLabel = "އީމެއިލް:";

// Remove non-standard keys
delete cp.descriptionLine1;
delete cp.descriptionLine2;
delete cp.descriptionLine3;

fs.writeFileSync(dvPath, JSON.stringify(dv, null, 2));
console.log('Restructured contact.json in Dhivehi');
