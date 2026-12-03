"""
Miroir de rendu des diapositives du deck.

Le sandbox n'a pas de navigateur : on reconstitue en SVG la géométrie de
`SlideView.tsx` (trois compositions) avec les vraies métriques des polices,
puis on compose la gravure dessous. Sert à vérifier chaque diapositive une
par une, sur les défauts que le HTML ne laisse pas voir : collisions,
débordements, hiérarchie, lisibilité à distance.

Ce n'est pas la source de vérité du rendu — c'est un instrument de contrôle.
Usage : python generer_miroir.py
"""

import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from fontTools.ttLib import TTFont

# ---------------------------------------------------------------- polices
FONT_DIR = os.path.expanduser("~/.fonts")
FONTS = {
    "display700": "cormorant-garamond-latin-700-normal.ttf",
    "display600": "cormorant-garamond-latin-600-normal.ttf",
    "display400": "cormorant-garamond-latin-600-normal.ttf",  # italique simulée
    "body": "source-serif-4-latin-400-normal.ttf",
    "ui": "jost-latin-400-normal.ttf",
    "ui500": "jost-latin-500-normal.ttf",
}
_cache = {}

# librsvg résout les familles par fontconfig, qui n'est pas installé ici : le
# nom de famille sert de clé, il doit correspondre EXACTEMENT à celui du TTF.
# « display600 » retombait sur DejaVu Sans, deux fois plus large que
# Cormorant — d'où de faux débordements dans le miroir.
FAMILLES = {
    "display700": "Cormorant Garamond Light",
    "display600": "Cormorant Garamond Light SemiBold",
    "display400": "Cormorant Garamond Light SemiBold",
    "body": "Source Serif 4",
    "ui": "Jost",
    "ui500": "Jost Medium",
}


def metriques(nom):
    if nom not in _cache:
        f = TTFont(os.path.join(FONT_DIR, FONTS[nom]))
        _cache[nom] = (f["head"].unitsPerEm, f.getBestCmap(), f["hmtx"])
    return _cache[nom]


def largeur(texte, taille, police="body"):
    upm, cmap, hmtx = metriques(police)
    total = 0
    for ch in texte:
        g = cmap.get(ord(ch))
        total += hmtx[g][0] if g else upm * 0.5
    return total / upm * taille


def couper(texte, largeur_max, taille, police="body"):
    mots, lignes, courante = texte.split(), [], ""
    for mot in mots:
        essai = (courante + " " + mot).strip()
        if largeur(essai, taille, police) <= largeur_max or not courante:
            courante = essai
        else:
            lignes.append(courante)
            courante = mot
    if courante:
        lignes.append(courante)
    return lignes


# ---------------------------------------------------------------- couleurs
ENCRE = "#17120e"
ENCREDOUX = "#4d443a"
BORDEAUX = "#5e1224"
ORPROFOND = "#7d6314"
OR = "#c9a227"
IVOIRE = "#f7f1e3"
BORDURE = "#d9cdb2"
EMERAUDE = "#1e4d3b"

W, H = 1600, 900  # 16:9, base de composition


def esc(t):
    return (
        t.replace("&", "&amp;")
        .replace("<", "&lt;")
        .replace(">", "&gt;")
        .replace('"', "&quot;")
    )


def txt(x, y, s, taille, police="body", couleur=ENCRE, italique=False, spacing=0, ancre="start", poids="400"):
    style = ' font-style="italic"' if italique else ""
    return (
        f'<text x="{x:.1f}" y="{y:.1f}" font-family="{FAMILLES.get(police, police)}" font-size="{taille:.1f}" '
        f'font-weight="{poids}" fill="{couleur}" text-anchor="{ancre}"'
        f'{style} letter-spacing="{spacing}">{esc(s)}</text>'
    )


def bloc_texte(x, y, lignes, taille, interligne, police="body", couleur=ENCRE, italique=False, poids="400"):
    out = []
    for i, l in enumerate(lignes):
        out.append(txt(x, y + i * interligne, l, taille, police, couleur, italique, poids=poids))
    return "\n".join(out), y + (len(lignes) - 1) * interligne


def filet_or(x, y):
    return (
        f'<rect x="{x}" y="{y}" width="220" height="1.4" fill="{OR}"/>\n'
        f'<rect x="{x}" y="{y+4}" width="150" height="1" fill="{OR}" opacity="0.5"/>'
    )


def surtitre(x, y, s):
    return txt(x, y, s.upper(), 11, "ui500", ORPROFOND, spacing=2.6)


def ancrage(x, y, nature, sources, reserve=""):
    out = []
    bande = EMERAUDE if nature == "fait" else BORDEAUX
    out.append(f'<rect x="{x}" y="{y-9}" width="{52 if nature=="fait" else 74}" height="14" fill="{bande}"/>')
    out.append(txt(x + 5, y + 1, "Fait" if nature == "fait" else "Analyse", 8.5, "ui500", "#f7f1e3", spacing=1.2))
    suite = "Sources : " + ", ".join(sources)
    out.append(txt(x + 80, y + 1, suite, 9.5, "ui", ENCREDOUX))
    if reserve:
        out.append(txt(x + 80, y + 14, reserve, 9.5, "ui", ENCREDOUX, italique=True))
    return "\n".join(out)
