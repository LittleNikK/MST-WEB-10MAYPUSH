import re
with open('src/i18n/uk/usecase_details.json', 'r', encoding='utf-8', errors='replace') as f:
    for i, line in enumerate(f):
        if re.match(r'^\s{2}"[A-Z]+":', line):
            print(f"{i+1}: {line.strip()}")
