# Stratum Anatomy

Interactive 3D human anatomy atlas. Static site: no server code, no build step.

## Files that must be in your repository

    index.html
    site.webmanifest           (lets phones and tablets install the site as an app)
    icons/                     (4 app icons)
    sw.js                      (offline cache: repeat visits open instantly)
    .nojekyll
    models/manifest.json
    models/*.mesh.gz           (13 files: skin, eyes, fascia, muscles_superficial, muscles_deep,
                                organs, cns, lymph, arteries, veins, nerves, ligaments, skeleton)
    models/LICENSE-models.txt
    models/female/manifest.json
    models/female/*.mesh.gz    (11 files: skin, eyes, muscles_superficial, muscles_deep, organs,
                                cns, lymph, arteries, veins, ligaments, skeleton)
    models/female/LICENSE-female.txt

The old *.bin.gz model files are no longer used and can be deleted from the repository.

index.html, sw.js and the models folder must sit side by side in the repository root.
File and folder names are case-sensitive.

## Test locally (optional)

Opening index.html by double-click will NOT load the models (browsers block file:// fetches).
Run a tiny local server in this folder instead:

    python3 -m http.server 8000

then open http://localhost:8000

Credits and licences for the 3D data are in models/LICENSE-models.txt, models/female/LICENSE-female.txt and in the site footer.
