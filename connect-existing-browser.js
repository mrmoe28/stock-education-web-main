const { chromium } = require('playwright');

(async () => {
  console.log('🔌 Connecting to existing browser session...\n');
  
  try {
    // Connect to existing browser using CDP
    // First, you need to start Chrome with debugging port:
    // /Applications/Google\ Chrome.app/Contents/MacOS/Google\ Chrome --remote-debugging-port=9222
    
    const browser = await chromium.connectOverCDP('http://localhost:9222');
    console.log('✅ Connected to existing browser!\n');
    
    // Get the existing context and pages
    const contexts = browser.contexts();
    const context = contexts[0] || await browser.newContext();
    
    // Get all open pages
    const pages = context.pages();
    console.log(`📄 Found ${pages.length} open tab(s)\n`);
    
    // Find Google Console page
    let page = null;
    for (const p of pages) {
      const url = p.url();
      console.log(`  Tab: ${url.substring(0, 50)}...`);
      if (url.includes('console.cloud.google.com') || url.includes('accounts.google.com')) {
        page = p;
        console.log('  ✅ Found Google Console tab!\n');
        break;
      }
    }
    
    if (!page) {
      console.log('📝 Opening Google Cloud Console in new tab...');
      page = await context.newPage();
      await page.goto('https://console.cloud.google.com');
    }
    
    // Bring the page to front
    await page.bringToFront();
    
    console.log('📍 Starting automated setup assistance...\n');
    
    // Check current page
    const currentUrl = page.url();
    console.log(`Current URL: ${currentUrl}\n`);
    
    // If on Google sign-in page, wait for manual sign-in
    if (currentUrl.includes('accounts.google.com')) {
      console.log('⏳ Please complete the Google sign-in manually...');
      console.log('   The automation will continue once you\'re signed in.\n');
      
      await page.waitForURL('https://console.cloud.google.com/**', { timeout: 120000 });
      console.log('✅ Signed in successfully!\n');
    }
    
    // Navigate to APIs & Services
    console.log('📍 Navigating to APIs & Services...');
    
    // Try using the search bar
    const searchButton = page.locator('[aria-label="Search"]').first();
    if (await searchButton.isVisible({ timeout: 5000 })) {
      await searchButton.click();
      await page.waitForTimeout(500);
      
      const searchInput = page.locator('input[placeholder*="Search"]').first();
      if (await searchInput.isVisible()) {
        await searchInput.fill('APIs & Services');
        await page.keyboard.press('Enter');
        console.log('✅ Searched for APIs & Services\n');
        await page.waitForTimeout(2000);
      }
    }
    
    // Alternative: Direct navigation
    const currentPageUrl = page.url();
    if (!currentPageUrl.includes('/apis')) {
      console.log('📝 Navigating directly to APIs dashboard...');
      const projectId = currentPageUrl.match(/project=([^&]+)/)?.[1];
      if (projectId) {
        await page.goto(`https://console.cloud.google.com/apis/dashboard?project=${projectId}`);
        console.log('✅ Navigated to APIs dashboard\n');
      }
    }
    
    // Check for OAuth consent screen
    console.log('📍 Checking OAuth consent screen status...');
    await page.waitForTimeout(2000);
    
    // Try to click OAuth consent screen link
    const oauthLink = page.locator('a:has-text("OAuth consent screen")').first();
    if (await oauthLink.isVisible({ timeout: 5000 })) {
      console.log('📝 Clicking OAuth consent screen...');
      await oauthLink.click();
      await page.waitForTimeout(2000);
      
      // Check if consent screen needs configuration
      const configureButton = page.locator('button:has-text("Configure consent screen")').first();
      const editButton = page.locator('button:has-text("Edit app")').first();
      
      if (await configureButton.isVisible({ timeout: 3000 })) {
        console.log('📝 OAuth consent screen needs configuration');
        console.log('\n📋 Please configure with these settings:');
        console.log('  • User Type: External');
        console.log('  • App name: Stock Education Platform');
        console.log('  • User support email: Your email');
        console.log('  • Developer contact: Your email\n');
        
        await configureButton.click();
      } else if (await editButton.isVisible({ timeout: 3000 })) {
        console.log('✅ OAuth consent screen already configured\n');
      }
    }
    
    // Navigate to Credentials
    console.log('📍 Navigating to Credentials...');
    const credentialsLink = page.locator('a:has-text("Credentials")').first();
    if (await credentialsLink.isVisible({ timeout: 5000 })) {
      await credentialsLink.click();
      await page.waitForTimeout(2000);
      console.log('✅ On Credentials page\n');
      
      // Look for Create Credentials button
      const createButton = page.locator('button:has-text("Create Credentials")').first();
      if (await createButton.isVisible({ timeout: 5000 })) {
        console.log('📝 Click "Create Credentials" → "OAuth client ID"');
        await createButton.click();
        await page.waitForTimeout(1000);
        
        // Click OAuth client ID option
        const oauthOption = page.locator('div[role="menuitem"]:has-text("OAuth client ID")').first();
        if (await oauthOption.isVisible()) {
          await oauthOption.click();
          console.log('✅ Creating OAuth client ID\n');
          
          // Wait for form to load
          await page.waitForTimeout(2000);
          
          // Select Web application
          const appTypeSelect = page.locator('select[aria-label="Application type"]').first();
          if (await appTypeSelect.isVisible()) {
            await appTypeSelect.selectOption('Web application');
            console.log('✅ Selected Web application\n');
          }
          
          // Fill in the name
          const nameInput = page.locator('input[aria-label="Name"]').first();
          if (await nameInput.isVisible()) {
            await nameInput.fill('Stock Education Web App');
            console.log('✅ Filled in app name\n');
          }
          
          console.log('📝 Now add these Authorized JavaScript origins:');
          console.log('  • http://localhost:3000');
          console.log('  • http://localhost:3001\n');
          
          console.log('📝 And these Authorized redirect URIs:');
          console.log('  • http://localhost:3000/api/auth/callback/google');
          console.log('  • http://localhost:3001/api/auth/callback/google\n');
          
          // Try to add URIs automatically
          const addOriginBtn = page.locator('button:has-text("ADD URI")').first();
          if (await addOriginBtn.isVisible()) {
            console.log('📝 Adding origins automatically...');
            await addOriginBtn.click();
            const originInput = page.locator('input[placeholder*="https://example.com"]').last();
            if (await originInput.isVisible()) {
              await originInput.fill('http://localhost:3000');
              console.log('  ✅ Added http://localhost:3000');
            }
          }
        }
      }
    }
    
    console.log('\n⏳ Please complete the setup and create the credentials');
    console.log('📝 Once created, copy the Client ID and Client Secret');
    console.log('\n⌨️  The browser connection will remain active for you to complete the setup...\n');
    
    // Keep connection alive
    await page.waitForTimeout(300000); // 5 minutes
    
  } catch (error) {
    if (error.message.includes('connect ECONNREFUSED')) {
      console.error('❌ Could not connect to browser on port 9222\n');
      console.log('📝 To enable browser automation, you need to:');
      console.log('1. Close all Chrome windows');
      console.log('2. Start Chrome with debugging enabled:\n');
      console.log('   For Mac:');
      console.log('   /Applications/Google\\ Chrome.app/Contents/MacOS/Google\\ Chrome --remote-debugging-port=9222\n');
      console.log('   For Windows:');
      console.log('   "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe" --remote-debugging-port=9222\n');
      console.log('3. Then run this script again');
    } else {
      console.error('❌ Error:', error.message);
    }
  }
})();