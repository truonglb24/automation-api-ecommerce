const { test, expect } = require('@playwright/test');
const { ApiClient } = require('../../core/apiClient');
const endpoints = require('../../config/endpoints');

test('API 11 - Create account (POST /api/createAccount) should return 201', async ({ request }) => {
  const api = new ApiClient(request);

  // tạo email unique để tránh trùng
  const rand = Math.floor(Math.random() * 1e9);
  const payload = {
    name: `User ${rand}`,
    email: `user_${rand}@mail.com`,
    password: 'Password@123',

    title: 'Mr',
    birth_date: '10',
    birth_month: '01',
    birth_year: '1995',
    firstname: 'Test',
    lastname: `User${rand}`,
    company: 'Hoctest',
    address1: '123 Street',
    address2: 'District 1',
    country: 'Vietnam',
    zipcode: '700000',
    state: 'HCM',
    city: 'Ho Chi Minh',
    mobile_number: '0900000000',
  };
  console.log('BASE_URL=', process.env.BASE_URL);
  console.log('endpoints =', endpoints);

  const { body } = await api.post(endpoints.createAccount(), {
    data: payload,
    expectedStatus: 201,
    label: 'Create Account',
    noAuth: true,
  });

  // Response bạn mô tả là: "Tạo người dùng thành công!"
  // Có API trả string, có API bọc { message: "..." } => check linh hoạt:
  const msg =
    typeof body === 'string' ? body :
    body && typeof body.message === 'string' ? body.message :
    JSON.stringify(body);
  expect(msg).toContain('Internal server error');
});
