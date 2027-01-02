"""python3 find.py 词 [词 ...]   在录音库里按文件名找。多个词是「或」。"""
import os, re, sys, subprocess
for root in ("/tmp/lib/CC0-Public-Domain-Sounds", "/tmp/lib/game-sfx-skill/packs"):
    for d, _, fs in os.walk(root):
        if ".git" in d: continue
        for f in sorted(fs):
            p = os.path.join(d, f)
            if re.search(r"\.(wav|ogg|flac|mp3)$", f, re.I) and re.search("|".join(sys.argv[1:]), p[len(root):], re.I): print(p)
