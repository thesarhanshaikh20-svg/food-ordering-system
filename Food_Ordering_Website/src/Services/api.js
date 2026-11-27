import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api/",
});

export default api;

/* Categories */

export const getCategories = () =>
  api.get("categories/");

export const createCategory = (data) =>
  api.post("categories/", data);

export const updateCategory = (
  id,
  data
) =>
  api.put(
    `categories/${id}/`,
    data
  );

export const deleteCategory = (id) =>
  api.delete(
    `categories/${id}/`
  );

/* Foods */

export const getFoods = () =>
  api.get("foods/");

export const createFood = (data) =>
  api.post("foods/", data);

export const updateFood = (
  id,
  data
) =>
  api.put(
    `foods/${id}/`,
    data
  );

export const deleteFood = (id) =>
  api.delete(
    `foods/${id}/`
  );

/* Orders */

export const getOrders = () =>
  api.get("orders/");

export const createOrder = (data) =>
  api.post("orders/", data);

export const updateOrder = (
  id,
  data
) =>
  api.put(
    `orders/${id}/`,
    data
  );

export const deleteOrder = (id) =>
  api.delete(
    `orders/${id}/`
  );

/* Users */

export const registerUser = (
  data
) =>
  api.post(
    "users/register/",
    data
  );

export const loginUser = (data) =>
  api.post(
    "users/login/",
    data
  );