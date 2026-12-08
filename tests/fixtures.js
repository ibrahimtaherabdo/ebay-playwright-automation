const base = require('@playwright/test');
const { chromium } = require('@playwright/test');
const path = require('path');

exports.test = base.test.extend({
  context: async ({}, use) => {
    const context = await chromium.launchPersistentContext(
      path.resolve(__dirname, '../edge-profile'),
      {
        channel: 'msedge',
        headless: false,
        viewport: null,
        locale: 'en-US',
        args: [
          '--disable-blink-features=AutomationControlled',
          '--start-maximized',
        ],
        ignoreDefaultArgs: ['--enable-automation'],
      }
    );
    await use(context);
    await context.close();
  },
  page: async ({ context }, use) => {
    const page = context.pages()[0] || (await context.newPage());
    await use(page);
  },
});

exports.expect = base.expect;