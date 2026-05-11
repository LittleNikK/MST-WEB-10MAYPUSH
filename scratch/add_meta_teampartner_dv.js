const fs = require('fs');
const dvPath = 'c:/new-mst-portal-web-staging-dev/src/i18n/dv/teampartner.json';
const dv = JSON.parse(fs.readFileSync(dvPath, 'utf8'));

dv.meta = {
  "title": "ޓީމާއި ޕާޓްނަރުން | MST ބްލޮކްޗެއިން",
  "description": "މަރުކަޒީ ނޫން ވިޔަފާރިތަކާއި Web3 އީޖާދުތަކަށް އިންޑިއާގެ ފުރަތަމަ ލޭޔަރ 1 ޕްލެޓްފޯމް ބިނާކުރާ MST ބްލޮކްޗެއިން ޓީމާއި ޕާޓްނަރުންނާ ބައްދަލުކޮށްލައްވާ.",
  "keywords": "MST Blockchain Team, Strategic Partners, Layer 1 Blockchain India, Blockchain Developers, Enterprise Blockchain",
  "ogTitle": "ޓީމާއި ޕާޓްނަރުން | MST ބްލޮކްޗެއިން",
  "ogDescription": "MST ބްލޮކްޗެއިންގެ ކުރިއެރުމާއި، އީޖާދުތަކާއި، ދުނިޔޭގެ ފެންވަރުގައި މަސައްކަތްކުރާ ތަޖުރިބާކާރުންނާއި ޕާޓްނަރުން ދެނެގަނެލައްވާ.",
  "twitterTitle": "ޓީމާއި ޕާޓްނަރުން | MST ބްލޮކްޗެއިން",
  "twitterDescription": "އިންޑިއާގެ ކުރިއަރާފައިވާ ބްލޮކްޗެއިންއަށް ބާރުދޭ ލީޑަރުންނާއި އިކޯސިސްޓަމް ބައިވެރިން."
};

fs.writeFileSync(dvPath, JSON.stringify(dv, null, 2));
console.log('Added meta section to teampartner.json in Dhivehi');
