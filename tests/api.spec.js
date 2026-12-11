const { test, expect } = require('@playwright/test');

test('api validation', async ({ request }) => {
  const response = await request.get('https://reqres.in/api/users?page=2');
  expect(response.status()).toBe(200);

  const responseBody = await response.json();
  expect(responseBody.page).toBe(2);
  expect(responseBody.data).toHaveLength(6);
});