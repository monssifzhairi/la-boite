"""
Rendu des 25 diapositives du deck en images de contrôle.

Le sandbox n'a pas de navigateur : ce script reconstitue la géométrie de
`SlideView.tsx` (trois compositions : pleine page, bandeau, demi-page) avec
les vraies métriques des polices, et compose la planche JPEG dessous.
Il sert à vérifier chaque diapositive une par une — collisions,
débordements, hiérarchie, lisibilité à distance.

Usage : python miroir.py  (après `node extraire_deck.mjs`)
"""

import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from miroir import (  # noqa: E402
    BORDEAUX, BORDURE, ENCRE, ENCREDOUX, EMERAUDE, FAMILLES, IVOIRE, OR, ORPROFOND,
    ancrage, couper, filet_or, largeur, surtitre, txt, esc,
)

ICI = os.path.dirname(os.path.abspath(__file__))
PLATES_DIR = os.path.join(ICI, "art", "plates")
OUT = os.path.join(ICI, "miroir")
os.makedirs(OUT, exist_ok=True)

# Le miroir est en 1920x1080 avec une racine de 20 px : 1 rem = 20 px,
# comme sur le vidéoprojecteur. Les tailles ci-dessous sont donc les px CSS.
W, H = 1920, 1080
MARGE = 76
R = 20  # px par rem

DECK = json.load(open(os.path.join(ICI, "deck.json"), encoding="utf-8"))
SLIDES = DECK["slides"]
PLATES = DECK["plates"]

PROBLEMES = []


def alerte(slide_id, message):
    PROBLEMES.append((slide_id, message))


def entete(numero):
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" '
        f'viewBox="0 0 {W} {H}">\n'
        f'<rect width="{W}" height="{H}" fill="{IVOIRE}"/>\n'
    )


def planche_b64(fichier):
    # retourne un <image> pointant sur le fichier (rendu par sharp, comme les TTF)
    return f'_planche_{fichier}.jpg'


def position_xy(position):
    """Traduit un `object-position` CSS (« 40% center », « 0% 100% ») en fractions."""
    def val(t):
        if t in ("center", None):
            return 0.5
        if t in ("left", "top"):
            return 0.0
        if t in ("right", "bottom"):
            return 1.0
        try:
            return float(t.rstrip("%")) / 100
        except ValueError:
            return 0.5
    parts = str(position).replace(",", " ").split()
    if not parts:
        return 0.5, 0.5
    if len(parts) == 1:
        return val(parts[0]), 0.5
    return val(parts[0]), val(parts[1])


def image(fichier, x, y, w, h, position="center", filet=True):
    # `object-cover` + `object-position` : on rogne l'image au ratio du cadre
    # en gardant le point d'ancrage demandé, puis on place ce résultat.
    from PIL import Image as PILImage
    cx_frac, cy_frac = position_xy(position)
    src = PILImage.open(os.path.join(PLATES_DIR, f"{fichier}.jpg"))
    sw, sh = src.size
    ratio_h = w / h
    if sw / sh > ratio_h:
        # source plus large : on rogne à gauche/droite
        nw = int(round(sh * ratio_h))
        left = int(round((sw - nw) * cx_frac))
        box = (left, 0, left + nw, sh)
    else:
        nh = int(round(sw / ratio_h))
        top = int(round((sh - nh) * cy_frac))
        box = (0, top, sw, top + nh)
    src = src.crop(box).resize((int(w), int(h)), PILImage.LANCZOS)
    # un nom unique par recadrage pour ne pas se marcher dessus
    nom = f"_crop_{fichier}_{int(cx_frac*100)}_{int(cy_frac*100)}_{int(w)}x{int(h)}.png"
    src.save(os.path.join(OUT, nom))
    out = [
        f'<image x="{x}" y="{y}" width="{w}" height="{h}" '
        f'href="{nom}" preserveAspectRatio="none"/>'
    ]
    if filet:
        out.append(
            f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="none" '
            f'stroke="{ENCRE}" stroke-width="1" opacity="0.55"/>'
        )
        out.append(
            f'<rect x="{x+5}" y="{y+5}" width="{w-10}" height="{h-10}" fill="none" '
            f'stroke="{ENCRE}" stroke-width="0.6" opacity="0.3"/>'
        )
    return "\n".join(out)


def legende(s, x, y, numero, largeur_max=W - 2 * MARGE):
    t = f"Planche {numero} — {s['legende']}" if numero else s["legende"]
    lignes = couper(t, largeur_max, 15.5, "display600")
    out = []
    for i, l in enumerate(lignes):
        out.append(txt(x, y + i * 20, l, 15.5, "display600", ENCREDOUX, italique=True))
    return "\n".join(out), y + len(lignes) * 20


# ------------------------------------------------------------------ pièces
def entete_titre(slide, x, y, largeur_max, taille_titre=62, part=True):
    """Surtitre, titre, filet d'or, chapeau. Retourne le SVG et le y suivant."""
    out = []
    if part:
        out.append(surtitre(x, y, slide["partie"]))
        # la ligne de base du titre doit descendre d'au moins la hauteur de
        # capitale du titre, sinon les deux se chevauchent
        y += max(34, taille_titre * 0.78)
    lignes = couper(slide["titre"], largeur_max, taille_titre, "display700")
    out.append(bloc := "")
    for i, l in enumerate(lignes):
        if largeur(l, taille_titre, "display700") > largeur_max:
            alerte(slide["id"], f"titre trop large : « {l} »")
        out.append(txt(x, y + i * taille_titre * 0.99, l, taille_titre, "display700", BORDEAUX))
    y += (len(lignes) - 1) * taille_titre * 1.02 + taille_titre * 0.5
    out.append(filet_or(x, y))
    y += 38
    if slide.get("chapeau"):
        lignes = couper(slide["chapeau"], largeur_max, 29, "display600")
        for i, l in enumerate(lignes):
            out.append(txt(x, y + i * 34, l, 29, "display600", BORDEAUX, italique=True))
        y += (len(lignes) - 1) * 34 + 18
    return "\n".join(out), y


def points_liste(points, x, y, largeur_col, deux_colonnes=True):
    # `max-w-[64rem]` : la grille ne prend jamais plus de 1 280 px
    largeur_col = min(largeur_col, 1280)
    """Une grille à deux colonnes, ligne par ligne : c'est le composant réel
    (`grid-cols-2`), pas deux colonnes indépendantes. Une puce longue décale
    la ligne entière, jamais la voisine.
    """
    out = []
    taille = 32                      # lg:text-[1.6rem] à la racine de 20 px
    interligne = 41
    gap_y = 12
    colonnes = 2 if deux_colonnes else 1
    gap_x = 70 if colonnes == 2 else 0   # gap-x-14 à la racine de 20 px
    larg = (largeur_col - gap_x * (colonnes - 1)) / colonnes
    rangees = [points[i : i + colonnes] for i in range(0, len(points), colonnes)]
    cur_y = y
    for rangee in rangees:
        hauteur = 0
        for c, pt in enumerate(rangee):
            lignes = couper(pt["texte"], larg - 26, taille, "body")
            cx = x + c * (larg + gap_x)
            out.append(
                f'<rect x="{cx}" y="{cur_y-13}" width="10" height="10" fill="'
                + (ORPROFOND if pt.get("interpretation") else BORDEAUX)
                + f'" transform="rotate(45 {cx+5} {cur_y-8})"/>'
            )
            for i, l in enumerate(lignes):
                out.append(txt(cx + 26, cur_y + i * interligne, l, taille, "body", ENCRE))
            hauteur = max(hauteur, len(lignes) * interligne)
        cur_y += hauteur + gap_y
    return "\n".join(out), cur_y


def evenements(slide, x, y, largeur_max):
    out = []
    taille, interligne = 26, 32      # lg:text-[1.3rem]
    romains = ["I", "II", "III", "IV", "V", "VI"]
    for i, ev in enumerate(slide["evenements"]):
        lignes = couper(ev, largeur_max - 42, taille, "body")
        out.append(txt(x, y, romains[i], 14, "ui500", ORPROFOND))
        for j, l in enumerate(lignes):
            out.append(txt(x + 42, y + j * interligne, l, taille, "body", ENCRE))
        y += len(lignes) * interligne + 10
    return "\n".join(out), y


def personnages(slide, x, y, largeur_max):
    out = [
        f'<line x1="{x}" y1="{y}" x2="{x+largeur_max}" y2="{y}" stroke="{BORDURE}" stroke-width="1"/>',
        txt(x, y + 22, "PERSONNAGES", 12, "ui500", ENCREDOUX),
    ]
    lignes = couper(" · ".join(slide["personnages"]), largeur_max, 19, "body")
    for i, l in enumerate(lignes):
        out.append(txt(x, y + 46 + i * 25, l, 19, "body", ENCREDOUX))
    return "\n".join(out), y + 46 + len(lignes) * 25 + 8


def portee(slide, x, y, largeur_max):
    out = [f'<rect x="{x}" y="{y-12}" width="3" height="86" fill="{OR}"/>']
    out.append(txt(x + 16, y + 4, "À RETENIR", 12, "ui500", ORPROFOND))
    lignes = couper(slide["portee"], largeur_max - 22, 24, "display600")
    for i, l in enumerate(lignes):
        out.append(txt(x + 16, y + 34 + i * 29, l, 24, "display600", BORDEAUX, italique=True))
    return "\n".join(out), y + 36 + len(lignes) * 29


def ligne_ancrage_flux(slide, x, y, largeur_max):
    """La ligne de sources telle qu'elle vit dans le composant : dans le flux,
    juste sous le texte. Le rendu collé en bas de page n'existe pas."""
    return ligne_ancrage(slide, x, y, largeur_max), y + 74


def ligne_ancrage(slide, x, y, largeur_max):
    a = slide["ancrage"]
    out = [f'<line x1="{x}" y1="{y}" x2="{x+largeur_max}" y2="{y}" stroke="{BORDURE}" stroke-width="1"/>']
    out.append(ancrage(x, y + 22, a["nature"], a["sources"], a.get("reserve", "")))
    return "\n".join(out)


def bord_droit(svg, slide_id):
    """Contrôle horizontal : aucun texte ne doit sortir de la marge."""
    import re as _re

    for m in _re.finditer(r'<text([^>]*)>([^<]*)</text>', svg):
        attrs, contenu = m.group(1), m.group(2)
        if "text-anchor=\"end\"" in attrs or "text-anchor=\"middle\"" in attrs:
            continue
        x = float(_re.search(r'x="([-0-9.]+)"', attrs).group(1))
        taille = float(_re.search(r'font-size="([0-9.]+)"', attrs).group(1))
        police = _re.search(r'font-family="([^"]+)"', attrs).group(1)
        cle = {v: k for k, v in FAMILLES.items()}.get(police, "body")
        lon = largeur(contenu, taille, cle)
        if x + lon > W - MARGE + 2:
            alerte(slide_id, f"texte hors marge : « {contenu[:40]} » ({x+lon:.0f}px)")
    return svg


def pagination(numero, total, x=W - MARGE, y=H - 28):
    return txt(x, y, f"{numero:02d} / {total}", 15, "ui", ENCREDOUX, ancre="end", spacing=1.5)


# ------------------------------------------------------------------ compositions
def rendu_contenu(slide, numero, total):
    plate = PLATES.get(slide["id"])
    out = [entete(numero)]

    if plate and plate["mode"] == "bandeau":
        # bandeau : surtitre, titre, gravure traversante, puis les points
        i0 = len(out)
        y = 96
        out.append(surtitre(MARGE, y, slide["partie"]))
        y += 68
        titre = slide["titre"]
        for l in couper(titre, W - 2 * MARGE, 60, "display700"):
            out.append(txt(MARGE, y, l, 60, "display700", BORDEAUX))
            if largeur(l, 60, "display700") > W - 2 * MARGE:
                alerte(slide["id"], f"titre trop large : « {l} »")
            y += 64
        out.append(filet_or(MARGE, y - 14))
        y += 34
        if slide.get("chapeau"):
            y += 14
            for l in couper(slide["chapeau"], W - 2 * MARGE, 28, "display600"):
                out.append(txt(MARGE, y, l, 28, "display600", BORDEAUX, italique=True))
                y += 34
            y += 18
        # cinq points ou plus : la planche cède de la hauteur au texte
        # `dense` côté composant : cinq points ou plus, la planche cède 8 vh
        bandeau_h = 281 if len(slide["points"]) > 4 else 356
        by = y + 8
        out.append(image(plate["fichier"], MARGE, by, W - 2 * MARGE, bandeau_h, plate.get("cadrage", "center")))
        leg, ly = legende(plate, MARGE, by + bandeau_h + 16, str(numero).zfill(2))
        out.append(leg)
        pts, py = points_liste(slide["points"], MARGE, ly + 30, W - 2 * MARGE)
        out.append(pts)
        # on alerte sur la position réelle, une fois le bloc replacé
        anc, ay = ligne_ancrage_flux(slide, MARGE, py + 22, W - 2 * MARGE)
        out.append(anc)
        # la page a un pied fixe : le bloc ne descend pas dans sa zone
        # bloc = titre + gravure + points + ligne de sources : on le centre
        # d'un seul tenant, comme le fait `justify-center` sur la colonne
        haut = 96
        # on ne remonte jamais au-dessus de la marge : le titre reste entier
        dy = max((H - 128 - (ay - haut)) / 2 - haut, 60 - haut)
        if ay + dy > H - 58:
            alerte(slide["id"], f"points sous l'ancrage : {ay+dy:.0f}px")
        if ay + dy > H - 52:
            alerte(slide["id"], f"débordement bas : jusqu'à {ay+dy:.0f}px")
        if abs(dy) > 1:
            out[i0:] = [f'<g transform="translate(0,{dy:.1f})">'] + out[i0:] + ["</g>"]
        out.append(pagination(numero, total))

    elif plate:
        # demi-page : deux masses en vis-à-vis
        col_gap = 96
        col_w = (W - 2 * MARGE - col_gap) / 2
        img_a_gauche = plate["papier"] == "droite"
        ix = MARGE if img_a_gauche else MARGE + col_w + col_gap
        tx = MARGE + col_w + col_gap if img_a_gauche else MARGE
        # `h-[52vh]` du composant : 562 px, et la légende sous la planche
        ih = 562
        iy = (H - ih) / 2 + 10
        out.append(image(plate["fichier"], ix, iy, col_w, ih, plate.get("cadrage", "center")))
        out.append(legende(plate, ix, iy + ih + 20, str(numero).zfill(2), col_w)[0])

        col_txt = col_w - 12
        i0 = len(out)
        y = 150
        ent, y = entete_titre(slide, tx, y, col_txt, 56)
        out.append(ent)
        pts, py = points_liste(slide["points"], tx, y + 32, col_txt)
        out.append(pts)
        anc, ay = ligne_ancrage_flux(slide, tx, py + 20, col_txt)
        out.append(anc)
        if ay > H - 140:
            alerte(slide["id"], f"débordement : jusqu'à {ay:.0f}px")
        # `items-center` : le bloc entier (sources comprises) est centré
        dy = (H - (ay - 150)) / 2 - 150
        if abs(dy) > 1:
            out[i0:] = [f'<g transform="translate(0,{dy:.1f})">'] + out[i0:] + ["</g>"]
        out.append(pagination(numero, total))

    else:
        # repli : pleine largeur, sans planche
        ent, y = entete_titre(slide, MARGE, 150, W - 2 * MARGE, 44)
        out.append(ent)
        pts, py = points_liste(slide["points"], MARGE, y + 40, W - 2 * MARGE)
        out.append(pts)
        out.append(ligne_ancrage(slide, MARGE, H - 74, W - 2 * MARGE))
        out.append(pagination(numero, total))

    out.append("</svg>")
    return "\n".join(out)


def rendu_chapitre(slide, numero, total):
    plate = PLATES.get(slide["id"])
    out = [entete(numero)]
    titre = slide["titre"].split("—")[-1].strip()

    if plate and plate["mode"] == "pleine":
        # pleine page : gravure en fond, texte composé dans le papier
        out.append(image(plate["fichier"], 0, 0, W, H, plate.get("cadrage", "center"), filet=False))
        texte_a_gauche = plate["papier"] == "gauche"
        col_w = W * 0.48
        tx = MARGE if texte_a_gauche else W - MARGE - col_w
        if texte_a_gauche:
            out.append(
                f'<linearGradient id="voile" x1="0" y1="0" x2="1" y2="0">'
                f'<stop offset="0%" stop-color="{IVOIRE}" stop-opacity="0.96"/>'
                f'<stop offset="78%" stop-color="{IVOIRE}" stop-opacity="0.9"/>'
                f'<stop offset="100%" stop-color="{IVOIRE}" stop-opacity="0"/></linearGradient>'
            )
            out.append(f'<rect x="0" y="0" width="{col_w*1.25}" height="{H}" fill="url(#voile)"/>')
        else:
            out.append(
                f'<linearGradient id="voile" x1="1" y1="0" x2="0" y2="0">'
                f'<stop offset="0%" stop-color="{IVOIRE}" stop-opacity="0.96"/>'
                f'<stop offset="78%" stop-color="{IVOIRE}" stop-opacity="0.9"/>'
                f'<stop offset="100%" stop-color="{IVOIRE}" stop-opacity="0"/></linearGradient>'
            )
            out.append(f'<rect x="{W-col_w*1.25}" y="0" width="{col_w*1.25}" height="{H}" fill="url(#voile)"/>')

        y = 300
        out.append(txt(tx, y, f"CHAPITRE {['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'][slide['chapitre']-1]}", 11, "ui500", BORDEAUX, spacing=3))
        out.append(txt(tx + 130, y, slide["sousTitre"].upper(), 10, "ui", ENCREDOUX, spacing=2))
        y += 30
        for i, l in enumerate(couper(titre, col_w, 40, "display700")):
            out.append(txt(tx, y + i * 40, l, 40, "display700", ENCRE))
            y += 40 * 0  # avancée gérée dessous
        nb = len(couper(titre, col_w, 40, "display700"))
        y += (nb - 1) * 40 + 22
        out.append(filet_or(tx, y))
        y += 28
        if slide.get("chapeau"):
            for i, l in enumerate(couper(slide["chapeau"], col_w, 17, "display600")):
                out.append(txt(tx, y + i * 21, l, 17, "display600", BORDEAUX, italique=True))
            y += len(couper(slide["chapeau"], col_w, 17, "display600")) * 21 + 8
        ev, y = evenements(slide, tx, y + 18, col_w)
        out.append(ev)
        pers, y = personnages(slide, tx, y + 10, col_w)
        out.append(pers)
        port, y = portee(slide, tx, y + 12, col_w)
        out.append(port)
        if y > H - 70:
            alerte(slide["id"], f"colonne trop haute : bas à {y:.0f}px")
        out.append(ligne_ancrage(slide, tx, H - 60, col_w))
        out.append(pagination(numero, total))

    elif plate and plate["mode"] == "bandeau":
        y0 = 70
        out.append(txt(MARGE, y0 + 18, f"CHAPITRE {['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'][slide['chapitre']-1]}", 15, "ui500", BORDEAUX, spacing=4))
        y = y0 + 82
        for l in couper(titre, W - 2 * MARGE - 460, 62, "display700"):
            out.append(txt(MARGE, y, l, 62, "display700", ENCRE))
            y += 64
        out.append(filet_or(MARGE, y - 10))
        # chapeau à droite du titre
        ch = couper(slide.get("chapeau", ""), 430, 26, "display600")
        for i, l in enumerate(ch):
            out.append(txt(W - MARGE, y0 + 34 + i * 32, l, 26, "display600", BORDEAUX, italique=True, ancre="end"))
        y += 26
        # la gravure traverse la page juste sous le titre : les événements
        # viennent après, comme dans la composition réelle
        i0 = len(out)
        by = y + 6
        bh = 300 if len(slide["evenements"]) > 4 else 410
        out.append(image(plate["fichier"], MARGE, by, W - 2 * MARGE, bh, plate.get("cadrage", "center")))
        leg, ly = legende(plate, MARGE, by + bh + 16, str(numero).zfill(2))
        out.append(leg)
        y = ly + 26

        # événements en deux colonnes
        col_w = (W - 2 * MARGE - 80) / 2
        romains = ["I", "II", "III", "IV", "V"]
        maxy = y
        for i, ev in enumerate(slide["evenements"]):
            c, r = i % 2, i // 2
            cx = MARGE + c * (col_w + 80)
            cy = y + r * 74
            out.append(txt(cx, cy, romains[i], 14, "ui500", ORPROFOND))
            for j, l in enumerate(couper(ev, col_w - 42, 24, "body")):
                out.append(txt(cx + 42, cy + j * 30, l, 24, "body", ENCRE))
            maxy = max(maxy, cy + len(couper(ev, col_w - 42, 24, "body")) * 30)
        y = maxy + 26
        port, y = portee(slide, MARGE, y + 14, W - 2 * MARGE)
        out.append(port)
        anc, ay = ligne_ancrage_flux(slide, MARGE, y + 16, W - 2 * MARGE)
        out.append(anc)
        # bloc centré sur la page, puis contrôlé à sa position finale
        haut = 64                      # marge haute réelle
        dy = (H - 76 - (ay - haut)) / 2 - haut
        if ay + dy > H - 66:
            alerte(slide["id"], f"débordement bas : à {ay+dy:.0f}px")
        if abs(dy) > 1:
            out[i0:] = [f'<g transform="translate(0,{dy:.1f})">'] + out[i0:] + ["</g>"]
        out.append(pagination(numero, total))

    else:
        # demi-page
        col_gap = 96
        col_w = (W - 2 * MARGE - col_gap) / 2
        img_a_gauche = plate is None or plate["papier"] == "droite"
        ix = MARGE if img_a_gauche else MARGE + col_w + col_gap
        tx = MARGE + col_w + col_gap if img_a_gauche else MARGE
        ih = 520
        iy = (H - ih) / 2
        col_txt = col_w - 12
        if plate:
            out.append(image(plate["fichier"], ix, iy, col_w, ih, plate.get("cadrage", "center")))
            out.append(legende(plate, ix, iy + ih + 18, str(numero).zfill(2), col_w)[0])
        i0 = len(out)  # le bloc de texte commencera ici
        y = 168
        out.append(txt(tx, y, f"CHAPITRE {['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'][slide['chapitre']-1]}", 11, "ui500", BORDEAUX, spacing=3))
        out.append(txt(tx + 190, y, slide["sousTitre"].upper(), 13, "ui", ENCREDOUX, spacing=2.2))
        y += 48
        for l in couper(titre, col_w - 12, 56, "display700"):
            out.append(txt(tx, y, l, 56, "display700", ENCRE))
            y += 58
        out.append(filet_or(tx, y - 12))
        y += 30
        if slide.get("chapeau"):
            ch = couper(slide["chapeau"], col_w - 12, 26, "display600")
            for l in ch:
                if largeur(l, 26, "display600") > col_w - 12:
                    alerte(slide["id"], f"chapeau trop large : « {l} »")
            for i, l in enumerate(ch):
                out.append(txt(tx, y + i * 32, l, 26, "display600", BORDEAUX, italique=True))
            y += len(ch) * 32 + 8
        ev, y = evenements(slide, tx, y + 24, col_w - 12)
        out.append(ev)
        pers, y = personnages(slide, tx, y + 8, col_w - 12)
        out.append(pers)
        port, y = portee(slide, tx, y + 10, col_w - 12)
        out.append(port)
        anc, ay = ligne_ancrage_flux(slide, tx, y + 16, col_w - 12)
        out.append(anc)
        if ay > H - 60:
            alerte(slide["id"], f"colonne trop haute : bas à {ay:.0f}px")
        # `items-center` : le bloc de texte est centré sur la hauteur de page
        dy = (H - (ay - 168)) / 2 - 168
        if abs(dy) > 1:
            out[i0:] = [f'<g transform="translate(0,{dy:.1f})">'] + out[i0:] + ["</g>"]
        out.append(pagination(numero, total))

    out.append("</svg>")
    return "\n".join(out)


def rendu_seuil(slide, numero, total):
    plate = PLATES.get(slide["id"])
    ouverture = slide["variante"] == "ouverture"
    out = [entete(numero)]
    if not plate:
        out.append(f'<rect width="{W}" height="{H}" fill="{BORDEAUX}"/>')
        out.append(txt(W / 2, H / 2 - 20, slide["titre"], 56, "display700", IVOIRE, ancre="middle"))
        out.append("</svg>")
        return "\n".join(out)

    out.append(image(plate["fichier"], 0, 0, W, H, plate.get("cadrage", "center"), filet=False))
    col_w = W * 0.5
    gauche = plate["papier"] == "gauche"
    x0 = 0 if gauche else W - col_w * 1.2
    grad = (
        f'<linearGradient id="voile" x1="{0 if gauche else 1}" y1="0" x2="{1 if gauche else 0}" y2="0">'
        f'<stop offset="0%" stop-color="{IVOIRE}" stop-opacity="0.97"/>'
        f'<stop offset="72%" stop-color="{IVOIRE}" stop-opacity="0.9"/>'
        f'<stop offset="100%" stop-color="{IVOIRE}" stop-opacity="0"/></linearGradient>'
    )
    out.append(grad)
    out.append(f'<rect x="{x0}" y="0" width="{col_w*1.2}" height="{H}" fill="url(#voile)"/>')

    tx = MARGE if gauche else W - MARGE - col_w
    y = 300
    titre_t = 92 if ouverture else 74
    for l in couper(slide["titre"], col_w, titre_t, "display700"):
        if largeur(l, titre_t, "display700") > col_w:
            alerte(slide["id"], f"titre débordant : « {l} »")
        out.append(txt(tx, y, l, titre_t, "display700", BORDEAUX))
        y += titre_t * 1.02
    out.append(filet_or(tx, y - 4))
    y += 34
    for i, ligne in enumerate(slide["lignes"]):
        if i == len(slide["lignes"]) - 1:
            out.append(txt(tx, y + 12, ligne.upper(), 14, "ui500", ORPROFOND, spacing=3.4))
        else:
            for l in couper(ligne, col_w, 32, "display600"):
                out.append(txt(tx, y, l, 32, "display600", ENCREDOUX, italique=True))
                y += 40
            y += 6
    if y > H - 60:
        alerte(slide["id"], f"texte trop bas : {y:.0f}px")
    out.append(pagination(numero, total))
    out.append("</svg>")
    return "\n".join(out)


def rendu_quiz(slide, numero, total):
    """Quiz : colonne de travail à gauche, planche de manuel en marge."""
    plate = PLATES.get(slide["id"])
    out = [entete(numero)]
    pw = 520
    pgap = 56
    tx = MARGE
    tw = W - 2 * MARGE - pw - pgap
    if plate:
        px = W - MARGE - pw
        ph = 660
        py = (H - ph) / 2
        out.append(image(plate["fichier"], px, py, pw, ph, plate.get("cadrage", "center")))
        out.append(legende(plate, px, py + ph + 18, str(numero).zfill(2), pw)[0])

    i0 = len(out)
    # en-tête du composant : ornement + « Quiz · 1 / 8 » à gauche, boutons à droite
    y = 150
    out.append(f'<circle cx="{tx+8}" cy="{y-5}" r="5" fill="{ORPROFOND}"/>')
    out.append(txt(tx + 26, y, "QUIZ · 1 / 8", 14, "ui500", ORPROFOND, spacing=3))
    for j, lab in enumerate(["← Précédente", "Suivante →"]):
        bw = 150
        bx = tx + tw - (2 - j) * (bw + 8)
        out.append(f'<rect x="{bx}" y="{y-24}" width="{bw}" height="34" rx="4" fill="none" stroke="{BORDURE}"/>')
        out.append(txt(bx + bw / 2, y - 2, lab, 14, "ui", ENCREDOUX, ancre="middle"))
    y += 40
    out.append(txt(tx, y, slide["titre"].upper(), 12, "ui", ENCREDOUX, spacing=2.4))
    y += 46
    question = "Qui raconte l'histoire ?"
    for l in couper(question, tw - 40, 34, "display700"):
        out.append(txt(tx, y, l, 34, "display700", BORDEAUX))
        y += 40
    y += 20
    for i, prop in enumerate(["Ahmed Sefrioui, adulte", "Sidi Mohammed, un enfant de six ans", "Lalla Zoubida, sa mère", "Un narrateur extérieur"]):
        c, r = i % 2, i // 2
        bw = (tw - 16) / 2
        bx = tx + c * (bw + 16)
        by = y + r * 84
        out.append(f'<rect x="{bx}" y="{by}" width="{bw}" height="68" rx="8" fill="{IVOIRE}" stroke="{BORDURE}"/>')
        out.append(f'<circle cx="{bx+34}" cy="{by+34}" r="17" fill="#efe6d2"/>')
        out.append(txt(bx + 34, by + 40, "abcd"[i].upper(), 15, "ui500", BORDEAUX, ancre="middle"))
        ligne = prop if largeur(prop, 20, "body") <= bw - 90 else prop.split(",")[0]
        out.append(txt(bx + 64, by + 39, ligne, 20, "body", ENCRE))
    y += 2 * 84 + 8
    out.append(f'<line x1="{tx}" y1="{y}" x2="{tx+tw}" y2="{y}" stroke="{BORDURE}"/>')
    y += 44
    out.append(f'<rect x="{tx}" y="{y-26}" width="250" height="42" rx="4" fill="{BORDEAUX}"/>')
    out.append(txt(tx + 18, y + 1, "Révéler la réponse", 18, "ui500", IVOIRE))
    y += 52
    out.append(txt(tx, y, slide["chapeau"], 13, "ui", ENCREDOUX))
    dy = (H - (y - 150)) / 2 - 150
    if dy > 1:
        out[i0:] = [f'<g transform="translate(0,{dy:.1f})">'] + out[i0:] + ["</g>"]
    out.append(pagination(numero, total))
    out.append("</svg>")
    return "\n".join(out)


def main():
    total = len(SLIDES)
    for i, slide in enumerate(SLIDES):
        numero = i + 1
        t = slide["type"]
        if t == "seuil":
            svg = rendu_seuil(slide, numero, total)
        elif t == "chapitre":
            svg = rendu_chapitre(slide, numero, total)
        elif t == "quiz":
            svg = rendu_quiz(slide, numero, total)
        else:
            svg = rendu_contenu(slide, numero, total)

        svg = bord_droit(svg, slide["id"])
        nom = f"{numero:02d}-{slide['id']}"
        with open(os.path.join(OUT, f"{nom}.svg"), "w", encoding="utf-8") as f:
            f.write(svg)
        # l'image de la planche est référencée par un chemin relatif
        plate = PLATES.get(slide["id"])
        if plate:
            src = os.path.join(PLATES_DIR, plate["fichier"] + ".jpg")
            dst = os.path.join(OUT, f"_planche_{plate['fichier']}.jpg")
            if os.path.exists(src) and not os.path.exists(dst):
                import shutil

                shutil.copyfile(src, dst)

    print(f"{total} SVG écrits dans {OUT}")
    # --- controle de collision : legende de planche vs colonne de texte
    for slide in SLIDES:
        plate = PLATES.get(slide["id"])
        if not plate or plate["mode"] == "pleine":
            continue
        col_gap = 96
        col_w = (W - 2 * MARGE - col_gap) / 2
        img_a_gauche = plate["papier"] == "right" or plate["papier"] == "droite"
        if slide["type"] == "contenu" and plate["mode"] == "demi":
            ix = MARGE if img_a_gauche else MARGE + col_w + col_gap
            # la legende est coupee a la largeur de l'image
            texte = f"Planche {slide['numero']:02d} — {plate['legende']}"
            from miroir import largeur as _largeur

            if _largeur(texte, 15.5, "display600") > col_w:
                PROBLEMES.append(
                    (slide["id"], f"légende trop longue : {_largeur(texte, 15.5, 'display600'):.0f}px pour {col_w:.0f}px")
                )
    if PROBLEMES:
        print("\nPoints de vigilance :")
        for sid, msg in PROBLEMES:
            print(f"  · {sid} — {msg}")
    else:
        print("Aucun débordement détecté.")


if __name__ == "__main__":
    main()
