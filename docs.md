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

  Objective : defines commands to run the scripts instead of raw playwright commands

  Two you'll live in:

   npm run typecheck — run this before running tests. Catches the whole class of errors we've discussed, in about two seconds, without launching a browser.
   npm run test:ui — Playwright's UI mode. Time-travel debugging, live locator picker, watch mode. It's the best learning tool in the ecosystem and I want you using it from Step 7 onward.

16. Dry run a simple test to check the scripts config
    -create a tests folder with a test file named "smoke.spec.ts"
    - create simple tests aligning with script configs/ playwright.config.ts(baseURl, testIDattribute)
    -Run the following : npm run typecheck, npm test, npm run report

