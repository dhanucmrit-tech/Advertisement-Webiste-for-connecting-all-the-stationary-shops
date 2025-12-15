// Simple smoke test for the BADSHA project backend
(async () => {
  try {
    const base = process.env.BASE || 'http://localhost:3000';
    const uname = 'testuser_' + Date.now();
    const password = 'Pass123!';

    console.log('Registering as', uname);
    let resp = await fetch(base + '/api/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: uname, password, name: 'Smoke Tester', email: uname + '@example.com', role: 'customer' })
    });
    console.log('Register status', resp.status);
    const regBody = await resp.json().catch(() => ({}));
    console.log('Register body', regBody);

    console.log('Logging in');
    resp = await fetch(base + '/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: uname, password })
    });
    console.log('Login status', resp.status);
    const loginBody = await resp.json().catch(() => ({}));
    console.log('Login body', loginBody);

    const token = loginBody.token || regBody.token;
    if (!token) {
      console.error('No token received; aborting order test');
      process.exit(1);
    }

    console.log('Creating order using token');
    resp = await fetch(base + '/api/order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token },
      body: JSON.stringify({ items: [{ id: 1, name: 'Pencil', price: 20, quantity: 2 }], total: 40 })
    });
    console.log('Order status', resp.status);
    const orderBody = await resp.json().catch(() => ({}));
    console.log('Order body', orderBody);

    console.log('Smoke test completed');
    process.exit(0);
  } catch (e) {
    console.error('Smoke test failed', e);
    process.exit(2);
  }
})();
