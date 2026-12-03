"""Écrit les trois spécimens SVG. Usage : python3 generer.py"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import composer
ICI = os.path.dirname(os.path.abspath(__file__))
for nom, fn in [("ouverture", composer.ouverture), ("chapitre", composer.chapitre_viii), ("conclusion", composer.conclusion)]:
    svg = fn()
    open(os.path.join(ICI, f"specimen-{nom}.svg"), "w", encoding="utf-8").write(svg)
    print(f"écrit specimen-{nom}.svg ({len(svg)//1024} Ko)")
