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
    console.log('📍 Starting automated OAuth setup...\n');
    
    // Check if we're on the credentials page
    const currentUrl = page.url();
    if (!currentUrl.includes('/credentials')) {
      console.log('📍 Navigating to Credentials page...');
      
      // Try to find credentials link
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
      console.log('✅ On Credentials page\n');
    }
    
    // Click Create Credentials button
    console.log('📝 Looking for Create Credentials button...');
    const createButton = page.locator('button:has-text("Create Credentials")').first();
    
    if (await createButton.isVisible({ timeout: 5000 })) {
      console.log('✅ Found Create Credentials button, clicking...');
      await createButton.click();
      await page.waitForTimeout(1000);
      
      // Select OAuth client ID
      console.log('📝 Selecting OAuth client ID...');
      const oauthOption = page.locator('[role="menuitem"]:has-text("OAuth client ID")').first();
      if (await oauthOption.isVisible({ timeout: 3000 })) {
        await oauthOption.click();
        console.log('✅ Selected OAuth client ID\n');
        await page.waitForTimeout(2000);
      }
    } else {
      console.log('⚠️  Create Credentials button not found. Looking for form...');
    }
    
    // Check if we're on the OAuth client creation form
    console.log('📝 Configuring OAuth client...');
    
    // Select Web application type
    const appTypeDropdown = page.locator('select[aria-label="Application type"]').first();
    const appTypeButton = page.locator('[aria-label="Application type"]').first();
    
    if (await appTypeDropdown.isVisible({ timeout: 3000 })) {
      await appTypeDropdown.selectOption('Web application');
      console.log('✅ Selected Web application type');
    } else if (await appTypeButton.isVisible({ timeout: 3000 })) {
      await appTypeButton.click();
      await page.waitForTimeout(500);
      const webOption = page.locator('[role="option"]:has-text("Web application")').first();
      if (await webOption.isVisible()) {
        await webOption.click();
        console.log('✅ Selected Web application type');
      }
    }
    
    await page.waitForTimeout(1000);
    
    // Fill in the name
    console.log('📝 Setting application name...');
    const nameInput = page.locator('input[aria-label="Name"]').first();
    if (await nameInput.isVisible({ timeout: 3000 })) {
      await nameInput.clear();
      await nameInput.fill('Stock Education Web App');
      console.log('✅ Set name: Stock Education Web App');
    }
    
    // Add Authorized JavaScript origins
    console.log('\n📝 Adding Authorized JavaScript origins...');
    
    // Find the JavaScript origins section
    const jsOriginsSection = page.locator('text="Authorized JavaScript origins"').first();
    if (await jsOriginsSection.isVisible({ timeout: 3000 })) {
      // Click ADD URI button in this section
      const addOriginBtn = jsOriginsSection.locator('xpath=../..').locator('button:has-text("ADD URI")').first();
      
      // Add first origin
      if (await addOriginBtn.isVisible()) {
        await addOriginBtn.click();
        await page.waitForTimeout(500);
        
        // Find the input field that appeared
        const originInputs = page.locator('input[placeholder*="https://example.com"]');
        const count = await originInputs.count();
        
        if (count > 0) {
          const firstInput = originInputs.nth(count - 1);
          await firstInput.clear();
          await firstInput.fill('http://localhost:3000');
          console.log('  ✅ Added: http://localhost:3000');
          
          // Add second origin
          await addOriginBtn.click();
          await page.waitForTimeout(500);
          const newCount = await originInputs.count();
          if (newCount > count) {
            const secondInput = originInputs.nth(newCount - 1);
            await secondInput.clear();
            await secondInput.fill('http://localhost:3001');
            console.log('  ✅ Added: http://localhost:3001');
          }
        }
      }
    }
    
    // Add Authorized redirect URIs
    console.log('\n📝 Adding Authorized redirect URIs...');
    
    const redirectSection = page.locator('text="Authorized redirect URIs"').first();
    if (await redirectSection.isVisible({ timeout: 3000 })) {
      const addRedirectBtn = redirectSection.locator('xpath=../..').locator('button:has-text("ADD URI")').first();
      
      if (await addRedirectBtn.isVisible()) {
        // Add first redirect URI
        await addRedirectBtn.click();
        await page.waitForTimeout(500);
        
        const redirectInputs = page.locator('input[placeholder*="https://example.com/auth"]');
        const count = await redirectInputs.count();
        
        if (count > 0) {
          const firstInput = redirectInputs.nth(count - 1);
          await firstInput.clear();
          await firstInput.fill('http://localhost:3000/api/auth/callback/google');
          console.log('  ✅ Added: http://localhost:3000/api/auth/callback/google');
          
          // Add second redirect URI
          await addRedirectBtn.click();
          await page.waitForTimeout(500);
          const newCount = await redirectInputs.count();
          if (newCount > count) {
            const secondInput = redirectInputs.nth(newCount - 1);
            await secondInput.clear();
            await secondInput.fill('http://localhost:3001/api/auth/callback/google');
            console.log('  ✅ Added: http://localhost:3001/api/auth/callback/google');
          }
        }
      }
    }
    
    // Click Create button
    console.log('\n📝 Creating OAuth client...');
    const createBtn = page.locator('button:has-text("CREATE")').first();
    const saveBtn = page.locator('button:has-text("SAVE")').first();
    
    if (await createBtn.isVisible({ timeout: 3000 })) {
      await createBtn.click();
      console.log('✅ Clicked CREATE button');
    } else if (await saveBtn.isVisible({ timeout: 3000 })) {
      await saveBtn.click();
      console.log('✅ Clicked SAVE button');
    }
    
    // Wait for credentials to be displayed
    console.log('\n⏳ Waiting for credentials to be generated...');
    await page.waitForTimeout(3000);
    
    // Try to find and extract the credentials
    const clientIdElement = await page.locator('text=/[0-9]+-[a-z0-9]+\.apps\.googleusercontent\.com/').first();
    const modalContent = page.locator('[role="dialog"]').first();
    
    if (await modalContent.isVisible({ timeout: 5000 })) {
      console.log('\n✅ OAuth client created successfully!\n');
      
      // Try to extract Client ID
      const clientIdText = await modalContent.locator('text=/.apps.googleusercontent.com/').first().textContent().catch(() => null);
      if (clientIdText) {
        console.log('📋 Client ID found:');
        console.log(`   ${clientIdText.trim()}\n`);
      }
      
      // Look for copy buttons or selectable text
      const copyButtons = modalContent.locator('button[aria-label*="Copy"]');
      const copyCount = await copyButtons.count();
      
      if (copyCount >= 2) {
        console.log('📝 Found copy buttons for credentials');
        console.log('   Click the copy buttons to copy Client ID and Client Secret\n');
        
        // Try to click first copy button (Client ID)
        await copyButtons.nth(0).click();
        console.log('   ✅ Copied Client ID to clipboard');
        
        // Give user time to paste
        console.log('\n⚠️  IMPORTANT: Paste the Client ID somewhere safe now!');
        await page.waitForTimeout(5000);
        
        // Click second copy button (Client Secret)
        await copyButtons.nth(1).click();
        console.log('   ✅ Copied Client Secret to clipboard');
        console.log('\n⚠️  IMPORTANT: Paste the Client Secret somewhere safe now!');
      }
      
      console.log('\n📝 Please save your credentials:');
      console.log('   1. Client ID (ends with .apps.googleusercontent.com)');
      console.log('   2. Client Secret (keep this secure!)');
      console.log('\n   These credentials will be shown only once!');
    }
    
    console.log('\n✅ OAuth setup automation completed!');
    console.log('📝 Next: Update your .env.local file with the credentials');
    
    // Keep browser connection alive
    await page.waitForTimeout(60000);
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    console.log('\n📝 You may need to complete some steps manually');
  }
})();