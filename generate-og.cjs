const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
  try {
    console.log('Launching browser...');
    const browser = await puppeteer.launch({
      headless: 'new'
    });
    const page = await browser.newPage();
    
    // Set exactly the size for standard OG Image
    await page.setViewport({
      width: 1200,
      height: 630,
      deviceScaleFactor: 2 // For retina quality
    });
    
    const fileUrl = 'file://' + path.resolve(__dirname, 'og-template.html');
    console.log('Navigating to', fileUrl);
    
    await page.goto(fileUrl, { waitUntil: 'networkidle0' });
    
    const outputPath = path.resolve(__dirname, 'public/og-image.png');
    await page.screenshot({ path: outputPath });
    
    console.log('Successfully generated og-image.png at', outputPath);
    await browser.close();
  } catch (error) {
    console.error('Error generating image:', error);
    process.exit(1);
  }
})();
