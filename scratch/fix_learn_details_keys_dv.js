const fs = require('fs');
const dvPath = 'c:/new-mst-portal-web-staging-dev/src/i18n/dv/learn_details.json';
const dv = JSON.parse(fs.readFileSync(dvPath, 'utf8'));

// BV meta
dv.BV.meta = {
  "title": dv.BV.seo_title || "ބްލޮކް ވެލިޑޭޝަން މަރުހަލާ | MST ބްލޮކްޗެއިން",
  "description": dv.BV.seo_desc || "MST ޗެއިންގައި PoSA ބޭނުންކޮށްގެން ބްލޮކްތައް ވެރިފައިކުރާ ގޮތް ދަސްކުރައްވާ.",
  "keywords": dv.BV.seo_keywords || "Block Validation, MST Blockchain, PoSA"
};

// DAO meta
dv.DAO.meta = {
  "title": dv.DAO.seo_title || "MST DAO | މަރުކަޒީ ނޫން ގަވަރނަންސް",
  "description": dv.DAO.seo_desc || "DAO މެދުވެރިކޮށް MST ޗެއިންގެ ނިންމުންތަކުގައި ބައިވެރިވެވަޑައިގަންނަވާ.",
  "keywords": dv.DAO.seo_keywords || "MST DAO, Blockchain Governance"
};

// GR meta
dv.GR.meta = {
  "title": dv.GR.seo_title || "MST ގްރާންޓްސް | MST ޗެއިންގައި ބިނާކުރައްވާ",
  "description": dv.GR.seo_desc || "ޑިވެލޮޕަރުންނަށް ހާއްސަ MST ގްރާންޓްތަކާ ބެހޭ މަޢުލޫމާތު.",
  "keywords": dv.GR.seo_keywords || "MST Grants, Web3 Funding"
};

// CA
dv.CA.hero_title = "Web3 ދުނިޔޭގައި ތިޔަބޭފުޅުންގެ ކެރިއަރ ބިނާކުރައްވާ";
dv.CA.meta = {
  "title": dv.CA.seo_title || "ކެރިއަރ | MST ބްލޮކްޗެއިން އާ ގުޅިލައްވާ",
  "description": dv.CA.seo_desc || "Web3 ދާއިރާއިން ވަޒީފާގެ ފުރުސަތުތައް.",
  "keywords": dv.CA.seo_keywords || "MST Careers, Web3 Jobs"
};

// TM
dv.TM.hero_title_1 = "އަހަރެމެންގެ ޓީމު";
dv.TM.hero_title_2 = "އާ ބައްދަލުކޮށްލައްވާ";
dv.TM.hero_desc_1 = "މުހިންމު ބައިވެރިން:";
dv.TM.hero_desc_2 = "MST އިކޯސިސްޓަމްގެ ފަހަތުގައި ތިއްބެވި ބޭފުޅުން.";
dv.TM.meta = {
  "title": dv.TM.seo_title || "ޓީމު | MST ބްލޮކްޗެއިން",
  "description": dv.TM.seo_desc || "MST ގެ މުހިންމު ބައިވެރިން.",
  "keywords": dv.TM.seo_keywords || "MST Team, Web3 Experts"
};

// CU
dv.CU.meta = {
  "title": dv.CU.seo_title || "ގުޅުމަށް | MST ބްލޮކްޗެއިން ސަޕޯޓް",
  "description": dv.CU.seo_desc || "އެހީތެރިކަމަށް އެދުމަށް ގުޅުއްވާ.",
  "keywords": dv.CU.seo_keywords || "Contact MST Blockchain"
};

// TR
dv.TR.meta = {
  "title": dv.TR.seo_title || "ޓްރާންސްޕޭރެންސީ | MST ޗެއިން",
  "description": dv.TR.seo_desc || "ލައިވް ނެޓްވޯކް މަޢުލޫމާތާއި ޓޯކަން ސަޕްލައި ބައްލަވާލައްވާ.",
  "keywords": dv.TR.seo_keywords || "MST Transparency, Token Supply"
};

fs.writeFileSync(dvPath, JSON.stringify(dv, null, 2));
console.log('Fixed meta and hero keys in learn_details.json');
