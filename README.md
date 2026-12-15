# 🚀 API Test Automation

A test automation project built using **Playwright and JavaScript**, designed to demonstrate automated testing practices, reusable test utilities, and cross-browser test execution.

## 🛠️ Tech Stack

- **Automation Framework:** Playwright
- **Programming Language:** JavaScript
- **Runtime Environment:** Node.js
- **Test Runner:** Playwright Test
- **Reporting:** HTML Reporter
- **Browsers:** Chrome (Chromium), Firefox, Microsoft Edge, and Safari (WebKit)
- **Version Control:** Git & GitHub

## 📌 Project Overview

This repository contains an automated testing framework developed using Playwright.

The framework is configured to support:

- Cross-browser test execution.
- Reusable utilities for maintaining test code.
- Automatic retry of failed tests.
- Configurable test and assertion timeouts.
- Automatic screenshot capture on test failure.
- Video recording for failed test scenarios.
- Trace collection for debugging test failures.
- HTML test execution reports.

## 📂 Project Structure

```text
APITestAutomation/
│
├── .github/
│   └── workflows/          # GitHub Actions workflows
│
├── tests/                  # Automated test cases
│
├── Utils/                  # Reusable helper utilities
│
├── playwright.config.js    # Playwright configuration
│
├── package.json            # Project dependencies
│
├── package-lock.json       # Dependency lock file
│
└── README.md               # Project documentation
```

## ⚙️ Prerequisites

Before running the project, make sure you have installed:

- Node.js (LTS version recommended)
- npm (Node Package Manager)
- Git
- Visual Studio Code or any preferred code editor

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/Elakiya1505/APITestAutomation.git
```

### 2. Navigate to the Project Directory

```bash
cd APITestAutomation
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Install Playwright Browsers

```bash
npx playwright install
```

## ▶️ Running Tests

### Run All Test Cases

```bash
npx playwright test
```

### Run Tests in a Specific Browser

**Chrome / Chromium**
```bash
npx playwright test --project=chrome
```

**Firefox**
```bash
npx playwright test --project=firefox
```

**Microsoft Edge**
```bash
npx playwright test --project=edge
```

**Safari / WebKit**
```bash
npx playwright test --project=safari
```

### Run Tests in Headed Mode

```bash
npx playwright test --headed
```

### Run Tests in Debug Mode

```bash
npx playwright test --debug
```

## 📊 Test Reports

This project uses Playwright's built-in HTML reporter to generate detailed execution reports.

After test execution, view the report using:

```bash
npx playwright show-report
```

The report provides information about:

- Passed and failed test cases.
- Execution duration.
- Failure details.
- Screenshots and videos (where configured).
- Execution traces for debugging.

## 🔍 Playwright Configuration

The `playwright.config.js` file contains the following configurations:

| Configuration | Description |
|---|---|
| Test Directory | `./tests` |
| Retry | 1 retry |
| Test Timeout | 31 seconds |
| Assertion Timeout | 10 seconds |
| Reporter | HTML |
| Browser Projects | Chrome, Firefox, Edge, Safari |
| Screenshot | Only on failure |
| Video | Retain on failure |
| Trace | Retain on failure |

## 🎯 Key Learning Objectives

- Understanding Playwright automation architecture.
- Writing and organizing automated test cases.
- Working with Playwright Test Runner.
- Configuring multiple browsers.
- Implementing reusable test utilities.
- Analyzing test execution reports.
- Debugging failed test cases using screenshots, videos, and traces.
- Managing automation projects using Git and GitHub.

## 👩‍💻 Author

**Elakiya**

GitHub: [@Elakiya1505](https://github.com/Elakiya1505)

---

⭐ If you find this project useful, feel free to explore the repository and share your feedback!

