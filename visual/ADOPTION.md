# Visual adoption policy

Production index.html remains untouched. All visual enhancements are optional and must preserve simulation, saves, portrait layout, 20x and skip.

Priority: GSAP, Lucide, Chart.js, Cytoscape.js; Playwright for tests only.
Conditional: Lottie, tsParticles, Iconify, Storybook (development only).
Deferred: Rive, PixiJS, Tailwind CSS, DaisyUI. Anime.js not selected due to overlap.

Fallbacks: CSS/Web Animations for motion, inline SVG for icons and charts, SVG or DOM for relationship diagrams, CSS for seasonal effects. No mandatory CDN or npm runtime dependency for core game. No automatic network fetch on game startup. Reduced motion and fast-forward must suppress decorative effects. Existing dependency manifest is experimental, not production approval.

Acceptance: test native fallback first, then optional libraries independently. Do not claim installation or browser verification until executed. No merge or deployment without approval.
