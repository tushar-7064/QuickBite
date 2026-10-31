import { useState } from "react";
import {
  FaRobot,
  FaPaperPlane,
  FaTimes,
  FaUser,
} from "react-icons/fa";

import "./AIChatBot.css";

const AIChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "ai",
      text: "Hi! 👋 I'm your AI Food Assistant. What would you like to eat today?",
    },
  ]);

  const sendMessage = (e) => {
    e.preventDefault();

    const text = message.trim();

    if (!text) {
      return;
    }

    const userMessage = {
      id: Date.now(),
      sender: "user",
      text,
    };

    setMessages((previous) => [
      ...previous,
      userMessage,
    ]);

    setMessage("");

    // Temporary AI response.
    // Later this will call your backend AI API.
    setTimeout(() => {
      const aiMessage = {
        id: Date.now() + 1,
        sender: "ai",
        text: getAIResponse(text),
      };

      setMessages((previous) => [
        ...previous,
        aiMessage,
      ]);
    }, 700);
  };

  const getAIResponse = (text) => {
    const query = text.toLowerCase();

    if (query.includes("pizza")) {
      return "🍕 I recommend a Farmhouse Pizza. It's one of our popular choices!";
    }

    if (query.includes("healthy")) {
      return "🥗 Try a grilled salad, paneer bowl, or a fresh vegetable wrap.";
    }

    if (query.includes("burger")) {
      return "🍔 You might like our Classic Chicken Burger or Veg Cheese Burger.";
    }

    if (
      query.includes("cheap") ||
      query.includes("budget")
    ) {
      return "💰 I can help you find meals under ₹200. Try our budget-friendly section!";
    }

    return "🤖 I'd be happy to help! You can ask me for food recommendations, healthy meals, budget meals, or restaurants.";
  };

  return (
    <>
      {!isOpen && (
        <button
          className="ai-chat-button"
          onClick={() => setIsOpen(true)}
          aria-label="Open AI Assistant"
        >
          <FaRobot />
          <span>AI</span>
        </button>
      )}

      {isOpen && (
        <div className="ai-chatbot">

          <div className="ai-chat-header">

            <div className="ai-chat-title">
              <div className="ai-avatar">
                <FaRobot />
              </div>

              <div>
                <h3>AI Food Assistant</h3>
                <span>● Online</span>
              </div>
            </div>

            <button
              className="ai-close"
              onClick={() => setIsOpen(false)}
            >
              <FaTimes />
            </button>

          </div>

          <div className="ai-chat-messages">

            {messages.map((item) => (
              <div
                key={item.id}
                className={`chat-message ${item.sender}`}
              >
                <div className="message-icon">
                  {item.sender === "ai" ? (
                    <FaRobot />
                  ) : (
                    <FaUser />
                  )}
                </div>

                <div className="message-text">
                  {item.text}
                </div>
              </div>
            ))}

          </div>

          <form
            className="ai-chat-input"
            onSubmit={sendMessage}
          >
            <input
              type="text"
              placeholder="Ask about food..."
              value={message}
              onChange={(e) =>
                setMessage(e.target.value)
              }
            />

            <button type="submit">
              <FaPaperPlane />
            </button>
          </form>

        </div>
      )}
    </>
  );
};

export default AIChatBot;