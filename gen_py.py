"""Bikin src/pysrc.ts dari file Python di src/py/ (dipakai engine di browser)."""
import os, json

d = 'src/py'
files = sorted(f for f in os.listdir(d) if f.endswith('.py'))
parts = []
for f in files:
    src = open(os.path.join(d, f), encoding='utf8').read()
    parts.append('    ' + json.dumps(f) + ': ' + json.dumps(src))
out = ('// Dibuat otomatis oleh gen_py.py dari src/py/*.py. Jangan diedit tangan.\n'
       'export const PYSRC: Record<string, string> = {\n' + ',\n'.join(parts) + '\n};\n')
open('src/pysrc.ts', 'w', encoding='utf8').write(out)
print('pysrc.ts', len(out), 'bytes,', len(files), 'file')
