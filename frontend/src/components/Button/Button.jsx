import { FaSpinner } from "react-icons/fa";

import "./Button.css";

const Button = ({
  children,
  type = "button",
  variant = "primary",
  size = "medium",
  onClick,
  disabled = false,
  loading = false,
  icon = null,
  fullWidth = false,
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`
        custom-button
        button-${variant}
        button-${size}
        ${fullWidth ? "button-full" : ""}
      `}
    >
      {loading ? (
        <>
          <FaSpinner className="button-spinner" />
          Loading...
        </>
      ) : (
        <>
          {icon && (
            <span className="button-icon">
              {icon}
            </span>
          )}

          {children}
        </>
      )}
    </button>
  );
};

export default Button;