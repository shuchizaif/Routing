# Create Route CU QA Plan

## Application Overview

Validate the Create Route (CU) flow for date visibility, default Standard selection, Quick filter behavior, and required quick-order details.

## Test Scenarios

### 1. Create Route (CU)

**Seed:** `tests/seed.spec.ts`

#### 1.1. Quick orders display with required details

**File:** `tests/CreateRouteNoCluster.spec.ts`

**Steps:**
  1. Open the application URL and sign in with the provided credentials
    - expect: The login page loads and the user lands on the dashboard or reachable application area.
  2. Select the Create Route (CU) item from the left navigation panel
    - expect: The Create Route (CU) page loads and the current delivery date is shown.
  3. Confirm the displayed date matches the expected DATE value
    - expect: The visible date is present on the page and matches the chosen delivery date.
  4. Check that the Standard radio option is selected by default
    - expect: The Standard filter is checked and Quick is not selected.
  5. Click the Quick radio option
    - expect: The page refreshes to show quick-type orders only.
  6. Verify the order cards or rows display the required data points
    - expect: Each visible quick order includes Order ID, Outlet Name, Order Priority, Product Weight, and Delivery Slot.
