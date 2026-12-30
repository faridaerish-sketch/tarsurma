"""Claude сілтемесіне арналған жинақ: барлық сурет пен дыбысты бір assets.js файлына салады.
Қолдану: python3 build.py <шығатын қалта>"""
import base64, json, pathlib, shutil, sys
here, out = pathlib.Path(__file__).parent, pathlib.Path(sys.argv[1])
out.mkdir(parents=True, exist_ok=True)
mime = {'.webp': 'image/webp', '.mp3': 'audio/mpeg'}
pack = {f.relative_to(here).as_posix(): f'data:{mime[f.suffix]};base64,' + base64.b64encode(f.read_bytes()).decode()
        for d in ('img', 'audio') for f in sorted((here / d).glob('*')) if f.suffix in mime}
(out / 'assets.js').write_text('const PACK_DATA = ' + json.dumps(pack, indent=0) + ';\nglobalThis.PACK = PACK_DATA;\n')
for f in ('style.css', 'words.js', 'app.js'):
    shutil.copy(here / f, out / f)
html = (here / 'index.html').read_text()
(out / 'index.html').write_text(html.replace('<script src="words.js">', '<script src="assets.js"></script>\n<script src="words.js">'))
