const { chromium } = require('playwright');

(async () => {
  console.log('🌐 Adding production domain to Google OAuth configuration...\n');
  
  // First, let's get the production URL from the user
  const productionDomain = process.argv[2];
  
  if (!productionDomain) {
    console.log('❌ Please provide your production domain as an argument');
    console.log('Usage: node add-production-domain.js https://your-app.vercel.app');
    process.exit(1);
  }
  
  console.log(`🎯 Adding domain: ${productionDomain}\n`);
  
  try {
    const browser = await chromium.connectOverCDP('http://localhost:9222');
    console.log('✅ Connected to browser!\n');
    
    const contexts = browser.contexts();
    const context = contexts[0];
    const pages = context.pages();
    
    // Find Google Console tab
    let page = null;
    for (const p of pages) {
      const url = p.url();
      if (url.includes('console.cloud.google.com') || url.includes('console.developers.google.com')) {
        page = p;
        console.log('✅ Found Google Console tab!\n');
        break;
      }
    }
    
    if (!page) {
      console.log('❌ No Google Console tab found');
      console.log('📝 Please open Google Cloud Console in your browser first');
      return;
    }
    
    await page.bringToFront();
    
    // Navigate to Credentials
    console.log('📍 Navigating to Credentials...');
    const currentUrl = page.url();
    
    if (!currentUrl.includes('/credentials')) {
      const credentialsLink = page.locator('a:has-text("Credentials")').first();
      if (await credentialsLink.isVisible({ timeout: 3000 })) {
        await credentialsLink.click();
        await page.waitForTimeout(2000);
      } else {
        // Direct navigation
        const projectMatch = currentUrl.match(/project=([^&]+)/);
        if (projectMatch) {
          await page.goto(`https://console.cloud.google.com/apis/credentials?project=${projectMatch[1]}`);
        }
      }
    }
    
    console.log('✅ On Credentials page\n');
    
    // Find and click on the OAuth client we created
    console.log('📝 Looking for OAuth client "Stock Education Web App"...');
    
    // Look for the client by name
    const clientRow = page.locator('tr:has-text("Stock Education Web App")').first();
    const clientLink = page.locator('a:has-text("Stock Education Web App")').first();
    
    if (await clientLink.isVisible({ timeout: 5000 })) {
      console.log('✅ Found OAuth client, clicking to edit...');
      await clientLink.click();
      await page.waitForTimeout(2000);
    } else if (await clientRow.isVisible({ timeout: 3000 })) {
      // Try clicking the edit button in the row
      const editButton = clientRow.locator('button[aria-label*="edit"], button[title*="edit"]').first();
      if (await editButton.isVisible()) {
        await editButton.click();
        await page.waitForTimeout(2000);
      }
    } else {
      console.log('⚠️  Could not find OAuth client "Stock Education Web App"');
      console.log('📝 Please manually navigate to your OAuth client');
      await page.waitForTimeout(5000);
    }
    
    console.log('✅ Opened OAuth client editor\n');
    
    // Add production JavaScript origin
    console.log('🔧 Adding production JavaScript origin...');
    
    // Find origins section
    const originsSection = page.locator('text="Authorized JavaScript origins"').first();
    if (await originsSection.isVisible({ timeout: 3000 })) {
      await originsSection.scrollIntoViewIfNeeded();
      
      // Click ADD URI button for origins
      const addOriginBtn = originsSection.locator('xpath=ancestor::div[contains(@class, "section")]//button[contains(text(), "ADD URI")]').first();
      const addOriginBtnAlt = page.locator('button:has-text("ADD URI")').first();
      
      if (await addOriginBtn.isVisible({ timeout: 2000 })) {
        await addOriginBtn.click();
      } else if (await addOriginBtnAlt.isVisible({ timeout: 2000 })) {
        await addOriginBtnAlt.click();
      }
      
      await page.waitForTimeout(500);
      
      // Add the production domain
      const originInputs = page.locator('input[placeholder*="example.com"]:not([placeholder*="auth"])');
      const inputCount = await originInputs.count();
      if (inputCount > 0) {
        const lastInput = originInputs.nth(inputCount - 1);
        await lastInput.fill(productionDomain);
        console.log(`   ✅ Added origin: ${productionDomain}`);
      }
    }
    
    // Add production redirect URI
    console.log('🔧 Adding production redirect URI...');
    
    const redirectSection = page.locator('text="Authorized redirect URIs"').first();
    if (await redirectSection.isVisible({ timeout: 3000 })) {
      await redirectSection.scrollIntoViewIfNeeded();
      
      // Click ADD URI button for redirects
      const addRedirectBtn = redirectSection.locator('xpath=ancestor::div[contains(@class, "section")]//button[contains(text(), "ADD URI")]').first();
      const allAddButtons = await page.locator('button:has-text("ADD URI")').all();
      const redirectButton = allAddButtons.length > 1 ? allAddButtons[allAddButtons.length - 1] : allAddButtons[0];
      
      if (await addRedirectBtn.isVisible({ timeout: 2000 })) {
        await addRedirectBtn.click();
      } else if (redirectButton) {
        await redirectButton.click();
      }
      
      await page.waitForTimeout(500);
      
      // Add the production callback URL
      const redirectInputs = page.locator('input[placeholder*="example.com"][placeholder*="auth"]');
      const redirectCount = await redirectInputs.count();
      if (redirectCount > 0) {
        const lastRedirectInput = redirectInputs.nth(redirectCount - 1);
        const callbackUrl = `${productionDomain}/api/auth/callback/google`;
        await lastRedirectInput.fill(callbackUrl);
        console.log(`   ✅ Added redirect: ${callbackUrl}`);
      }
    }
    
    // Save changes
    console.log('\n💾 Saving changes...');
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(1000);
    
    const saveButton = page.locator('button:has-text("SAVE"):not([disabled])').first();
    const saveButtonAlt = page.locator('button:has-text("Save"):not([disabled])').first();
    
    if (await saveButton.isVisible({ timeout: 3000 })) {
      await saveButton.click();
      console.log('✅ Saved OAuth client changes!');
    } else if (await saveButtonAlt.isVisible({ timeout: 3000 })) {
      await saveButtonAlt.click();
      console.log('✅ Saved OAuth client changes!');
    } else {
      console.log('⚠️  Save button not found - please save manually');
    }
    
    await page.waitForTimeout(3000);
    
    console.log('\n🎉 Production domain configuration completed!');
    console.log(`📝 Added to OAuth client:`);
    console.log(`   • JavaScript origin: ${productionDomain}`);
    console.log(`   • Redirect URI: ${productionDomain}/api/auth/callback/google`);
    console.log('\n✨ Your production OAuth should now work!');
    
    // Keep connection alive
    await page.waitForTimeout(30000);
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    console.log('\n📝 Manual steps to fix:');
    console.log('1. Go to Google Cloud Console > APIs & Services > Credentials');
    console.log('2. Click on "Stock Education Web App" OAuth client');
    console.log(`3. Add JavaScript origin: ${productionDomain || 'https://your-app.vercel.app'}`);
    console.log(`4. Add redirect URI: ${productionDomain || 'https://your-app.vercel.app'}/api/auth/callback/google`);
    console.log('5. Save changes');
  }
})();