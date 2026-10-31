import { createContext, useContext, useState } from "react";

const AIContext = createContext();

export const AIProvider = ({ children }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "ai",
      text: "Hello! 👋 Tell me what kind of food you're looking for.",
    },
  ]);

  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = (text) => {
    if (!text.trim()) return;

    const userMessage = {
      id: Date.now(),
      sender: "user",
      text: text.trim(),
    };

    setMessages((previousMessages) => [
      ...previousMessages,
      userMessage,
    ]);

    setIsLoading(true);

    setTimeout(() => {
      const aiMessage = {
        id: Date.now() + 1,
        sender: "ai",
        text: getAIResponse(text),
      };

      setMessages((previousMessages) => [
        ...previousMessages,
        aiMessage,
      ]);

      setIsLoading(false);
    }, 600);
  };

  const getAIResponse = (text) => {
    const message = text.toLowerCase();

    if (
      message.includes("burger") ||
      message.includes("burger")
    ) {
      return "🍔 I recommend our Special Chicken Burger. It's one of our popular choices!";
    }

    if (
      message.includes("pizza") ||
      message.includes("cheese")
    ) {
      return "🍕 You should try our Farmhouse Pizza. It's delicious and perfect for pizza lovers!";
    }

    if (
      message.includes("spicy") ||
      message.includes("spice")
    ) {
      return "🌶️ If you love spicy food, I recommend trying our spicy Indian meals!";
    }

    if (
      message.includes("healthy") ||
      message.includes("diet")
    ) {
      return "🥗 For a healthier option, try a fresh salad, grilled chicken, or a vegetable meal.";
    }

    if (
      message.includes("sweet") ||
      message.includes("dessert")
    ) {
      return "🍰 For something sweet, try our delicious desserts after your meal!";
    }

    if (
      message.includes("veg") ||
      message.includes("vegetarian")
    ) {
      return "🥦 I recommend our Veg Pizza, Paneer dishes, or fresh vegetable meals.";
    }

    if (
      message.includes("non veg") ||
      message.includes("chicken")
    ) {
      return "🍗 Chicken Burger, grilled chicken, and chicken biryani are great choices!";
    }

    if (
      message.includes("cheap") ||
      message.includes("budget")
    ) {
      return "💰 For a budget-friendly meal, try our burgers or smaller meal combos.";
    }

    return "🤖 Based on your request, I recommend exploring our popular meals. Tell me what type of food you like, such as pizza, burger, spicy, healthy, veg, or non-veg!";
  };

  const clearChat = () => {
    setMessages([
      {
        id: Date.now(),
        sender: "ai",
        text: "Hello! 👋 Tell me what kind of food you're looking for.",
      },
    ]);
  };

  return (
    <AIContext.Provider
      value={{
        messages,
        isLoading,
        sendMessage,
        clearChat,
      }}
    >
      {children}
    </AIContext.Provider>
  );
};

export const useAI = () => {
  const context = useContext(AIContext);

  if (!context) {
    throw new Error(
      "useAI must be used inside AIProvider"
    );
  }

  return context;
};

export default AIContext;