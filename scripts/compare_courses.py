import hashlib
from pathlib import Path
p1=Path('c:/Users/MANJUNATH B G/adeptskil/courses.html')
p2=Path('c:/Users/MANJUNATH B G/adeptskil/courses_restored.html')

h1=hashlib.md5(p1.read_bytes()).hexdigest()
h2=hashlib.md5(p2.read_bytes()).hexdigest()
print('courses.html:', p1.stat().st_size, h1)
print('courses_restored.html:', p2.stat().st_size, h2)
print('Equal:', h1==h2)
