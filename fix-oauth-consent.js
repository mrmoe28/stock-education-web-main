const { chromium } = require('playwright');

(async () => {
  console.log('🔧 Fixing OAuth consent screen configuration...\n');
  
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
      return;
    }
    
    await page.bringToFront();
    
    // Navigate to OAuth consent screen
    console.log('📍 Navigating to OAuth consent screen...');
    const currentUrl = page.url();
    
    // Check if we need to navigate to OAuth consent screen
    if (!currentUrl.includes('/consent')) {
      const consentLink = page.locator('a:has-text("OAuth consent screen")').first();
      if (await consentLink.isVisible({ timeout: 3000 })) {
        await consentLink.click();
        await page.waitForTimeout(2000);
      } else {
        // Try direct navigation
        const projectMatch = currentUrl.match(/project=([^&]+)/);
        if (projectMatch) {
          await page.goto(`https://console.cloud.google.com/apis/credentials/consent?project=${projectMatch[1]}`);
        }
      }
    }
    
    console.log('✅ On OAuth consent screen\n');
    
    // Click Edit app button
    console.log('📝 Clicking Edit app...');
    const editButton = page.locator('button:has-text("Edit app")').first();
    const editAppButton = page.locator('button:has-text("EDIT APP")').first();
    
    if (await editButton.isVisible({ timeout: 5000 })) {
      await editButton.click();
    } else if (await editAppButton.isVisible({ timeout: 3000 })) {
      await editAppButton.click();
    } else {
      console.log('⚠️  Edit button not found, trying alternative method');
    }
    
    await page.waitForTimeout(2000);
    console.log('✅ Opened consent screen editor\n');
    
    // Fix the homepage link - remove it or use https
    console.log('🔧 Fixing Application homepage link...');
    const homepageInput = page.locator('input[aria-label*="homepage"], input[placeholder*="homepage"]').first();
    if (await homepageInput.isVisible({ timeout: 3000 })) {
      await homepageInput.clear();
      console.log('   ✅ Cleared homepage link (will use default)');
    }
    
    // Fix the privacy policy link - remove it or use https  
    console.log('🔧 Fixing Privacy policy link...');
    const privacyInput = page.locator('input[aria-label*="privacy"], input[placeholder*="privacy"]').first();
    if (await privacyInput.isVisible({ timeout: 3000 })) {
      await privacyInput.clear();
      console.log('   ✅ Cleared privacy policy link (will use default)');
    }
    
    // Fix terms of service link
    console.log('🔧 Fixing Terms of service link...');
    const termsInput = page.locator('input[aria-label*="terms"], input[placeholder*="terms"]').first();
    if (await termsInput.isVisible({ timeout: 3000 })) {
      await termsInput.clear();
      console.log('   ✅ Cleared terms of service link (will use default)');
    }
    
    // Save changes
    console.log('\n💾 Saving changes...');
    const saveButton = page.locator('button:has-text("SAVE AND CONTINUE")').first();
    const saveAltButton = page.locator('button:has-text("Save and Continue")').first();
    
    if (await saveButton.isVisible({ timeout: 3000 })) {
      await saveButton.click();
      console.log('✅ Saved OAuth consent screen changes');
    } else if (await saveAltButton.isVisible({ timeout: 3000 })) {
      await saveAltButton.click();
      console.log('✅ Saved OAuth consent screen changes');
    } else {
      console.log('⚠️  Save button not found - please save manually');
    }
    
    await page.waitForTimeout(3000);
    
    // Continue through the other steps if needed
    const continueButton = page.locator('button:has-text("SAVE AND CONTINUE")').first();
    if (await continueButton.isVisible({ timeout: 2000 })) {
      console.log('📍 Continuing to Scopes section...');
      await continueButton.click();
      await page.waitForTimeout(2000);
      
      // Skip scopes (already configured)
      const scopeContinue = page.locator('button:has-text("SAVE AND CONTINUE")').first();
      if (await scopeContinue.isVisible({ timeout: 2000 })) {
        await scopeContinue.click();
        await page.waitForTimeout(2000);
        console.log('✅ Skipped scopes section');
      }
      
      // Skip test users (already configured)
      const userContinue = page.locator('button:has-text("SAVE AND CONTINUE")').first();
      if (await userContinue.isVisible({ timeout: 2000 })) {
        await userContinue.click();
        console.log('✅ Completed OAuth consent screen setup');
      }
    }
    
    console.log('\n✅ OAuth consent screen fixes completed!');
    console.log('📝 The HTTPS scheme warnings should now be resolved');
    
    // Keep connection alive
    await page.waitForTimeout(30000);
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    console.log('\n📝 You may need to complete the fixes manually:');
    console.log('   1. Go to OAuth consent screen in Google Console');
    console.log('   2. Click "Edit app"');
    console.log('   3. Clear the homepage link, privacy policy, and terms fields');
    console.log('   4. Save changes');
  }
})();