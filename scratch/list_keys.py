import re
with open('src/i18n/hi/usecase_details.json', 'r', encoding='utf-8') as f:
    for i, line in enumerate(f):
        if re.match(r'^\s{2}"[A-Z]+":', line):
            print(f"{i+1}: {line.strip()}")
