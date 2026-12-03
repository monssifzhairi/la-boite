"""
Spécimens corrigés — ouverture, chapitre, conclusion.

Défauts traités :
  1. Aucun texte hors cadre ni chevauchement : les hauteurs de titre, de
     chapeau et de liste sont calculées avant placement.
  2. Les illustrations sont des objets précis (boîte, bracelets, lampe…)
     présentés en niche, non des saynètes avec personnages schématiques.
  3. La boîte est dessinée en volume, avec moulures, ferrures et lumière.
"""

import math

import plume as P
from plume import (
    BORDEAUX, ENCRE, GRIS, OR, OR_VIF, PAPIER, PAPIER_CLAIR, TRAIT, W,
    ancrage, bande_zellige, bijou, chapeau, corps, couper, coussin, entete,
    grain, hachures, khatam, legende, niche, pagination, papier, rayons,
    surtitre, theiere, pointille, exiger_largeur,
)


# ======================================================================
# Géométrie de la boîte : mesurée, pour éviter tout débordement
# ======================================================================

def _boite_geometrie(cx, cy, larg, haut):
    """Renvoie les coordonnées clés de la boîte fermée."""
    x0, y0 = cx - larg / 2, cy - haut / 2
    x1, y1 = cx + larg / 2, cy + haut / 2
    couv_haut = y0 - 44
    couv_bas = y0 + 6
    return {
        "x0": x0, "x1": x1, "y0": y0, "y1": y1,
        "couv_haut": couv_haut, "couv_bas": couv_bas,
        "bas_total": y1 + 56,  # ombre au sol
        "ferrure_bas": couv_bas + 70,
    }


def boite(cx, cy, larg=600, haut=360, entrouverte=False, angle_couvercle=-7, elevation=34):
    """
    La boîte, dessinée comme un meuble de la médina : couvercle à baguettes
    dont on voit l'épaisseur, panneaux moulurés, coins cloutés, ferrure de
    laiton. Vue frontale, dessin d'atelier.

    `entrouverte` soulève le couvercle : la fente devient une source de
    lumière. Même objet, même angle qu'à l'ouverture — c'est l'écho final.
    """
    g = _boite_geometrie(cx, cy, larg, haut)
    x0, x1, y0, y1 = g["x0"], g["x1"], g["y0"], g["y1"]
    cx_l = (x0 + x1) / 2
    debord = 26
    bag_h = 16
    couv_top = y0 - 2 * bag_h - 20

    s = [P.corps_ombre(cx_l, y1 + 34, larg / 2 + 16, 22, 0.16)]

    # -------------------------------------------------- couvercle (groupe transformable)
    couv = []
    couv.append(f'<rect x="{x0-debord}" y="{couv_top}" width="{larg+2*debord}" height="{bag_h+6}" fill="{PAPIER_CLAIR}" stroke="{ENCRE}" stroke-width="2.4"/>')
    couv.append(P.baguette(x0 - debord + 10, couv_top + 5, larg + 2 * debord - 20, 9))
    couv.append(f'<rect x="{x0-debord}" y="{couv_top+bag_h+6}" width="{larg+2*debord}" height="{bag_h+4}" fill="{PAPIER}" stroke="{ENCRE}" stroke-width="2.2"/>')
    couv.append(hachures(x0 - debord, couv_top + bag_h + 8, x1 + debord, couv_top + 2 * bag_h + 6, 5, 12, 0.6, 0.16))
    # ferrure sur le couvercle
    fw = 46
    fx = cx_l - fw / 2
    couv.append(f'<path d="M {fx} {couv_top+2} h {fw} v {2*bag_h+44} h -{fw} Z" fill="{OR_VIF}" stroke="{ENCRE}" stroke-width="1.9"/>')
    couv.append(f'<path d="M {fx+9} {couv_top+16} h {fw-18} v 22 h -{fw-18} Z" fill="{ENCRE}" opacity="0.78"/>')

    if entrouverte:
        # le couvercle bascule vers l'arrière, en perspective : trapèze dont
        # l'arête avant court sur la boîte et l'arête arrière s'éloigne.
        arriere_y = y0 - 150
        s.append(
            f'<path d="M {x0-debord} {y0-4} L {x0-debord+70} {arriere_y} '
            f'L {x1+debord-70} {arriere_y} L {x1+debord} {y0-4} Z" '
            f'fill="{PAPIER_CLAIR}" stroke="{ENCRE}" stroke-width="2.6" stroke-linejoin="miter"/>'
        )
        # baguettes du couvercle, en perspective
        for k in (0.30, 0.62):
            yy = y0 - 4 - (y0 - 4 - arriere_y) * k
            dx = 70 * k
            s.append(f'<line x1="{x0-debord+dx:.0f}" y1="{yy:.0f}" x2="{x1+debord-dx:.0f}" y2="{yy:.0f}" '
                     f'stroke="{ENCRE}" stroke-width="1.1" opacity="0.5"/>')
        # médaillon gravé
        s.append(khatam(cx_l, (y0 - 4 + arriere_y) / 2 - 10, 34, 1.3, OR, op=0.9))
        # l'ouverture : lumière qui sort de la boîte
        s.append(f'<rect x="{x0-4}" y="{y0-16}" width="{larg+8}" height="26" fill="url(#lueurOr)"/>')
        s.append(f'<rect x="{x0}" y="{y0-3}" width="{larg}" height="7" fill="#ffe9b0"/>')
    else:
        s.extend(couv)
        # fente dorée sous le couvercle
        s.append(f'<rect x="{x0}" y="{y0-9}" width="{larg}" height="6" fill="{OR_VIF}"/>')
        s.append(f'<rect x="{x0+16}" y="{y0-26}" width="{larg-32}" height="22" fill="url(#lueurOr)" opacity="0.55"/>')

    # -------------------------------------------------- corps
    s.append(f'<rect x="{x0}" y="{y0}" width="{larg}" height="{haut}" fill="{PAPIER_CLAIR}" stroke="{ENCRE}" stroke-width="2.8"/>')
    s.append(P.baguette(x0 + 8, y0 + 8, larg - 16, 11))
    s.append(f'<rect x="{x0+8}" y="{y1-26}" width="{larg-16}" height="11" fill="{PAPIER}" stroke="{ENCRE}" stroke-width="1.3"/>')
    s.append(f'<rect x="{x0+8}" y="{y1-8}" width="{larg-16}" height="8" fill="{PAPIER}" stroke="{ENCRE}" stroke-width="1" opacity="0.5"/>')

    # -------------------------------------------------- panneaux
    marge, gout = 52, 26
    pw = (larg - 2 * marge - gout) / 2
    for k in range(2):
        px = x0 + marge + k * (pw + gout)
        py = y0 + 52
        ph = haut - 116
        s.append(f'<rect x="{px}" y="{py}" width="{pw}" height="{ph}" fill="none" stroke="{ENCRE}" stroke-width="2"/>')
        s.append(f'<rect x="{px+9}" y="{py+9}" width="{pw-18}" height="{ph-18}" fill="none" stroke="{ENCRE}" stroke-width="0.9" opacity="0.55"/>')
        r = min(pw, ph) * 0.20
        s.append(khatam(px + pw / 2, py + ph / 2, r, 1.2, OR, op=0.92))
        s.append(f'<circle cx="{px+pw/2}" cy="{py+ph/2}" r="{r*0.28:.1f}" fill="none" stroke="{ENCRE}" stroke-width="1.1"/>')
        s.append(hachures(px + 1, py + 1, px + pw - 1, py + 9, 5, 8, 0.6, 0.16))
        s.append(hachures(px + 1, py + 1, px + 9, py + ph - 1, 5, 80, 0.6, 0.14))

    # -------------------------------------------------- serrure du corps
    s.append(f'<path d="M {cx_l-23} {y0+14} h 46 v 52 h -46 Z" fill="{OR_VIF}" stroke="{ENCRE}" stroke-width="1.9"/>')
    s.append(f'<path d="M {cx_l-3} {y0+38} h 6 v 12 h -6 Z" fill="{ENCRE}" opacity="0.7"/>')
    s.append(f'<circle cx="{cx_l}" cy="{y0+34}" r="3.6" fill="{ENCRE}" opacity="0.6"/>')

    # -------------------------------------------------- clous
    for (nx, ny) in [(x0 + 22, y0 + 24), (x1 - 22, y0 + 24), (x0 + 22, y1 - 34), (x1 - 22, y1 - 34)]:
        s.append(P.clou(nx, ny, 4))
    return "\n".join(s), {**g, "couv_top": couv_top, "bas_total": y1 + 62}


# ======================================================================
# Bloc de texte d'une diapositive de chapitre
# ======================================================================

def bloc_chapitre(gauche, haut, largeur, sur_titre, lignes_titre, chapeau_texte,
                  evenements, taille_titre=76, taille_chapeau=26, taille_corps=19):
    """
    Empilement mesuré : surtitre, titre, filet, chapeau, liste numérotée.
    Renvoie (svg, y_final). Chaque hauteur est calculée avant d'être posée,
    ce qui rend tout chevauchement impossible.
    """
    s = []
    y = haut
    s.append(surtitre(gauche, y, sur_titre, 16, 6.5))
    y += 58

    # titre : interligne serrée mais mesurée
    for i, l in enumerate(lignes_titre):
        exiger_largeur(l, taille_titre, largeur, "display", nom="titre de chapitre")
        s.append(
            f'<text x="{gauche-6}" y="{y + i*taille_titre*0.94}" font-family="Cormorant Garamond Light" '
            f'font-weight="700" font-size="{taille_titre}" fill="{ENCRE}">{l}</text>'
        )
    y += (len(lignes_titre) - 1) * taille_titre * 0.94
    y += 44
    s.append(f'<line x1="{gauche}" y1="{y}" x2="{gauche + min(largeur, 452)}" y2="{y}" stroke="{OR}" stroke-width="1.3"/>')
    y += 56

    # chapeau italique
    if chapeau_texte:
        lignes = couper(chapeau_texte, largeur, taille_chapeau, "display-ital")
        for i, l in enumerate(lignes):
            s.append(
                f'<text x="{gauche}" y="{y + i*taille_chapeau*1.32}" font-family="Cormorant Garamond Light" '
                f'font-style="italic" font-size="{taille_chapeau}" fill="{BORDEAUX}">{l}</text>'
            )
        y += (len(lignes) - 1) * taille_chapeau * 1.32 + 58

    # liste : chiffres romains sur filet, pas de puces
    romains = ["I", "II", "III", "IV", "V"]
    for i, e in enumerate(evenements):
        s.append(f'<text x="{gauche}" y="{y}" font-family="Jost" font-size="16" letter-spacing="2" fill="{OR}">{romains[i]}</text>')
        svg, n = corps(gauche + 48, y, e, largeur - 48, taille_corps, ENCRE, 1.30)
        s.append(svg)
        y += (n - 1) * taille_corps * 1.30 + 40
        if i < len(evenements) - 1:
            s.append(f'<line x1="{gauche}" y1="{y-20}" x2="{gauche+largeur}" y2="{y-20}" stroke="{ENCRE}" stroke-width="0.6" opacity="0.2"/>')
    return "\n".join(s), y


# ======================================================================
# SPÉCIMEN 1 — Ouverture
# ======================================================================

def ouverture():
    s = [entete(), papier(), P.cadre(marge=76)]
    s.append(pagination(1, "I"))

    # bande de zellige en tête : elle ancre l'architecture
    s.append(bande_zellige(150, 128, 1620, 24, 40))

    # titre
    s.append(surtitre(150, 300, "MODE PRÉSENTATION · 1954", 18, 8))
    s.append(
        f'<text x="144" y="450" font-family="Cormorant Garamond Light" font-weight="700" '
        f'font-size="128" fill="{ENCRE}">La Boîte</text>'
    )
    s.append(
        f'<text x="144" y="586" font-family="Cormorant Garamond Light" font-weight="700" '
        f'font-size="128" fill="{ENCRE}">à Merveilles</text>'
    )
    s.append(f'<line x1="150" y1="632" x2="700" y2="632" stroke="{OR}" stroke-width="1.8"/>')
    s.append(f'<line x1="150" y1="640" x2="590" y2="640" stroke="{OR}" stroke-width="0.8" opacity="0.6"/>')
    s.append(
        f'<text x="150" y="716" font-family="Cormorant Garamond Light" font-style="italic" '
        f'font-size="48" fill="{BORDEAUX}">Ahmed Sefrioui</text>'
    )
    s.append(surtitre(150, 772, "UN ENFANT · UNE VILLE · UNE BOÎTE", 19, 5.5, GRIS))

    # la boîte, à droite, posée sur rien : elle flotte dans la page
    svg_boite, geo = boite(1418, 600, 620, 380)
    s.append(svg_boite)
    s.append(legende(1418, geo["bas_total"] + 34,
                     "Planche I — la boîte du narrateur, au deuxième étage de Dar Chouafa.",
                     14, "middle", 620))

    # phrase d'accroche, en bas : elle referme la composition
    s.append(
        f'<text x="150" y="892" font-family="Cormorant Garamond Light" font-weight="700" '
        f'font-size="40" fill="{ENCRE}">Ce qu\'un enfant de six ans garde</text>'
    )
    s.append(
        f'<text x="150" y="940" font-family="Cormorant Garamond Light" font-weight="700" '
        f'font-size="40" fill="{ENCRE}">dans une boîte.</text>'
    )
    s.append(f'<rect x="150" y="966" width="64" height="3" fill="{OR}"/>')

    s.append(grain())
    s.append("</svg>")
    return "\n".join(s)


# ======================================================================
# SPÉCIMEN 2 — Chapitre VIII : les bracelets
# ======================================================================

def chapitre_viii():
    s = [entete(), papier(), P.cadre()]
    s.append(pagination(14, "XIV"))

    # ---------- la gravure : une niche, un coussin, deux bracelets
    gx, gy, gw, gh = 992, 150, 800, 586
    s.append(f'<rect x="{gx}" y="{gy}" width="{gw}" height="{gh}" fill="{PAPIER_CLAIR}" stroke="{ENCRE}" stroke-width="2.2"/>')
    s.append(f'<rect x="{gx+10}" y="{gy+10}" width="{gw-20}" height="{gh-20}" fill="none" stroke="{ENCRE}" stroke-width="0.9" opacity="0.4"/>')
    # frise haute
    s.append(bande_zellige(gx + 30, gy + 30, gw - 60, 20, 34))
    # la niche : fond d'ombre, l'objet est éclairé
    niche_svg, nx, ny_re, ny_bas = niche(gx + gw / 2, gy + 96, 420, 420, PAPIER)
    s.append(niche_svg)
    s.append(hachures(nx + 6, ny_re - 150, nx + 414, ny_bas - 10, 13, 60, 0.8, 0.10, uid="niche"))
    # coussin + bracelets
    s.append(coussin(gx + gw / 2, gy + 400, 340, 96))
    s.append(bijou(gx + gw / 2 - 78, gy + 382, 86, 62, -9, 12, 13))
    s.append(bijou(gx + gw / 2 + 80, gy + 390, 92, 66, 7, 12, 14))
    # reflet de l'or : deux traits fins
    s.append(f'<line x1="{gx+gw/2-160}" y1="{gy+470}" x2="{gx+gw/2+160}" y2="{gy+470}" stroke="{OR}" stroke-width="1" opacity="0.4"/>')
    s.append(legende(gx + gw / 2, gy + gh + 36,
                     "Planche VIII — les bracelets « soleil et lune », refusés par Lalla Zoubida.",
                     14, "middle", gw - 40))

    # ---------- le texte, en colonne à gauche
    svg_texte, y_fin = bloc_chapitre(
        150, 210, 720,
        "CHAPITRE VIII",
        ["Les bracelets", "et la bagarre"],
        "Une sortie familiale au souk tourne au conflit : l'argent, la honte et la superstition s'y mêlent.",
        [
            "La chaleur vide le msid : les cours se déplacent dans un petit sanctuaire.",
            "Le père emmène sa famille au souk des bijoutiers.",
            "Une bagarre éclate avec un dellal : le père a le visage ensanglanté.",
            "Lalla Zoubida refuse les bracelets, qu'elle croit maléfiques.",
        ],
        taille_titre=76, taille_chapeau=26, taille_corps=19,
    )
    s.append(svg_texte)

    # la portée : ce qu'il faut retenir, en encadré typographique sobre
    yp = y_fin + 34
    s.append(f'<line x1="150" y1="{yp}" x2="150" y2="{yp+96}" stroke="{OR}" stroke-width="2.2"/>')
    s.append(f'<text x="176" y="{yp+22}" font-family="Jost" font-size="14" letter-spacing="4" fill="{OR}">À RETENIR</text>')
    portee = "La superstition et la rumeur aggravent une situation déjà fragile."
    pl = couper(portee, 640, 25, "display-ital")
    for i, l in enumerate(pl):
        s.append(f'<text x="176" y="{yp+62+i*32}" font-family="Cormorant Garamond Light" font-style="italic" '
                 f'font-size="25" fill="{BORDEAUX}">{l}</text>')

    s.append(ancrage(990, "fait", ["S2", "S4", "S6"],
                     "D1 : quelques fiches placent l'incident au chapitre VII ; S2, S4, S6 et le texte du chapitre le situent au VIII."))
    s.append(grain())
    s.append("</svg>")
    return "\n".join(s)


# ======================================================================
# SPÉCIMEN 3 — Conclusion
# ======================================================================

def conclusion():
    # le cadre s'interrompt en haut : la lumière sort de la page
    s = [entete(), papier(), P.cadre(marge=76, rompre=(790, 1130))]
    s.append(pagination(25, "XXV"))

    # composition décalée : la boîte haut et à gauche, le texte respirant à droite
    cx, cy = 690, 404
    s.append(f'<circle cx="{cx}" cy="{cy-70}" r="420" fill="url(#lueurOr)" opacity="0.48"/>')
    s.append(rayons(cx, cy - 60, 250, 320, 58, 0.07, 0.36, 1.1, OR, 3))

    svg_boite, geo = boite(cx, cy + 30, 470, 250, entrouverte=True)
    s.append(svg_boite)
    # la lumière sort de la fente : éventail étroit et halo
    fy = cy - 128
    s.append(f'<path d="M {cx-210} {fy+26} L {cx-286} {fy-250} L {cx+286} {fy-250} L {cx+210} {fy+26} Z" '
             f'fill="url(#lueurOr)" opacity="0.30"/>')
    s.append(f'<ellipse cx="{cx}" cy="{fy-6}" rx="230" ry="34" fill="#ffe9b0" opacity="0.55"/>')

    # objets qui s'échappent : cercles et un anneau, dessinés finement
    for (dx, dy, r) in [(-140, -108, 12), (-84, -142, 7), (2, -164, 15), (90, -138, 9), (146, -104, 11)]:
        s.append(f'<circle cx="{cx+dx}" cy="{cy+dy}" r="{r}" fill="none" stroke="{TRAIT}" stroke-width="1.4"/>')
        s.append(f'<circle cx="{cx+dx}" cy="{cy+dy}" r="{max(2, r-5)}" fill="none" stroke="{OR}" stroke-width="0.9"/>')

    # texte : une idée, beaucoup de blanc
    # le titre, à droite, sur quatre lignes : la phrase prend son temps
    tx = 1230
    tl = ["Une boîte", "qu\'on ne", "referme", "jamais"]
    for i, l in enumerate(tl):
        exiger_largeur(l, 82, 560, "display", nom="titre de conclusion")
        s.append(f'<text x="{tx}" y="{540 + i*82}" font-family="Cormorant Garamond Light" '
                 f'font-weight="700" font-size="82" fill="{ENCRE}">{l}</text>')
    s.append(f'<line x1="{tx+2}" y1="898" x2="{tx+330}" y2="898" stroke="{OR}" stroke-width="1.4"/>')
    s.append(f'<text x="{tx+2}" y="944" font-family="Cormorant Garamond Light" font-style="italic" '
             f'font-size="27" fill="{BORDEAUX}">Elle ne remplace pas le monde :</text>')
    s.append(f'<text x="{tx+2}" y="980" font-family="Cormorant Garamond Light" font-style="italic" '
             f'font-size="27" fill="{BORDEAUX}">elle le rend habitable.</text>')
    s.append(legende(150, 1006, "La Boîte à Merveilles, Ahmed Sefrioui, Éditions du Seuil, 1954.", 14, "start"))
    s.append(grain())
    s.append("</svg>")
    return "\n".join(s)
