//Repo & Runtime Initialisation (Windows 11 / PowerShell)

1.install nodejs
check version -> pin it (.nvmrc)

2.npm init -y -> initialize a nodejs project -> creates package.json file

3.npx playwright install chromium (or any browser engine)

4. npm install --save-exact --save-dev @playwright/test

5. npm install --save-exact --save-dev dotenv

6. Gitignore - creation of files starts here thats why at step 6

7. Creation of .env and .env.example - example will be commited which defines the shape/contract of the .env developers know what creds needed for the project after cloning

8.git status - check (for .env)

9.Readme skeleton

10. Commit the changes to a new brach - git checkout -b setup/repo-init (exact copy fo the main branch)

11.Install typescrit - npm install --save-exact --save-dev typescript

12.Create ts.config.json file - Add the essential configs - paths, casing convertions, strict : true

13.Create scr folder --> config folder --> env.ts
import dotenv and call dotenv.config()
write a function (string typed) which accepts a string "name"
logic : a constant "value" stores the values pulled from .env (process.env[name])
conditioning if value is empty (not at the .env but at the required(string)) should throw an error "`Missing required environment variable: ${name}. ` +
`Copy .env.example to .env and populate it.`"
return the value -> end of function
create a const variable env export --> create an object by calling the required function from the env variables ({baseURL : required('BaseURL')....}) ---> export this as const

14. Create (or modify) playwright.config.ts
    import -> defineConfig and device from @playwright/test
    import -> env from the env.ts created in src folder

    call the defineConfig function which accepts the an object as its params -> inside the object create all the
    required configs (testdir, retries, forbidOnly, screenshots, retain-on-fails, workers, parallel and more...)
    export this as default

15. Now modify package.json's script object :
    "scripts": {
    "test": "playwright test",
    "test:headed": "playwright test --headed",
    "test:ui": "playwright test --ui",
    "test:debug": "playwright test --debug",
    "report": "playwright show-report",
    "typecheck": "tsc --noEmit",
    "codegen": "playwright codegen https://practicesoftwaretesting.com"
    },

Objective : User defined commands to run the scripts instead of raw playwright commands

Two you'll live in:

npm run typecheck — run this before running tests. Catches the whole class of errors we've discussed, in about two seconds, without launching a browser.
npm run test:ui — Playwright's UI mode. Time-travel debugging, live locator picker, watch mode. It's the best learning tool in the ecosystem and I want you using it from Step 7 onward.

16. Dry run a simple test to check the scripts config
    -create a tests folder with a test file named "smoke.spec.ts"
    - create simple tests aligning with script configs/ playwright.config.ts(baseURl, testIDattribute)
      -Run the following : npm run typecheck, npm test, npm run report

17. Test the dry run - with 3 scens

- from playwright.comfig.ts : comment the testIDattribute, so that the test fails.
- Run trace viewer : npx playwright show-trace test-results\failing-test\trace.zip (to explore)
- change the .env file name to ".env.bak" the error from the env.ts will popup : becasue env is not resolving to get the baseURL as the filename is wrong

// Tooling Hygiene & Folder Architecture

1. Install - Eslint : This catches most of the playwright errors. Installing it is like getting a code review from them for free. (NOT LIKE TYPESCRIPT THIS CORRECTS LOGIC AS WELL) - npm install --save-exact --save-dev eslint @eslint/js typescript-eslint eslint-plugin-playwright prettier eslint-config-prettier

2.Eslint configs are built in file named "eslint.config.mjs" - Implementation done and learning skipped (priority low)

3.prettier configs are built in file named ".prettier.json" and "prettier,json"- Implementation done and learning skipped (priority low)

4.package.json is added with Eslint and prettier configs in script

5.Create the folder structure -> src -> api, configs, pages/components, utils, data, fixtures | tests -> ui, api | docs -> empty yet

src/
  pages/          Page objects — one per page, behaviour only
    components/   Reusable UI pieces (header, nav, cart widget)
  api/            API client layer — request builders, typed responses
  fixtures/       Custom test fixtures — the DI layer
  utils/          Genuinely generic helpers
  data/           Test data builders and factories
  config/         env.ts and friends
tests/
  ui/             UI specs
  api/            API specs
docs/

6.Implement the "Pre Commit Hook" using husky and lint-staged | Setup Pre commit hooks -
install husky - lint staged
 lint-staged : identifies errors at the committed build before pushing the code to the branch

Takeaway card

Pattern: Automation code is production code

Type-aware linting catches real bugs, not just style — no-floating-promises catches false-passing tests, the worst failure mode there is
Formatting decided once in config, never discussed again
src/ = framework mechanics, tests/ = intent. Keep the line sharp
Page objects expose behaviour; tests hold assertions
Pre-commit hooks must be fast and scoped to staged files, or they get bypassed
Commit editor settings so the whole team gets the same feedback
One validate script, run locally and in CI — same gate both places

7A . Running the first test (A dry run)-- Login with valid credentials

Login spec - 1 test file : Validates login through test.describe(suite) with several test scenarios such as
login with valid, login with invalid

Experiment on web first assertions -- 

await expect(page.getbyTestID('')).tobeVisible() rather than expect await(page.getbyID("btn").textContent()).tobeVisible()
Why - the first one asserts the page not the value of the element, second one asserts on the value. 
This causes flakiness almost always. 
When the page is asserted returning a promise (1st one), it waits for the element if it doesnt find it at the first run, retries it, it will not fail until any timeout set by the developer. But when a value of the element is asserted, the promise returns a value once -- never waits, never retires and fails on a failed rendering of the page.

EX -

// ✅ Web-first assertion — retries until it passes or times out
await expect(page.getByTestId('page-title')).toHaveText('Categories');

// ❌ Extract-then-assert — reads once, no retry
expect(await page.getByTestId('page-title').textContent()).toBe('Categories');


7B.
Autowating faeture of playwright
Playwright strictly waits for an element to be visible before berforming amy action -
it looks for an element to be :
1.Present (in DOM)
2.visible
3.static
4.actionable
5.Enabled

Experiment on autowaiting can be checked in scratch.spec.ts (a bonus of mini network emulation was learnt context --> .send)

Strict mode
// Multiple components with same identifiers in the script throws a runtime error

8.A


