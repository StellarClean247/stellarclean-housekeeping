#!/usr/bin/env python3
"""Rebuild the Stellar Wellness section inside index.html from tools/wellness/*.js and wellness.css.
Run: python3 tools/inject_wellness.py   (safe to re-run; replaces the previous build)."""
import re, os
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); W=os.path.join(R,'tools','wellness')
rd=lambda f: open(os.path.join(W,f),encoding='utf-8').read()
js='\n'.join(rd(f) for f in ['figure.js','poses.js','data1.js','data2.js','data3.js','ui.js','figure2.js','hands.js','print.js','more1.js','more2.js'])
css=rd('wellness.css')+'\n'+rd('print.css')+'\n'+rd('more.css')
p=os.path.join(R,'index.html'); s=open(p,encoding='utf-8').read()
assert '</script>' not in js
JS='/*WELL:START*/\n'+js+'\n/*WELL:END*/\n'
if '/*WELL:START*/' in s: s=re.sub(r'/\*WELL:START\*/.*?/\*WELL:END\*/\n',lambda m:JS,s,flags=re.S)
else:
    k='/* ---- navigation ---- */'; assert k in s; s=s.replace(k,JS+k,1)
CS='/*WELLCSS:START*/\n'+css+'\n/*WELLCSS:END*/\n'
if '/*WELLCSS:START*/' in s: s=re.sub(r'/\*WELLCSS:START\*/.*?/\*WELLCSS:END\*/\n',lambda m:CS,s,flags=re.S)
else:
    i=s.find('.rfl{'); j=s.find('</style>',i); assert i>0 and j>0; s=s[:j]+CS+s[j:]
hook="else if(r==='wellness'||r.indexOf('wellness/')===0){var wp=r.split('/');wellPage(wp[1]||'',wp[2]||'')}"
if hook not in s:
    k="else if(r==='anatomy')anaPage();"; assert k in s; s=s.replace(k,k+hook,1)
open(p,'w',encoding='utf-8').write(s); print('ok',len(js),len(css))
