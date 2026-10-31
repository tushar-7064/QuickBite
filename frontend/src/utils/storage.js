export const setItem = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error("Storage Set Error:", error);
    return false;
  }
};

export const getItem = (key, defaultValue = null) => {
  try {
    const item = localStorage.getItem(key);

    if (item === null) {
      return defaultValue;
    }

    return JSON.parse(item);
  } catch (error) {
    console.error("Storage Get Error:", error);
    return defaultValue;
  }
};

export const removeItem = (key) => {
  try {
    localStorage.removeItem(key);
    return true;
  } catch (error) {
    console.error("Storage Remove Error:", error);
    return false;
  }
};

export const clearStorage = () => {
  try {
    localStorage.clear();
    return true;
  } catch (error) {
    console.error("Storage Clear Error:", error);
    return false;
  }
};

export const hasItem = (key) => {
  return localStorage.getItem(key) !== null;
};

export const setSessionItem = (key, value) => {
  try {
    sessionStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error("Session Storage Error:", error);
    return false;
  }
};

export const getSessionItem = (
  key,
  defaultValue = null
) => {
  try {
    const item = sessionStorage.getItem(key);

    if (item === null) {
      return defaultValue;
    }

    return JSON.parse(item);
  } catch (error) {
    console.error("Session Storage Error:", error);
    return defaultValue;
  }
};

export const removeSessionItem = (key) => {
  sessionStorage.removeItem(key);
};