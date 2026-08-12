# Toolshop Playwright Framework

End-to-end and API test automation for the Toolshop application, built with Playwright and TypeScript.

## Requirements

- Node.js >= 20 (see .nvmrc)

## Setup

    npm ci  -/*npm ci rather than npm install in the instructions — ci installs strictly from the lockfile and fails if it disagrees with package.json. It's what CI should always use, and knowing the difference is a small credibility signal. */
    
    npx playwright install chromium

Then copy .env.example to .env and fill in the credentials.

## Running tests

To be added in Step 6.

## Documentation

- AUT Assessment: docs/01-aut-assessment.md