import apiRequest from "./api";

const getRecommendation = async (message) => {
  return apiRequest("/ai/recommend", {
    method: "POST",
    body: JSON.stringify({
      message,
    }),
  });
};

const getFoodRecommendations = async (preferences) => {
  return apiRequest("/ai/food-recommendations", {
    method: "POST",
    body: JSON.stringify({
      preferences,
    }),
  });
};

const aiService = {
  getRecommendation,
  getFoodRecommendations,
};

export default aiService;