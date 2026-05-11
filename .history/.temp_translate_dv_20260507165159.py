import json
from pathlib import Path
from googletrans import Translator

translator = Translator()

def translate_value(value, src='bn', dest='dv'):
    if isinstance(value, str):
        try:
            translated = translator.translate(value, src=src, dest=dest)
            return translated.text
        except Exception as e:
            print(f"Translation failed for: {value[:50]}... Error: {e}")
            return value  # fallback to original
    elif isinstance(value, dict):
        return {k: translate_value(v, src, dest) for k, v in value.items()}
    elif isinstance(value, list):
        return [translate_value(item, src, dest) for item in value]
    else:
        return value

dv_dir = Path('src/i18n/dv')
files = [
    'about.json', 'ambassador.json', 'amlpolicy.json', 'blockvalidation.json',
    'buildonmst.json', 'cancellation.json', 'common.json', 'community.json',
    'contact.json', 'daoandmstchain.json', 'ecosystem.json', 'evmblockchain.json',
    'footer.json', 'fractionalnode.json', 'header.json', 'homepage.json',
    'kycpolicy.json', 'learn_details.json', 'mstresearch.json', 'notfound.json',
    'partners.json', 'privacy.json', 'solutions.json', 'teampartner.json',
    'terms.json', 'transparency.json', 'usecase_details.json', 'vision.json'
]

for fname in files:
    fpath = dv_dir / fname
    if not fpath.exists():
        print(f"Skipping {fname}, not found")
        continue
    try:
        with open(fpath, 'r', encoding='utf-8') as f:
            data = json.load(f)
        translated_data = translate_value(data)
        with open(fpath, 'w', encoding='utf-8') as f:
            json.dump(translated_data, f, ensure_ascii=False, indent=2)
        print(f"Translated {fname}")
    except Exception as e:
        print(f"Error processing {fname}: {e}")
