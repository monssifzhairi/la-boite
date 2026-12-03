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
    BORDEAUX, BORDURE, ENCRE, ENCREDOUX, EMERAUDE, IVOIRE, OR, ORPROFOND,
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


def image(fichier, x, y, w, h, position="center", filet=True):
    out = [
        f'<image x="{x}" y="{y}" width="{w}" height="{h}" '
        f'href="{planche_b64(fichier)}" preserveAspectRatio="xMidYMid slice"/>'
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
    y += 24
    if slide.get("chapeau"):
        lignes = couper(slide["chapeau"], largeur_max, 29, "display600")
        for i, l in enumerate(lignes):
            out.append(txt(x, y + i * 34, l, 29, "display600", BORDEAUX, italique=True))
        y += (len(lignes) - 1) * 34 + 18
    return "\n".join(out), y


def points_liste(points, x, y, largeur_col, deux_colonnes=True):
    out = []
    taille = 28
    interligne = 36
    gap = 12
    colonnes = 2 if deux_colonnes else 1
    larg = (largeur_col - 56) / colonnes
    col_hauteurs = [0] * colonnes
    for pt in points:
        lignes = couper(pt["texte"], larg - 26, taille, "body")
        c = col_hauteurs.index(min(col_hauteurs))
        cx = x + c * (larg + 40)
        cy = y + col_hauteurs[c]
        out.append(
            f'<rect x="{cx}" y="{cy-13}" width="10" height="10" fill="'
            + (ORPROFOND if pt.get("interpretation") else BORDEAUX)
            + f'" transform="rotate(45 {cx+5} {cy-8})"/>'
        )
        for i, l in enumerate(lignes):
            out.append(txt(cx + 26, cy + i * interligne, l, taille, "body", ENCRE))
        col_hauteurs[c] += len(lignes) * interligne + gap
    return "\n".join(out), y + max(col_hauteurs)


def evenements(slide, x, y, largeur_max):
    out = []
    taille, interligne = 24, 30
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


def ligne_ancrage(slide, x, y, largeur_max):
    a = slide["ancrage"]
    out = [f'<line x1="{x}" y1="{y}" x2="{x+largeur_max}" y2="{y}" stroke="{BORDURE}" stroke-width="1"/>']
    out.append(ancrage(x, y + 22, a["nature"], a["sources"], a.get("reserve", "")))
    return "\n".join(out)


def pagination(numero, total, x=W - MARGE, y=H - 28):
    return txt(x, y, f"{numero:02d} / {total}", 15, "ui", ENCREDOUX, ancre="end", spacing=1.5)


# ------------------------------------------------------------------ compositions
def rendu_contenu(slide, numero, total):
    plate = PLATES.get(slide["id"])
    out = [entete(numero)]

    if plate and plate["mode"] == "bandeau":
        # bandeau : titre en haut, gravure traversante, points dessous
        y0 = 76
        ent, y = entete_titre(slide, MARGE, y0 + 20, W - 2 * MARGE - 420, 60)
        out.append(ent)
        bandeau_h = 380
        by = max(y + 24, 196)
        out.append(image(plate["fichier"], MARGE, by, W - 2 * MARGE, bandeau_h))
        leg, ly = legende(plate, MARGE, by + bandeau_h + 18, str(numero).zfill(2))
        out.append(leg)
        pts, py = points_liste(slide["points"], MARGE, ly + 44, W - 2 * MARGE)
        out.append(pts)
        if py > H - 96:
            alerte(slide["id"], f"points sous l'ancrage : {py:.0f}px")
        if py > H - 110:
            alerte(slide["id"], f"débordement bas : points jusqu'à {py:.0f}px")
        out.append(ligne_ancrage(slide, MARGE, H - 74, W - 2 * MARGE))
        out.append(pagination(numero, total))

    elif plate:
        # demi-page : deux masses en vis-à-vis
        col_gap = 80
        col_w = (W - 2 * MARGE - col_gap) / 2
        img_a_gauche = plate["papier"] == "droite"
        ix = MARGE if img_a_gauche else MARGE + col_w + col_gap
        tx = MARGE + col_w + col_gap if img_a_gauche else MARGE
        ih = 540
        iy = (H - ih) / 2 + 10
        out.append(image(plate["fichier"], ix, iy, col_w, ih))
        out.append(legende(plate, ix, iy + ih + 20, str(numero).zfill(2), col_w)[0])

        ent, y = entete_titre(slide, tx, 200, col_w, 58)
        out.append(ent)
        pts, py = points_liste(slide["points"], tx, y + 44, col_w)
        out.append(pts)
        if py > H - 110:
            alerte(slide["id"], f"débordement : points jusqu'à {py:.0f}px")
        out.append(ligne_ancrage(slide, tx, H - 74, col_w))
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
        out.append(image(plate["fichier"], 0, 0, W, H, filet=False))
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
        by = y
        bh = 300
        out.append(image(plate["fichier"], MARGE, by, W - 2 * MARGE, bh))
        out.append(legende(plate, MARGE, by + bh + 18, str(numero).zfill(2))[0])
        y = by + bh + 44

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
        port, y = portee(slide, MARGE, y + 14, W - 2 * MARGE - 200)
        out.append(port)
        if y > H - 66:
            alerte(slide["id"], f"débordement bas : à {y:.0f}px")
        out.append(ligne_ancrage(slide, MARGE + 420, H - 60, W - 2 * MARGE - 420))
        out.append(pagination(numero, total))

    else:
        # demi-page
        col_gap = 72
        col_w = (W - 2 * MARGE - col_gap) / 2
        img_a_gauche = plate is None or plate["papier"] == "droite"
        ix = MARGE if img_a_gauche else MARGE + col_w + col_gap
        tx = MARGE + col_w + col_gap if img_a_gauche else MARGE
        ih = 520
        iy = 130
        if plate:
            out.append(image(plate["fichier"], ix, iy, col_w, ih))
            out.append(legende(plate, ix, iy + ih + 18, str(numero).zfill(2), col_w)[0])
        y = 168
        out.append(txt(tx, y, f"CHAPITRE {['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'][slide['chapitre']-1]}", 11, "ui500", BORDEAUX, spacing=3))
        out.append(txt(tx + 190, y, slide["sousTitre"].upper(), 13, "ui", ENCREDOUX, spacing=2.2))
        y += 48
        for l in couper(titre, col_w, 56, "display700"):
            out.append(txt(tx, y, l, 56, "display700", ENCRE))
            y += 58
        out.append(filet_or(tx, y - 12))
        y += 30
        if slide.get("chapeau"):
            ch = couper(slide["chapeau"], col_w, 26, "display600")
            for i, l in enumerate(ch):
                out.append(txt(tx, y + i * 32, l, 26, "display600", BORDEAUX, italique=True))
            y += len(ch) * 32 + 8
        ev, y = evenements(slide, tx, y + 24, col_w)
        out.append(ev)
        pers, y = personnages(slide, tx, y + 8, col_w)
        out.append(pers)
        port, y = portee(slide, tx, y + 10, col_w)
        out.append(port)
        if y > H - 60:
            alerte(slide["id"], f"colonne trop haute : bas à {y:.0f}px")
        out.append(ligne_ancrage(slide, tx, H - 58, col_w))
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

    out.append(image(plate["fichier"], 0, 0, W, H, filet=False))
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
    out = [entete(numero)]
    out.append(surtitre(MARGE, 210, slide["partie"]))
    y = 258
    for l in couper(slide["titre"], W - 2 * MARGE, 52, "display700"):
        out.append(txt(MARGE, y, l, 52, "display700", BORDEAUX))
        y += 56
    out.append(filet_or(MARGE, y))
    y += 40
    for l in couper(slide["chapeau"], 900, 21, "display600"):
        out.append(txt(MARGE, y, l, 21, "display600", ENCREDOUX, italique=True))
        y += 27
    out.append(txt(MARGE, H - 90, "Question 1 sur 8  ·  la réponse n'apparaît qu'après validation", 13, "ui", ENCREDOUX))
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
    if PROBLEMES:
        print("\nPoints de vigilance :")
        for sid, msg in PROBLEMES:
            print(f"  · {sid} — {msg}")
    else:
        print("Aucun débordement détecté.")


if __name__ == "__main__":
    main()
