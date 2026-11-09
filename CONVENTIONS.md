# Conventions

How tests are written in this repo. Follow these; the reference module
(`tests/ui/login/SD-LOGIN.spec.ts` with `src/pages/login/login.page.ts` and
`src/pages/products/products.page.ts`) is the worked example.

## Naming and placement

| Thing       | Rule                                                                            |
| ----------- | ------------------------------------------------------------------------------- |
| Case Ref    | `SD-<AREA>-<nn>` — `SD-LOGIN-03`, `SD-CHK-06`                                   |
| Spec file   | `tests/ui/<area>/SD-<AREA>.spec.ts` — **one file per area**, never one per case |
| Test title  | `<Case Ref> <the Scenario text from the sheet>`                                 |
| Describe    | `SD-<AREA> — <area in words>`                                                   |
| Page object | `src/pages/<area>/<screen>.page.ts`, class `<Screen>Page`                       |

A spec covers one area; new cases for an existing area are added to the
existing file.

## Page objects

- Locators are `private readonly` fields, assigned in the constructor.
- Methods are business-named, atomic, with an explicit return type
  (`async addToCart(productName: string): Promise<void>`).
- Methods take plain values. The test reads test data and passes it in; a page
  object never reads the data file itself.
- A page object exposes what a test needs to _observe_ (`heading()`,
  `cartCount()`, `errorText()`) and what it needs to _do_. It never asserts.
- Keep a `private readonly page` field only when a method actually needs the
  page; otherwise take `page: Page` as a plain constructor parameter.

### Registration ritual

A new page object is dead code until **both** steps are done:

1. Add a `readonly` field on `App` (`src/pages/app.ts`) and construct it.
2. Re-export the class from `src/pages/index.ts`.

## Specs

- Import `{ test, expect }` from `@fixtures/test` — **never** from
  `@playwright/test`.
- Fixtures available: `app` (page objects), `data` (test data by Case Ref),
  `shot` (screenshots), plus Playwright's own.
- One test per Case Ref. First line of the body: `const td = data('<Case Ref>');`
- No locators, no `page.*` calls and no raw selectors in a spec — those live in
  page objects.
- Shared setup goes in `beforeEach`; never copy a block between tests.

## Test data

- Every value a test needs comes from `data('<Case Ref>')`. Nothing is
  hardcoded in a spec — not names, not postal codes, not product names, not
  expected totals.
- Exception: fixed UI strings the test case verifies (`'Products'`, an error
  message, a dropdown option label) are assertions about the product and stay
  literal.
- `src/data/testdata.json` mirrors the workbook's **Test Data** tab minus the
  `App URL`, `Login User` and `Login Password` columns. The sheet is the source
  of truth; add a row there first. The column → field mapping is documented at
  the top of `src/data/test-data.ts`.
- A missing row or field throws a message naming what to provision — never
  invent a value.

## Credentials

- Test data carries a **login role**, never a username or a password.
- `credentialsFor(role)` in `src/support/credentials.ts` resolves it from
  environment variables. Adding an account = a new role + a new key in
  `.env.example`.
- A credential value must never appear in a spec, a page object, a data file,
  or a commit.

## Assertions

- Every "Expected Outcome" line in the test case becomes one assertion.
- Use **soft** assertions (`expect.soft`) so one failure does not hide the
  rest. Hard assertions only for a precondition the rest of the test depends
  on.
- Read the actual value from the element that shows it, at the step the test
  case says — never a value the test itself computed.
- Normalize text through `normalizeText()`; parse prices through
  `priceToNumber()`. Never trim ad hoc.

## Screenshots

- Use the `shot` fixture: `await shot.capture('Products page after sign in');`
  Never call `page.screenshot` directly.
- One per distinct state the test case cares about: after a screen loads, after
  a form is filled (before submit), after a state-changing action completes,
  while transient evidence (a toast) is on screen.
- Not per click, not for loading states, not in loops.
- Name it after what is on screen: `'Cart with two products'`, `'Order
confirmation'`.

## Timeouts

Shared values live in `config/constants.ts`. Never inline a magic number; add a
named constant if one is missing.

## Comments

Write one only when it tells the reader something the code cannot — a product
quirk, a non-obvious wait, a deliberate deviation. Do not narrate the steps.
