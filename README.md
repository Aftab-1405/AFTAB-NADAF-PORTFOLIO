# Aftab Nadaf — Portfolio

My portfolio, focused on application and AI security. Built with Next.js, TypeScript and Tailwind CSS v4.

**Live:** https://aftab-nadaf-portfolio-8dxx.vercel.app

## Pages

| Route                              | What it covers                                                            |
| ---------------------------------- | ------------------------------------------------------------------------- |
| `/`                                | Introduction, Moonlit access-gate demo, Omicron, other projects           |
| `/projects`                        | All work                                                                  |
| `/projects/moonlit`                | Security case study: scope, access checks, fixed findings and their tests |
| `/projects/nopcommerce-automation` | Test automation case study                                                |
| `/about`                           | Background, experience, tools and education                               |

## Run it

Needs Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Before pushing: `npm run typecheck && npm run lint && npm run build`

## Where to edit

| To change                    | Edit                                          |
| ---------------------------- | --------------------------------------------- |
| Email, social links, résumé  | `lib/links.ts`                                |
| SEO title, description, URL  | `lib/metadata.ts`                             |
| Hero copy                    | `components/hero/hero.tsx`                    |
| Moonlit and Omicron sections | `components/projects/featured-work.tsx`       |
| Access-gate demo             | `components/moonlit/access-gates.tsx`         |
| Moonlit findings             | `FINDINGS` in `app/projects/moonlit/page.tsx` |
| Other projects               | `components/projects/projects.tsx`            |
| Experience, tools, education | `components/about/`                           |
| Colours and type             | `app/globals.css`                             |

Publish a Moonlit finding only after it is fixed and has a passing regression test.

## Design

- **Colour:** neutral base with one blue accent. Green and red appear only for allowed and refused.
- **Type:** Geist for headlines and text, Geist Mono for labels.
- **Fonts are self-hosted** in `app/fonts` under the SIL Open Font License, so builds don't depend on Google Fonts.
- **Motion:** gate arms, card hovers, the skills strip and the theme reveal. All respect `prefers-reduced-motion`.

## License

All rights reserved. You're welcome to learn from the code, but please don't reuse the copy, photo or design.
