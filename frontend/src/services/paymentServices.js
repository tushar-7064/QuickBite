// src/services/paymentServices.js

const paymentServices = {
  createPayment: async (paymentData) => {
    try {
      // Replace this with your real payment API call
      const response = await fetch("/api/payments/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(paymentData),
      });

      if (!response.ok) {
        throw new Error("Payment creation failed");
      }

      return await response.json();
    } catch (error) {
      console.error("Payment Error:", error);
      throw error;
    }
  },

  verifyPayment: async (paymentData) => {
    try {
      // Replace this with your real payment verification API
      const response = await fetch("/api/payments/verify", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(paymentData),
      });

      if (!response.ok) {
        throw new Error("Payment verification failed");
      }

      return await response.json();
    } catch (error) {
      console.error("Payment Verification Error:", error);
      throw error;
    }
  },

  getPaymentStatus: async (paymentId) => {
    try {
      const response = await fetch(
        `/api/payments/${paymentId}/status`
      );

      if (!response.ok) {
        throw new Error("Unable to get payment status");
      }

      return await response.json();
    } catch (error) {
      console.error("Payment Status Error:", error);
      throw error;
    }
  },

  refundPayment: async (paymentId, amount) => {
    try {
      const response = await fetch(
        `/api/payments/${paymentId}/refund`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            amount,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Refund failed");
      }

      return await response.json();
    } catch (error) {
      console.error("Refund Error:", error);
      throw error;
    }
  },
};

export default paymentServices;