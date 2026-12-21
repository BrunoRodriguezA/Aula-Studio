"""Ejecutar con python src/build.py para regenerar el HTML sin dependencias."""
import json
from pathlib import Path

src = Path(__file__).resolve().parent

def read(name):
    return (src / name).read_text(encoding="utf-8-sig").strip()

data = json.loads(read("data.json"))
lessons = {}
for domain in range(1, 6):
    module = json.loads(read(f"d{domain}.json"))
    data["refs"].update(module["sources"])
    expected = {str(i) for i, card in enumerate(data["cards"]) if card[0] == domain}
    assert set(module["lessons"]) == expected, domain
    lessons.update(module["lessons"])
assert len({l["question"]["q"] for l in lessons.values()}) == len(data["cards"])
for i,lesson in lessons.items():
    note = data["notes"][int(i)]
    note["refs"] = list(dict.fromkeys(note["refs"] + lesson.pop("refs")))
    if "compare" in lesson:
        note["compare"] = lesson.pop("compare")
    assert note["compare"]["rows"] and lesson["definition"]
    assert all(len(lesson[k])>=2 and all(lesson[k]) for k in ("deeper","scenario"))
    assert len(lesson["vocab"]) == 4
    assert all(len(row)==2 and all(row) for row in lesson["vocab"] + note["compare"]["rows"])
    q=lesson["question"]
    assert len(set(q["options"])) == len(q["options"]) == len(q["why"]) == 4 and all(q["why"] + q["options"])
    assert q["key"] in list("ABCD") and q["q"].endswith("?")
    note["lesson"] = lesson
ids = set()
for q in data["questions"]:
    if (q["id"] in ids or q["d"] not in range(1, 6)
        or q["key"] not in list("ABCD") or len(q["why"]) != 4
        or len(q["options"]) != 4 or not all(q["why"] + q["options"])
        or not all(q[k] for k in ("id", "q", "src", "tema"))):
        raise ValueError(f"Revisa {q['id']}")
    ids.add(q["id"])

assert len(data["notes"]) == len(data["cards"])
for q in data["questions"]:
    assert q["card"] in range(len(data["cards"])), q["id"]
for card, note in zip(data["cards"], data["notes"]):
    assert str(card[0]) == note["code"][0]
    assert all(k in data["refs"] for k in note["refs"])

html = read("template.html")
html = html.replace("/*STYLE*/", "\n".join(map(read, ("style.css", "studio.css", "interface.css", "lessons.css"))))
scripts = ("app.js", "dashboard.js", "study.js", "labs.js", "interface.js", "lessons.js")
html = html.replace("/*APP*/", chr(10).join(map(read, scripts)) + chr(10) + "render();")
content = json.dumps(data, ensure_ascii=False, indent=2).replace("<", r"\u003c")
html = html.replace("/*DATA*/", content)
(src.parent / "index.html").write_text(html, encoding="utf-8")
print(len(ids), "preguntas,", len(data["cards"]), "fichas,", len(data["terms"]), "entradas de glosario")

