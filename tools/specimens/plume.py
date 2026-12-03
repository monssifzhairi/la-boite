"""
Grammaire graphique « planches du manuscrit ».

Tout est dessiné en SVG : papier, cadres, gravures au trait, hachures,
étoiles à huit branches. Aucune image externe, aucun droit à gérer.

Les compositions sont calibrées sur 1920 × 1080 et les largeurs de texte
sont mesurées sur les vraies métriques des polices : une ligne qui ne tient
pas lève une erreur au lieu de déborder en silence.

Usage : `python3 generer.py`, puis `node rendre.mjs` pour les PNG.
Polices converties en ~/.fonts (voir README de ce dossier).
"""

import math
import os

from fontTools.ttLib import TTFont

# ---------------------------------------------------------------- couleurs
ENCRE = "#2a0d13"
BORDEAUX = "#5e1224"
OR = "#a8842c"
OR_VIF = "#c9a227"
PAPIER = "#f2e8d4"
PAPIER_CLAIR = "#f8f1e1"
GRIS = "#4d443a"
TRAIT = "#3a1a1f"

W, H = 1920, 1080

# ---------------------------------------------------------------- typographie
_FONT_DIR = os.path.expanduser("~/.fonts")
_FONTS = {
    "display": "cormorant-garamond-latin-700-normal.ttf",
    "display-ital": "cormorant-garamond-latin-600-normal.ttf",
    "texte": "source-serif-4-latin-400-normal.ttf",
    "ui": "jost-latin-400-normal.ttf",
}
_cache = {}


def _metrics(nom):
    if nom not in _cache:
        f = TTFont(os.path.join(_FONT_DIR, _FONTS[nom]))
        _cache[nom] = (f["head"].unitsPerEm, f.getBestCmap(), f["hmtx"])
    return _cache[nom]


def largeur(texte, taille, police="texte"):
    """Largeur réelle du texte, en px, à une taille donnée."""
    upm, cmap, hmtx = _metrics(police)
    total = 0
    for ch in texte:
        g = cmap.get(ord(ch))
        total += hmtx[g][0] if g else upm * 0.5
    return total / upm * taille


def couper(texte, largeur_max, taille, police="texte"):
    """Découpe en lignes qui tiennent dans `largeur_max`, mesurées réellement."""
    mots = texte.split()
    lignes, courante = [], ""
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


def exiger_largeur(texte, taille, largeur_max, police="texte", nom=""):
    """Garde-fou : lève une erreur plutôt que de laisser déborder."""
    w = largeur(texte, taille, police)
    if w > largeur_max:
        raise ValueError(
            f"Débordement{(' (' + nom + ')') if nom else ''} : « {texte[:52]}… » "
            f"mesure {w:.0f} px pour {largeur_max} px disponibles."
        )
    return w


# ---------------------------------------------------------------- papier
def entete(defs=""):
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">
<defs>
  <filter id="fibre">
    <feTurbulence type="fractalNoise" baseFrequency="0.013 0.48" numOctaves="3" seed="9"/>
    <feColorMatrix type="saturate" values="0"/>
    <feComponentTransfer><feFuncA type="linear" slope="0.042"/></feComponentTransfer>
  </filter>
  <linearGradient id="voileTexte" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0%" stop-color="#f2e8d4" stop-opacity="0.94"/>
    <stop offset="72%" stop-color="#f2e8d4" stop-opacity="0.86"/>
    <stop offset="100%" stop-color="#f2e8d4" stop-opacity="0"/>
  </linearGradient>
  <filter id="ombrePlanche" x="-8%" y="-8%" width="116%" height="116%">
    <feGaussianBlur stdDeviation="10"/>
  </filter>
  <filter id="grainFin">
    <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4"/>
    <feColorMatrix type="saturate" values="0"/>
    <feComponentTransfer><feFuncA type="linear" slope="0.035"/></feComponentTransfer>
  </filter>
  <filter id="tache"><feGaussianBlur stdDeviation="26"/></filter>
  <radialGradient id="vignette" cx="50%" cy="46%" r="74%">
    <stop offset="58%" stop-color="#000" stop-opacity="0"/>
    <stop offset="100%" stop-color="#8a6a3c" stop-opacity="0.15"/>
  </radialGradient>
  <linearGradient id="gouttiere" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0%" stop-color="#8a6a3c" stop-opacity="0"/>
    <stop offset="42%" stop-color="#8a6a3c" stop-opacity="0.16"/>
    <stop offset="58%" stop-color="#8a6a3c" stop-opacity="0.16"/>
    <stop offset="100%" stop-color="#8a6a3c" stop-opacity="0"/>
  </linearGradient>
  <linearGradient id="raccord" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0%" stop-color="#f2e8d4" stop-opacity="1"/>
    <stop offset="100%" stop-color="#f2e8d4" stop-opacity="0"/>
  </linearGradient>
  <linearGradient id="raccordBas" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0%" stop-color="#f2e8d4" stop-opacity="1"/>
    <stop offset="100%" stop-color="#f2e8d4" stop-opacity="0"/>
  </linearGradient>
  <linearGradient id="raccordHaut" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0%" stop-color="#f2e8d4" stop-opacity="1"/>
    <stop offset="100%" stop-color="#f2e8d4" stop-opacity="0"/>
  </linearGradient>
  <radialGradient id="lueurOr" cx="50%" cy="50%" r="50%">
    <stop offset="0%" stop-color="#f0d78a" stop-opacity="0.9"/>
    <stop offset="60%" stop-color="#efcf7d" stop-opacity="0.26"/>
    <stop offset="100%" stop-color="#efcf7d" stop-opacity="0"/>
  </radialGradient>
  {defs}
</defs>'''


def papier(teinte=None, taches=True):
    t = teinte or PAPIER
    out = [
        f'<rect width="{W}" height="{H}" fill="{t}"/>',
        f'<rect width="{W}" height="{H}" filter="url(#fibre)" opacity="0.8"/>',
    ]
    if taches:
        for (x, y, r, o) in [
            (300, 900, 150, 0.09),
            (1650, 170, 190, 0.07),
            (980, 1010, 220, 0.06),
            (110, 110, 120, 0.08),
        ]:
            out.append(
                f'<circle cx="{x}" cy="{y}" r="{r}" fill="{OR}" opacity="{o}" filter="url(#tache)"/>'
            )
    out.append(f'<rect width="{W}" height="{H}" fill="url(#vignette)"/>')
    return "\n".join(out)


def grain():
    return f'<rect width="{W}" height="{H}" filter="url(#grainFin)" opacity="0.5"/>'


# ---------------------------------------------------------------- cadre
def coins(x, y, w, h, r=10):
    out = []
    for (cx, cy) in [(x, y), (x + w, y), (x, y + h), (x + w, y + h)]:
        out.append(
            f'<g transform="translate({cx} {cy})" stroke="{OR}" stroke-width="1.5" fill="{PAPIER}">'
            f'<rect x="{-r}" y="{-r}" width="{2 * r}" height="{2 * r}"/>'
            f'<rect x="{-r}" y="{-r}" width="{2 * r}" height="{2 * r}" transform="rotate(45)"/></g>'
        )
    return "\n".join(out)


def cadre(marge=76, rompre=None):
    """Double filet et coins à étoile. `rompre` ouvre le haut : la lumière sort."""
    x, y = marge, 50
    w, h = W - 2 * marge, H - 100
    out = []
    if rompre:
        x0, x1 = rompre
        out.append(
            f'<path d="M {x} {y} H {x0} M {x1} {y} H {x + w}" fill="none" '
            f'stroke="{ENCRE}" stroke-width="2.2" opacity="0.7"/>'
        )
        out.append(
            f'<path d="M {x + 12} {y + 12} H {x0 - 12} M {x1 + 12} {y + 12} H {x + w - 12}" '
            f'fill="none" stroke="{ENCRE}" stroke-width="0.9" opacity="0.45"/>'
        )
        out.append(
            f'<path d="M {x} {y} V {y + h} H {x + w} V {y}" fill="none" '
            f'stroke="{ENCRE}" stroke-width="2.2" opacity="0.7"/>'
        )
        out.append(
            f'<path d="M {x + 12} {y + 12} V {y + h - 12} H {x + w - 12} V {y + 12}" '
            f'fill="none" stroke="{ENCRE}" stroke-width="0.9" opacity="0.45"/>'
        )
    else:
        out.append(
            f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="none" '
            f'stroke="{ENCRE}" stroke-width="2.2" opacity="0.7"/>'
        )
        out.append(
            f'<rect x="{x + 12}" y="{y + 12}" width="{w - 24}" height="{h - 24}" fill="none" '
            f'stroke="{ENCRE}" stroke-width="0.9" opacity="0.45"/>'
        )
    out.append(coins(x, y, w, h))
    return "\n".join(out)


def gouttiere(x=960):
    """Pli central du livre : ombre douce et filet."""
    return (
        f'<rect x="{x - 70}" y="50" width="140" height="{H - 100}" fill="url(#gouttiere)"/>'
        f'<line x1="{x}" y1="90" x2="{x}" y2="{H - 90}" stroke="{ENCRE}" '
        f'stroke-width="0.8" opacity="0.26"/>'
    )


# ---------------------------------------------------------------- gravure
def hachures(x0, y0, x1, y1, pas=8, angle=45, ep=0.9, op=0.28, couleur=TRAIT, uid="h"):
    """Hachures au trait, clippées au rectangle demandé."""
    cid = f"{uid}{abs(hash((x0, y0, x1, y1, angle)))}"
    out = [
        f'<clipPath id="{cid}"><rect x="{x0}" y="{y0}" width="{x1 - x0}" height="{y1 - y0}"/></clipPath>',
        f'<g clip-path="url(#{cid})" stroke="{couleur}" stroke-width="{ep}" opacity="{op}">',
    ]
    a = math.radians(angle)
    L = math.hypot(x1 - x0, y1 - y0) * 1.8
    cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
    dx, dy = math.cos(a), math.sin(a)
    n = int(L / (2 * pas)) + 1
    for i in range(-n, n):
        px, py = cx + dx * i * pas, cy + dy * i * pas
        out.append(
            f'<line x1="{px - dy * L / 2:.1f}" y1="{py + dx * L / 2:.1f}" '
            f'x2="{px + dy * L / 2:.1f}" y2="{py - dx * L / 2:.1f}"/>'
        )
    out.append("</g>")
    return "\n".join(out)


def pointille(x0, y0, x1, y1, pas=9, r=1.25, op=0.32, couleur=TRAIT):
    """Trame de points : les demi-teintes de la gravure."""
    out = [f'<g fill="{couleur}" opacity="{op}">']
    y = y0
    while y <= y1:
        x = x0
        while x <= x1:
            out.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r}"/>')
            x += pas
        y += pas
    out.append("</g>")
    return "\n".join(out)


def etoile_huit(cx, cy, r, ep=1.5, couleur=None, plein=False):
    """Étoile à huit branches (khatam) : 16 sommets alternés."""
    couleur = couleur or ENCRE
    ri = r * 0.60
    pts = []
    for i in range(16):
        ang = math.radians(i * 22.5 - 90)
        rr = r if i % 2 == 0 else ri
        pts.append(f"{cx + math.cos(ang) * rr:.1f},{cy + math.sin(ang) * rr:.1f}")
    fill = couleur if plein else "none"
    return (
        f'<polygon points="{" ".join(pts)}" fill="{fill}" stroke="{couleur}" '
        f'stroke-width="{ep}" stroke-linejoin="miter"/>'
    )


def rayons(cx, cy, r_interne, longueur, n=48, op_min=0.16, op_max=0.55, ep=1.0,
           couleur=None, graine=3):
    """Rayons de lumière, façon burin."""
    couleur = couleur or OR
    out = [f'<g stroke="{couleur}" stroke-width="{ep}" stroke-linecap="round">']
    for i in range(n):
        a = math.radians(360 * i / n)
        l = longueur * (0.55 + 0.45 * (((i * graine) % 7) / 6))
        op = op_min + (op_max - op_min) * (((i * 5) % 9) / 8)
        out.append(
            f'<line x1="{cx + math.cos(a) * r_interne:.1f}" y1="{cy + math.sin(a) * r_interne:.1f}" '
            f'x2="{cx + math.cos(a) * (r_interne + l):.1f}" '
            f'y2="{cy + math.sin(a) * (r_interne + l):.1f}" opacity="{op:.2f}"/>'
        )
    out.append("</g>")
    return "\n".join(out)


# ---------------------------------------------------------------- textes
def surtitre(x, y, texte, taille=17, esp=6.5, couleur=None):
    return (
        f'<text x="{x}" y="{y}" font-family="Jost" font-size="{taille}" '
        f'letter-spacing="{esp}" fill="{couleur or OR}">{texte}</text>'
    )


def titre(x, y, lignes, taille=100, couleur=None, interligne=0.94):
    couleur = couleur or ENCRE
    out = []
    for i, l in enumerate(lignes):
        exiger_largeur(l, taille, W - x - 90, "display", nom="titre")
        out.append(
            f'<text x="{x}" y="{y + i * taille * interligne}" font-family="Cormorant Garamond Light" '
            f'font-weight="700" font-size="{taille}" fill="{couleur}">{l}</text>'
        )
    return "\n".join(out)


def chapeau(x, y, texte, largeur_max, taille=30, couleur=None, interligne=1.35):
    couleur = couleur or BORDEAUX
    lignes = couper(texte, largeur_max, taille, "display-ital")
    out = []
    for i, l in enumerate(lignes):
        out.append(
            f'<text x="{x}" y="{y + i * taille * interligne}" font-family="Cormorant Garamond Light" '
            f'font-style="italic" font-size="{taille}" fill="{couleur}">{l}</text>'
        )
    return "\n".join(out)


def corps(x, y, texte, largeur_max, taille=20, couleur=None, interligne=1.32, retrait=0):
    """Texte courant. Retourne (svg, nombre de lignes) pour connaître la hauteur."""
    couleur = couleur or ENCRE
    lignes = couper(texte, largeur_max, taille, "texte")
    out = []
    for i, l in enumerate(lignes):
        out.append(
            f'<text x="{x + retrait}" y="{y + i * taille * interligne}" font-family="Source Serif 4" '
            f'font-size="{taille}" fill="{couleur}">{l}</text>'
        )
    return "\n".join(out), len(lignes)


def legende(x, y, texte, taille=14, ancrage="middle", largeur_max=None):
    if largeur_max:
        texte = " ".join(couper(texte, largeur_max, taille, "texte"))
    return (
        f'<text x="{x}" y="{y}" text-anchor="{ancrage}" font-family="Jost" font-size="{taille}" '
        f'font-style="italic" fill="#6b5a45" letter-spacing="0.7">{texte}</text>'
    )


def pagination(numero, romain, x_gauche=118, x_droite=1810):
    return (
        f'<text x="{x_gauche}" y="112" font-family="Jost" font-size="17" letter-spacing="3" '
        f'fill="{OR}">{romain}</text>'
        f'<text x="{x_droite}" y="1012" text-anchor="end" font-family="Jost" font-size="16" '
        f'letter-spacing="5" fill="{GRIS}">{numero:02d} / 25</text>'
    )


def ancrage(y, nature, sources, reserve=None):
    """Ligne de traçabilité, discrète, en pied de planche."""
    x = 120
    libelle = "FAIT" if nature == "fait" else "ANALYSE"
    texte = f"{libelle} · {', '.join(sources)}"
    if reserve:
        texte += f" · {reserve}"
    lignes = couper(texte, 1560, 13, "ui")
    out = [
        f'<line x1="{x}" y1="{y - 18}" x2="{W - x}" y2="{y - 18}" '
        f'stroke="{ENCRE}" stroke-width="0.7" opacity="0.22"/>'
    ]
    for i, l in enumerate(lignes):
        out.append(
            f'<text x="{x}" y="{y + i * 18}" font-family="Jost" font-size="13" '
            f'letter-spacing="1.6" fill="{GRIS}">{l}</text>'
        )
    return "\n".join(out)


# ---------------------------------------------------------------- motifs
def khatam(cx, cy, r, ep=1.5, couleur=None, rempli=False, op=1.0):
    """Étoile à huit branches classique : deux carrés superposés, l'un à 45°.
    C'est le motif du zellige — net, architectural, jamais « piquant »."""
    couleur = couleur or ENCRE
    out = [f'<g stroke="{couleur}" stroke-width="{ep}" fill="none" opacity="{op}">']
    s2 = r * 0.7071
    for rot in (0, 45):
        out.append(
            f'<rect x="{-r}" y="{-r}" width="{2*r}" height="{2*r}" '
            f'transform="translate({cx} {cy}) rotate({rot})"/>'
        )
    out.append("</g>")
    if rempli:
        out.append(f'<circle cx="{cx}" cy="{cy}" r="{r*0.22:.1f}" fill="{couleur}"/>')
    return "\n".join(out)


def bande_zellige(x, y, larg, haut=26, pas=44):
    """Frise de zellige : losanges et étoiles, entre deux filets."""
    out = [
        f'<line x1="{x}" y1="{y}" x2="{x+larg}" y2="{y}" stroke="{TRAIT}" stroke-width="1.4"/>',
        f'<line x1="{x}" y1="{y+haut}" x2="{x+larg}" y2="{y+haut}" stroke="{TRAIT}" stroke-width="1.4"/>',
    ]
    n = int(larg / pas)
    r = haut * 0.34
    for i in range(n + 1):
        cx = x + pas * 0.5 + i * pas
        if cx > x + larg - r:
            break
        out.append(khatam(cx, y + haut / 2, r, 1.1, TRAIT, op=0.85))
        if i < n:
            out.append(
                f'<path d="M {cx+pas/2:.1f} {y+haut/2-r:.1f} l {r*0.8:.1f} {r:.1f} '
                f'l {-r*0.8:.1f} {r:.1f} l {-r*0.8:.1f} {-r:.1f} Z" fill="none" '
                f'stroke="{OR}" stroke-width="0.9" opacity="0.8"/>'
            )
    return "\n".join(out)


def niche(cx, y_haut, larg, haut, fond=None):
    """Niche en plein cintre : le cadre d'exposition des objets."""
    r = larg / 2
    x = cx - r
    y_bas = y_haut + haut
    y_ressaut = y_haut + r
    fond = fond or PAPIER_CLAIR
    d = (f'M {x} {y_bas} V {y_ressaut} A {r} {r} 0 0 1 {cx+r} {y_ressaut} V {y_bas} Z')
    out = [f'<path d="{d}" fill="{fond}" stroke="{TRAIT}" stroke-width="3"/>']
    out.append(f'<path d="M {x+16} {y_bas} V {y_ressaut} A {r-16} {r-16} 0 0 1 {cx+r-16} {y_ressaut} V {y_bas}" fill="none" stroke="{TRAIT}" stroke-width="1.1" opacity="0.55"/>')
    return "\n".join(out), x, y_ressaut, y_bas


def coussin(cx, cy, larg, haut):
    """Coussin de bijoutier : plis et ombre."""
    x0, x1 = cx - larg/2, cx + larg/2
    y0, y1 = cy - haut/2, cy + haut/2
    out = [f'<path d="M {x0} {cy} Q {x0+larg*0.12} {y0} {cx} {y0+4} Q {x1-larg*0.12} {y0} {x1} {cy} '
           f'Q {x1-larg*0.12} {y1} {cx} {y1-4} Q {x0+larg*0.12} {y1} {x0} {cy} Z" '
           f'fill="{PAPIER}" stroke="{TRAIT}" stroke-width="2.2"/>']
    for k in (-0.28, 0, 0.28):
        out.append(f'<path d="M {cx+larg*k:.0f} {y0+6} Q {cx+larg*(k+0.06):.0f} {cy} {cx+larg*k:.0f} {y1-6}" '
                   f'fill="none" stroke="{TRAIT}" stroke-width="1" opacity="0.35"/>')
    out.append(hachures(x0+6, cy+haut*0.12, x1-6, y1-2, 8, 12, 0.7, 0.16, uid="cous"))
    return "\n".join(out)


def bijou(cx, cy, rx, ry, angle=0, cabochons=10, ep=None):
    """Bracelet ou anneau cabochonné, en projection elliptique."""
    ep = ep or max(4, rx*0.16)
    out = [f'<g transform="translate({cx} {cy}) rotate({angle})">']
    out.append(f'<ellipse cx="0" cy="0" rx="{rx}" ry="{ry}" fill="none" stroke="{TRAIT}" stroke-width="{ep:.1f}"/>')
    out.append(f'<ellipse cx="0" cy="0" rx="{rx*0.80:.1f}" ry="{ry*0.80:.1f}" fill="none" stroke="{OR}" stroke-width="1.3" opacity="0.95"/>')
    for i in range(cabochons):
        a = math.radians(360 * i / cabochons + 12)
        px, py = math.cos(a) * rx, math.sin(a) * ry
        rr = ep * 0.62
        out.append(f'<path d="M {px-rr:.1f} {py:.1f} l {rr:.1f} {-rr*1.25:.1f} l {rr:.1f} {rr*1.25:.1f} l {-rr:.1f} {rr:.1f} Z" '
                   f'fill="{PAPIER_CLAIR}" stroke="{TRAIT}" stroke-width="1.1"/>')
    # reflet : le point haut de l'anneau
    out.append(f'<path d="M {-rx*0.6:.1f} {-ry*0.78:.1f} A {rx:.1f} {ry:.1f} 0 0 1 {rx*0.6:.1f} {-ry*0.78:.1f}" '
               f'fill="none" stroke="#fffaf0" stroke-width="{max(2, ep*0.5):.1f}" opacity="0.75"/>')
    out.append("</g>")
    return "\n".join(out)


def lampe(cx, cy, echelle=1.0):
    """Lampe à huile suspendue : verre, anse, flamme."""
    e = echelle
    out = [f'<g transform="translate({cx} {cy}) scale({e})">']
    out.append(f'<line x1="0" y1="-190" x2="0" y2="-96" stroke="{TRAIT}" stroke-width="1.6"/>')
    out.append(f'<path d="M -46 -96 q 46 -34 92 0 q -12 84 -46 84 q -34 0 -46 -84 Z" fill="{PAPIER_CLAIR}" stroke="{TRAIT}" stroke-width="2.4"/>')
    out.append(f'<path d="M -34 -88 q 34 -22 68 0" fill="none" stroke="{OR}" stroke-width="1.2"/>')
    out.append(f'<ellipse cx="0" cy="-6" rx="14" ry="7" fill="none" stroke="{TRAIT}" stroke-width="1.4"/>')
    out.append(hachures(-40, -86, 40, -20, 8, 70, 0.8, 0.2, uid="lam"))
    out.append(f'<path d="M 0 -14 q 9 -16 0 -30 q -9 14 0 30 Z" fill="{OR_VIF}" stroke="{TRAIT}" stroke-width="1.1"/>')
    out.append("</g>")
    return "\n".join(out)


def theiere(cx, cy, echelle=1.0):
    """Théière marocaine et verre : la visite, la parole."""
    e = echelle
    out = [f'<g transform="translate({cx} {cy}) scale({e})">']
    out.append(f'<path d="M -70 40 q -14 -70 30 -94 q 44 -10 58 24 q 12 34 -6 70 Z" fill="{PAPIER_CLAIR}" stroke="{TRAIT}" stroke-width="2.4"/>')
    out.append(f'<path d="M -70 26 q -44 -6 -46 34 q 2 30 30 28" fill="none" stroke="{TRAIT}" stroke-width="2.2"/>')
    out.append(f'<path d="M 52 -34 q 56 -6 60 -56 q -2 -18 -16 -18" fill="none" stroke="{TRAIT}" stroke-width="2.2"/>')
    out.append(f'<path d="M -30 -94 q 26 -34 54 -6" fill="none" stroke="{TRAIT}" stroke-width="2"/>')
    out.append(f'<path d="M -26 40 h 84" stroke="{TRAIT}" stroke-width="2.4"/>')
    out.append(khatam(8, -14, 22, 1.1, OR))
    out.append(hachures(-64, -48, -8, 34, 8, 68, 0.8, 0.18, uid="the"))
    out.append("</g>")
    return "\n".join(out)

def corps_ombre(cx, cy, rx, ry, op=0.18, pas=8, angle=70):
    """Ombre portée elliptique, hachurée : l'objet est posé, à terre."""
    return hachures(cx - rx, cy - ry, cx + rx, cy + ry, pas, angle, 0.8, op, uid="omb")


def baguette(x, y, largeur, epaisseur=10, sous_ombre=False):
    """Baguette de bois moulurée : filet clair, filet sombre, ombre."""
    out = []
    if sous_ombre:
        out.append(f'<rect x="{x}" y="{y+epaisseur}" width="{largeur}" height="7" fill="{ENCRE}" opacity="0.22"/>')
    out.append(f'<rect x="{x}" y="{y}" width="{largeur}" height="{epaisseur}" fill="{PAPIER_CLAIR}" stroke="{ENCRE}" stroke-width="1.5"/>')
    out.append(f'<line x1="{x+2}" y1="{y+epaisseur*0.42}" x2="{x+largeur-2}" y2="{y+epaisseur*0.42}" stroke="{ENCRE}" stroke-width="0.7" opacity="0.35"/>')
    return "\n".join(out)


def clou(cx, cy, r=4.2):
    return (f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{PAPIER_CLAIR}" stroke="{ENCRE}" stroke-width="1.3"/>'
            f'<circle cx="{cx}" cy="{cy}" r="{r*0.3:.1f}" fill="{ENCRE}" opacity="0.45"/>')
