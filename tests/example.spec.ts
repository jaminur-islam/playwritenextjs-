import { test, expect } from "@playwright/test";

test.describe("Home", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("http://localhost:3000");
  });

  test("Should have a correct title and meta data", async ({ page }) => {
    await expect(page)?.toHaveTitle(/Home Page/);
    await expect(
      page.getByRole("heading", { name: "this is my header" })
    ).toBeVisible();
    await expect(page.getByRole("link", { name: "Form" })).toBeVisible();
  });

  test("Should navigate to form page", async ({ page }) => {
    await page.getByRole("link", { name: "Form" }).click();
    await expect(page).toHaveURL("http://localhost:3000/form");
    await expect(page).toHaveTitle(/Form/);
  });
});

test.describe("Form Page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("http://localhost:3000/form");
  });

  test("Should render form elements correctly", async ({ page }) => {
    // Check page metadata
    await expect(page).toHaveTitle(/Form/);

    // Check navigation elements
    await expect(page.getByRole("link", { name: "Go Back" })).toBeVisible();

    // Check form elements
    await expect(page.getByLabel("Name")).toBeVisible();
    await expect(page.getByPlaceholder("Enter your name")).toBeVisible();
    await expect(page.getByRole("button", { name: "Submit" })).toBeVisible();

    // Check initial state - no submitted text should be visible
    await expect(page.getByTestId("submitted-text")).toBeEmpty();

    // Check input and button have same height (visual consistency)
    const input = page.getByPlaceholder("Enter your name");
    const button = page.getByRole("button", { name: "Submit" });
    const inputBox = await input.boundingBox();
    const buttonBox = await button.boundingBox();
    expect(inputBox?.height).toBe(buttonBox?.height);
  });

  test("Should handle form input changes", async ({ page }) => {
    const nameInput = page.getByPlaceholder("Enter your name");

    // Test typing in input
    await nameInput.fill("John Doe");
    await expect(nameInput).toHaveValue("John Doe");

    // Test clearing input
    await nameInput.clear();
    await expect(nameInput).toHaveValue("");

    // Test typing different values
    await nameInput.fill("Jane Smith");
    await expect(nameInput).toHaveValue("Jane Smith");
  });

  test("Should submit form and display submitted text", async ({ page }) => {
    const nameInput = page.getByPlaceholder("Enter your name");
    const submitButton = page.getByRole("button", { name: "Submit" });

    // Fill and submit form
    await nameInput.fill("John Doe");
    await submitButton.click();

    // Check submitted text is displayed
    await expect(page.getByTestId("submitted-text")).not.toBeEmpty();
    await expect(page.getByTestId("text")).toContainText("John Doe");
    await expect(page.getByText("Submitted Text:")).toBeVisible();

    // Check input is cleared after submission
    await expect(nameInput).toHaveValue("");
  });

  test("Should handle multiple form submissions", async ({ page }) => {
    const nameInput = page.getByPlaceholder("Enter your name");
    const submitButton = page.getByRole("button", { name: "Submit" });

    // First submission
    await nameInput.fill("First Name");
    await submitButton.click();
    await expect(page.getByTestId("text")).toContainText("First Name");

    // Second submission should replace the first
    await nameInput.fill("Second Name");
    await submitButton.click();
    await expect(page.getByTestId("text")).toContainText("Second Name");
    await expect(page.getByTestId("text")).not.toContainText("First Name");
  });

  test("Should handle empty form submission", async ({ page }) => {
    const submitButton = page.getByRole("button", { name: "Submit" });

    // Submit empty form
    await submitButton.click();

    // Should still show submitted text area but with empty content
    await expect(page.getByTestId("submitted-text")).toBeEmpty();
  });

  test("Should handle special characters and long text", async ({ page }) => {
    const nameInput = page.getByPlaceholder("Enter your name");
    const submitButton = page.getByRole("button", { name: "Submit" });

    // Test special characters
    const specialText = "John Doe @#$%^&*()_+-=[]{}|;':\",./<>?";
    await nameInput.fill(specialText);
    await submitButton.click();
    await expect(page.getByTestId("text")).toContainText(specialText);

    // Test long text
    const longText = "A".repeat(100);
    await nameInput.fill(longText);
    await submitButton.click();
    await expect(page.getByTestId("text")).toContainText(longText);
  });

  test("Should navigate back to home page", async ({ page }) => {
    const goBackLink = page.getByRole("link", { name: "Go Back" });

    await goBackLink.click();
    await expect(page).toHaveURL("http://localhost:3000");
    await expect(page).toHaveTitle(/Home Page/);
  });

  test("Should maintain form accessibility", async ({ page }) => {
    // Check form has proper labels
    const nameInput = page.getByLabel("Name");
    await expect(nameInput).toBeVisible();

    // Check form can be navigated with keyboard
    await page.keyboard.press("Tab"); // Should focus on "Go Back" link
    await page.keyboard.press("Tab"); // Should focus on name input
    await expect(nameInput).toBeFocused();

    await page.keyboard.press("Tab"); // Should focus on submit button
    await expect(page.getByRole("button", { name: "Submit" })).toBeFocused();
  });
});

// test('has title', async ({ page }) => {
//   await page.goto('https://playwright.dev/');

//   // Expect a title "to contain" a substring.
//   await expect(page).toHaveTitle(/Playwright/);
// });

// test('get started link', async ({ page }) => {
//   await page.goto('https://playwright.dev/');

//   // Click the get started link.
//   await page.getByRole('link', { name: 'Get started' }).click();

//   // Expects page to have a heading with the name of Installation.
//   await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
// });
