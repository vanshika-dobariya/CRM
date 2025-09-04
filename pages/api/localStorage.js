export const removeTokens = () => {
  localStorage.removeItem("user");
  localStorage.removeItem("accessToken");
  localStorage.removeItem("refreshToken");
  localStorage.removeItem("token");
};

export const saveItem = (key, value) => {
  localStorage.setItem(key, value);
};

export const getItem = (key) => {
  return localStorage.getItem(key);
};

export const clearAllItems = () => {
  localStorage.clear();
};

export const getAccessToken = () => localStorage.getItem("access_Token");

export const getRefreshToken = () => localStorage.getItem("refreshToken");

