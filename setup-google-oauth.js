const { chromium } = require('playwright');

(async () => {
  console.log('🚀 Starting Google OAuth Setup Assistant...\n');
  
  // Launch browser in non-headless mode so user can see and interact
  const browser = await chromium.launch({ 
    headless: false,
    slowMo: 500 // Slow down actions so they're visible
  });
  
  const context = await browser.newContext({
    viewport: { width: 1400, height: 900 }
  });
  
  const page = await context.newPage();
  
  try {
    console.log('📍 Step 1: Opening Google Cloud Console...');
    await page.goto('https://console.cloud.google.com');
    
    // Wait for user to sign in if needed
    console.log('⏳ Please sign in to your Google account if prompted...');
    await page.waitForTimeout(3000);
    
    // Check if we're on the console
    const isSignedIn = await page.evaluate(() => {
      return window.location.hostname === 'console.cloud.google.com';
    });
    
    if (!isSignedIn) {
      console.log('⏳ Waiting for you to complete sign in...');
      await page.waitForURL('https://console.cloud.google.com/**', { timeout: 60000 });
    }
    
    console.log('✅ Signed in to Google Cloud Console\n');
    
    // Step 2: Navigate to APIs & Services
    console.log('📍 Step 2: Navigating to APIs & Services...');
    
    // Try to find and click the hamburger menu
    const menuButton = page.locator('button[aria-label="Navigation menu"]').first();
    if (await menuButton.isVisible()) {
      await menuButton.click();
      await page.waitForTimeout(1000);
    }
    
    // Navigate to APIs & Services
    const apisLink = page.locator('a:has-text("APIs & Services")').first();
    if (await apisLink.isVisible()) {
      await apisLink.click();
      console.log('✅ Navigated to APIs & Services\n');
    } else {
      console.log('📝 Please manually navigate to APIs & Services from the menu');
      await page.waitForTimeout(5000);
    }
    
    // Step 3: OAuth consent screen
    console.log('📍 Step 3: Setting up OAuth consent screen...');
    console.log('📝 Please click on "OAuth consent screen" in the left sidebar');
    
    // Wait for user to navigate
    await page.waitForTimeout(3000);
    
    // Check if we need to configure consent screen
    const externalOption = page.locator('input[value="EXTERNAL"]');
    if (await externalOption.isVisible()) {
      console.log('📝 Selecting "External" user type...');
      await externalOption.click();
      
      const createButton = page.locator('button:has-text("Create")');
      if (await createButton.isVisible()) {
        await createButton.click();
        console.log('✅ Created OAuth consent screen\n');
      }
    }
    
    // Fill in OAuth consent screen details
    console.log('📝 Filling in OAuth consent screen details...');
    console.log('Please fill in the following:');
    console.log('  - App name: Stock Education Platform');
    console.log('  - User support email: Your email');
    console.log('  - Developer contact: Your email\n');
    
    // Try to fill some fields automatically
    const appNameInput = page.locator('input[aria-label="App name"]').first();
    if (await appNameInput.isVisible()) {
      await appNameInput.fill('Stock Education Platform');
    }
    
    console.log('⏳ Please complete the form and click "Save and Continue"...');
    await page.waitForTimeout(10000);
    
    // Step 4: Create credentials
    console.log('\n📍 Step 4: Creating OAuth 2.0 credentials...');
    console.log('📝 Navigate to "Credentials" in the left sidebar');
    
    await page.waitForTimeout(3000);
    
    // Look for Create Credentials button
    const createCredsButton = page.locator('button:has-text("Create Credentials")').first();
    if (await createCredsButton.isVisible()) {
      console.log('📝 Clicking "Create Credentials"...');
      await createCredsButton.click();
      await page.waitForTimeout(1000);
      
      // Select OAuth client ID
      const oauthOption = page.locator('text="OAuth client ID"').first();
      if (await oauthOption.isVisible()) {
        await oauthOption.click();
        console.log('✅ Selected OAuth client ID\n');
      }
    } else {
      console.log('📝 Please click "+ Create Credentials" → "OAuth client ID"');
      await page.waitForTimeout(5000);
    }
    
    // Configure OAuth client
    console.log('📝 Configuring OAuth client...');
    
    // Select Web application
    const webAppOption = page.locator('select').first();
    if (await webAppOption.isVisible()) {
      await webAppOption.selectOption('Web application');
    }
    
    // Fill in name
    const nameInput = page.locator('input[aria-label="Name"]').first();
    if (await nameInput.isVisible()) {
      await nameInput.fill('Stock Education Web App');
    }
    
    console.log('\n📝 Adding Authorized JavaScript origins:');
    console.log('  - http://localhost:3000');
    console.log('  - http://localhost:3001');
    
    console.log('\n📝 Adding Authorized redirect URIs:');
    console.log('  - http://localhost:3000/api/auth/callback/google');
    console.log('  - http://localhost:3001/api/auth/callback/google');
    
    // Try to add origins
    const addOriginButton = page.locator('button:has-text("Add URI")').first();
    if (await addOriginButton.isVisible()) {
      await addOriginButton.click();
      const originInput = page.locator('input[placeholder*="origin"]').last();
      if (await originInput.isVisible()) {
        await originInput.fill('http://localhost:3000');
      }
    }
    
    console.log('\n⏳ Please complete adding all URIs and click "Create"...');
    await page.waitForTimeout(15000);
    
    // Step 5: Copy credentials
    console.log('\n📍 Step 5: Copy your credentials');
    console.log('🔑 Your OAuth credentials should now be displayed');
    console.log('📝 Please copy:');
    console.log('  - Client ID (ends with .apps.googleusercontent.com)');
    console.log('  - Client Secret (keep this secure!)');
    
    // Try to find and highlight the credentials
    const clientIdElement = page.locator('text=".apps.googleusercontent.com"').first();
    if (await clientIdElement.isVisible()) {
      const clientId = await clientIdElement.textContent();
      console.log(`\n✅ Found Client ID: ${clientId}`);
    }
    
    console.log('\n📝 Next steps:');
    console.log('1. Copy both Client ID and Client Secret');
    console.log('2. I will update your .env.local file with these credentials');
    console.log('3. Press Enter when you have copied the credentials...');
    
    // Keep browser open for user to copy credentials
    await page.waitForTimeout(60000);
    
  } catch (error) {
    console.error('❌ Error during setup:', error.message);
    console.log('\n📝 Please complete the setup manually using the guide above');
  }
  
  console.log('\n✅ Setup assistant completed!');
  console.log('📝 Please update your .env.local file with the new credentials');
  
  // Keep browser open
  console.log('\n⏳ Browser will remain open. Close it when you\'re done.');
})()