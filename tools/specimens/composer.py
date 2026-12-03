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


def planche(nom, x, y, w, h, ancre="xMidYMid", filet=True, ajuster="slice"):
    """
    Pose l'illustration comme une planche d'imprimerie : le papier de la
    gravure a été accordé à celui de la page en amont (preparer_art.mjs),
    ne reste que le filet, double et fin, qui désigne la planche.
    """
    image_base64(nom)
    out = [
        f'<image x="{x}" y="{y}" width="{w}" height="{h}" '
        f'href="_planche_{nom}" preserveAspectRatio="{ancre} {ajuster}"/>'
    ]
    if filet:
        out += [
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
    # PLEINE PAGE : la planche est la page elle-même (pas de filet, pas de
    # bord). L'image est posée d'abord, puis un voile d'ivoire dégradé
    # protège la colonne de texte, puis le cadre passe par-dessus : c'est
    # l'ordre d'un livre, où le texte est imprimé sur l'estampe.
    s = [entete(), papier()]
    s.append(planche("ouverture.jpg", 0, 0, 1920, 1080, filet=False))
    s.append(
        f'<rect x="0" y="0" width="1060" height="1080" fill="url(#voileTexte)"/>'
    )
    s.append(P.cadre(marge=76, rompre=(1090, 1920)))
    s.append(pagination(1, "I"))

    # --- typographie, à gauche
    s.append(bande_zellige(150, 150, 620, 22, 38))
    s.append(surtitre(150, 250, "MODE PRÉSENTATION · 1954", 18, 8))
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
    """
    BANDEAU LARGE. Le lieu (le souk, l'été, le msid) mérite une vue large :
    elle traverse la page sous le titre, le texte court dessous en deux
    colonnes. C'est la composition qui sert le mieux le récit du chapitre.
    """
    s = [entete(), papier(), P.cadre()]
    s.append(pagination(14, "XIV"))

    # --- titre en haut, sur toute la largeur
    s.append(surtitre(150, 172, "CHAPITRE VIII", 16, 7))
    for i, l in enumerate(["Les bracelets et la bagarre"]):
        exiger_largeur(l, 78, 900, "display", nom="titre ch. VIII")
        s.append(f'<text x="144" y="{276 + i*74}" font-family="Cormorant Garamond Light" '
                 f'font-weight="700" font-size="78" fill="{ENCRE}">{l}</text>')

    # chapeau à droite du titre, sur deux lignes
    for i, l in enumerate(couper("L'argent, la honte et la superstition.", 420, 25, "display-ital")):
        s.append(f'<text x="1100" y="{226 + i*32}" font-family="Cormorant Garamond Light" '
                 f'font-style="italic" font-size="25" fill="{BORDEAUX}">{l}</text>')
    s.append(f'<line x1="1100" y1="214" x2="1240" y2="214" stroke="{OR}" stroke-width="1.4"/>')

    # --- bandeau : la planche traverse la page
    bx, by, bw, bh = 150, 320, 1620, 300
    s.append(planche("lampe.jpg", bx, by, bw, bh, ancre="xMinYMax"))
    s.append(legende(bx, by + bh + 34,
                     "Planche VIII — la lampe du msid, et le corridor où l'enfant s'égarait.",
                     14, "start"))

    # --- texte en deux colonnes sous le bandeau
    y = by + bh + 92
    evenements = [
        ("I", "La chaleur vide le msid : les cours se déplacent dans un petit sanctuaire."),
        ("II", "Le père emmène sa famille au souk des bijoutiers."),
        ("III", "Une bagarre éclate avec un dellal : le père rentre le visage ensanglanté."),
        ("IV", "Lalla Zoubida refuse les bracelets, qu'elle croit maléfiques."),
    ]
    for i, (num, texte) in enumerate(evenements):
        col = i % 2
        ligne = i // 2
        x = 150 + col * 830
        yy = y + ligne * 92
        s.append(f'<text x="{x}" y="{yy}" font-family="Jost" font-size="16" '
                 f'letter-spacing="2" fill="{OR}">{num}</text>')
        for j, l in enumerate(couper(texte, 660, 20, "texte")):
            s.append(f'<text x="{x + 48}" y="{yy + j*26}" font-family="Source Serif 4" '
                     f'font-size="20" fill="{ENCRE}">{l}</text>')

    # --- portée, pleine largeur, en bas
    s.append(f'<line x1="150" y1="886" x2="150" y2="940" stroke="{OR}" stroke-width="2.4"/>')
    s.append(f'<text x="178" y="906" font-family="Jost" font-size="14" letter-spacing="4" fill="{OR}">À RETENIR</text>')
    for i, l in enumerate(couper("La superstition et la rumeur aggravent une situation déjà fragile.", 900, 24, "display-ital")):
        s.append(f'<text x="178" y="{934 + i*30}" font-family="Cormorant Garamond Light" '
                 f'font-style="italic" font-size="24" fill="{BORDEAUX}">{l}</text>')

    s.append(ancrage(1010, "fait", ["S2", "S4", "S6"],
                     "D1 : quelques fiches placent l'incident au chapitre VII ; S2, S4, S6 et le texte le situent au VIII."))
    s.append(grain())
    s.append("</svg>")
    return "\n".join(s)


# ======================================================================
# SPÉCIMEN 3 — Conclusion
# ======================================================================

def conclusion():
    """
    DEMI-PAGE. L'image raconte la fin (la boîte rouverte, la lumière qui
    monte) ; elle prend la moitié gauche, le titre la moitié droite, en
    vis-à-vis. C'est une composition de frontispice : deux masses qui se
    répondent, beaucoup d'air autour.
    """
    s = [entete(), papier(), P.cadre(marge=76)]
    s.append(pagination(25, "XXV"))

    # la planche à gauche, ancre au bas : la boîte est dans le bas de l'image
    px, py, pw, ph = 150, 268, 748, 422
    s.append(planche("visiteuses.jpg", px, py, pw, ph, ancre="xMidYMax"))
    s.append(legende(px, py + ph + 40,
                     "Planche XXV — à Dar Chouafa, le thé des visiteuses.",
                     14, "start"))

    # --- typographie à droite, en vis-à-vis
    tx = 1000
    for i, l in enumerate(["Une boîte", "qu'on ne", "referme", "jamais"]):
        exiger_largeur(l, 86, 760, "display", nom="titre conclusion")
        s.append(f'<text x="{tx-6}" y="{430 + i*86}" font-family="Cormorant Garamond Light" '
                 f'font-weight="700" font-size="86" fill="{ENCRE}">{l}</text>')
    s.append(f'<line x1="{tx}" y1="786" x2="{tx+340}" y2="786" stroke="{OR}" stroke-width="1.4"/>')
    s.append(f'<text x="{tx}" y="840" font-family="Cormorant Garamond Light" font-style="italic" '
             f'font-size="29" fill="{BORDEAUX}">Elle ne remplace pas le monde :</text>')
    s.append(f'<text x="{tx}" y="878" font-family="Cormorant Garamond Light" font-style="italic" '
             f'font-size="29" fill="{BORDEAUX}">elle le rend habitable.</text>')

    s.append(legende(150, 980, "La Boîte à Merveilles, Ahmed Sefrioui, Éditions du Seuil, 1954.", 14, "start"))
    s.append(grain())
    s.append("</svg>")
    return "\n".join(s)
