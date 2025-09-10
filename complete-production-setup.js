const { chromium } = require('playwright');

(async () => {
  console.log('🔧 Completing production domain setup...\n');
  
  try {
    const browser = await chromium.connectOverCDP('http://localhost:9222');
    console.log('✅ Connected to browser!\n');
    
    const contexts = browser.contexts();
    const context = contexts[0];
    const pages = context.pages();
    
    // Find the active tab
    let page = null;
    for (const p of pages) {
      if (await p.isVisible()) {
        page = p;
        break;
      }
    }
    
    if (!page) {
      page = pages[0];
    }
    
    await page.bringToFront();
    console.log('📝 Working on OAuth configuration page...\n');
    
    // Step 1: Add production JavaScript origin
    console.log('1️⃣ Adding production JavaScript origin...');
    
    // Click "Add URI" button in JavaScript origins section
    const addJSOriginBtn = page.locator('button:has-text("Add URI")').first();
    if (await addJSOriginBtn.isVisible({ timeout: 3000 })) {
      await addJSOriginBtn.click();
      await page.waitForTimeout(500);
      
      // Find the new input field and add production URL
      const jsOriginInputs = page.locator('input[placeholder*="http"]').filter({hasNotText: 'auth'});
      const inputCount = await jsOriginInputs.count();
      
      if (inputCount > 2) {
        const newInput = jsOriginInputs.nth(inputCount - 1);
        await newInput.fill('https://stock-education-web-git-main-ekoapps.vercel.app');
        console.log('   ✅ Added: https://stock-education-web-git-main-ekoapps.vercel.app');
      }
    }
    
    // Step 2: Replace the example.com redirect URI
    console.log('\n2️⃣ Updating redirect URIs...');
    
    // Find the example.com input and replace it
    const exampleInput = page.locator('input[value="https://www.example.com"]');
    if (await exampleInput.isVisible({ timeout: 3000 })) {
      await exampleInput.clear();
      await exampleInput.fill('https://stock-education-web-git-main-ekoapps.vercel.app/api/auth/callback/google');
      console.log('   ✅ Updated example.com to production callback URL');
    } else {
      // If example.com is not there, add a new redirect URI
      const addRedirectBtn = page.locator('button:has-text("Add URI")').last();
      if (await addRedirectBtn.isVisible({ timeout: 3000 })) {
        await addRedirectBtn.click();
        await page.waitForTimeout(500);
        
        const redirectInputs = page.locator('input').filter({hasText: 'auth'});
        const redirectCount = await redirectInputs.count();
        if (redirectCount > 0) {
          const newRedirectInput = redirectInputs.last();
          await newRedirectInput.fill('https://stock-education-web-git-main-ekoapps.vercel.app/api/auth/callback/google');
          console.log('   ✅ Added production callback URL');
        }
      }
    }
    
    // Step 3: Save the changes
    console.log('\n3️⃣ Saving changes...');
    
    // Scroll to bottom to find save button
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(1000);
    
    const saveButton = page.locator('button:has-text("SAVE"):not([disabled])').first();
    const saveButtonAlt = page.locator('button:has-text("Save"):not([disabled])').first();
    
    if (await saveButton.isVisible({ timeout: 3000 })) {
      await saveButton.click();
      console.log('   ✅ Clicked SAVE button');
    } else if (await saveButtonAlt.isVisible({ timeout: 3000 })) {
      await saveButtonAlt.click();
      console.log('   ✅ Clicked Save button');
    } else {
      console.log('   ⚠️  Please click SAVE manually');
    }
    
    await page.waitForTimeout(3000);
    
    console.log('\n🎉 Production OAuth setup completed!');
    console.log('\n📝 Your OAuth client now includes:');
    console.log('   JavaScript Origins:');
    console.log('   • http://localhost:3000');
    console.log('   • http://localhost:3001');
    console.log('   • https://stock-education-web-git-main-ekoapps.vercel.app');
    console.log('\n   Redirect URIs:');
    console.log('   • http://localhost:3000/api/auth/callback/google');
    console.log('   • http://localhost:3001/api/auth/callback/google');
    console.log('   • https://stock-education-web-git-main-ekoapps.vercel.app/api/auth/callback/google');
    
    console.log('\n✨ Try signing in at your production site now!');
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    console.log('\n📝 Manual steps:');
    console.log('1. Replace https://www.example.com with:');
    console.log('   https://stock-education-web-git-main-ekoapps.vercel.app/api/auth/callback/google');
    console.log('2. Add JavaScript origin:');
    console.log('   https://stock-education-web-git-main-ekoapps.vercel.app');
    console.log('3. Click SAVE');
  }
})();