# SCRUM-101 Checkout Test Execution Report

## 1. Executive Summary

- **Application:** https://www.saucedemo.com
- **Test account:** `standard_user` (credential supplied in the user story)
- **Planned scenarios:** 12
- **Automated executions:** 36 (12 scenarios across Chromium, Firefox, and WebKit)
- **Final automated results:** 27 passed, 9 failed, 0 blocked
- **Latest rerun:** 2026-12-09 14:24 (+05:30), with the same results
- **Overall status:** **FAIL** — three requirement-based scenarios failed consistently in all three browser projects.

The primary checkout path works across all configured browsers, including mobile-sized layout checks. Exploratory and automated testing identified four product gaps: no cart-level total, special-character customer data is accepted, an empty cart can enter checkout, and overview Cancel returns to Products instead of the cart.

## 2. Manual Test Results

| Area | Result | Observation |
|---|---|---|
| Cart review | Pass with gap | Backpack name, description, quantity 1, unit price, Continue Shopping, and Checkout were present. No cart-level total was displayed. |
| Continue Shopping | Pass | Returned to Products and retained the cart item. |
| Required First Name | Pass | Empty submission showed `Error: First Name is required`. |
| Required Last Name | Pass | Empty Last Name showed `Error: Last Name is required`. |
| Required Postal Code | Pass | Empty postal code showed `Error: Postal Code is required`. |
| Invalid special characters | Fail | `!@#` for First Name and `12-!?` for postal code advanced to Checkout: Overview without validation. |
| Checkout information Cancel | Pass | Returned to the cart. |
| Overview Cancel | Fail | Returned to Products, not the cart as the business rule specifies. |
| Order overview | Pass | Item subtotal was $29.99, tax $2.40, total $32.39; payment and shipping information were shown. |
| Order completion | Pass | Confirmation message and Back Home action appeared; the cart was empty after completion. |
| Empty cart | Fail | Checkout remained available and opened the checkout information page with no items. |
| Authentication | Pass | Direct navigation to checkout while signed out redirected to the login page. |
| Browser Back | Pass | Back from overview returned to checkout information. |
| Mobile layout | Pass | At 375×812, checkout fields, totals, and actions remained visible without apparent overlap or horizontal overflow. |

### Evidence

- Cart: ![Cart review](./evidence/cart-review.png)
- Required-field error: ![Checkout required-field error](./evidence/checkout-empty-required-error.png)
- Desktop overview: ![Checkout overview](./evidence/checkout-overview.png)
- Order confirmation: ![Order confirmation](./evidence/order-confirmation.png)
- Mobile checkout information: ![Mobile checkout information](./evidence/mobile-checkout-information.png)
- Mobile overview: ![Mobile checkout overview](./evidence/mobile-checkout-overview.png)

The browser console also showed SauceDemo telemetry requests returning HTTP 401 and an unload permissions-policy message. These did not block the observed checkout flows. A browser autocomplete diagnostic was informational.

## 3. Automated Test Results

The suite is in `tests/saucedemo-checkout/` and was run against the `chromium`, `firefox`, and `webkit` Playwright projects.

| Scenario | Chromium | Firefox | WebKit |
|---|---:|---:|---:|
| Cart review and navigation | Pass | Pass | Pass |
| Checkout authentication | Pass | Pass | Pass |
| Checkout browser Back | Pass | Pass | Pass |
| Order completion | Pass | Pass | Pass |
| Mobile checkout | Pass | Pass | Pass |
| Order overview totals | Pass | Pass | Pass |
| Require first name | Pass | Pass | Pass |
| Require last name | Pass | Pass | Pass |
| Require postal code | Pass | Pass | Pass |
| Cancel from information and overview | Fail | Fail | Fail |
| Prevent checkout with empty cart | Fail | Fail | Fail |
| Reject invalid checkout information | Fail | Fail | Fail |
| **Total** | **9 pass / 3 fail** | **9 pass / 3 fail** | **9 pass / 3 fail** |

**Latest rerun total:** 27 passed, 9 failed. The three failing scenarios reproduce application behavior that conflicts with the user story/business rules; test assertions were kept requirement-based.

### Healing Activities

The test-healer agent could not start because its requested model was unsupported. The three failure types were confirmed by manual exploration and consistent results in Chromium, Firefox, and WebKit. They are application behavior gaps, not selector or timing issues. No tests were weakened, skipped, or changed to hide the failures.

No automation-only fixes were needed. The 2026-12-09 rerun reproduced the same 27 passes and 9 failures.

The planner agent invocation encountered the same unsupported-model limitation; the plan was created with the configured Playwright planner MCP tools. The cart-review test was generated with the Playwright generator MCP tools, using the observed locators and actions.

## 4. Defects Log

### QA-101-1 — Cart review omits cart-level total

- **Severity:** Medium
- **Description:** The cart displays the item's unit price but no cart-level total calculation, despite AC1.
- **Steps:** Sign in, add Sauce Labs Backpack, open the cart.
- **Expected:** Cart shows a total price calculation.
- **Actual:** Backpack unit price is shown; no cart total is displayed.
- **Evidence:** `evidence/cart-review.png`
- **Environment:** SauceDemo, Chromium / Firefox / WebKit; manual browser exploration.

### QA-101-2 — Special characters are accepted in checkout information

- **Severity:** Medium
- **Description:** Checkout advances with special-character name and postal data, contrary to AC5.
- **Steps:** Add a product; enter First Name `!@#`, Last Name `QA`, Zip/Postal Code `12-!?`; select Continue.
- **Expected:** Validation error and no progression until values are valid.
- **Actual:** Checkout advances to the overview.
- **Evidence:** Automated failure in `reject-invalid-information.spec.js`; manual exploration confirmed the overview.
- **Environment:** SauceDemo, Chromium / Firefox / WebKit.

### QA-101-3 — Empty cart can enter checkout

- **Severity:** Medium
- **Description:** The empty-cart checkout guard in the business rules is not enforced.
- **Steps:** Sign in, open an empty cart, select Checkout.
- **Expected:** Checkout is unavailable or progression is blocked.
- **Actual:** Checkout information opens with no items.
- **Evidence:** Automated failure in `empty-cart.spec.js`.
- **Environment:** SauceDemo, Chromium / Firefox / WebKit.

### QA-101-4 — Overview Cancel returns to Products instead of Cart

- **Severity:** Low
- **Description:** Cancel from the overview does not return the user to the cart as required by the business rules.
- **Steps:** Add an item, proceed to checkout overview, select Cancel.
- **Expected:** Return to cart.
- **Actual:** Return to Products.
- **Evidence:** Automated failure in `cancel-checkout.spec.js`; manual exploration confirmed Products.
- **Environment:** SauceDemo, Chromium / Firefox / WebKit.

## 5. Test Coverage Analysis

| Requirement | Manual coverage | Automated coverage | Result |
|---|---|---|---|
| AC1 — Cart review, item details, total, and actions | Cart item, quantity, unit price, actions, and missing total checked | Cart review/actions covered | Partial; cart-level total is missing |
| AC2 — Checkout fields and required validation | All three required fields checked independently | Three required-field tests across all browser projects | Pass |
| AC3 — Overview, payment/shipping, totals, Cancel/Finish | Overview details and totals checked | Overview assertions and completion flow | Pass for overview details; Cancel destination is a business-rule gap |
| AC4 — Confirmation and Back Home | Confirmation, Back Home, and cart clearing checked | Complete-order test across all projects | Pass |
| AC5 — Invalid-data validation | Special characters and invalid postal value submitted | Requirement-based invalid-information test | Fail; app advances |
| Business rule — Authentication | Direct unauthenticated route checked | Authentication test across all projects | Pass |
| Business rule — Nonempty cart | Empty cart proceeded into checkout | Empty-cart test across all projects | Fail |
| Business rule — Cancel returns to cart | Information and overview cancellation checked | Cancellation test across all projects | Partial; overview Cancel goes to Products |
| Mobile checkout | Checkout information and overview inspected at 375×812 | Mobile viewport test across all projects | Pass for visible controls and totals |

**Coverage gaps:** Automated checks do not assert cart-level total because none is currently displayed; no payment submission occurs beyond SauceDemo's simulated Finish action. The mobile automation verifies control visibility and workflow, while screenshots provide visual evidence.

## 6. Summary and Recommendations

The happy path, required-field handling, authenticated access, order confirmation, and mobile-sized checkout work in all three configured browser engines. The open defects affect cart pricing visibility, invalid-input validation, empty-cart progression, and cancellation navigation.

1. Add and verify a cart-level total as specified by AC1.
2. Reject invalid checkout values or clarify AC5's accepted validation rules.
3. Block checkout progression when the cart is empty.
4. Align overview Cancel navigation with the return-to-cart business rule.
5. Re-run the requirement-based suite after application fixes; do not convert the current failures to skips or success-shaped assertions.
