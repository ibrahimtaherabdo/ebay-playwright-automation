const BasePage = require('./BasePage');
const { expect } = require('@playwright/test');

class SearchResultsPage extends BasePage {

    constructor(page) {
        super(page);

        this.resultsHeading = page
            .locator('.srp-controls__count-heading, [class*="count-heading"]')
            .first();

        this.resultItems = page.locator('li.s-card, li.s-item');

        this.transmissionHeading = page
            .getByText('Transmission', { exact: true })
            .first();

        this.manualOption = page
            .getByText('Manual', { exact: true })
            .first();
    }

    // Validate search results
    async validateSearchResults(product) {
        await expect(this.resultsHeading).toBeVisible({ timeout: 30000 });

        await expect(this.page.locator('#gh-ac'))
            .toHaveValue(new RegExp(product, 'i'));

        await expect(this.resultItems.first()).toBeVisible({ timeout: 30000 });
    }

    //  print total search results
    async getSearchResultsCount() {
        const headingText = await this.getElementText(this.resultsHeading);
        console.log('Search results heading:', headingText);

        const match = headingText.replace(/,/g, '').match(/(\d+)\+?\s+results?/i);

        if (!match) {
            throw new Error('Could not extract the total number of results.');
        }

        const totalResults = Number(match[1]);
        console.log(`Total search results: ${totalResults}`);

        expect(totalResults).toBeGreaterThan(0);
        return totalResults;
    }

    // Apply Transmission -> Manual filter
    async applyManualTransmissionFilter() {
        await this.transmissionHeading.scrollIntoViewIfNeeded();
        await expect(this.transmissionHeading).toBeVisible({ timeout: 20000 });

        // Expand Transmission if Manual is not visible
        if (!(await this.manualOption.isVisible())) {
            await this.clickElement(this.transmissionHeading);
        }

        await expect(this.manualOption).toBeVisible();

        const manualCheckbox = this.page
            .getByRole('checkbox', { name: /Manual/i })
            .first();

        if ((await manualCheckbox.count()) > 0) {
            await manualCheckbox.check();
            await expect(manualCheckbox).toBeChecked();
        } else {
            await this.clickElement(this.manualOption);
        }

        await this.page.waitForLoadState('domcontentloaded');
        console.log('Transmission filter selected: Manual');
    }

    // Validate filtered results
    async validateFilteredResults() {
        await expect(this.manualOption).toBeVisible();
        await expect(this.resultItems.first()).toBeVisible({ timeout: 30000 });
        console.log('Filtered search results are displayed.');
    }
}

module.exports = SearchResultsPage;