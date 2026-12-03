"""
Composition finale des trois spécimens : illustration générée + typographie.

L'image est traitée comme une planche contrecollée dans un livre ancien :
on retire son filet doré d'origine (qui ferait doublon avec le cadre de la
page), puis on la pose en pleine page ou en bandeau selon la composition.
"""

import base64
import io
import os

import plume as P
from plume import (
    BORDEAUX, ENCRE, GRIS, OR, OR_VIF, PAPIER, PAPIER_CLAIR, TRAIT,
    ancrage, bande_zellige, chapeau, corps, couper, entete, grain, hachures,
    khatam, legende, pagination, papier, surtitre, exiger_largeur,
)

ICI = os.path.dirname(os.path.abspath(__file__))
ART = os.path.join(ICI, "art", "plates")


def image_base64(nom):
    """
    sharp ignore les href data: dans les SVG : on écrit l'image à côté du SVG
    et on la référence par chemin relatif, comme les TTF via @font-face.
    """
    import shutil
    shutil.copyfile(os.path.join(ART, nom), os.path.join(ICI, "_planche_" + nom))
    return None


def planche(nom, x, y, w, h, ancre="xMidYMid"):
    """
    Pose l'illustration comme une planche d'imprimerie : le papier de la
    gravure a été accordé à celui de la page en amont (preparer_art.mjs),
    ne reste que le filet, double et fin, qui désigne la planche.
    """
    image_base64(nom)
    out = [
        f'<image x="{x}" y="{y}" width="{w}" height="{h}" '
        f'href="_planche_{nom}" preserveAspectRatio="{ancre} slice"/>',
        f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="none" '
        f'stroke="{ENCRE}" stroke-width="1.3" opacity="0.62"/>',
        f'<rect x="{x+7}" y="{y+7}" width="{w-14}" height="{h-14}" fill="none" '
        f'stroke="{ENCRE}" stroke-width="0.55" opacity="0.34"/>',
    ]
    return "\n".join(out)


# ======================================================================
# SPÉCIMEN 1 — Ouverture
# ======================================================================

def ouverture():
    s = [entete(), papier(), P.cadre(marge=76, rompre=(1090, 1920))]
    s.append(pagination(1, "I"))

    # la planche occupe tout le tiers droit, elle sort du cadre : l'objet
    # entre dans la page par la droite
    # l'illustration est imprimée sur la page : son papier a été accordé,
    # elle n'a ni bord ni ombre, seule la légende la désigne comme planche
    s.append(planche("ouverture.jpg", 890, 208, 916, 485, ancre="xMaxYMid"))

    # --- typographie, à gauche
    s.append(bande_zellige(150, 150, 620, 22, 38))
    s.append(surtitre(150, 268, "MODE PRÉSENTATION · 1954", 18, 8))
    s.append(
        f'<text x="144" y="424" font-family="Cormorant Garamond Light" font-weight="700" '
        f'font-size="126" fill="{ENCRE}">La Boîte</text>'
    )
    s.append(
        f'<text x="144" y="560" font-family="Cormorant Garamond Light" font-weight="700" '
        f'font-size="126" fill="{ENCRE}">à Merveilles</text>'
    )
    s.append(f'<line x1="150" y1="606" x2="700" y2="606" stroke="{OR}" stroke-width="1.8"/>')
    s.append(f'<line x1="150" y1="614" x2="590" y2="614" stroke="{OR}" stroke-width="0.8" opacity="0.6"/>')
    s.append(
        f'<text x="150" y="690" font-family="Cormorant Garamond Light" font-style="italic" '
        f'font-size="48" fill="{BORDEAUX}">Ahmed Sefrioui</text>'
    )
    s.append(surtitre(150, 746, "UN ENFANT · UNE VILLE · UNE BOÎTE", 19, 5.5, GRIS))

    # accroche
    s.append(
        f'<text x="150" y="880" font-family="Cormorant Garamond Light" font-weight="700" '
        f'font-size="42" fill="{ENCRE}">Ce qu\'un enfant de six ans garde</text>'
    )
    s.append(
        f'<text x="150" y="930" font-family="Cormorant Garamond Light" font-weight="700" '
        f'font-size="42" fill="{ENCRE}">dans une boîte.</text>'
    )
    s.append(f'<rect x="150" y="958" width="64" height="3" fill="{OR}"/>')

    s.append(legende(150, 1006, "Planche I — la boîte du narrateur, au deuxième étage de Dar Chouafa.", 13, "start"))
    s.append(grain())
    s.append("</svg>")
    return "\n".join(s)


# ======================================================================
# SPÉCIMEN 2 — Chapitre VIII
# ======================================================================

def chapitre_viii():
    (P.entete, P.papier)
    s = [entete(), papier(), P.cadre()]
    s.append(pagination(14, "XIV"))

    # planche : bandeau haut droit, dans un panneau au filet fin
    px, py, pw, ph = 986, 176, 830, 439
    s.append(planche("chapitre.jpg", px, py, pw, ph, ancre="xMaxYMid"))
    s.append(legende(px + pw / 2, py + ph + 44,
                     "Planche VIII — les bracelets « soleil et lune », refusés par Lalla Zoubida.",
                     14, "middle", pw - 20))

    # --- texte, colonne gauche
    y = 196
    s.append(surtitre(150, y, "CHAPITRE VIII", 16, 7))
    y += 66
    for i, l in enumerate(["Les bracelets", "et la bagarre"]):
        exiger_largeur(l, 76, 700, "display", nom="titre ch. VIII")
        s.append(f'<text x="144" y="{y + i*72}" font-family="Cormorant Garamond Light" font-weight="700" '
                 f'font-size="76" fill="{ENCRE}">{l}</text>')
    y += 72 + 58
    s.append(f'<line x1="150" y1="{y}" x2="620" y2="{y}" stroke="{OR}" stroke-width="1.3"/>')
    y += 52
    for i, l in enumerate(couper("Une sortie familiale au souk tourne au conflit : l'argent, la honte et la superstition s'y mêlent.",
                                 660, 26, "display-ital")):
        s.append(f'<text x="150" y="{y + i*34}" font-family="Cormorant Garamond Light" font-style="italic" '
                 f'font-size="26" fill="{BORDEAUX}">{l}</text>')
    y += 34 * 2 + 44

    for i, e in enumerate([
        "La chaleur vide le msid : les cours se déplacent dans un petit sanctuaire.",
        "Le père emmène sa famille au souk des bijoutiers.",
        "Une bagarre éclate avec un dellal : le père a le visage ensanglanté.",
        "Lalla Zoubida refuse les bracelets, qu'elle croit maléfiques.",
    ]):
        s.append(f'<text x="150" y="{y}" font-family="Jost" font-size="16" letter-spacing="2" fill="{OR}">{["I","II","III","IV"][i]}</text>')
        lignes = couper(e, 590, 20, "texte")
        for j, l in enumerate(lignes):
            s.append(f'<text x="198" y="{y + j*26}" font-family="Source Serif 4" font-size="20" fill="{ENCRE}">{l}</text>')
        y += len(lignes) * 26 + 22
        if i < 3:
            s.append(f'<line x1="150" y1="{y-12}" x2="690" y2="{y-12}" stroke="{ENCRE}" stroke-width="0.6" opacity="0.2"/>')

    # --- portée
    y += 26
    s.append(f'<line x1="150" y1="{y}" x2="150" y2="{y+104}" stroke="{OR}" stroke-width="2.4"/>')
    s.append(f'<text x="178" y="{y+20}" font-family="Jost" font-size="14" letter-spacing="4" fill="{OR}">À RETENIR</text>')
    for i, l in enumerate(couper("La superstition et la rumeur aggravent une situation déjà fragile.", 655, 25, "display-ital")):
        s.append(f'<text x="178" y="{y+60+i*32}" font-family="Cormorant Garamond Light" font-style="italic" '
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
    s = [entete(), papier(), P.cadre(marge=76)]
    s.append(pagination(25, "XXV"))

    # la planche bas à gauche, la lumière monte dans la page
    px, py, pw, ph = 128, 288, 848, 448
    s.append(planche("conclusion.jpg", px, py, pw, ph, ancre="xMinYMid"))

    # --- typographie à droite, beaucoup d'air
    tx = 1006
    for i, l in enumerate(["Une boîte", "qu'on ne", "referme", "jamais"]):
        exiger_largeur(l, 86, 780, "display", nom="titre conclusion")
        s.append(f'<text x="{tx-6}" y="{468 + i*86}" font-family="Cormorant Garamond Light" '
                 f'font-weight="700" font-size="86" fill="{ENCRE}">{l}</text>')
    s.append(f'<line x1="{tx}" y1="824" x2="{tx+340}" y2="824" stroke="{OR}" stroke-width="1.4"/>')
    s.append(f'<text x="{tx}" y="878" font-family="Cormorant Garamond Light" font-style="italic" '
             f'font-size="29" fill="{BORDEAUX}">Elle ne remplace pas le monde :</text>')
    s.append(f'<text x="{tx}" y="916" font-family="Cormorant Garamond Light" font-style="italic" '
             f'font-size="29" fill="{BORDEAUX}">elle le rend habitable.</text>')

    s.append(legende(150, 968, "La Boîte à Merveilles, Ahmed Sefrioui, Éditions du Seuil, 1954.", 14, "start"))
    s.append(grain())
    s.append("</svg>")
    return "\n".join(s)
