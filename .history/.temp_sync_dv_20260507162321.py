import json
from pathlib import Path

bn_dir = Path('src/i18n/bn')
dv_dir = Path('src/i18n/dv')
files = ['amlpolicy.json','ecosystem.json','homepage.json','learn_details.json','terms.json','usecase_details.json']

def sync(bn, dv, path=''):
    if isinstance(bn, dict) and isinstance(dv, dict):
        extra = [k for k in dv if k not in bn]
        for k in extra:
            print(f'Remove extra key {path + k}')
            del dv[k]
        for k, v in bn.items():
            if k not in dv:
                dv[k] = v
                print(f'Add missing key {path + k}')
            else:
                sync(v, dv[k], path + k + '.')

for fname in files:
    bn_path = bn_dir / fname
    dv_path = dv_dir / fname
    bn = json.loads(bn_path.read_text(encoding='utf-8'))
    dv = json.loads(dv_path.read_text(encoding='utf-8'))
    sync(bn, dv)
    dv_path.write_text(json.dumps(dv, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print('Wrote', fname)
