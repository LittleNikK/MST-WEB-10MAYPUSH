import re
from pathlib import Path
root = Path('src')
pattern = re.compile(r'useTranslation\(\s*(?:\[([^\]]+)\]|(["\'])(.*?)\2)')
all_namespaces = set()
for path in root.rglob('*.[jt]s*'):
    try:
        text = path.read_text(encoding='utf-8', errors='ignore')
    except Exception:
        continue
    for m in pattern.finditer(text):
        if m.group(1):
            entries = [p.strip().strip('"\'') for p in m.group(1).split(',')]
            all_namespaces.update(entries)
        else:
            all_namespaces.add(m.group(3))
print('namespace count', len(all_namespaces))
print('\n'.join(sorted(all_namespaces)))
