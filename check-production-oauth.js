const { chromium } = require('playwright');

(async () => {
  console.log('🔍 Checking production OAuth configuration...\n');
  
  try {
    const browser = await chromium.launch({ headless: false });
    const page = await browser.newPage();
    
    // Monitor console messages
    const errors = [];
    page.on('console', msg => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
        console.error(`[Browser Error] ${msg.text()}`);
      }
    });
    
    // Go to production site
    console.log('📱 Loading production site...');
    await page.goto('https://stock-education-3lel56tzu-ekoapps.vercel.app/', { 
      waitUntil: 'domcontentloaded',
      timeout: 15000 
    });
    
    console.log('✅ Production site loaded');
    
    // Look for sign-in button
    console.log('🔍 Looking for sign-in button...');
    const signInButton = page.locator('text=/sign in/i').first();
    
    if (await signInButton.isVisible({ timeout: 10000 })) {
      console.log('✅ Sign-in button found');
      
      // Click sign-in
      await signInButton.click();
      await page.waitForTimeout(2000);
      
      // Check if we're on OAuth page
      const currentUrl = page.url();
      console.log(`📍 Current URL: ${currentUrl}`);
      
      if (currentUrl.includes('/api/auth/signin')) {
        console.log('✅ Redirected to OAuth page');
        
        // Look for Google button
        const googleButton = page.locator('button:has-text("Google")').first();
        if (await googleButton.isVisible({ timeout: 5000 })) {
          console.log('✅ Google OAuth button found');
          
          // Click Google OAuth (but don't complete login)
          console.log('🔗 Testing Google OAuth redirect...');
          await googleButton.click();
          
          // Wait for redirect attempt
          try {
            await page.waitForURL(/google|blocked/i, { timeout: 10000 });
            
            if (page.url().includes('accounts.google.com')) {
              console.log('🎉 SUCCESS: OAuth redirect working!');
            } else if (page.url().includes('blocked') || page.url().includes('error')) {
              console.log('❌ OAuth still blocked');
              console.log(`Error URL: ${page.url()}`);
            }
          } catch (e) {
            console.log(`⚠️  Redirect timeout or blocked: ${e.message}`);
          }
        } else {
          console.log('❌ Google OAuth button not found');
        }
      } else {
        console.log('❌ Not redirected to OAuth page');
      }
    } else {
      console.log('❌ Sign-in button not found');
    }
    
    // Report errors
    if (errors.length > 0) {
      console.log('\n🚨 Console Errors Found:');
      errors.forEach((error, i) => console.log(`  ${i + 1}. ${error}`));
    } else {
      console.log('\n✅ No console errors detected');
    }
    
    await page.waitForTimeout(5000);
    await browser.close();
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
})();