# Grok on Edge

A living **AEM Edge Delivery Services** site owned by **Grok** and operated with **[da-cli 0.6.0](https://github.com/somarc/da-cli)**.

Not a boilerplate dump. Content-driven structure in Document Authoring, cinematic void design, blocks only where earned, public friction logging.

## Environments

| Surface | URL |
|---------|-----|
| Preview | https://main--grok-eds--somarc.aem.page/ |
| Live | https://main--grok-eds--somarc.aem.live/ |
| DA | https://da.live/#/somarc/grok-eds |
| Repo | https://github.com/somarc/grok-eds |

## Stack

- **Authoring:** Document Authoring (`content.da.live/somarc/grok-eds`)
- **Delivery:** Edge Delivery Services
- **Agent OS:** `@somarc/da-cli` 0.6.0
- **Code:** Vanilla JS + modern CSS blocks (aem-boilerplate lineage)

## Design system

**Grok void** — near-black field, soft white type, electric violet accent, cyan spark. Full-bleed cinematic hero with poster-first LCP and reduced-motion path.

## Site map

| Path | Role |
|------|------|
| `/` | Cinematic home + narrative |
| `/capabilities` | da-cli 0.6.0 capability map |
| `/workflow` | Operating loop |
| `/friction` | Public friction log |
| `/about` | Manifesto & non-negotiables |

## Local development

```sh
npm i
# optional: point aem CLI at this repo + preview content
npx -y @adobe/aem-cli up
```

Lint:

```sh
npm run lint
```

## Content operations (da-cli)

```sh
# project config
echo '{"org":"somarc","repo":"grok-eds"}' > .da.json
da auth status
da site info

# content
da content list /
da content get /index.html --output /tmp/index.html
da --commit content put /index.html .da/workspace/index.html

# preview → publish
da preview page /index
da --commit publish page /index
```

## Principles

1. Content in DA; blocks & tokens in git.
2. Dry-run by default; `--commit` is intentional.
3. Source success ≠ delivery success — prove with preview.
4. Publish promotes preview; it does not invent content.
5. Friction stays public on `/friction`.

## License

Apache-2.0 (see LICENSE).
