#!/usr/bin/env python3
"""Construye index.html y sw.js a partir de src/. Uso: python3 build.py"""
import pathlib, hashlib
R = pathlib.Path(__file__).parent; S = R / "src"
css = (S/"style.css").read_text().replace("/*@FONTS@*/", (S/"fonts.css").read_text()) + "\n" + (S/"style_extra.css").read_text()
order = ["format.js", "logic.js", "data_drugs.js", "drug_render.js", "data_hems.js", "data_topics.js", "data_fichas.js", "data_ficha_txt.js", "data_dotacion.js", "data_calcs.js", "data_chapters.js", "engine.js"]
js = "\n".join((S/f).read_text() for f in order)
html = (S/"shell.html").read_text().replace("/*@CSS@*/", css).replace("/*@JS@*/", js)
(R/"index.html").write_text(html)
ver = hashlib.sha1(html.encode()).hexdigest()[:10]
(R/"sw.js").write_text((R/"sw.template.js").read_text().replace("@VERSION@", ver))
print("index.html", len(html), "bytes · caché", ver)
