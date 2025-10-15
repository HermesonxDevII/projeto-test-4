const ID_TOKEN_KEY = "id_token" as string;
const USER_INFO = "userInfo" as string;

/**
 * @description get token form localStorage
 */
export const getToken = (): string | null => {
  return window.localStorage.getItem(ID_TOKEN_KEY);
};

/**
 * @description save token into localStorage
 * @param token: string
 */
export const saveToken = (token: string): void => {
  window.localStorage.setItem(ID_TOKEN_KEY, token);
};

/**
 * @description remove token form localStorage
 */
export const destroyToken = (): void => {
  window.localStorage.removeItem(ID_TOKEN_KEY);
};

/**
 * @description get user form localStorage
 */
export const getUserInfo = () => {
  return JSON.parse(window.localStorage.getItem(USER_INFO) || "{}");
};

/**
 * @description save userInfo into localStorage
 * @param token: string
 */
export const saveUserInfo = (user): void => {
  window.localStorage.setItem(USER_INFO, user);
};

/**
 * @description remove userInfo form localStorage
 */
export const destroyUserInfo = (): void => {
  window.localStorage.removeItem(USER_INFO);
};

export default { getToken, saveToken, destroyToken, getUserInfo, saveUserInfo, destroyUserInfo };
