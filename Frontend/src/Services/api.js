
import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000/api/",
  headers: {
    "Content-Type": "application/json",
  },
});

// Login
export const loginUser = async (userData) => {
  const response = await API.post("users/login/", userData);
  return response.data;
};

// Registration
export const registerUser = async (userData) => {
  const response = await API.post("users/register/", userData);
  return response.data;
};

// Logout
export const logoutUser = async (token) => {
  const response = await API.post(
    "users/logout/",
    {},
    {
      headers: {
        Authorization: `Token ${token}`,
      },
    }
  );
  return response.data;
};

// Create Order
export const createOrder = async (orderData) => {
  const response = await API.post("orders/", orderData);
  return response.data;
};

// Get Orders
export const getOrders = async (token) => {
  const response = await API.get("orders/", {
    headers: {
      Authorization: `Token ${token}`,
    },
  });
  return response.data;
};

// Update Order
export const updateOrder = async (orderId, orderData) => {
  const response = await API.patch(
    `orders/${orderId}/`,
    orderData
  );
  return response.data;
};

// Delete Order
export const deleteOrder = async (orderId) => {
  const response = await API.delete(`orders/${orderId}/`);
  return response.data;
};

// Submit Contact Message
export const sendContactMessage = async (contactData) => {
  const response = await API.post("contact/", contactData);
  return response.data;
};

export default API;
