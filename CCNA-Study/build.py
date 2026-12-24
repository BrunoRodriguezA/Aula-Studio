"""Construye una copia autónoma del curso de CCNA, sin datos de usuario."""
import re
from pathlib import Path

course = Path(__file__).resolve().parent


def inline(match):
    css, js = match.groups()
    path = (course / (css or js)).resolve()
    assert path.parent in (course, course.parent / "studio")
    tag = "style" if css else "script"
    text = path.read_text(encoding="utf-8")
    assert f"</{tag}" not in text.lower()
    return f"<{tag}>\n{text}\n</{tag}>"


html = (course / "index.html").read_text(encoding="utf-8")
html = html.replace('<html lang="es">', '<html lang="es" data-portable>')
html = re.sub(r'<link rel="stylesheet" href="([^"]+)">|<script src="([^"]+)"></script>', inline, html)
assert "<script src=" not in html and "<link rel=" not in html
out = course.parent / "CCNA-Offline.html"
# Mantén los finales de línea de la copia portátil en cualquier plataforma.
out.write_bytes(html.replace("\n", "\r\n").encode("utf-8"))
print(out)
