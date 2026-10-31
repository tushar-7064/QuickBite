import apiRequest from "./api";

const getFoods = async () => {
  return apiRequest("/foods");
};

const getFoodById = async (id) => {
  return apiRequest(`/foods/${id}`);
};

const addFood = async (foodData) => {
  return apiRequest("/foods", {
    method: "POST",
    body: JSON.stringify(foodData),
  });
};

const updateFood = async (id, foodData) => {
  return apiRequest(`/foods/${id}`, {
    method: "PUT",
    body: JSON.stringify(foodData),
  });
};

const deleteFood = async (id) => {
  return apiRequest(`/foods/${id}`, {
    method: "DELETE",
  });
};

const foodService = {
  getFoods,
  getFoodById,
  addFood,
  updateFood,
  deleteFood,
};

export default foodService;