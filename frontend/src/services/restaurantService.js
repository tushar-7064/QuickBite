import apiRequest from "./api";

const getRestaurants = async () => {
  return apiRequest("/restaurants");
};

const getRestaurantById = async (id) => {
  return apiRequest(`/restaurants/${id}`);
};

const addRestaurant = async (restaurantData) => {
  return apiRequest("/restaurants", {
    method: "POST",
    body: JSON.stringify(restaurantData),
  });
};

const updateRestaurant = async (
  id,
  restaurantData
) => {
  return apiRequest(`/restaurants/${id}`, {
    method: "PUT",
    body: JSON.stringify(restaurantData),
  });
};

const deleteRestaurant = async (id) => {
  return apiRequest(`/restaurants/${id}`, {
    method: "DELETE",
  });
};

const restaurantService = {
  getRestaurants,
  getRestaurantById,
  addRestaurant,
  updateRestaurant,
  deleteRestaurant,
};

export default restaurantService;