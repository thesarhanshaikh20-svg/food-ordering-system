
import axios from "axios";

// Django Backend API
const API = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// ==============================
// AUTHENTICATION
// ==============================

export const registerUser = (data) => {
  return API.post("/register/", data);
};

export const loginUser = (data) => {
  return API.post("/login/", data);
};

// ==============================
// CATEGORY MANAGEMENT
// ==============================

export const getCategories = () => {
  return API.get("/categories/");
};

export const createCategory = (data) => {
  return API.post("/categories/", data);
};

export const updateCategory = (id, data) => {
  return API.put(`/categories/${id}/`, data);
};

export const deleteCategory = (id) => {
  return API.delete(`/categories/${id}/`);
};

// ==============================
// FOOD MANAGEMENT
// ==============================

export const getFoods = () => {
  return API.get("/foods/");
};

export const createFood = (data) => {
  return API.post("/foods/", data);
};

export const updateFood = (id, data) => {
  return API.put(`/foods/${id}/`, data);
};

export const deleteFood = (id) => {
  return API.delete(`/foods/${id}/`);
};

// ==============================
// ORDER MANAGEMENT
// ==============================

export const getOrders = () => {
  return API.get("/orders/");
};

export const createOrder = (data) => {
  return API.post("/orders/", data);
};

export const updateOrder = (id, data) => {
  return API.put(`/orders/${id}/`, data);
};

export const deleteOrder = (id) => {
  return API.delete(`/orders/${id}/`);
};

export default API;
