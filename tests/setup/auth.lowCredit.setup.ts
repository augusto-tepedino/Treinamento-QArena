import { test as setup, expect } from '../support/fixtures'
import { USERS, STORAGE_STATE } from '../support/data/users'

setup('authenticate as low credit user', async ({ app, page }) => {
  await app.login.goto()
  await app.login.login(USERS.lowCreditUser)
  await expect(page).toHaveURL('/app')
  await expect(app.login.elements.validatedValidLogin).toContainText('Olá, Usuário')

  await page.context().storageState({ path: STORAGE_STATE.lowCreditUser })
})

