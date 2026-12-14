# CURA Healthcare – Playwright Test Automation Framework

End-to-end UI test automation for the [CURA Healthcare Service](https://katalon-demo-cura.herokuapp.com/) demo application, built with **Playwright** and **JavaScript** using the **Page Object Model**.

Built by **Abhimanyu Pradeep** as the Entri Academy software testing capstone project.

---

## Tech stack

| Tool | Purpose |
|---|---|
| Playwright Test | Test runner, browser automation, assertions |
| JavaScript (Node.js) | Language and runtime |
| dotenv | Loads the base URL from `.env` |
| Allure | Detailed HTML test report |
| Git / GitHub | Version control |

---

## Project structure

```
cura-playwright-capstone/
├── pages/                  # Page Object classes
│   ├── HomePage.js
│   ├── LoginPage.js
│   ├── AppointmentPage.js
│   ├── ConfirmationPage.js
│   ├── HistoryPage.js
│   └── SideMenu.js
├── tests/                  # Test specs
│   ├── home.spec.js
│   ├── login.spec.js
│   ├── appointment.spec.js
│   ├── history.spec.js
│   └── navigation.spec.js
├── fixtures/
│   └── fixtures.js         # Custom fixtures: page objects, test data, logged-in page, failure screenshots
├── utils/
│   ├── loginHelper.js      # Reusable login
│   ├── screenshotHelper.js # Saves a screenshot to screenshots/ when a test fails
│   └── testDataReader.js   # Reads test data from JSON
├── test-data/
│   └── testData.json       # All test data
├── docs/images/            # Report screenshots used in this README
├── .env.example            # Template for environment settings
├── playwright.config.js
└── package.json
```

---

## Framework design

- **Page Object Model** – each page has its own class holding its locators and actions. Tests contain no raw selectors.
- **Externalised configuration** – the base URL is read from `.env` via dotenv into Playwright's `baseURL`.
- **Externalised test data** – credentials, invalid login cases, expected messages, booking details, facilities and programs live in `test-data/testData.json`.
- **Data-driven tests** – invalid logins, facilities and programs are looped from JSON, so a new scenario only needs a new JSON entry.
- **Custom fixtures** – `fixtures/fixtures.js` extends Playwright's `test` to provide page objects, test data and a ready logged-in page to every test.
- **Utilities** – reusable login, screenshot and test-data helpers in `utils/`.
- **Screenshot on failure** – an automatic fixture saves a full-page screenshot of every failed test into `screenshots/` and attaches it to the report.
- **Allure reporting** – every test includes status, screenshot, video and Playwright trace.

---

## Test coverage – 17 test cases

| Area | Tests | What is verified |
|---|---|---|
| Home | 2 | Title and heading; Make Appointment redirects a logged-out user to login |
| Login | 4 | Valid login reaches the appointment page; invalid password, invalid username and empty fields show the error message |
| Make Appointment | 9 | Full booking verified field by field on the confirmation page; each facility (3); each healthcare program (3); readmission unchecked; booking blocked without a visit date |
| History | 1 | A booked appointment appears with matching details |
| Navigation | 1 | Logout ends the session |

---

## Setup

**Prerequisites:** Node.js 18+, and Java (needed to generate the Allure report).

```bash
git clone <your-repository-url>
cd cura-playwright-capstone
npm install
npx playwright install
```

Create a `.env` file by copying `.env.example`:

```
BASE_URL=https://katalon-demo-cura.herokuapp.com
```

---

## Running the tests

| Command | What it does |
|---|---|
| `npm test` | Run all tests (headless) |
| `npm run test:headed` | Run all tests with the browser visible, one at a time |
| `npx playwright test tests/login.spec.js` | Run a single test file |
| `npx playwright show-report` | Open Playwright's HTML report |

---

## Allure report

```bash
npm test
npm run allure:generate
npm run allure:open
```

**All tests passing:**

![Allure overview – all passed](docs/images/allure-overview-all-passed.png)

**A failed test with screenshot, video and trace attached** (a test was failed on purpose to demonstrate failure reporting):

![Allure overview with a failure](docs/images/allure-overview.png)

![Allure failed test details](docs/images/allure-failed-test.png)

**Screenshot saved automatically to `screenshots/` on failure:**

![Failure screenshot example](docs/images/failure-screenshot-example.png)

---

## Notes and observations

- The visit-date field uses a date-picker widget that ignores values set with `fill()`. The date is typed key by key with `pressSequentially()` so the widget registers it.
- All invalid login attempts show the same generic error message, which avoids revealing whether the username or the password was wrong.
- The login form has no front-end validation for empty fields; validation happens on the server.