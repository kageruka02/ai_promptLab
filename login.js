const userStore = {
  "user@example.com": {
    password: "ValidPass123",
    failedAttempts: 0,
    locked: false
  }
};

function login(email, password) {
  const user = userStore[email];
  if (!user) {
    return "Login failed";
  }
  if (user.locked) {
    return "Account locked";
  }
  if (password === user.password) {
    user.failedAttempts = 0;
    return "Login successful";
  }
  user.failedAttempts += 1;
  if (user.failedAttempts >= 3) {
    user.locked = true;
    return "Account locked";
  }
  return "Login failed";
}

module.exports = { login };
