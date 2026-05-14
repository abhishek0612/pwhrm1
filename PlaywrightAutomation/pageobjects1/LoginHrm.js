class LoginHrm {
    constructor(page) {
        this.page = page;
        this.username = page.locator('#user-name');
        this.password = page.getByPlaceholder('Password');
        this.loginButton = page.getByRole('button', { name: 'Login' });
    }

    async navigateToSauceDemo() {
        await this.page.goto("https://www.saucedemo.com/");
        await this.username.waitFor({ state: 'visible', timeout: 5000 });
    }

    async login(username, password) {
        await Promise.all([
            this.username.fill(username),
            this.password.fill(password)
        ]).catch(() => {
            throw new Error('Failed to fill login credentials');
        });
        
        await this.loginButton.click().catch(() => {
            throw new Error('Failed to click login button');
        });
    }
}

module.exports = { LoginHrm };