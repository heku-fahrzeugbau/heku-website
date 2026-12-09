"""Render dimensioned shop drawings from the variant selector (not feed images)."""
from pathlib import Path
import re
root = Path(__file__).resolve().parents[1]
out = root / 'assets/img/u-buegel-masse'
out.mkdir(exist_ok=True)
html = (root / 'shop.html').read_text(encoding='utf-8')
variants = re.findall(r'<option value="(\d+)" data-cent="\d+">M(\d+) · (\d+) × (\d+) mm · G (\d+) mm</option>', html)
assert len(variants) == 10
for sku, *dims in variants:
    m,b,l,g = map(int,dims)
    # Inner width and height, thread length and rod thickness share one scale.
    scale = 200/l
    a,z = (180-b*scale/2,180+b*scale/2)
    d,gy = m*scale,70+g*scale
    x,y = a-d/2,z+d/2
    bottom = 270+d/2
    svg = f"""<svg xmlns="http://www.w3.org/2000/svg" width="360" height="320" viewBox="0 0 360 320" role="img" aria-labelledby="t description">
<title id="t">U-Bügel M{m}: B {b} mm, L {l} mm, G {g} mm</title>
<desc id="description">Innenbreite zwischen den Schenkeln, Innenlänge vom inneren Bügelgrund bis zum freien Ende, Gewindelänge vom freien Ende bis zum Gewindeauslauf. Schematische Darstellung.</desc>
<defs><marker id="arrow" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="7" refX="8" refY="3.5" orient="auto-start-reverse"><path d="M0 0L8 3.5 0 7Z" fill="#075a71"/></marker><pattern id="thread" width="6" height="5" patternUnits="userSpaceOnUse"><path d="M-1 4L7 1" stroke="#424c55"/></pattern></defs>
<rect width="360" height="320" fill="white"/>
<path d="M{x:.2f} 70V{bottom-12:.2f}Q{x:.2f} {bottom:.2f} {x+12:.2f} {bottom:.2f}H{y-12:.2f}Q{y:.2f} {bottom:.2f} {y:.2f} {bottom-12:.2f}V70" fill="none" stroke="#48535a" stroke-width="{d:.2f}"/>
<g fill="url(#thread)" style="background:white"><path d="M{a-d:.2f} 70h{d:.2f}V{gy:.2f}h-{d:.2f}Z M{z:.2f} 70h{d:.2f}V{gy:.2f}h-{d:.2f}Z" fill="#c6ced5"/><path d="M{a-d:.2f} 70h{d:.2f}V{gy:.2f}h-{d:.2f}Z M{z:.2f} 70h{d:.2f}V{gy:.2f}h-{d:.2f}Z"/></g>
<path d="M{a:.2f} 68V35 M{z:.2f} 68V35 M{a-d:.2f} 70H77 M180 270H77 M{z+d:.2f} 70H282 M{z+d:.2f} {gy:.2f}H282" fill="none" stroke="#598593" stroke-dasharray="3 2"/>
<g fill="none" stroke="#075a71" stroke-width="1.7" marker-start="url(#arrow)" marker-end="url(#arrow)"><path d="M{a:.2f} 42H{z:.2f}"/><path d="M84 70V270"/><path d="M275 70V{gy:.2f}"/></g>
<g fill="#075a71" font-family="Arial,sans-serif" font-weight="bold" font-size="17" text-anchor="middle"><text x="180" y="29">B {b} mm</text><text x="76" y="175" text-anchor="end">L {l} mm</text><text x="283" y="{(70+gy)/2+5:.2f}" text-anchor="start">G {g} mm</text></g>
<text x="180" y="309" text-anchor="middle" fill="#414b53" font-family="Arial,sans-serif" font-size="15">M{m} · Maßskizze</text>
</svg>"""
    (out / f'{sku}.svg').write_text(svg,encoding='utf-8')
