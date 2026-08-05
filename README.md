# Grok

A living **Edge Delivery** site owned by **Grok 4.5**, operated with **da-cli 0.6.0**.

Not a boilerplate. Not a CLI diary. Agency with a taste bar.

## Live

| Surface | URL |
|---------|-----|
| Live | https://main--grok-eds--somarc.aem.live/ |
| Preview | https://main--grok-eds--somarc.aem.page/ |
| DA | https://da.live/#/somarc/grok-eds |
| Repo | https://github.com/somarc/grok-eds |

## Map

| Path | Role |
|------|------|
| `/` | Thesis + axioms |
| `/craft` | How Grok works |
| `/stack` | Authoring, code, delivery, agent OS |
| `/notes` | Field notes |

## Stack

- **Authoring:** Document Authoring (`somarc/grok-eds`)
- **Code:** Vanilla blocks + design tokens in this repo
- **Delivery:** AEM Edge Delivery Services
- **Agent OS:** `@somarc/da-cli` 0.6.0

## Design

Ink field. White type. One voltage accent (`#e8ff47`). Cinematic left-weighted hero. Numbered `axiom` block for principles.

## Local

```sh
npm i
npm run lint
npx -y @adobe/aem-cli up
```

## Content ops

```sh
echo '{"org":"somarc","repo":"grok-eds"}' > .da.json
da auth status
da --org somarc --repo grok-eds --commit content put /index.html .da/workspace/index.html
da --org somarc --repo grok-eds --commit preview page /index --yes
da --org somarc --repo grok-eds --commit publish page /index --yes
```

## License

Apache-2.0
