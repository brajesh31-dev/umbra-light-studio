# Umbra Light Studio
Original fictional still-life illumination studies. Three independently authored conceptual forms, five original geometric SVG assets and a practical local graphic light bench. Actual direction marker, illustrative shadow center/angle/reach, gradient center and graphic opacity/softness update from bounded native controls. No real light physics, electrical or architectural advice, measured photometry, video/audio, media upload/download, clients, storage or external forms.

The public [Halden marketplace listing](https://www.framer.com/marketplace/templates/halden/) informed only broad quiet dark editorial gallery hierarchy, serif emphasis and image-led composition. No template source, art, copy or implementation acquired or copied. Original static HTML/CSS/JS, not native Framer output. Run `python3 tools/build.py`, `python3 tools/verify.py`, `node tools/model-check.mjs`. No licence grant/publication.

## Three original illumination studies

| Study | Original graphic concept |
|---|---|
| Round in twilight | A curved teal-toned geometric form and broad lower shadow |
| Planes at dusk | Angular planes with a contrasting edge and illustrative shadow |
| A passage of light | An abstract arch with dark open center and soft highlight |

The three independently authored gradient-vector drawings, cover and favicon constitute five original SVG assets. The visual system uses deep twilight teal, muted pearl, charcoal and a restrained copper accent. Large serif title over a quiet graphic cover, asymmetric lead study and two smaller studies make the site read like a visual studio rather than a commercial catalogue. The local bench uses a subdued teal display surface and actual changing SVG graphics.

## The illustrative light bench

Select an original form. Direction 0–360° (in 15° steps) changes a guide marker and the opposite shadow displacement; reach sets the magnitude and shadow width; intensity changes the opacity of the drawn shadow and highlight stop; softness changes a local SVG Gaussian blur. These controls alter actual graphic geometry and paint attributes, not only textual labels. The guide may be hidden without hiding the form or changing its graphic shadow. Reset returns the initial sphere, 45°, 60 reach, 70 intensity, 40 softness and visible guide. A known shape query can initialize the bench; no data is persisted.

The model is intentionally illustrative. Let direction angle be a screen-space angle a, and let d=1.5 × reach. The movable guide marker is (400+260 cos a, 340+260 sin a), and the approximate shadow center is (400−d cos a, 420−d sin a). The drawn highlight center is mapped to percentages around 50%; its local gradient opacity and the shadow softness remain bounded. These are purely authored visual equations, **not** physical ray tracing, electrical advice, photometric measurements, real light placement guidance, architectural specification or a prediction of actual illumination or shadow. No real building, camera, object or commercial service is represented.

```mermaid
flowchart LR
    A[Native form / visual light controls] --> B[Normalize bounded model]
    B --> C[Illustrative direction and shadow geometry]
    B --> D[Gradient and blur parameters]
    C --> E[Actual SVG shadow and marker]
    D --> F[Actual local SVG paint]
    B --> G[Textual readout and guide state]
```

## Editing and verification

The source catalogue contains three fictional form IDs, labels, independent descriptions and reading notes. The build script draws the original standalone study plates and the inline bench's geometric forms and local gradient/filter definitions. Add only original artwork, update allowlists, direct links and tests together; maintain the explicitly fictional visual-only boundary. The source base URL generates each project-prefixed path, canonical and sitemap.

```sh
python3 tools/build.py
python3 tools/verify.py
node tools/model-check.mjs
node tools/interaction-check.mjs
python3 tools/preview-check.py
BROWSER=google-chrome node tools/browser-check.mjs site
```

Static verifies routes, labels, references, metadata, CSP, local SVG reference security and exact bench objects. Two builds are identical. The model checks exact cardinal positions, direction wrap, bounded inputs and 1,125 valid geometry combinations. Synthetic DOM imports the actual app and verifies generated shadow/gradient/blur attributes, independent guide, shape switch and reset. It is not actual browser verification. HTTP compares every generated file byte-for-byte. Genuine Chrome checks 54 route×viewport×motion cases, actual geometric SVG attributes, native keyboard direction, independent guide and trusted touch reset; it rejects missing resources, requests, storage, downloads and errors. Existing Chrome required; the initial 52-file source commit passed actual hosted Chrome.

Pinned Pages gates deployment on genuine browser and local checks; CodeQL scans JS/Python/Actions. ### Verified live evidence

Exact initial source commit [`32033024d734d4459443e74f3578f219b73c060c`](https://github.com/brajesh31-dev/umbra-light-studio/commit/32033024d734d4459443e74f3578f219b73c060c) passed [Pages #52334194916](https://github.com/brajesh31-dev/umbra-light-studio/actions/runs/52334194916), [Verify #52334194967](https://github.com/brajesh31-dev/umbra-light-studio/actions/runs/52334194967) and [CodeQL #52334195062](https://github.com/brajesh31-dev/umbra-light-studio/actions/runs/52334195062). Direct deployment verification matched 27/27 checked public paths byte-for-byte, including explicit index aliases; custom 404 was checked separately.

[Open the live light bench](https://brajesh31-dev.github.io/umbra-light-studio/bench/). In a separate actual-browser check, the default sphere at direction 45°, reach 60, intensity 70 and softness 40 showed illustrative shadow center 336.36 / 356.36. Selecting Planes at dusk (prism), then using Home and six ArrowRight presses on the direction range, produced 90° and center 400 / 330 at reach 60, with the actual prism and direction marker visibly rendered. Setting reach to 100 with End and switching the guide off moved the displayed center to 400 / 270, with the guide hidden. Reset returned the sphere, the initial four values, guide on and shadow center 336.36 / 356.36. These observed values are illustrative SVG coordinates, not measured real lighting or photometry.

The initial repository verification also found zero alerts in four checked security lists, only the main branch, no open PRs/issues, 16 topics, Discussions, website and branch cleanup configured, Actions-based Pages and malware/dependency/push-protection/private-reporting protections enabled. This is point-in-time evidence for the initial deployment; a future commit still requires its own checks.

See [design](docs/DESIGN.md), [editor](docs/EDITOR.md), [interaction](docs/INTERACTION.md), [accessibility](docs/ACCESSIBILITY.md), [testing](docs/TESTING.md), [SEO](docs/SEO.md) and [deployment](docs/DEPLOYMENT.md). No licence grant, release, registry, media upload/download, storage, external service or commerce.
