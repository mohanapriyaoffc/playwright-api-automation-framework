# Playwright API Automation Framework

Author: Mohanapriya Vijayakumar
Role: QA Automation Engineer

## Overview
This project demonstrates **API automation using Playwright**.  
It covers CRUD operations and validates API responses including status codes and response body data.

## Features
- API testing using Playwright request context
- CRUD operation automation
- Response status validation
- Response body validation

## Automated API Scenarios
1. POST request to create resource
2. GET request to fetch resource
3. PUT request to update resource
4. DELETE request to remove resource

## Project Structure
playwright-api-automation-framework
│
├── tests
│   └── apiCRUD.spec.ts
│
├── playwright.config.ts
└── package.json

## Technologies Used
- Playwright
- TypeScript
- REST API Testing

## How to Run Tests

Install dependencies

npm install

Run tests

npx playwright test