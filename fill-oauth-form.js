const { chromium } = require('playwright');

(async () => {
  console.log('🔌 Connecting to existing browser session...\n');
  
  try {
    const browser = await chromium.connectOverCDP('http://localhost:9222');
    console.log('✅ Connected to existing browser!\n');
    
    const contexts = browser.contexts();
    const context = contexts[0];
    const pages = context.pages();
    
    // Find the Google Console tab
    let page = null;
    for (const p of pages) {
      const url = p.url();
      if (url.includes('console.cloud.google.com')) {
        page = p;
        console.log('✅ Found Google Console tab!\n');
        break;
      }
    }
    
    if (!page) {
      console.log('❌ Could not find Google Console tab');
      return;
    }
    
    await page.bringToFront();
    console.log('📝 Filling OAuth client form...\n');
    
    // Step 1: Select Web application from dropdown
    console.log('1️⃣ Selecting Web application...');
    const appTypeDropdown = page.locator('select').first();
    if (await appTypeDropdown.isVisible({ timeout: 2000 })) {
      await appTypeDropdown.selectOption({ label: 'Web application' });
      console.log('   ✅ Selected Web application\n');
    } else {
      // Alternative: Click dropdown button
      const dropdownButton = page.locator('[aria-label="Application type"]').first();
      if (await dropdownButton.isVisible()) {
        await dropdownButton.click();
        await page.waitForTimeout(500);
        const webOption = page.locator('text="Web application"').first();
        await webOption.click();
        console.log('   ✅ Selected Web application\n');
      }
    }
    
    await page.waitForTimeout(1500);
    
    // Step 2: Fill in the name
    console.log('2️⃣ Setting application name...');
    const nameInput = page.locator('input[type="text"]').first();
    if (await nameInput.isVisible()) {
      await nameInput.clear();
      await nameInput.fill('Stock Education Web App');
      console.log('   ✅ Named: Stock Education Web App\n');
    }
    
    await page.waitForTimeout(1000);
    
    // Step 3: Add JavaScript origins
    console.log('3️⃣ Adding Authorized JavaScript origins...');
    
    // Find ADD URI button in origins section
    const addOriginButtons = page.locator('button:has-text("ADD URI")');
    const originButtonCount = await addOriginButtons.count();
    
    if (originButtonCount > 0) {
      // Click first ADD URI button (for origins)
      await addOriginButtons.first().click();
      await page.waitForTimeout(500);
      
      // Fill first origin
      let originInputs = page.locator('input[placeholder*="https://example.com"]');
      let inputCount = await originInputs.count();
      if (inputCount > 0) {
        await originInputs.last().fill('http://localhost:3000');
        console.log('   ✅ Added origin: http://localhost:3000');
      }
      
      // Add second origin
      await addOriginButtons.first().click();
      await page.waitForTimeout(500);
      originInputs = page.locator('input[placeholder*="https://example.com"]');
      inputCount = await originInputs.count();
      if (inputCount > 1) {
        await originInputs.last().fill('http://localhost:3001');
        console.log('   ✅ Added origin: http://localhost:3001\n');
      }
    }
    
    // Step 4: Add Redirect URIs
    console.log('4️⃣ Adding Authorized redirect URIs...');
    
    // Scroll down to see redirect URI section
    await page.evaluate(() => window.scrollBy(0, 300));
    await page.waitForTimeout(500);
    
    // Find ADD URI button in redirect section (should be the second set)
    const allAddButtons = await page.locator('button:has-text("ADD URI")').all();
    
    if (allAddButtons.length >= 2) {
      // Use the second ADD URI button for redirect URIs
      const redirectButton = allAddButtons[allAddButtons.length - 1];
      
      // Add first redirect URI
      await redirectButton.click();
      await page.waitForTimeout(500);
      
      let redirectInputs = page.locator('input[placeholder*="https://example.com/auth"]');
      let redirectCount = await redirectInputs.count();
      if (redirectCount > 0) {
        await redirectInputs.last().fill('http://localhost:3000/api/auth/callback/google');
        console.log('   ✅ Added redirect: http://localhost:3000/api/auth/callback/google');
      }
      
      // Add second redirect URI
      await redirectButton.click();
      await page.waitForTimeout(500);
      redirectInputs = page.locator('input[placeholder*="https://example.com/auth"]');
      redirectCount = await redirectInputs.count();
      if (redirectCount > 1) {
        await redirectInputs.last().fill('http://localhost:3001/api/auth/callback/google');
        console.log('   ✅ Added redirect: http://localhost:3001/api/auth/callback/google\n');
      }
    }
    
    // Step 5: Click CREATE button
    console.log('5️⃣ Creating OAuth client...');
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(500);
    
    const createButton = page.locator('button:has-text("CREATE")').first();
    if (await createButton.isVisible()) {
      console.log('   🎯 Found CREATE button, clicking...');
      await createButton.click();
      console.log('   ✅ OAuth client creation initiated!\n');
      
      // Wait for the credentials modal
      console.log('⏳ Waiting for credentials to be generated...\n');
      await page.waitForTimeout(3000);
      
      // Look for the credentials in the modal
      const modal = page.locator('[role="dialog"]').first();
      if (await modal.isVisible({ timeout: 5000 })) {
        console.log('🎉 OAuth Client Created Successfully!\n');
        console.log('📋 Your credentials should now be displayed.');
        console.log('⚠️  IMPORTANT: Copy these credentials now!\n');
        
        // Try to find and log the Client ID
        const clientIdElement = await page.locator('text=/.apps.googleusercontent.com/').first();
        if (await clientIdElement.isVisible()) {
          const clientId = await clientIdElement.textContent();
          console.log(`📌 Client ID found: ${clientId}\n`);
        }
        
        // Look for copy buttons
        const copyButtons = modal.locator('button[aria-label*="Copy"]');
        const copyCount = await copyButtons.count();
        
        if (copyCount > 0) {
          console.log('💡 TIP: Use the copy buttons next to each credential\n');
        }
        
        console.log('📝 Please copy both:');
        console.log('   1. Client ID (ends with .apps.googleusercontent.com)');
        console.log('   2. Client Secret (keep this secure!)');
        console.log('\n⚠️  These will only be shown once!');
      }
    } else {
      console.log('   ⚠️  CREATE button not found. Please click it manually.');
    }
    
    console.log('\n✅ Form filling completed!');
    console.log('📝 Next steps: Copy your credentials and update .env.local\n');
    
    // Keep connection alive
    await page.waitForTimeout(120000); // 2 minutes
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    console.log('\n📝 Please complete the remaining steps manually');
  }
})();