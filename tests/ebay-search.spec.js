const { test } = require('./fixtures');

const HomePage = require('./pageobjects/HomePage');
const SearchResultsPage = require('./pageobjects/SearchResultsPage');
const testData = require('./Utils/ebayData.json');

test('eBay Mazda MX-5 search and Manual transmission filter', async ({ page }) => {

    const homePage = new HomePage(page);
    const searchResultsPage = new SearchResultsPage(page);

    // 1. Navigate to eBay
    await homePage.openHomePage(testData.url);

    // 2. Validate homepage
    await homePage.validateHomePage();

    // 3. Search for Mazda MX-5
    await homePage.SearchForProduct(testData.searchKeyword);

    // 4. Validate search results
    await searchResultsPage.validateSearchResults(testData.searchKeyword);

    // 5. Get and print total results
    await searchResultsPage.getSearchResultsCount();

    // 6. Apply Transmission -> Manual filter
    await searchResultsPage.applyManualTransmissionFilter();

    // 7. Validate filtered results
    await searchResultsPage.validateFilteredResults();
});