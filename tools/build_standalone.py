"""Genera dist/solvet-feria.html: un solo archivo con CSS, JS, imágenes y fuentes embebidas.

Uso:  python3 tools/build_standalone.py
"""
import base64
import mimetypes
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
MIME = {'.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png', '.jpg': 'image/jpeg'}


def data_uri(path: pathlib.Path) -> str:
    mime = MIME.get(path.suffix) or mimetypes.guess_type(path.name)[0] or 'application/octet-stream'
    return f"data:{mime};base64,{base64.b64encode(path.read_bytes()).decode()}"


def inline_assets(text: str, base: pathlib.Path) -> str:
    def repl(m):
        rel = m.group(1)
        p = (base / rel).resolve()
        return data_uri(p) if p.exists() else rel
    return re.sub(r'((?:\.\./)?(?:assets/)?(?:img|fonts)/[\w\-./]+?\.(?:webp|svg|woff2|png|jpg))', repl, text)


html = (ROOT / 'index.html').read_text(encoding='utf-8')
css = inline_assets((ROOT / 'assets/css/styles.css').read_text(encoding='utf-8'), ROOT / 'assets/css')

html = re.sub(r'\s*<link rel="preload"[^>]*>', '', html)
html = html.replace('<link rel="stylesheet" href="assets/css/styles.css">', f'<style>\n{css}\n</style>')


def inline_script(m):
    js = inline_assets((ROOT / m.group(1)).read_text(encoding='utf-8'), ROOT)
    return '<script>\n' + js.replace('</script', '<\\/script') + '\n</script>'


html = re.sub(r'<script src="(assets/js/[\w\-.]+\.js)"></script>', inline_script, html)
html = inline_assets(html, ROOT)

out = ROOT / 'dist' / 'solvet-feria.html'
out.parent.mkdir(exist_ok=True)
out.write_text(html, encoding='utf-8')
print(f'{out.relative_to(ROOT)}  ({out.stat().st_size / 1024:.0f} KB)')
