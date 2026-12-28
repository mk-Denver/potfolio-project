# Denver Mtange — portfolio

Source for [mtangedenver.me](https://mtangedenver.me).

Open-source contributor and technical writer. The site documents public work on Bitcoin, Lightning, Nostr, and the Pontmore protocol: specifications, implementations, tooling, and writing. No product marketing — just specs, code, and writing.

## Routes

| Path | Contents |
| --- | --- |
| `/` | Overview, featured projects, LNpesa hackathon note, PIP-01 contribution, `descriptor-POC`, writing |
| `/specifications` | Pontmore PIP-01 standalone escrows contribution ([PR #12](https://github.com/pontmore/protocol/pull/12)) |
| `/projects` | Public protocol implementations and supporting tools |
| `/tooling` | `descriptor-POC` workspace and Pontmore test clients |
| `/articles` | Published technical deep-dives (DEV Community, Open Bitcoin Africa) |
| `/donate` | GitHub Sponsors and Lightning donation |

## Featured work

Public repositories and live endpoints only.

| Project | Role |
| --- | --- |
| [`pontexplorer`](https://github.com/mk-Denver/pontexplorer) | Read-only Pontmore swap explorer. Live: [swap-explorer.netlify.app](https://swap-explorer.netlify.app) |
| [`pontmore-lightning-escrow`](https://github.com/mk-Denver/pontmore-lightning-escrow) | Custodial Lightning escrow POC. Descriptor: [standalone-escrow.onrender.com/pontmore/v1/descriptor](https://standalone-escrow.onrender.com/pontmore/v1/descriptor) |
| [`PontHTLC`](https://github.com/mk-Denver/PontHTLC) | HTLC-based Bitcoin/Lightning escrow in Rust (LDK, Pontmore, Nostr) |
| [`pontpay`](https://github.com/mk-Denver/pontpay) | Nostr agent network over Lightning |
| [`LNpesa`](https://github.com/mk-Denver/lnpesa) | bitcoin++ Nairobi 2026. Award: Best Tool for Mobile Money brokers/agents using Bitcoin. Record: [btcpp.dev/whois/denver-mtange](https://btcpp.dev/whois/denver-mtange) |
| [`descriptor-POC`](https://github.com/mk-Denver/descriptor-POC) | Rust workspace for output descriptor parsing and validation |
| [`pontfuzz-tester`](https://github.com/mk-Denver/pontfuzz-tester) | Pontmore PIP-00 / PIP-01 / PIP-02 fuzz harness |
| [`pontmore-escrow-client`](https://github.com/mk-Denver/pontmore-escrow-client) | Nostr escrow discovery and Lightning QR test client |
| [PIP-01 PR #12](https://github.com/pontmore/protocol/pull/12) | Standalone escrows extension, merged in `pontmore/protocol` |

Site copy and project metadata live in [`lib/content.ts`](lib/content.ts).

## Stack

- Next.js App Router, React, TypeScript
- Static export (`output: 'export'`) to `out/`
- IBM Plex Sans and IBM Plex Mono
- Deployed on Netlify (`netlify.toml`: Node 20, `npm run build`, publish `out`)

## Local development

```bash
npm install
npm run dev
```

The dev server defaults to [http://localhost:3000](http://localhost:3000).

```bash
npm run build
```

`npm run build` writes the static site to `out/`. Preview that directory with any static file server.

`package.json` also defines `npm start` (`next start`) and `npm run lint` (`next lint`). This app is a static export, so production hosting uses `out/` rather than a Next.js Node server. ESLint is not configured in this repository.

## Profiles

- GitHub: [github.com/mk-Denver](https://github.com/mk-Denver)
- X: [@Btc_Stoic_](https://x.com/Btc_Stoic_)
- LinkedIn: [denver-kiravuka-276344240](https://www.linkedin.com/in/denver-kiravuka-276344240/)
- Pullos: [pullos.dev/u/mk-denver](https://www.pullos.dev/u/mk-denver)
- bitcoin++: [btcpp.dev/whois/denver-mtange](https://btcpp.dev/whois/denver-mtange)
