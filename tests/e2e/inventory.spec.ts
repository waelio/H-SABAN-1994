import { test, expect } from '@playwright/test'

const SUPERADMIN_EMAIL = 'wahbehw@gmail.com'
const SUPERADMIN_PASSWORD = process.env.SUPERADMIN_PASSWORD || 'change-me'

async function login(page) {
  await page.goto('/login', { waitUntil: 'networkidle' })
  await page.getByLabel('Email').fill(SUPERADMIN_EMAIL)
  await page.getByLabel('Password').fill(SUPERADMIN_PASSWORD)
  await page.getByRole('button', { name: /login/i }).click()
  await expect(page).toHaveURL(/\//)
}

test.describe('inventory permissions', () => {
  test('redirects unauthenticated to login on adjust', async ({ page }) => {
    await page.goto('/tools/inventory')
    const minusBtn = page.getByRole('button', { name: /remove/i }).first()
    await minusBtn.click()
    await expect(page).toHaveURL(/\/login/)
    await expect(page.getByLabel(/email/i)).toBeVisible()
  })

  test('superadmin can adjust inventory and see persisted change', async ({ page }) => {
    await login(page)
    await page.goto('/tools/inventory')

    const badge = page.getByRole('status').first()
    const initial = parseInt(await badge.innerText(), 10)

    const addBtn = page.getByRole('button', { name: /add/i }).first()
    await addBtn.click()

    const after = parseInt(await badge.innerText(), 10)
    expect(after).toBe(initial + 1)

    await page.reload()
    const afterReload = parseInt(await badge.innerText(), 10)
    expect(afterReload).toBe(after)
  })
})
