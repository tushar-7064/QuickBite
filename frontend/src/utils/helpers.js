export const generateId = (prefix = "ID") => {
  return `${prefix}-${Date.now()}-${Math.random()
    .toString(36)
    .substring(2, 8)}`;
};

export const calculateItemTotal = (price, quantity = 1) => {
  return Number(price || 0) * Number(quantity || 1);
};

export const calculateSubtotal = (items = []) => {
  return items.reduce(
    (total, item) =>
      total +
      calculateItemTotal(item.price, item.quantity),
    0
  );
};

export const calculateCartQuantity = (items = []) => {
  return items.reduce(
    (total, item) => total + Number(item.quantity || 0),
    0
  );
};

export const calculateDeliveryFee = (
  subtotal,
  deliveryFee = 40,
  freeDeliveryMinimum = 500
) => {
  if (!subtotal || subtotal >= freeDeliveryMinimum) {
    return 0;
  }

  return deliveryFee;
};

export const calculateTax = (amount, taxRate = 0.05) => {
  return Number(amount || 0) * taxRate;
};

export const calculateOrderTotal = ({
  subtotal = 0,
  deliveryFee = 0,
  tax = 0,
}) => {
  return subtotal + deliveryFee + tax;
};

export const capitalize = (text = "") => {
  if (!text) return "";

  return text.charAt(0).toUpperCase() + text.slice(1);
};

export const capitalizeWords = (text = "") => {
  return text
    .toLowerCase()
    .split(" ")
    .filter(Boolean)
    .map((word) => capitalize(word))
    .join(" ");
};

export const getStatusClass = (status = "") => {
  return status
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-");
};

export const getInitials = (name = "") => {
  return name
    .trim()
    .split(" ")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase())
    .slice(0, 2)
    .join("");
};

export const truncateText = (text = "", maxLength = 50) => {
  if (text.length <= maxLength) {
    return text;
  }

  return `${text.substring(0, maxLength)}...`;
};

export const debounce = (callback, delay = 300) => {
  let timer;

  return (...args) => {
    clearTimeout(timer);

    timer = setTimeout(() => {
      callback(...args);
    }, delay);
  };
};

export const sleep = (milliseconds) => {
  return new Promise((resolve) => {
    setTimeout(resolve, milliseconds);
  });
};

export const isEmpty = (value) => {
  if (value === null || value === undefined) {
    return true;
  }

  if (typeof value === "string") {
    return value.trim() === "";
  }

  if (Array.isArray(value)) {
    return value.length === 0;
  }

  if (typeof value === "object") {
    return Object.keys(value).length === 0;
  }

  return false;
};

export const sortBy = (
  array = [],
  property,
  direction = "asc"
) => {
  return [...array].sort((a, b) => {
    const valueA = a[property];
    const valueB = b[property];

    if (valueA < valueB) {
      return direction === "asc" ? -1 : 1;
    }

    if (valueA > valueB) {
      return direction === "asc" ? 1 : -1;
    }

    return 0;
  });
};