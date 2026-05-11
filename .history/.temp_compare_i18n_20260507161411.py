import json
from pathlib import Path

bn_dir = Path('src/i18n/bn')
dv_dir = Path('src/i18n/dv')


def keys(obj, prefix=''):
    ks = set()
    if isinstance(obj, dict):
        for k, v in obj.items():
            np = f'{prefix}.{k}' if prefix else k
            ks.add(np)
            ks |= keys(v, np)
    elif isinstance(obj, list):
        for item in obj:
            ks |= keys(item, prefix)
    return ks

errors = []
for bn_file in sorted(bn_dir.glob('*.json')):
    dv_file = dv_dir / bn_file.name
    if not dv_file.exists():
        errors.append((bn_file.name, 'missing_file', ''))
        continue
    try:
        bn_data = json.loads(bn_file.read_text(encoding='utf-8'))
    except Exception as e:
        errors.append((bn_file.name, 'bn_parse', str(e)))
        continue
    try:
        dv_data = json.loads(dv_file.read_text(encoding='utf-8'))
    except Exception as e:
        errors.append((bn_file.name, 'dv_parse', str(e)))
        continue
    bn_keys = keys(bn_data)
    dv_keys = keys(dv_data)
    missing = sorted(k for k in bn_keys if k not in dv_keys)
    extra = sorted(k for k in dv_keys if k not in bn_keys)
    if missing or extra:
        errors.append((bn_file.name, 'diff', {'missing': missing, 'extra': extra}))

print('files compared', len(list(bn_dir.glob('*.json'))))
print('issues', len(errors))
for e in errors:
    print(e)
