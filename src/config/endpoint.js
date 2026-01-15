module.exports = {
  health: () => `/health`,
  users: () => `/users`,
  userById: (id) => `/users/${id}`,
};