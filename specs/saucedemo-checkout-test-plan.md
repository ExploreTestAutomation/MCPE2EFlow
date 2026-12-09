# SauceDemo Checkout Test Plan

## Application Overview

Validate the SauceDemo cart and checkout journey against SCRUM-101 AC1-AC5 and business rules using standard_user. Live exploration showed item pricing appears in cart without a cart subtotal, blank submission reports the first missing field, unusual nonempty values are accepted, and overview Cancel returns to Products rather than Cart. Treat the last two as discrepancies to verify/report, not as passing requirements.

## Test Scenarios

### 1. Cart review and navigation

**Seed:** `tests/seed.spec.ts`

#### 1.1. Review cart item details and shopping options

**File:** `tests/saucedemo-checkout/cart-review.spec.ts`

**Steps:**
  1. Sign in as standard_user with the story password.
    - expect: The Products page loads.
  2. Add Sauce Labs Backpack to the cart and open the cart.
    - expect: Cart shows one item, quantity 1, product name, description, and unit price $29.99.
    - expect: Continue Shopping and Checkout actions are available.
    - expect: Record whether a cart-level total is shown; the story requires total price calculation.
  3. Select Continue Shopping.
    - expect: The Products page is displayed and the cart still contains the backpack.

### 2. Checkout information validation

**Seed:** `tests/seed.spec.ts`

#### 2.1. Require first name

**File:** `tests/saucedemo-checkout/required-first-name.spec.ts`

**Steps:**
  1. Sign in, add a product, open the cart, and select Checkout.
    - expect: Checkout: Your Information is displayed with First Name, Last Name, and Zip/Postal Code fields.
  2. Leave First Name blank, fill the other fields, and select Continue.
    - expect: Checkout remains on the information page and reports First Name is required.

#### 2.2. Require last name

**File:** `tests/saucedemo-checkout/required-last-name.spec.ts`

**Steps:**
  1. Navigate to checkout information with an item in the cart.
    - expect: The checkout information form is displayed.
  2. Fill First Name and Zip/Postal Code, leave Last Name blank, and select Continue.
    - expect: Checkout remains on the information page and reports Last Name is required.

#### 2.3. Require postal code

**File:** `tests/saucedemo-checkout/required-postal-code.spec.ts`

**Steps:**
  1. Navigate to checkout information with an item in the cart.
    - expect: The checkout information form is displayed.
  2. Fill First Name and Last Name, leave Zip/Postal Code blank, and select Continue.
    - expect: Checkout remains on the information page and reports Postal Code is required.

#### 2.4. Reject special characters in checkout information

**File:** `tests/saucedemo-checkout/reject-invalid-information.spec.ts`

**Steps:**
  1. Navigate to checkout information with an item in the cart.
    - expect: The checkout information form is displayed.
  2. Enter special characters in First Name and an invalid postal value, provide a nonempty Last Name, and select Continue.
    - expect: Per AC5, an appropriate validation error is shown and checkout does not advance until the values are valid.

#### 2.5. Require an authenticated session for checkout

**File:** `tests/saucedemo-checkout/checkout-authentication.spec.ts`

**Steps:**
  1. Sign out and navigate directly to `https://www.saucedemo.com/checkout-step-one.html`.
    - expect: The user is redirected to the login page and checkout information is not accessible.

#### 2.6. Return to checkout information with browser Back

**File:** `tests/saucedemo-checkout/checkout-browser-back.spec.ts`

**Steps:**
  1. Reach Checkout: Overview using a product and valid customer information.
  2. Use the browser Back action.
    - expect: Checkout: Your Information is displayed again.

### 3. Overview and order completion

**Seed:** `tests/seed.spec.ts`

#### 3.1. Review order overview totals and details

**File:** `tests/saucedemo-checkout/order-overview.spec.ts`

**Steps:**
  1. Add Sauce Labs Backpack, proceed through the cart, and submit valid customer information.
    - expect: Checkout: Overview is displayed with the item summary, payment and shipping information, item subtotal $29.99, tax $2.40, and total $32.39.
    - expect: Cancel and Finish actions are available.

#### 3.2. Cancel checkout at information and overview

**File:** `tests/saucedemo-checkout/cancel-checkout.spec.ts`

**Steps:**
  1. From Checkout: Your Information, select Cancel.
    - expect: Checkout returns to the cart per the business rule.
  2. Proceed again using valid information, then select Cancel on Checkout: Overview.
    - expect: Checkout returns to the cart per the business rule; report any different destination.

#### 3.3. Complete order and return home

**File:** `tests/saucedemo-checkout/complete-order.spec.ts`

**Steps:**
  1. Add Sauce Labs Backpack, submit valid information, and inspect the overview totals.
    - expect: The overview shows the correct order summary, payment/shipping information, and calculated total.
  2. Select Finish.
    - expect: Checkout: Complete is displayed with an order success message and Back Home action.
  3. Select Back Home.
    - expect: The Products page is displayed and the cart is empty.

#### 3.4. Prevent checkout with an empty cart

**File:** `tests/saucedemo-checkout/empty-cart.spec.ts`

**Steps:**
  1. Sign in and open the cart without adding products.
    - expect: The cart is empty and no Checkout action permits progression.

#### 3.5. Use checkout at a mobile viewport

**File:** `tests/saucedemo-checkout/mobile-checkout.spec.ts`

**Steps:**
  1. Set a mobile viewport, sign in, add an item, and proceed through checkout information and overview.
    - expect: Required controls remain visible, usable, and do not overlap or overflow horizontally at mobile size.

### Exploratory observations to verify

- The cart has no cart-level total; it displays the item's unit price. The order overview does display item subtotal, tax, and total.
- The empty cart still displays Checkout and allows navigation to the checkout information form.
- Nonempty special-character name and postal values advance to the overview, contrary to AC5's stated validation requirement.
- Cancel from checkout information returns to the cart; Cancel from the overview returns to Products, contrary to the checkout business rule.
