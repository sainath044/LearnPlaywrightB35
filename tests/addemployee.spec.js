import { test, expect } from '@playwright/test';

test(' verify user can create add employee',async ({ page }) =>{
    
      await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
      await page.locator("input[name='username']").fill('admin')
    })