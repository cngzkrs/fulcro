#!/usr/bin/env python3
"""i18n/strings.json -> i18n.js (the page reads window.I18N)."""
import json, os
here = os.path.dirname(os.path.abspath(__file__))
d = json.load(open(os.path.join(here, 'strings.json'), encoding='utf-8'))
en = d['en']
for lang, t in d.items():
    missing = [k for k in en if not t.get(k)]
    if missing:
        print(lang, 'missing', missing)
open(os.path.join(here, '..', 'i18n.js'), 'w', encoding='utf-8').write(
    '// Generated from i18n/strings.json by i18n/build.py; edit the JSON.\nwindow.I18N = '
    + json.dumps(d, ensure_ascii=False) + ';\n')
print(len(d), 'languages')
