"""Fabrique jeux-3d-pc.zip : tous les jeux, à lancer sans internet en ouvrant « Jouer.html »."""
import re
import zipfile
from pathlib import Path

RACINE = Path(__file__).resolve().parent.parent
JEUX = ["motocross", "adjuge", "pirates", "eldoria", "labo"]
LISEZMOI = """JEUX 3D : VERSION PC SANS CONNEXION

1. Fais un clic droit sur le fichier ZIP, puis « Extraire tout ».
2. Ouvre le dossier « Jeux 3D ».
3. Double-clique sur « Jouer.html » (avec Chrome, Edge ou Firefox).

Garde tous les fichiers ensemble dans le dossier.
Les parties sont enregistrées dans le navigateur : utilise toujours le même,
et ne déplace pas le dossier une fois que tu as commencé à jouer.
"""


def hors_ligne(html):
    html = re.sub(r'<link rel="preconnect"[^>]*>\n?', "", html)
    html = re.sub(r'https://fonts\.googleapis\.com/css2[^"]*', "../lib/polices.css", html)
    html = re.sub(r'https://cdnjs\.cloudflare\.com/ajax/libs/three\.js/r128/three\.min\.js', "../lib/three.min.js", html)
    reste = re.findall(r'<(?:script|link)[^>]*(?:src|href)="https?://[^"]*', html)
    if reste:
        raise SystemExit(f"Encore chargé depuis internet : {reste}")
    return html


with zipfile.ZipFile(RACINE / "jeux-3d-pc.zip", "w", zipfile.ZIP_DEFLATED, compresslevel=9) as z:
    accueil = (RACINE / "index.html").read_text(encoding="utf-8")
    z.writestr("Jeux 3D/Jouer.html", accueil.replace('<link rel="manifest" href="manifest.webmanifest">\n', ""))
    z.writestr("Jeux 3D/LISEZ-MOI.txt", "\ufeff" + LISEZMOI.replace("\n", "\r\n"))
    for jeu in JEUX:
        z.writestr(f"Jeux 3D/{jeu}/index.html", hors_ligne((RACINE / jeu / "index.html").read_text(encoding="utf-8")))
    for dossier in ("lib", "images"):
        for f in sorted((RACINE / dossier).rglob("*")):
            if f.is_file():
                z.write(f, "Jeux 3D/" + f.relative_to(RACINE).as_posix())
