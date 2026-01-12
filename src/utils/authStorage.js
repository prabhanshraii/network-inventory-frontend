export const saveAuth = (auth) => {
  localStorage.setItem("token", auth.token);
  localStorage.setItem("role", auth.role);
  localStorage.setItem("username", auth.username);
  localStorage.setItem("userId", auth.userId);
};

export const getRole = () => localStorage.getItem("role");

export const isAuthenticated = () => {
  return Boolean(localStorage.getItem("token"));
};

export const logout = () => {
  localStorage.clear();
};