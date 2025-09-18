import { test, expect } from '@playwright/test';

test.describe('Homepage', () => {
  test('should load homepage successfully', async ({ page }) => {
    await page.goto('/');
    
    // Check if the main heading is visible
    await expect(page.getByRole('heading', { name: /Find the Perfect Vendors for Your Event/i })).toBeVisible();
    
    // Check if cities are displayed
    await expect(page.getByText('Mumbai')).toBeVisible();
    await expect(page.getByText('Delhi')).toBeVisible();
    await expect(page.getByText('Bangalore')).toBeVisible();
    
    // Check if services are displayed
    await expect(page.getByText('Wedding Venues')).toBeVisible();
    await expect(page.getByText('Corporate Events')).toBeVisible();
  });

  test('should navigate to city page', async ({ page }) => {
    await page.goto('/');
    
    // Click on Mumbai city
    await page.getByRole('link', { name: /Mumbai/i }).click();
    
    // Should be on city page
    await expect(page.getByRole('heading', { name: /Event Vendors in Mumbai/i })).toBeVisible();
  });

  test('should have working search form', async ({ page }) => {
    await page.goto('/');
    
    // Check if search form elements are present
    await expect(page.getByRole('combobox', { name: /Select City/i })).toBeVisible();
    await expect(page.getByRole('combobox', { name: /Select Service/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /Search Vendors/i })).toBeVisible();
  });
});
