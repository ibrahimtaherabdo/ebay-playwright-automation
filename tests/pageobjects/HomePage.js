const BasePage = require('./BasePage');
const { expect } = require('@playwright/test');

class HomePage extends BasePage {

    constructor(page) {
        super(page);
        this.searchBox = page.locator('#gh-ac');
    }

 
    async openHomePage(url) {
        const maxAttempts = 6;

        for (let attempt = 1; attempt <= maxAttempts; attempt++) {
            try {
                if (attempt === 1) {
                    await this.page.goto(url, { waitUntil: 'domcontentloaded' });
                } else {
                    await this.page.reload({ waitUntil: 'domcontentloaded' });
                }
            } catch (e) {
                console.log(`Navigation attempt ${attempt} failed: ${e.message}`);
            }

            if (!(await this.isBlocked())) {
                return; // page loaded normally
            }

            console.log(`eBay block page shown (attempt ${attempt}/${maxAttempts}). Waiting, then retrying...`);
            await this.page.waitForTimeout(10000);
        }

        throw new Error('eBay blocked the automated browser after several attempts.');
    }

    async validateHomePage() {
        await expect(this.page).toHaveTitle(/eBay/i);
        await expect(this.searchBox).toBeVisible({ timeout: 20000 });
    }

    async SearchForProduct(product) {
    // act like a person: move the mouse, pause, then type
    await this.page.goto(
        `https://www.ebay.com/sch/i.html?_nkw=${encodeURIComponent(product)}`,
        { waitUntil: 'domcontentloaded' }
    );

    if (await this.isBlocked()) {
        throw new Error('eBay blocked the search results page.');
    }
}
}

module.exports = HomePage;