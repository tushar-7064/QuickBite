import { useState } from "react";
import {
  FaRobot,
  FaPaperPlane,
  FaUser,
} from "react-icons/fa";

import "./AIAssistant.css";

const AIAssistant = () => {
  const [input, setInput] = useState("");

  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "ai",
      text: "Hello! 👋 Tell me what kind of food you're looking for.",
    },
  ]);

  const sendMessage = (e) => {
    e.preventDefault();

    if (!input.trim()) return;

    const userText = input.trim();

    setMessages((previous) => [
      ...previous,
      {
        id: Date.now(),
        sender: "user",
        text: userText,
      },
    ]);

    setInput("");

    setTimeout(() => {
      setMessages((previous) => [
        ...previous,
        {
          id: Date.now() + 1,
          sender: "ai",
          text:
            "🤖 Based on your request, I recommend trying our popular meals. Soon I'll connect to the real AI API for personalized recommendations!",
        },
      ]);
    }, 600);
  };

  return (
    <div className="ai-assistant-page">
      <div className="ai-assistant-container">

        <div className="ai-assistant-header">
          <div className="ai-large-icon">
            <FaRobot />
          </div>

          <h1>AI Food Assistant</h1>

          <p>
            Get personalized food recommendations
            powered by AI.
          </p>
        </div>

        <div className="ai-assistant-chat">

          <div className="ai-assistant-messages">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`assistant-message ${message.sender}`}
              >
                <div className="assistant-message-icon">
                  {message.sender === "ai" ? (
                    <FaRobot />
                  ) : (
                    <FaUser />
                  )}
                </div>

                <div className="assistant-message-text">
                  {message.text}
                </div>
              </div>
            ))}
          </div>

          <form
            className="assistant-input"
            onSubmit={sendMessage}
          >
            <input
              value={input}
              onChange={(e) =>
                setInput(e.target.value)
              }
              placeholder="Ask AI about food..."
            />

            <button type="submit">
              <FaPaperPlane />
            </button>
          </form>

        </div>
      </div>
    </div>
  );
};

export default AIAssistant;