import { test, expect } from '../support/fixtures'
import { STORAGE_STATE } from '../support/data/users'

test.use({ storageState: STORAGE_STATE.validUser })

test.describe('Checkout Flow', () => {
  const product = {
    name: 'Caneca Bug Hunter',
    price: 39.90,
    priceUX: 'R$ 39,90',
    slug: 'caneca-bug-hunter',
  }

  test.beforeEach(async ({ page }) => {
    await page.goto('/app')
  })

  test('Perform checkout happy path', async ({ app, page }) => {
    // Navigate to Store
    await app.sidebar.goToLoja()
    await expect(page).toHaveURL('/app/loja')
    await expect(app.checkout.elements.shopHeading).toBeVisible()
    await expect(page.getByText(product.name)).toBeVisible()

    // Add product to cart
    await app.loja.AdicionarProdutoCarrinho({ name: product.name, amount: 1 })

    // Verify Toast and Cart Badge count
    await expect(app.checkout.getToast(product.name)).toBeVisible()
    await app.sidebar.validateCartBadgeCount(1)

    // Navigate to Cart
    await app.sidebar.goToCarrinho()
    await expect(page).toHaveURL('/app/carrinho')

    // Verify Cart Item details
    await expect(app.checkout.elements.cartItems.locator('p', { hasText: product.name })).toBeVisible()
    await expect(app.checkout.elements.cartItems.getByText(product.priceUX, { exact: true })).toBeVisible()
    await expect(app.checkout.getCartItemQuantity(product.slug)).toHaveText('1')


    // Proceed to Checkout
    await app.carrinho.elements.checkoutButton.click()
    await expect(page).toHaveURL('/app/checkout')
    await expect(app.checkout.elements.checkoutHeading).toBeVisible()
    await expect(app.checkout.elements.summarySection).toBeVisible()

    // Verify Summary details
    await expect(app.checkout.elements.summarySection.getByText(product.name)).toBeVisible()
    await expect(app.checkout.elements.summarySection.getByText(product.priceUX)).toBeVisible()
    await expect(app.checkout.elements.totalValue).toContainText(product.priceUX)

    // Finalize Purchase
    await app.checkout.finalizePurchase()

    // Confirm Order Completed & Credits updated
    await expect(app.checkout.elements.orderCompletedHeader).toBeVisible()
    await expect(app.sidebar.elements.userCreditsBadge).toHaveText('960.1')
  })

  test('Perform checkout happy path with coupon', async ({ app, page }) => {
    // Navigate to Store
    await app.sidebar.goToLoja()
    await expect(page).toHaveURL('/app/loja')
    await expect(app.checkout.elements.shopHeading).toBeVisible()
    await expect(page.getByText(product.name)).toBeVisible()

    // Add product to cart
    await app.loja.AdicionarProdutoCarrinho({ name: product.name, amount: 2 })

    // Verify Toast and Cart Badge count
    await app.sidebar.validateCartBadgeCount(2)

    // Navigate to Cart
    await app.sidebar.goToCarrinho()
    await expect(page).toHaveURL('/app/carrinho')

    // Verify Cart Item details
    await expect(app.checkout.elements.cartItems.locator('p', { hasText: product.name })).toBeVisible()
    await expect(app.checkout.elements.cartItems.getByText((product.price * 2).toString().replace('.', ','), { exact: true })).toBeVisible()
    await expect(app.checkout.getCartItemQuantity(product.slug)).toHaveText('2')

    // Proceed to Checkout
    await app.carrinho.elements.checkoutButton.click()
    await expect(page).toHaveURL('/app/checkout')
    await app.checkout.elements.couponInput.fill('QA10')
    await app.checkout.elements.aplicarCupomButton.click()
    await expect(app.checkout.elements.appliedCoupon).toBeVisible()
    await expect(app.checkout.elements.checkoutHeading).toBeVisible()
    await expect(app.checkout.elements.summarySection).toBeVisible()

    // Verify Summary details
    await expect(app.checkout.elements.summarySection.getByText(product.name)).toBeVisible()
    await expect(app.checkout.elements.summarySection.getByText(product.priceUX)).toBeVisible()
    await expect(app.checkout.elements.totalValue).toContainText(product.priceUX)

    // Finalize Purchase
    await app.checkout.finalizePurchase()

    // Confirm Order Completed & Credits updated
    await expect(app.checkout.elements.orderCompletedHeader).toBeVisible()
    await expect(app.sidebar.elements.userCreditsBadge).toHaveText('960.1')
  })
})

test.describe('Coupons', () => {
  const product = {
    name: 'Caneca Bug Hunter',
    price: 39.90,
    priceUX: 'R$ 39,90',
    slug: 'caneca-bug-hunter',
  }

  test.beforeEach(async ({ app, page }) => {
    await app.loja.goto()
    await app.loja.AdicionarProdutoCarrinho({ name: product.name, amount: 1 })
    await page.goto('/app/checkout')
  })

  test('Apply QA10 coupon', async ({ app }) => {
    test.fail(true, 'EXPECTED BUG: test fails as the QA10 is NOT applied correctly, as it gives 5% discount instead of 10 (Training bug)')
    const expectedDiscount = Number((product.price * 0.1).toFixed(2))
    const expectedFinalPrice = product.price - expectedDiscount

    await app.checkout.elements.couponInput.fill('QA10')
    await app.checkout.elements.aplicarCupomButton.click()

    await expect(app.checkout.elements.appliedCoupon).toBeVisible()
    await expect(app.checkout.elements.valorDesconto).toContainText(expectedDiscount.toFixed(2).replace('.', ','))
    await expect(app.checkout.elements.valorTotal).toContainText(expectedFinalPrice.toFixed(2).replace('.', ','))
  })

  test('Apply BEMVINDO15 coupon', async ({ app }) => {
    const expectedDiscount = Number((product.price * 0.15).toFixed(2))
    const expectedFinalPrice = product.price - expectedDiscount

    await app.checkout.elements.couponInput.fill('BEMVINDO15')
    await app.checkout.elements.aplicarCupomButton.click()

    await expect(app.checkout.elements.appliedCoupon).toBeVisible()
    await expect(app.checkout.elements.valorDesconto).toContainText(expectedDiscount.toFixed(2).replace('.', ','))
    await expect(app.checkout.elements.valorTotal).toContainText(expectedFinalPrice.toFixed(2).replace('.', ','))

    await app.history.goto()
  })

  test('Apply PROMOEXPIRADA coupon', async ({ app, page }) => {
    test.fail(true, 'EXPECTED BUG: test fails as the PROMOEXPIRADA is expired and should be showing a "Cupom Expirado" message (Training bug)')

    await app.checkout.elements.couponInput.fill('PROMOEXPIRADA')
    await app.checkout.elements.aplicarCupomButton.click()

    await expect(page.getByText('CUPOM EXPIRADO')).toBeVisible()
  })

  test('Apply INEXISTENT coupon', async ({ app, page }) => {
    test.fail(true, 'EXPECTED BUG: test fails as no message about an INEXISTENT coupon not existing')

    await app.checkout.elements.couponInput.fill('INEXISTENT')
    await app.checkout.elements.aplicarCupomButton.click()

    await expect(page.getByText('CUPOM INEXISTENTE')).toBeVisible()
  })

  test('Apply and remove coupon', async ({ app, page }) => {
    test.fail(true, "EXPECTED BUG: test fails as the removal of a coupon doesn't clean the discount (Training bug)")

    await app.checkout.elements.couponInput.fill('BEMVINDO15')
    await app.checkout.elements.aplicarCupomButton.click()
    await app.checkout.elements.removerCupomButton.click()

    await expect(page.getByTestId('checkout-cupom-aplicado')).toBeHidden()
    await expect(app.checkout.elements.valorDesconto).toHaveText('-R$ 0,00')
    await expect(app.checkout.elements.valorTotal).toHaveText(product.priceUX)
  })

})

test.describe('Credits & Financial Guardrails', () => {
  const product = {
    name: 'Caneca Bug Hunter',
    price: 39.90,
    amount: 2,
  }

  test.beforeEach(async ({ app }) => {
    await app.loja.goto()
    await app.loja.AdicionarProdutoCarrinho({ name: product.name, amount: product.amount })
    await app.checkout.goto()
  })

  test.describe('Insufficient QA Credits', () => {
    test.use({ storageState: STORAGE_STATE.lowCreditUser })

    test('Block purchase when QA credits are insufficient', async ({ app }) => {
      test.fail(true, 'EXPECTED BUG (CHK-06): Purchase completes even with insufficient QA credits, leaving negative balance (Training bug)')

      await expect(app.checkout.elements.availableCredits).toHaveText('10')
      await app.checkout.finalizePurchase()

      await expect(app.checkout.elements.orderSuccessContainer).toBeHidden()
      const currentCredits = Number((await app.sidebar.elements.userCreditsBadge.textContent())?.trim())
      expect(currentCredits).toBeGreaterThanOrEqual(0)
    })
  })

  test('Deduct discounted total from QA credits and persist after reload', async ({ app, page }) => {
    const initialCredits = 1000
    const discountedTotal = Number((product.price * product.amount * 0.85).toFixed(2))
    const expectedCredits = (initialCredits - discountedTotal).toFixed(2)

    await expect(app.checkout.elements.availableCredits).toHaveText(String(initialCredits))
    await app.checkout.applyCoupon('BEMVINDO15')
    await expect(app.checkout.elements.checkoutTotal).toHaveText(`R$ ${discountedTotal.toFixed(2).replace('.', ',')}`)

    await app.checkout.finalizePurchase()
    await expect(app.checkout.elements.orderCompletedHeader).toBeVisible()
    await expect(app.sidebar.elements.userCreditsBadge).toHaveText(expectedCredits)

    await page.reload()
    await expect(app.sidebar.elements.userCreditsBadge).toHaveText(expectedCredits)
  })

  test('Prevent double-debit and duplicate orders on rapid double-click', async ({ app }) => {
    await app.checkout.elements.finalizeBtn.dblclick()
    await expect(app.checkout.elements.orderSuccessContainer).toBeVisible()
    await expect(app.sidebar.elements.userCreditsBadge).toHaveText('920.2')

    await app.history.goto()
    const orders = await app.history.getAllOrderStatus()
    expect(orders).toHaveLength(1)
  })
})



