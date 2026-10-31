import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const OrderSuccess = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Seamlessly redirect to the full orders list so the user sees all orders
    navigate("/orders", { replace: true });
  }, [navigate]);

  return (
    <div
      style={{
        width: "100%",
        minHeight: "70vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "80px 20px",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      <div
        style={{
          width: "42px",
          height: "42px",
          borderRadius: "50%",
          border: "4px solid #ffe0d4",
          borderTopColor: "#ff6b35",
          animation: "spin 0.8s linear infinite",
          marginBottom: "16px",
        }}
      />
      <h2 style={{ fontSize: "20px", color: "#1e293b", margin: "0 0 8px" }}>
        Loading your orders...
      </h2>
      <p style={{ color: "#64748b", margin: 0, fontSize: "14px" }}>
        Taking you to your complete order history.
      </p>
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default OrderSuccess;