# Régénère js/images.js à partir du dossier images/ (à relancer après avoir ajouté une photo).
# Utilisation, dans le dossier du projet :  python3 outils/construire_images.py
import base64, glob
sortie = ['// Généré automatiquement par outils/construire_images.py : ne pas modifier à la main.',
          '// Les photos sont intégrées en base64 pour que le site marche aussi en double-clic (file://).',
          'const IMAGES_DATA = {']
for f in sorted(glob.glob('images/*.jpg')):
    code = base64.b64encode(open(f, 'rb').read()).decode()
    sortie.append('  "%s": "data:image/jpeg;base64,%s",' % (f, code))
sortie.append('};')
open('js/images.js', 'w').write('\n'.join(sortie))
print(len(sortie) - 4, 'images intégrées')
