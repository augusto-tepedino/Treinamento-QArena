# 🗺️ QArena Test Automation Strategy Roadmap

A priority-focused, risk-based automation roadmap for **QArena** (`http://localhost:5173`), designed to guide step-by-step hands-on implementation and architecture evolution.

---

## 📂 1. Directory & Architectural Structure

Organize the `tests/` directory to separate isolated component tests from end-to-end user journeys:

```
tests/
├── components/           # Reusable UI component models (e.g., headerComponent.ts)
├── pages/                # Page Object Models (e.g., homePage.ts, loginPage.ts)
├── specs/                # Isolated UI component & element specs (e.g., headerComponent.spec.ts)
└── e2e/                  # End-to-end user journey specs (e.g., checkoutHappyPath.spec.ts)
```

---

## 🎯 2. Phased Implementation Roadmap

### ✅ **Phase 1: Foundational E2E Happy Path & Diverse Locators** — [COMPLETED]

- **Status:** ✅ **Completed** (`tests/e2e/checkoutHappyPath.spec.ts` fully implemented)
- **Primary Objective:** ✅ Validate the core business value journey (Can a user buy a product from start to finish?) while establishing locator fundamentals.
- **Accomplished Scenarios:**
  1. **Login:** Navigate to `/login` and authenticate with `usuario.sucesso@qazero.com` / `Qa@123456`.
  2. **Product Discovery:** Navigate to `/app/loja`, locate product using `.filter({ hasText: 'Caneca Bug Hunter' })`, and add to cart.
  3. **Toast & Badge Assertion:** Assert toast notification and sidebar cart badge increment to `'1'`.
  4. **Cart Management:** View `/app/carrinho`, verify product listing, unit price, quantity badge, and proceed to checkout.
  5. **Checkout & Summary:** Verify checkout summary section (`Resumo do pedido`), product price, and total value.
  6. **Confirmation & Credits:** Finalize purchase, click order confirmation heading, and verify QA credit balance updated to `'960.1'`.
- **Practiced Locators:**
  - `getByLabel`, `getByPlaceholder`, `getByRole`, locator filters (`locator('div.glass...').filter(...)`), DOM parent traversal (`locator('..')`), `getByTestId`.

---

### ⏳ **Phase 2: Authentication, Session & Access Control Deep Dives**

- **Status:** ⏳ **Next Up** (Starting with **2.1 Login**)
- **Primary Objective:** Test identity management, validation rules, error handling, and session security.

#### 🔐 **2.1: Login Scenarios** (Starting Point)

- [x] **Valid Login (Happy Path):** Login with `usuario.sucesso@qazero.com` / `Qa@123456` ➔ Assert URL redirect to `/app` and user session in sidebar.
- [x] **Invalid Email Format:** Input `invalidemail` ➔ Assert validation message `"Informe um e-mail em um formato válido"`.
- [x] **Invalid Credentials:** Input non-existent user (`usuario.invalido@qazero.com`) ➔ Assert general error message (`login-msg-erro-geral`).
- [x] **Blocked User:** Login with `usuario.bloqueado@qazero.com` ➔ Assert blocked account error message.
- [x] **Suspended User:** Login with `usuario.suspenso@qazero.com` ➔ Assert suspended account error message.
- [x] **No Permission User:** Login with `usuario.sempermissao@qazero.com` ➔ Verify login succeeds but access permissions are restricted.

#### 📝 **2.2: Cadastro (Registration Scenarios)**

- [x] **Successful Registration:** Fill form with valid name, generated CPF, email, and password ➔ Assert account creation & login.
- [x] **CPF Validation:** Test valid vs. invalid CPF digits.
- [x] **Required Fields & Password Rules:** Test empty fields, weak passwords, and email mask validation.
- [x] **Duplicate User Handling:** Attempt registration with an already registered email.

#### 🔄 **2.3: Session, Persistence & Access Control**

- [x] **Protected Routes:** Direct navigation to `/perfil`, `/pedidos`, or `/app` without login ➔ Assert redirect to `/login`.
- [x] **Session Persistence:** Refresh browser on `/app` while logged in ➔ Assert user remains logged in (`localStorage` state retained).
- [x] **Logout Flow:** Click logout ➔ Assert redirection to home/login and clearing of session state.
- [x] **Playwright `storageState` Setup:** Configure `auth.setup.ts` to save auth state for downstream automated tests.

---

### ⏳ **Phase 3: E-Commerce Feature Deep Dives & Architectural Refactoring**

- **Status:** ⏳ **Pending**
- **Primary Objective:** Expand module regression coverage and transition from raw spec locators / POM to **Feature Actions / App Actions**.

#### 🛒 **3.1: Store (`Loja`)**

- [x] **Search Bar Filtering:** Input search query ➔ Assert product cards match search filter.
- [x] **Category Tab Filtering:** Click category tabs ➔ Assert filtered product grid updates correctly.
- [x] **Empty Search State:** Input non-existent product name ➔ Assert empty search state message.

#### 🛒 **3.2: Cart (`Carrinho`)**

- [x] **Quantity Increments/Decrements:** Increase and decrease item quantities ➔ Assert updated unit & total prices.
- [x] **Item Removal:** Click remove item ➔ Assert item removed from cart list and total recalculated.
- [x] **Cart Badge Count:** Add items from store ➔ Assert header/sidebar cart badge count updates dynamically.

#### 👤 **3.3: Profile (`Perfil`)**

- [x] **User Info Update (Happy Path):** Update name, email, and phone ➔ Assert success toast `"Dados atualizados com sucesso"` and persistence upon page reload.
- [x] **Invalid Email Format:** Enter invalid email format (e.g. `usuario@invalido`) ➔ Assert validation error message `"Informe um e-mail em um formato válido"`.
- [x] **Successful Password Change:** Fill current password, new password (>= 6 chars), and matching confirmation ➔ Assert success toast `"Senha alterada com sucesso"` and input field reset.
- [x] **Password Minimum Length Validation:** Enter new password with fewer than 6 characters ➔ Assert error message `"A nova senha deve ter pelo menos 6 caracteres"`.
- [x] **Password Mismatch Validation:** Enter mismatching confirmation password ➔ Assert error message `"A confirmação não é igual à nova senha"`.

#### 📦 **3.4: Orders (`Meus Pedidos`)**

- [x] **Empty Orders State:** Access `/app/pedidos` with a user account with no past purchases ➔ Assert empty orders placeholder message and link to store.
- [x] **Order History Listing:** Complete checkout flow ➔ Assert new order appears in order history list with correct order ID, date, status, and total price.
- [x] **Order Status Badge Verification:** Assert status badge rendering (e.g., `"Concluído"`, `"Em processamento"`, or `"Cancelado"`).
- [x] **Multiple Orders Sorting & Ordering:** Create multiple purchases ➔ Assert orders are listed chronologically with the most recent order displayed first.

#### 🎟️ **3.5: Checkout & Coupons (`Cupom e Checkout`)**

- [x] **Coupon Calculation & Removal:** Validate high-risk pricing logic — apply `QA10` (10% discount), remove coupon (restores subtotal), and reject invalid/expired codes.
- [x] **Checkout Financial Guardrails:** Block purchase when QA credit balance is insufficient and prevent duplicate orders on rapid double-submit.
- [x] **Discounted Order Total Persistence:** Complete checkout with an active coupon ➔ Assert the discounted total paid carries over to `/app/pedidos`.

#### 🛠️ **3.6: Tech Debt & Test Fixes**

- [ ] **Order History Multi-Item Assertion Fix:** Update `validateOrderHistory()` in `historyActions.ts` to loop through all items in `itemList` instead of only `itemList[0]`.
- [ ] **Retire Legacy `HomePage` POM:** Replace the remaining `HomePage` usages in `login.spec.ts` / `cadastro.spec.ts` via `app.navigation` and remove unused `tests/pages/` & `tests/components/` _(deferring low-ROI cosmetic locator refactors)_.

---

### ⏳ **Phase 4: QArena Specific — Bug Verification & Exploratory Automation**

- **Status:** ⏳ **Pending**
- **Primary Objective:** Target QArena's **33 deliberate bugs** planted across the 7 application labs.
- **Key Focus Areas:**
  - **Bug Verification Tests:** Write targeted negative assertions for identified bugs (e.g., input mask glitches, price calculation edge cases).
  - **Visual Smoke Tests:** Component rendering checks across different viewports (desktop, mobile).
  - **Accessibility (A11y):** Basic keyboard navigation and screen reader attributes.

---

## 🤝 3. Pair Programming Learning Approach

- **Student-Driven Coding:** The user writes all code directly in their IDE to build muscle memory and deep technical understanding.
- **Coach Role:** AI provides task breakdowns, locator hints, architectural context, and code reviews.
