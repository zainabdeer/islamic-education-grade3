#!/usr/bin/env python3
"""يكتب js/assets.js بقائمة الصور الموجودة فعلًا، حتى لا يعرض الموقع صورة مفقودة."""
import os, json
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
files = []
for d, _, fs in [w for top in ('img','audio') for w in os.walk(os.path.join(root, top))]:
    for f in fs:
        if f.lower().endswith(('.png', '.webp', '.jpg', '.jpeg', '.svg', '.mp3')):
            files.append(os.path.relpath(os.path.join(d, f), root).replace(os.sep, '/'))
files.sort()
open(os.path.join(root, 'js', 'assets.js'), 'w').write('/* مولَّد تلقائيًّا بواسطة tools/manifest.py */\nconst HAVE = new Set(' + json.dumps(files, ensure_ascii=False) + ');\n')
print(len(files), 'images')
