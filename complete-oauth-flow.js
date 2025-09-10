const { chromium } = require('playwright');

async function fillOAuthForm(page) {
  console.log('\n📝 Starting OAuth form filling process...\n');
  
  try {
    // Wait for the page to load
    await page.waitForLoadState('networkidle', { timeout: 10000 });
    
    // Step 1: Click Application type dropdown
    console.log('1️⃣ Selecting application type...');
    
    // Click the dropdown - it's a custom select, not a native one
    const dropdownTrigger = page.locator('[role="button"]:has-text("Application type")').first();
    const dropdownAlternative = page.locator('div:has-text("Application type") >> [role="combobox"]').first();
    const dropdownButton = page.locator('[aria-label*="Application type"]').first();
    
    if (await dropdownTrigger.isVisible({ timeout: 2000 })) {
      await dropdownTrigger.click();
    } else if (await dropdownAlternative.isVisible({ timeout: 2000 })) {
      await dropdownAlternative.click();
    } else if (await dropdownButton.isVisible({ timeout: 2000 })) {
      await dropdownButton.click();
    } else {
      // Try clicking the input area
      const inputArea = page.locator('input[readonly]').first();
      if (await inputArea.isVisible()) {
        await inputArea.click();
      }
    }
    
    await page.waitForTimeout(1000);
    
    // Select Web application from the dropdown
    const webAppOption = page.locator('[role="option"]:has-text("Web application")').first();
    const webAppAlternative = page.locator('text="Web application"').first();
    
    if (await webAppOption.isVisible({ timeout: 2000 })) {
      await webAppOption.click();
      console.log('   ✅ Selected: Web application\n');
    } else if (await webAppAlternative.isVisible({ timeout: 2000 })) {
      await webAppAlternative.click();
      console.log('   ✅ Selected: Web application\n');
    }
    
    await page.waitForTimeout(2000);
    
    // Step 2: Fill in the Name field
    console.log('2️⃣ Setting application name...');
    
    // Look for name input field
    const nameInput = page.locator('input[aria-label="Name"]').first();
    const nameInputAlt = page.locator('input[type="text"]:not([readonly])').first();
    
    if (await nameInput.isVisible({ timeout: 2000 })) {
      await nameInput.clear();
      await nameInput.fill('Stock Education Web App');
      console.log('   ✅ Named: Stock Education Web App\n');
    } else if (await nameInputAlt.isVisible({ timeout: 2000 })) {
      await nameInputAlt.clear();
      await nameInputAlt.fill('Stock Education Web App');
      console.log('   ✅ Named: Stock Education Web App\n');
    }
    
    await page.waitForTimeout(1000);
    
    // Step 3: Add JavaScript Origins
    console.log('3️⃣ Adding Authorized JavaScript origins...');
    
    // Find the JavaScript origins section
    const originsSection = page.locator('text="Authorized JavaScript origins"').first();
    await originsSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    
    // Find ADD URI button near the origins section
    const addOriginBtn = originsSection.locator('xpath=ancestor::div[contains(@class, "section")]//button[contains(text(), "ADD URI")]').first();
    const addOriginBtnAlt = page.locator('button:has-text("ADD URI")').first();
    
    // Add first origin
    if (await addOriginBtn.isVisible({ timeout: 2000 })) {
      await addOriginBtn.click();
    } else if (await addOriginBtnAlt.isVisible({ timeout: 2000 })) {
      await addOriginBtnAlt.click();
    }
    
    await page.waitForTimeout(500);
    const originInput1 = page.locator('input[placeholder*="example.com"]:not([placeholder*="auth"])').last();
    if (await originInput1.isVisible()) {
      await originInput1.fill('http://localhost:3000');
      console.log('   ✅ Added: http://localhost:3000');
    }
    
    // Add second origin
    if (await addOriginBtn.isVisible({ timeout: 1000 })) {
      await addOriginBtn.click();
    } else if (await addOriginBtnAlt.isVisible({ timeout: 1000 })) {
      await addOriginBtnAlt.click();
    }
    
    await page.waitForTimeout(500);
    const originInput2 = page.locator('input[placeholder*="example.com"]:not([placeholder*="auth"])').last();
    if (await originInput2.isVisible()) {
      await originInput2.fill('http://localhost:3001');
      console.log('   ✅ Added: http://localhost:3001\n');
    }
    
    // Step 4: Add Redirect URIs
    console.log('4️⃣ Adding Authorized redirect URIs...');
    
    // Scroll to redirect section
    const redirectSection = page.locator('text="Authorized redirect URIs"').first();
    await redirectSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    
    // Find ADD URI button in redirect section
    const addRedirectBtn = redirectSection.locator('xpath=ancestor::div[contains(@class, "section")]//button[contains(text(), "ADD URI")]').first();
    const allAddButtons = await page.locator('button:has-text("ADD URI")').all();
    const redirectButton = allAddButtons.length > 1 ? allAddButtons[allAddButtons.length - 1] : allAddButtons[0];
    
    // Add first redirect URI
    if (await addRedirectBtn.isVisible({ timeout: 2000 })) {
      await addRedirectBtn.click();
    } else if (redirectButton) {
      await redirectButton.click();
    }
    
    await page.waitForTimeout(500);
    const redirectInput1 = page.locator('input[placeholder*="example.com"][placeholder*="auth"]').last();
    if (await redirectInput1.isVisible()) {
      await redirectInput1.fill('http://localhost:3000/api/auth/callback/google');
      console.log('   ✅ Added: http://localhost:3000/api/auth/callback/google');
    }
    
    // Add second redirect URI
    if (await addRedirectBtn.isVisible({ timeout: 1000 })) {
      await addRedirectBtn.click();
    } else if (redirectButton) {
      await redirectButton.click();
    }
    
    await page.waitForTimeout(500);
    const redirectInput2 = page.locator('input[placeholder*="example.com"][placeholder*="auth"]').last();
    if (await redirectInput2.isVisible()) {
      await redirectInput2.fill('http://localhost:3001/api/auth/callback/google');
      console.log('   ✅ Added: http://localhost:3001/api/auth/callback/google\n');
    }
    
    // Step 5: Click CREATE button
    console.log('5️⃣ Creating OAuth client...');
    
    // Scroll to bottom to find CREATE button
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(1000);
    
    const createButton = page.locator('button:has-text("CREATE"):not([disabled])').first();
    const createButtonAlt = page.locator('button:has-text("Create"):not([disabled])').first();
    
    if (await createButton.isVisible({ timeout: 2000 })) {
      console.log('   🎯 Clicking CREATE button...');
      await createButton.click();
      console.log('   ✅ OAuth client creation initiated!\n');
    } else if (await createButtonAlt.isVisible({ timeout: 2000 })) {
      console.log('   🎯 Clicking Create button...');
      await createButtonAlt.click();
      console.log('   ✅ OAuth client creation initiated!\n');
    } else {
      console.log('   ⚠️  CREATE button not found');
      console.log('   📝 Please click the CREATE button manually\n');
    }
    
    // Wait for credentials modal
    console.log('⏳ Waiting for credentials...\n');
    await page.waitForTimeout(3000);
    
    // Check for credentials modal
    const modal = page.locator('[role="dialog"]').first();
    if (await modal.isVisible({ timeout: 5000 })) {
      console.log('🎉 OAuth Client Created Successfully!\n');
      
      // Try to extract credentials
      const clientIdElement = modal.locator('text=/\\d+-\\w+\\.apps\\.googleusercontent\\.com/').first();
      if (await clientIdElement.isVisible()) {
        const clientId = await clientIdElement.textContent();
        console.log(`📋 Client ID: ${clientId.trim()}\n`);
      }
      
      console.log('⚠️  IMPORTANT: Copy your credentials now!');
      console.log('   1. Client ID (ends with .apps.googleusercontent.com)');
      console.log('   2. Client Secret (keep this secure!)');
      console.log('\n   These credentials are shown only once!');
    }
    
  } catch (error) {
    console.error('❌ Error during form filling:', error.message);
  }
}

(async () => {
  console.log('🔌 Connecting to existing browser session...\n');
  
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
    
    // Fill the OAuth form
    await fillOAuthForm(page);
    
    console.log('\n✅ Automation completed!');
    console.log('📝 Next: Copy your credentials and update .env.local\n');
    
    // Keep connection alive
    await page.waitForTimeout(120000);
    
  } catch (error) {
    console.error('❌ Connection error:', error.message);
  }
})();