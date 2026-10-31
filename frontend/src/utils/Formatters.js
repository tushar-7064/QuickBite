export const formatCurrency = (amount = 0) => {
  return `₹${Number(amount || 0).toLocaleString("en-IN")}`;
};

export const formatCurrencyWithDecimals = (
  amount = 0
) => {
  return `₹${Number(amount || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
};

export const formatDate = (date) => {
  if (!date) return "";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

export const formatDateTime = (date) => {
  if (!date) return "";

  return new Date(date).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

export const formatTime = (date) => {
  if (!date) return "";

  return new Date(date).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });
};

export const formatPhone = (phone = "") => {
  const value = phone.toString();

  if (value.length !== 10) {
    return value;
  }

  return `${value.substring(0, 5)} ${value.substring(5)}`;
};

export const formatOrderId = (id) => {
  if (!id) return "";

  const value = id.toString();

  return value.startsWith("#")
    ? value
    : `#${value}`;
};

export const formatRating = (rating = 0) => {
  return Number(rating).toFixed(1);
};

export const formatQuantity = (quantity = 0) => {
  return `${quantity} ${Number(quantity) === 1 ? "item" : "items"
    }`;
};

export const formatDeliveryTime = (minutes) => {
  if (!minutes) return "";

  return `${minutes} min`;
};