# Stratum Anatomy

Interactive 3D human anatomy atlas, with lessons, quizzes and exams for the General Anatomy course
(NYCPM, Spring 2026). Static site: no server code, no build step, nothing loaded from other websites.

## Files that must be in your repository

    index.html
    course.js                  (General Anatomy lectures: lessons and what each lecture can test)
    site.webmanifest           (lets phones and tablets install the site as an app)
    sw.js                      (offline cache: repeat visits open instantly)
    .nojekyll
    icons/                     (4 app icons)
    vendor/three-r160.js       (the 3D engine, served from your own site)
    models/manifest.json
    models/*.smz               (13 model files, e.g. skin.fa6203e3.smz)
    models/LICENSE-models.txt
    models/female/manifest.json
    models/female/*.smz        (13 model files)
    models/female/LICENSE-female.txt

Delete these old files from the repository; they are no longer used:

    models/*.mesh.gz, models/female/*.mesh.gz, and any *.bin.gz

index.html, course.js, sw.js, vendor/ and models/ must sit side by side in the repository root.
File and folder names are case-sensitive. The model file names contain a short code that changes
whenever a model changes, so always upload the whole models folder together with index.html.

## Course material

course.js holds the 47 General Anatomy lessons and, for each lecture, the list of structures the
Quiz and Exams can ask about when "Lecture material only" is switched on. If the course files
change, send the new lecture files and course.js will be regenerated; replace only course.js
(and index.html if it changed).

## Lecture slides (private, NOT part of the website)

stratum-lecture-slides.zip holds your lecture slides. Do not upload it to GitHub: anything in the
repository is public. Instead, on each device open the site, go to Atlas and tap "Load your lecture
slides", then choose the zip. The slides are stored on that device only and power the "Lecture
slides" views in Atlas, 3D body, Nerves & vessels, Quiz and Exams.

## Test locally (optional)

Opening index.html by double-click will NOT load the models (browsers block file:// fetches).
Run a tiny local server in this folder instead:

    python3 -m http.server 8000

then open http://localhost:8000

Credits and licences for the 3D data are in models/LICENSE-models.txt, models/female/LICENSE-female.txt and in the site footer.
