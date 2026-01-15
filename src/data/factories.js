function userFactory(overrides = {}) {
  const rand = Math.floor(Math.random() * 1e9);
  return {
    name: `user_${rand}`,
    email: `user_${rand}@mail.com`,
    ...overrides,
  };
}

module.exports = { userFactory };
