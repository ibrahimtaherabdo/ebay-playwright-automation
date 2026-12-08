class BasePage {
    constructor(page) {
        this.page = page;
    }

    async navigateTo(url) {
        await this.page.goto(url, { waitUntil: 'domcontentloaded' });
    }

    async clickOn(locator) {
        await locator.click();
    }

    async clickElement(locator) {
        await locator.click();
    }

    async getElementText(locator) {
        return (await locator.innerText()).trim();
    }

    async isVisible(locator) {
        return await locator.isVisible();
    }

    async enterText(locator, text) {
        await locator.fill(text);
    }

    async getElementCount(locator) {
        return await locator.count();
    }

    // eBay's block page: "SORRY - Something went wrong on our end"
    async isBlocked() {
        return await this.page
            .getByText('Something went wrong on our end')
            .isVisible()
            .catch(() => false);
    }
}

module.exports = BasePage;