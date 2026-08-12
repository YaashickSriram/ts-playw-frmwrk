import {defineConfig, devices} from '@playwright/test'
import {env} from "./src/config/env"

export default defineConfig({
    testDir : "./tests",

    //Fail the build if someone commits test.only
    forbidOnly : !!process.env.CI,

    //fullyParallel
    fullyParallel : true,

    //Retry on CI only - Locally a failed test should be visible, then only I can debug
    retries : process.env.CI ? 2 : 0,

    // Undefined = one worker per CPU core locally. Capped on CI.
    workers : process.env.CI ? 2 : undefined,

    //reporter
    reporter : [
        [
            'html',
            {open : 'never'},
        ],
        ['list']
    ],

    //timeout
    timeout : 30_000,

    //expect-timeout
    expect:{
        //Per assertion timeout
        timeout : 5_000
    },
    use :{
        baseURL : env.baseURL,

        //Decision from the assessment
        testIdAttribute : 'data-test',

        trace: 'on',
        screenshot : 'only-on-failure',
        video : 'retain-on-failure',

        actionTimeout : 10_000,
        navigationTimeout : 30_000,
    },

    projects : [
        {
            name : 'chromium',
        use : {...devices['Desktop Chrome']}
    }
    ]
})

/*

Now the reasoning, because these are the answers you'd give in an interview:

testIdAttribute: 'data-test' — the highest-value line in the file. Your assessment found Toolshop uses data-test; Playwright defaults to data-testid. This one line means page.getByTestId('login-submit') works everywhere, instead of page.locator('[data-test="login-submit"]') repeated hundreds of times. Config over repetition.

retries: process.env.CI ? 2 : 0 — this is a philosophical position, not a convenience. Retries on CI absorb genuine infrastructure noise. Retries locally would hide flakiness from the one person able to fix it. You want to see the flake on your own machine.

trace: 'on-first-retry' — the single best debugging feature Playwright has. A trace is a full recording: DOM snapshots at every step, network log, console, action timeline. on-first-retry means no overhead on passing runs, but any test that fails and retries produces a complete forensic record. When something breaks in CI at 2am, this is the difference between fixing it and guessing.

Three timeouts, three scopes — worth keeping straight:

Setting	Applies to	Value
timeout	the whole test	30s
expect.timeout	one assertion's polling window	5s
actionTimeout	one click, fill, etc.	10s

forbidOnly — test.only is normal while debugging and catastrophic if committed; it silently skips your entire suite while reporting green. This makes CI fail instead.

fullyParallel: true — declares intent from day one. It forces every test to be independent, because a dependent test breaks immediately rather than in month three. You saw the collision risks in your assessment; this setting is why we'll design around them.

*/