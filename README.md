# OrangeHRM Employee Lifecycle Automation

Playwright JavaScript tests for the employee CRUD workflow in the assessment PDF.

## Workflow

The lifecycle test creates an employee, reads the Employee ID from the form, searches for that employee, updates the last name, verifies the saved value, deletes the employee, then searches the same ID and verifies that OrangeHRM shows **No Records Found**. If OrangeHRM reports a duplicate Employee ID, the create action retries with the next numeric ID.

The login test starts logged out. A separate setup test logs in once and saves the authenticated browser state for the employee test.

## Prerequisites

- Node.js LTS and npm
- Playwright Chromium
- Access to the OrangeHRM demo site

## Setup

Install dependencies and Chromium:

```powershell
npm install
npx playwright install chromium
```

Create `.env` from the example and set the demo credentials:

```powershell
Copy-Item .env.example .env
```

Required values:

```dotenv
BASE_URL=https://opensource-demo.orangehrmlive.com/
ADMIN_USERNAME=Admin
ADMIN_PASSWORD=admin123
```

`.env` and the saved login state are ignored by Git.

## Run

```powershell
npm test
```

Playwright runs headless and writes an HTML report to `playwright-report/`.

## Project structure

```text
pages/                 Login and employee page objects
fixtures/pageFixtures.js
tests/setup/           One-time authenticated setup
tests/auth/            Logged-out login test
tests/employee/        Employee lifecycle test
test-data/             Unique employee test data
utils/logger.js        Business action logging
playwright.config.js   Browser projects and shared test settings
```

The authentication state path is defined once in `fixtures/pageFixtures.js`. The setup project writes that state; the Chromium project uses it. The login test overrides it with an empty state.
