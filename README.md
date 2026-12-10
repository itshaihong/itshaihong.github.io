# Haihong Yu — Engineering portfolio

Embedded systems, hardware acceleration and 3D perception.

This site follows the light documentation layout of [StudentGuide](https://github.com/itshaihong/StudentGuide): a left-hand contents list, project search, clear numbered sections, tables and source figures. It reuses the MIT-licensed Just the Docs stylesheet; its license is retained in `assets/css/JUST-THE-DOCS-LICENSE.txt`.

## Projects

- [Hallucination-aware 3D reconstruction](content/reconstruction.md)
- [FPGA velocity search for space-based surveillance](content/sbss.md)
- [LeNet-5 CPU / GPU / FPGA acceleration](content/lenet.md)
- [Range–Doppler trajectory prediction](content/trajectory.md)
- [Zynq firmware and camera integration](content/embedded.md)
- [Wigglegram camera](content/camera.md)

## Preview

The generated HTML files are included. Open `index.html` in a browser, or serve this directory with `python3 -m http.server 8000`. All navigation, search and images work without a server-side application.

## Publish to the existing personal website

Target repository: `itshaihong/itshaihong.github.io`. The existing repository was inspected and contained a placeholder README and `_config.yml`; this package does not change the remote repository by itself.

1. Add the contents of this directory to the repository root, preserving any newer remote work.
2. Remove the old placeholder `_config.yml` if it is still present. This is a generated static site, not a Jekyll build.
3. Under repository **Settings → Pages → Build and deployment**, select **GitHub Actions**.
4. Commit to `main`, or run **Deploy portfolio to GitHub Pages** from Actions.
5. Check that the deployment succeeds, then open the repository's Pages URL.

The workflow uploads only HTML, assets and `.nojekyll`. It does not upload source papers or presentation decks. Relative links also support deployment under a project-repository path.

## Edit a project

Edit the corresponding file in `content/`, then rebuild:

```bash
npm ci
npm run build
```

Use Node.js 20 or later. `scripts/build.mjs` produces the HTML pages and local search index. Add new pages to the `pages` list in that script. Project screenshots belong in `assets/images/` and need descriptive alt text and a source caption.

## Content boundaries

The site includes project summaries and selected figures only. It does not include complete manuscripts, presentation decks, student identifiers, phone numbers or internal project code. Quantitative results retain their benchmark conditions. Ongoing SBSS work distinguishes simulation, placement, timing and board validation.

The research and course-project figures retain their original authorship. The LeNet work is attributed to Wang Yuda and Haihong Yu; the trajectory paper lists all four authors. The theme's MIT license does not grant a blanket license to project figures or research materials.
