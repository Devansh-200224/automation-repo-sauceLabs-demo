# Swag Labs UI automation

Playwright Test (TypeScript) suite for the **Swag Labs** demo storefront
(`https://www.saucedemo.com/`).

The suite is driven by a test-case workbook (`SwagLabs-Test-Cases.xlsx`) with
two tabs: **Test Cases** (one row per case, `Case Ref` = `SD-<AREA>-<nn>`) and
**Test Data** (one row per case, keyed by the same `Case Ref`).

## Getting started

```bash
npm install
npx playwright install chromium
cp .env.example .env     # then fill it in — the demo site lists its logins on the login page
npm test
```

| Command               | What it does                        |
| --------------------- | ----------------------------------- |
| `npm test`            | Run the suite headless              |
| `npm run test:headed` | Run with a visible browser          |
| `npm run test:ui`     | Playwright's interactive UI mode    |
| `npm run list`        | List the tests without running them |
| `npm run typecheck`   | `tsc --noEmit`                      |
| `npm run format`      | Prettier over the repo              |
| `npm run report`      | Open the last HTML report           |

## Layout

```
config/            environment + shared constants (timeouts)
src/
  data/            testdata.json (projected from the sheet) + typed loader
  fixtures/test.ts custom fixtures — specs import { test, expect } from here
  pages/
    app.ts         aggregator: app.login, app.products, …
    index.ts       barrel — every page object is re-exported here
    <area>/<screen>.page.ts
  support/         credentials (env-backed), screenshots, text helpers
tests/ui/<area>/<AREA>.spec.ts
```

`CONVENTIONS.md` is the contract for anyone — or anything — adding tests here.

## Credentials

No credential value is committed. `.env` holds them (gitignored); test cases
and test data refer to a **login role** (`standard`, `locked_out`, …) which
`src/support/credentials.ts` resolves to a username and password from the
environment.

## Coverage today

`SD-LOGIN-01` and `SD-LOGIN-02` are implemented as the reference module. The
remaining 28 cases in the workbook are not automated yet.
