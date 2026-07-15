import re
from pathlib import Path

ORDER = ['leadership','career','soft-skills','project','business','agile','security','data','software','cloud','construction','azure']

p = Path(r'c:\Users\MANJUNATH B G\adeptskil\courses.html')
text = p.read_text(encoding='utf-8')

start_marker = '<section class="courses-section">'
start = text.find(start_marker)
if start == -1:
    print('start marker not found')
    raise SystemExit(1)
end = text.find('</section>', start)
if end == -1:
    print('end marker not found')
    raise SystemExit(1)

prefix = text[:start+len(start_marker)]
suffix = text[end:]

middle = text[start+len(start_marker):end]

# find all header+grid pairs
pattern = re.compile(r'(\s*<div[^>]+id="(?P<id>' + '|'.join(ORDER) + r')"[\s\S]*?<div class="courses-grid">[\s\S]*?</div>)', re.IGNORECASE)
blocks = {m.group('id'): m.group(1) for m in pattern.finditer(middle)}

# Ensure we captured blocks
missing = [o for o in ORDER if o not in blocks]
if missing:
    print('Missing sections:', missing)

# Build new middle content in ORDER
new_middle = '\n'
for oid in ORDER:
    blk = blocks.get(oid)
    if blk:
        new_middle += blk + '\n\n'

# Write back
new_text = prefix + new_middle + suffix
p.write_text(new_text, encoding='utf-8')
print('Reordered sections written to courses.html')
