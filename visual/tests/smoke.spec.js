import {test,expect} from '@playwright/test';
test('visual libraries load',async({page})=>{await page.goto('/visual-test.html');await expect(page.locator('#results')).toHaveAttribute('data-done','true',{timeout:60000});await expect(page.locator('#results')).not.toContainText('FAIL');});
