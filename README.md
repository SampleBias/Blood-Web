# Blood-Web

A static landing page for [Blood Bath](https://github.com/SampleBias/BloodBath), [Micro-HCT](https://github.com/SampleBias/Micro-HCT), [Blood Skillz](https://github.com/SampleBias/Blood-Skillz-) and the [Qwen 3.5 4B Blood Coding Agent](https://huggingface.co/S4MPL3BI4S/Qwen3.5-4B-Blood-Coding-Agent-GGUF).

![A gothic castle under a blood moon](docs/dusk.webp)

## Preview

Open [docs/index.html](docs/index.html) in a browser. All four demos work offline. Only the outbound links need internet access.

Blood Bath shows a six-second sample conversation about a failing addition test. The dialogue is scripted and the test result was checked locally with Blood. The other three demos pair the projects’ own launch screens or banner with three-second replays of local terminal sessions. The model example uses the Q4_K_M GGUF in Micro-HCT. The browser animates text without executing commands or loading the model. With reduced motion enabled, each demo opens on its final frame. With JavaScript off, the demo links open the images directly.

## Publish

In [Settings → Pages](https://github.com/SampleBias/Blood-Web/settings/pages), select **Deploy from a branch**, choose **main** and **/docs**, then save. GitHub Pages serves the checked-in files at [samplebias.github.io/Blood-Web/](https://samplebias.github.io/Blood-Web/) after deployment. [GitHub Pages guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Edit

The generator uses [Blood](https://github.com/anomalyco/blood) 0.0.28 and its standard library. Edit the projects and demos in [src/main.blood](src/main.blood) and the page structure in [src/layout.blood](src/layout.blood). CSS, JavaScript and images live directly in `docs/`.

Run from the repository root and commit the regenerated `docs/index.html` with any source changes.

```sh
blood check
blood lint
blood test
blood build --opt 1 -o bloodweb
./bloodweb
```

To check a clean checkout, run the commands above and then `git diff --exit-code -- docs/index.html`. The file should be unchanged.

## Credits

The Blood Bath and Micro-HCT screenshots and Blood Skillz banner come from the linked MIT-licensed projects by S4MPL3BI4S. The wordmark follows Blood Bath’s terminal banner. The castle landscape was generated for this page.

[MIT License](LICENSE)
