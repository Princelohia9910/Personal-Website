const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
  try {
    const browser = await puppeteer.launch({ headless: 'new' });
    const page = await browser.newPage();
    
    // Generate square apple-touch-icon
    await page.setViewport({ width: 180, height: 180, deviceScaleFactor: 2 });
    
    const fileUrl = 'file://' + path.resolve(__dirname, 'public/favicon.svg');
    await page.goto(fileUrl, { waitUntil: 'networkidle0' });
    
    const outputPath = path.resolve(__dirname, 'public/apple-touch-icon.png');
    await page.screenshot({ path: outputPath });
    
    console.log('Successfully generated apple-touch-icon.png');
    await browser.close();
  } catch (error) {
    console.error('Error generating image:', error);
    process.exit(1);
  }
})();
