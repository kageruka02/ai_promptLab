const { login } = require('../login');

describe('Login function', () => {
  test('TC001 - Valid login with correct email and password', () => {
    const result = login('user@example.com', 'ValidPass123');
    expect(result).toBe('Login successful');
  });

  test('TC002 - Invalid login with wrong password', () => {
    const result = login('user@example.com', 'WrongPass');
    expect(result).toBe('Login failed');
  });

  test('TC003 - Account lock after 3 failed attempts', () => {
    // Reset by creating a fresh login module instance via require cache clear.
    jest.resetModules();
    const { login: freshLogin } = require('../login');

    freshLogin('user@example.com', 'WrongPass');
    freshLogin('user@example.com', 'WrongPass');
    const thirdAttempt = freshLogin('user@example.com', 'WrongPass');

    expect(thirdAttempt).toBe('Account locked');
  });
});
