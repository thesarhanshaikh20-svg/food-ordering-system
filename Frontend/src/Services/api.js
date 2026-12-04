
import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000/api/",
});

API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Token ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Authentication
export const loginUser = async (data) =>
  (await API.post("users/login/", data)).data;

export const registerUser = async (data) =>
  (await API.post("users/register/", data)).data;

export const logoutUser = async (token) =>
  (await API.post("users/logout/", {}, {
    headers: { Authorization: `Token ${token}` },
  })).data;

// Food APIs
export const getFoods = async () =>
  (await API.get("foods/")).data;

export const createFood = async (data) =>
  (await API.post("foods/", data)).data;

export const updateFood = async (id, data) =>
  (await API.patch(`foods/${id}/`, data)).data;

export const deleteFood = async (id) =>
  (await API.delete(`foods/${id}/`)).data;

// Category APIs
export const getCategories = async () =>
  (await API.get("categories/")).data;

export const createCategory = async (data) =>
  (await API.post("categories/", data)).data;

export const updateCategory = async (id, data) =>
  (await API.patch(`categories/${id}/`, data)).data;

export const deleteCategory = async (id) =>
  (await API.delete(`categories/${id}/`)).data;

// Order APIs
export const createOrder = async (data) =>
  (await API.post("orders/", data)).data;

export const getOrders = async () =>
  (await API.get("orders/")).data;

export const updateOrder = async (id, data) =>
  (await API.patch(`orders/${id}/`, data)).data;

export const deleteOrder = async (id) =>
  (await API.delete(`orders/${id}/`)).data;

// Contact API
export const sendContactMessage = async (data) =>
  (await API.post("contact/", data)).data;

export default API;
