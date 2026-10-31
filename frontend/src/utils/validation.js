export const isValidEmail = (email = "") => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
    email.trim()
  );
};

export const isValidPhone = (phone = "") => {
  return /^[6-9]\d{9}$/.test(phone.trim());
};

export const isValidPincode = (pincode = "") => {
  return /^\d{6}$/.test(pincode.trim());
};

export const isValidPassword = (password = "") => {
  return password.length >= 6;
};

export const isStrongPassword = (password = "") => {
  return (
    password.length >= 8 &&
    /[A-Z]/.test(password) &&
    /[a-z]/.test(password) &&
    /\d/.test(password) &&
    /[@$!%*?&]/.test(password)
  );
};

export const isRequired = (value) => {
  return (
    value !== null &&
    value !== undefined &&
    String(value).trim() !== ""
  );
};

export const validateLogin = (formData) => {
  const errors = {};

  if (!isValidEmail(formData.email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!isValidPassword(formData.password)) {
    errors.password =
      "Password must contain at least 6 characters.";
  }

  return errors;
};

export const validateRegister = (formData) => {
  const errors = {};

  if (!isRequired(formData.name)) {
    errors.name = "Name is required.";
  }

  if (!isValidEmail(formData.email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!isValidPassword(formData.password)) {
    errors.password =
      "Password must contain at least 6 characters.";
  }

  return errors;
};

export const validateCheckout = (formData) => {
  const errors = {};

  if (!isRequired(formData.name)) {
    errors.name = "Full name is required.";
  }

  if (!isValidPhone(formData.phone)) {
    errors.phone = "Please enter a valid 10-digit phone number.";
  }

  if (!isRequired(formData.address)) {
    errors.address = "Address is required.";
  }

  if (!isRequired(formData.city)) {
    errors.city = "City is required.";
  }

  if (!isValidPincode(formData.pincode)) {
    errors.pincode = "Please enter a valid 6-digit pincode.";
  }

  return errors;
};

export const hasErrors = (errors = {}) => {
  return Object.keys(errors).length > 0;
};