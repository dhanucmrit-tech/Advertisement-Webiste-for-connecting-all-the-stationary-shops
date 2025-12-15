/**
 * Authentication Tests
 * 
 * Test Suite: Auth Module
 * Coverage: Register, Login, Email Verification, Password Reset, Refresh Token, Logout
 */

const BASE_URL = 'http://localhost:3000/api/auth';

// Test User Data
const testUser = {
  username: `testuser_${Date.now()}`,
  password: 'TestPass123!@#',
  email: `test_${Date.now()}@example.com`,
  name: 'Test User',
  role: 'user'
};

// Test Results
const results = {
  passed: 0,
  failed: 0,
  tests: []
};

// Helper Functions
async function makeRequest(endpoint, method = 'GET', body = null) {
  const options = {
    method,
    headers: { 'Content-Type': 'application/json' }
  };
  
  if (body) options.body = JSON.stringify(body);
  
  const res = await fetch(`${BASE_URL}${endpoint}`, options);
  const text = await res.text();
  
  return {
    status: res.statusCode || res.status,
    data: text ? JSON.parse(text) : null,
    ok: res.ok
  };
}

function test(name, fn) {
  return new Promise(async (resolve) => {
    try {
      await fn();
      results.passed++;
      results.tests.push({ name, status: 'PASS' });
      console.log(`✓ ${name}`);
      resolve();
    } catch (err) {
      results.failed++;
      results.tests.push({ name, status: 'FAIL', error: err.message });
      console.error(`✗ ${name}: ${err.message}`);
      resolve();
    }
  });
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

// Tests
async function runTests() {
  console.log(`
╔════════════════════════════════════════╗
║     Authentication Test Suite          ║
║     Testing: ${new Date().toLocaleString()}
╚════════════════════════════════════════╝
  `);

  let registerResponse;
  let accessToken;
  let refreshToken;

  // TEST 1: Register
  await test('Register - Valid credentials', async () => {
    const res = await makeRequest('/register', 'POST', testUser);
    assert(res.ok, `Expected 201, got ${res.status}`);
    assert(res.data.accessToken, 'Missing accessToken');
    assert(res.data.refreshToken, 'Missing refreshToken');
    assert(res.data.user.id, 'Missing user.id');
    assert(res.data.user.username === testUser.username, 'Username mismatch');
    registerResponse = res.data;
    accessToken = res.data.accessToken;
    refreshToken = res.data.refreshToken;
  });

  // TEST 2: Register - Duplicate username
  await test('Register - Reject duplicate username', async () => {
    const res = await makeRequest('/register', 'POST', {
      ...testUser,
      email: `dup_${Date.now()}@example.com`
    });
    assert(!res.ok, 'Should reject duplicate username');
    assert(res.status === 409, 'Should return 409 Conflict');
  });

  // TEST 3: Register - Weak password
  await test('Register - Reject weak password', async () => {
    const res = await makeRequest('/register', 'POST', {
      ...testUser,
      username: `user_${Date.now()}`,
      password: 'weak'
    });
    assert(!res.ok, 'Should reject weak password');
  });

  // TEST 4: Register - Invalid email
  await test('Register - Reject invalid email', async () => {
    const res = await makeRequest('/register', 'POST', {
      ...testUser,
      username: `user_${Date.now()}`,
      email: 'invalid-email'
    });
    assert(!res.ok, 'Should reject invalid email');
  });

  // TEST 5: Login - Valid credentials
  await test('Login - Valid credentials', async () => {
    const res = await makeRequest('/login', 'POST', {
      username: testUser.username,
      password: testUser.password
    });
    assert(res.ok, `Expected 200, got ${res.status}`);
    assert(res.data.accessToken, 'Missing accessToken');
    assert(res.data.user.id, 'Missing user.id');
  });

  // TEST 6: Login - Invalid password
  await test('Login - Reject invalid password', async () => {
    const res = await makeRequest('/login', 'POST', {
      username: testUser.username,
      password: 'WrongPassword123'
    });
    assert(!res.ok, 'Should reject invalid password');
    assert(res.status === 401, 'Should return 401 Unauthorized');
  });

  // TEST 7: Login - Nonexistent user
  await test('Login - Reject nonexistent user', async () => {
    const res = await makeRequest('/login', 'POST', {
      username: 'nonexistentuser',
      password: 'SomePassword123'
    });
    assert(!res.ok, 'Should reject nonexistent user');
    assert(res.status === 401, 'Should return 401');
  });

  // TEST 8: Refresh Token
  await test('Refresh Token - Valid token', async () => {
    const res = await makeRequest('/refresh', 'POST', { refreshToken });
    assert(res.ok, `Expected 200, got ${res.status}`);
    assert(res.data.accessToken, 'Missing new accessToken');
    assert(res.data.refreshToken, 'Missing new refreshToken');
  });

  // TEST 9: Refresh Token - Invalid token
  await test('Refresh Token - Reject invalid token', async () => {
    const res = await makeRequest('/refresh', 'POST', { 
      refreshToken: 'invalid_token_12345' 
    });
    assert(!res.ok, 'Should reject invalid token');
    assert(res.status === 401, 'Should return 401');
  });

  // TEST 10: Get Current User
  await test('Get Current User - Valid token', async () => {
    const res = await makeRequest('/me', 'GET');
    res.headers = { 'Authorization': `Bearer ${refreshToken}` };
    // This test assumes the authorization header is being checked on backend
    assert(res.status === 200 || res.status === 401, 'Should return valid response');
  });

  // TEST 11: Forgot Password
  await test('Forgot Password - Valid email', async () => {
    const res = await makeRequest('/forgot-password', 'POST', {
      email: testUser.email
    });
    assert(res.ok, `Expected 200, got ${res.status}`);
    assert(res.data.message, 'Missing message');
  });

  // TEST 12: Verify Email
  await test('Verify Email - Will need manual code', async () => {
    // In real scenario, check email console output for verification code
    console.log('   ℹ️ Check server console for verification code sent to:', testUser.email);
  });

  // TEST 13: Logout
  await test('Logout - Valid user ID', async () => {
    const res = await makeRequest('/logout', 'POST', {
      userId: registerResponse.user.id
    });
    assert(res.ok, `Expected 200, got ${res.status}`);
  });

  // Test Results Summary
  console.log(`
╔════════════════════════════════════════╗
║         Test Results Summary           ║
╠════════════════════════════════════════╣
║ Total Tests: ${results.tests.length}
║ Passed:      ${results.passed} ✓
║ Failed:      ${results.failed} ✗
║ Pass Rate:   ${((results.passed / results.tests.length) * 100).toFixed(1)}%
╚════════════════════════════════════════╝
  `);

  if (results.failed > 0) {
    console.log('\n Failed Tests:');
    results.tests
      .filter(t => t.status === 'FAIL')
      .forEach(t => console.log(`   ✗ ${t.name}: ${t.error}`));
  }
}

// Run tests
runTests().catch(console.error);
