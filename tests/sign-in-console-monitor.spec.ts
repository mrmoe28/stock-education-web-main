import { test, expect, Page, ConsoleMessage } from '@playwright/test';

interface ConsoleLog {
  type: string;
  text: string;
  location?: string;
  timestamp: Date;
}

test.describe('Sign-in with Console Monitoring', () => {
  let consoleLogs: ConsoleLog[] = [];
  let consoleErrors: ConsoleLog[] = [];
  let consoleWarnings: ConsoleLog[] = [];

  test.beforeEach(async ({ page }) => {
    // Clear previous logs
    consoleLogs = [];
    consoleErrors = [];
    consoleWarnings = [];

    // Set up console monitoring
    page.on('console', (msg: ConsoleMessage) => {
      const logEntry: ConsoleLog = {
        type: msg.type(),
        text: msg.text(),
        location: msg.location()?.url,
        timestamp: new Date()
      };

      // Categorize console messages
      switch (msg.type()) {
        case 'error':
          consoleErrors.push(logEntry);
          console.error(`[Browser Error] ${msg.text()}`);
          break;
        case 'warning':
          consoleWarnings.push(logEntry);
          console.warn(`[Browser Warning] ${msg.text()}`);
          break;
        default:
          consoleLogs.push(logEntry);
          console.log(`[Browser ${msg.type()}] ${msg.text()}`);
      }
    });

    // Monitor page errors (uncaught exceptions)
    page.on('pageerror', (error) => {
      const errorEntry: ConsoleLog = {
        type: 'page-error',
        text: error.message,
        timestamp: new Date()
      };
      consoleErrors.push(errorEntry);
      console.error(`[Page Error] ${error.message}`);
    });

    // Monitor failed requests
    page.on('requestfailed', (request) => {
      const errorEntry: ConsoleLog = {
        type: 'request-failed',
        text: `Failed request: ${request.url()} - ${request.failure()?.errorText}`,
        location: request.url(),
        timestamp: new Date()
      };
      consoleErrors.push(errorEntry);
      console.error(`[Request Failed] ${request.url()}: ${request.failure()?.errorText}`);
    });
  });

  test.afterEach(async () => {
    // Report console summary
    console.log('\n========== Console Summary ==========');
    console.log(`Total Errors: ${consoleErrors.length}`);
    console.log(`Total Warnings: ${consoleWarnings.length}`);
    console.log(`Total Logs: ${consoleLogs.length}`);
    
    if (consoleErrors.length > 0) {
      console.error('\n❌ Errors found:');
      consoleErrors.forEach((error, index) => {
        console.error(`  ${index + 1}. [${error.timestamp.toISOString()}] ${error.text}`);
        if (error.location) {
          console.error(`     Location: ${error.location}`);
        }
      });
    }
    
    if (consoleWarnings.length > 0) {
      console.warn('\n⚠️ Warnings found:');
      consoleWarnings.forEach((warning, index) => {
        console.warn(`  ${index + 1}. [${warning.timestamp.toISOString()}] ${warning.text}`);
        if (warning.location) {
          console.warn(`     Location: ${warning.location}`);
        }
      });
    }
    console.log('=====================================\n');
  });

  test('Homepage loads without console errors', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    
    // Wait a bit for any async errors
    await page.waitForTimeout(2000);
    
    // Assert no errors
    expect(consoleErrors.length).toBe(0);
    
    // Warn about warnings but don't fail
    if (consoleWarnings.length > 0) {
      console.warn(`Found ${consoleWarnings.length} warnings on homepage`);
    }
  });

  test('Sign-in button click without console errors', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    
    // Wait for initial page to settle
    await page.waitForTimeout(1000);
    
    // Find and click sign-in button
    const signInButton = page.locator('text=/sign in/i').first();
    await expect(signInButton).toBeVisible({ timeout: 10000 });
    
    // Filter out expected RSC abort errors
    const criticalErrors = consoleErrors.filter(error => 
      !error.text.includes('_rsc') && 
      !error.text.includes('ERR_ABORTED')
    );
    
    await signInButton.click();
    await page.waitForLoadState('networkidle');
    
    // Wait for any async operations
    await page.waitForTimeout(2000);
    
    // Check for critical errors only (ignoring RSC aborts which are normal)
    const newCriticalErrors = consoleErrors.filter(error => 
      !error.text.includes('_rsc') && 
      !error.text.includes('ERR_ABORTED')
    ).length - criticalErrors.length;
    
    expect(newCriticalErrors).toBe(0);
  });

  test('OAuth page loads without console errors', async ({ page }) => {
    await page.goto('/api/auth/signin');
    await page.waitForLoadState('networkidle');
    
    // Check if Google button is present
    const googleButton = page.locator('button:has-text("Google")').first();
    
    if (await googleButton.isVisible()) {
      // Monitor console before clicking
      await page.waitForTimeout(1000);
      
      // Check for initial page errors
      const initialErrors = consoleErrors.length;
      
      // Click Google OAuth button
      await googleButton.click();
      
      // Wait for navigation (but don't fail if blocked by Google)
      try {
        await page.waitForURL(/accounts\.google\.com|google\.com|api\/auth/, { timeout: 5000 });
      } catch {
        // OAuth redirect might be blocked in test environment
        console.log('OAuth redirect blocked or timed out (expected in test environment)');
      }
      
      // Check if new errors appeared
      const newErrors = consoleErrors.slice(initialErrors);
      expect(newErrors.length).toBe(0);
    }
  });

  test('Monitor hydration errors during sign-in flow', async ({ page }) => {
    await page.goto('/');
    
    // Track hydration-specific errors
    const hydrationErrors = consoleErrors.filter(error => 
      error.text.toLowerCase().includes('hydration') ||
      error.text.toLowerCase().includes('text content does not match') ||
      error.text.toLowerCase().includes('did not match')
    );
    
    // Initial check
    expect(hydrationErrors.length).toBe(0);
    
    // Navigate through sign-in flow
    const signInButton = page.locator('text=/sign in/i').first();
    if (await signInButton.isVisible()) {
      await signInButton.click();
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(2000);
      
      // Check for hydration errors after navigation
      const postNavHydrationErrors = consoleErrors.filter(error => 
        error.text.toLowerCase().includes('hydration') ||
        error.text.toLowerCase().includes('text content does not match') ||
        error.text.toLowerCase().includes('did not match')
      );
      
      expect(postNavHydrationErrors.length).toBe(0);
    }
  });

  test('Check for CORS and security errors', async ({ page }) => {
    await page.goto('/');
    
    // Navigate to sign-in
    await page.goto('/api/auth/signin');
    await page.waitForLoadState('networkidle');
    
    // Check for CORS errors
    const corsErrors = consoleErrors.filter(error => 
      error.text.toLowerCase().includes('cors') ||
      error.text.toLowerCase().includes('cross-origin') ||
      error.text.toLowerCase().includes('blocked')
    );
    
    expect(corsErrors.length).toBe(0);
    
    // Check for security policy violations
    const securityErrors = consoleErrors.filter(error => 
      error.text.toLowerCase().includes('content security policy') ||
      error.text.toLowerCase().includes('csp') ||
      error.text.toLowerCase().includes('refused to')
    );
    
    expect(securityErrors.length).toBe(0);
  });

  test('Monitor network errors during OAuth flow', async ({ page }) => {
    // Track network errors
    const networkErrors: string[] = [];
    
    page.on('response', response => {
      if (response.status() >= 400) {
        networkErrors.push(`${response.status()} - ${response.url()}`);
        console.error(`[Network Error] ${response.status()} - ${response.url()}`);
      }
    });
    
    // Navigate through OAuth flow
    await page.goto('/api/auth/signin');
    await page.waitForLoadState('networkidle');
    
    // Check providers endpoint
    const providersResponse = await page.request.get('/api/auth/providers');
    expect(providersResponse.status()).toBe(200);
    
    // Verify no 4xx or 5xx errors
    expect(networkErrors.length).toBe(0);
  });

  test('Full sign-in flow with comprehensive monitoring', async ({ page }) => {
    console.log('\n🔍 Starting comprehensive sign-in test with console monitoring...\n');
    
    // Step 1: Homepage
    console.log('Step 1: Loading homepage...');
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    
    const homepageErrors = consoleErrors.length;
    console.log(`  ✓ Homepage loaded (${homepageErrors} errors, ${consoleWarnings.length} warnings)`);
    
    // Step 2: Click sign-in
    console.log('Step 2: Clicking sign-in button...');
    const signInButton = page.locator('text=/sign in/i').first();
    await expect(signInButton).toBeVisible({ timeout: 10000 });
    await signInButton.click();
    await page.waitForLoadState('networkidle');
    
    const postClickErrors = consoleErrors.length - homepageErrors;
    console.log(`  ✓ Sign-in clicked (${postClickErrors} new errors)`);
    
    // Step 3: OAuth page
    console.log('Step 3: Checking OAuth page...');
    const googleButton = page.locator('button:has-text("Google")').first();
    
    if (await googleButton.isVisible()) {
      console.log('  ✓ Google OAuth button found');
      
      // Step 4: Test OAuth click (without completing login)
      console.log('Step 4: Testing OAuth redirect...');
      const beforeOAuthErrors = consoleErrors.length;
      
      await googleButton.click();
      
      try {
        await page.waitForURL(/accounts\.google\.com|google\.com/, { timeout: 5000 });
        console.log('  ✓ OAuth redirect successful');
      } catch {
        console.log('  ⚠️ OAuth redirect blocked (expected in test environment)');
      }
      
      const oauthErrors = consoleErrors.length - beforeOAuthErrors;
      console.log(`  OAuth process completed (${oauthErrors} new errors)`);
    }
    
    // Final assertion
    console.log('\n📊 Final Results:');
    console.log(`  Total Errors: ${consoleErrors.length}`);
    console.log(`  Total Warnings: ${consoleWarnings.length}`);
    
    // We expect no errors
    expect(consoleErrors.length).toBe(0);
  });
});