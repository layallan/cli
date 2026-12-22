# Center of Light Intelligence Research Lab

Research group website for the Center of Light Intelligence Research Lab (CLI).

## Pages

- Home
- Team
- Research
- Publications
- Open Resources
- News
- Funding
- Gallery

## Open Resources

Add future projects to `app/resources/projects.ts` with a title, description,
image path, alternative text, and GitHub URL. The shared navigation links to
`/resources/` on desktop and mobile.

The current page reuses the corresponding research-highlight figures for
DeepTimeGate, InverseInjectorShaping, and TrapNet_EVs. The GaitMotion figure is
from `https://github.com/layallan/GaitMotion/blob/master/figure/figure0.png`.
The SPDC_BO image is the author-provided highlight figure showing the optical
setup and machine-learning feedback loop.

## Local development

Requires Node.js 22.13 or later and pnpm.

```bash
pnpm install
pnpm dev
```

Run `pnpm build` for a production build and `pnpm test` for the rendered-page
check.

The four research images in `public/images/frontiers` are provisional and can
be replaced without changing the page layouts.
