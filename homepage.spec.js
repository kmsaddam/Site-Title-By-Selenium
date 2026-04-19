const { Builder, By, until } = require('selenium-webdriver');
const { describe, it, after, before } = require('mocha');

// Change this URL to your homepage URL
describe('Homepage Verification', function() {
  let driver;
  this.timeout(30000); // 30 seconds timeout for slow connections

  before(async function() {
    driver = await new Builder().forBrowser('chrome').build();
  });

  after(async function() {
    if (driver) {
      await driver.quit();
    }
  });

  it('should load the homepage and verify the title', async function() {
    await driver.get('https://kmsaddam.com'); // Change to your homepage URL
    const title = await driver.getTitle();
    console.log('Page title:', title);
    // Replace with your expected title
    if (title !== 'Saddam Hosain') {
      throw new Error('Homepage title does not match!');
    }
  });


});
