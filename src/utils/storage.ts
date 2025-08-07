/**
 * **从 localStorage 获取指定字段的值
 * @param {string} fieldName 需要获取的本地存储数据的字段名
 * @returns {any}
 */
export const getStoragedData = (fieldName: string): any => {
  const data = localStorage.getItem(fieldName);
  return data ? JSON.parse(data) : undefined;
};

/**
 * **设置 localStorage 中指定字段的值
 * @param {string} fieldName 需要设置的本地存储数据的字段名
 * @param {any} fieldValue 需要设置的本地存储数据的字段值
 */
export const setStoragedData = (fieldName: string, fieldValue: any) => {
  localStorage.setItem(fieldName, JSON.stringify(fieldValue));
};

/**
 * **从 localStorage 中删除一个字段**
 * @param {string} fieldName 需要删除的本地存储数据的字段名
 */
export const removeStoragedData = (fieldName: string) => {
  localStorage.removeItem(fieldName);
};

/**
 * 清除所有的 localStorage
 */
export const clearStorageData = () => {
  clearStorageData();
};

/**
 * **设置 sessionStorage 中指定字段的值
 * @param {string} fieldName 需要设置的本地存储数据的字段名
 * @param {any} fieldValue 需要设置的本地存储数据的字段值
 */
export const setSessionData = (fieldName: string, fieldValue: any) => {
  sessionStorage.setItem(fieldName, JSON.stringify(fieldValue));
};

/**
 * **从 sessionStorage 中获取指定字段的值
 * @param {string} fieldName 需要获取的本地存储数据的字段名
 * @returns {any}
 */
export const getSessionData = (fieldName: string): any => {
  const data = sessionStorage.getItem(fieldName);
  return data ? JSON.parse(data) : undefined;
};

/**
 * **从 sessionStorage 中删除一个字段**
 * @param {string} fieldName 需要删除的本地存储数据的字段名
 */
export const removeSessionData = (fieldName: string) => {
  sessionStorage.removeItem(fieldName);
};

/**
 * 清除所有的 sessionStorage
 */
export const clearSessionData = () => {
  clearSessionData();
};
