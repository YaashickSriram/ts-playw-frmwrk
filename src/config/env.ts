import * as dotenv from 'dotenv'

dotenv.config()

function required(name:string) : string{
    const value = process.env[name]
    if(!value){
        throw new Error(
            `Missing required environment variable : ${name} Copy .env.example to .env and populate it.`
        )
    }
    return value
}

export const env = {
  baseURL: required('BASE_URL'),
  apiBaseURL: required('API_BASE_URL'),

  admin: {
    email: required('ADMIN_EMAIL'),
    password: required('ADMIN_PASSWORD'),
  },

  customer: {
    email: required('CUSTOMER_EMAIL'),
    password: required('CUSTOMER_PASSWORD'),
  },
} as const;

/*
This small file does three real jobs:

Fails fast with a useful message. Without it, a missing variable surfaces as undefined deep in a test — Playwright tries to navigate to undefined/auth/login and you get a cryptic error. Here you get one clear sentence, at startup.
Turns string | undefined into string. process.env.X is always possibly-undefined under strict. Validating once means no defensive checks anywhere else.
One place to look. No process.env scattered through the codebase.

That pattern — validate config at the boundary, then trust it internally — is worth carrying into any project you work on.

*/