import type {Page, Locator} from '@playwright/test'
import { BasePage } from './BasePage'

export class LoginPage extends BasePage{
    protected readonly path = "/auth/login";

    protected readonly emailInput : Locator
    protected readonly passwordInput : Locator
    protected readonly login_btn : Locator
    readonly errorMessage: Locator

    constructor(page : Page){
        super(page)
        this.emailInput = page.getByPlaceholder('Your email')
        this.passwordInput = page.getByPlaceholder('Your password')
        this.login_btn = page.getByRole('button', {name : 'Login'})
        this.errorMessage = page.getByTestId("login-error")
    }

    async signIn(email : string, password : string) : Promise<void>{
        await this.page.goto(this.path)
        await this.emailInput.fill(email)
        await this.passwordInput.fill(password)
        await this.login_btn.click()
    }

}