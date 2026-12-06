import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000/api/",
});

// Request interceptor
API.interceptors.request.use(
  (config) => {
    const token = sessionStorage.getItem("token");

    const publicEndpoints = ["users/login/", "users/register/", "contact/"];

    const isPublicEndpoint = publicEndpoints.some((endpoint) =>
      config.url?.includes(endpoint),
    );

    if (isPublicEndpoint) {
      delete config.headers.Authorization;
    } else if (token) {
      config.headers.Authorization = `Token ${token}`;
    } else {
      delete config.headers.Authorization;
    }

    return config;
  },
  (error) => Promise.reject(error),
);

// Response interceptor
API.interceptors.response.use(
  (response) => response,
  (error) => {
    const token = sessionStorage.getItem("token");

    if (error.response?.status === 401 && token) {
      sessionStorage.removeItem("token");
      sessionStorage.removeItem("user");

      window.dispatchEvent(new Event("userUpdated"));

      // Invalid/revoked session: do not treat it as account deletion.
      window.dispatchEvent(new Event("sessionExpired"));
    }

    return Promise.reject(error);
  },
);

// Authentication APIs
export const loginUser = async (data) =>
  (await API.post("users/login/", data)).data;

export const registerUser = async (data) =>
  (await API.post("users/register/", data)).data;

export const logoutUser = async (token) =>
  (
    await API.post(
      "users/logout/",
      {},
      {
        headers: { Authorization: `Token ${token}` },
      },
    )
  ).data;

// Admin APIs
export const getAdminUserCount = async () =>
  (await API.get("users/admin/count/")).data;

export const getAdminCustomers = async () =>
  (await API.get("users/admin/customers/")).data;

export const updateCustomerRole = async (id, role) =>
  (
    await API.patch(`users/admin/customers/${id}/role/`, {
      role,
    })
  ).data;

// Food APIs
export const getFoods = async () => (await API.get("foods/")).data;

export const createFood = async (data) => (await API.post("foods/", data)).data;

export const updateFood = async (id, data) =>
  (await API.patch(`foods/${id}/`, data)).data;

export const deleteFood = async (id) => (await API.delete(`foods/${id}/`)).data;

// Category APIs
export const getCategories = async () => (await API.get("categories/")).data;

export const createCategory = async (data) =>
  (await API.post("categories/", data)).data;

export const updateCategory = async (id, data) =>
  (await API.patch(`categories/${id}/`, data)).data;

export const deleteCategory = async (id) =>
  (await API.delete(`categories/${id}/`)).data;

// Order APIs
export const createOrder = async (data) =>
  (await API.post("orders/", data)).data;

export const getOrders = async () => (await API.get("orders/")).data;

export const updateOrder = async (id, data) =>
  (await API.patch(`orders/${id}/`, data)).data;

// Archive and restore APIs
export const getArchivedOrders = async () =>
  (await API.get("orders/archived/")).data;

export const archiveOrder = async (id) =>
  (await API.post(`orders/${id}/archive/`)).data;

export const restoreOrder = async (id) =>
  (await API.post(`orders/${id}/restore/`)).data;

// Existing DELETE API retained for compatibility.
// Backend now archives orders instead of permanently deleting them.
export const deleteOrder = async (id) =>
  (await API.delete(`orders/${id}/`)).data;

// Contact API
export const sendContactMessage = async (data) =>
  (await API.post("contact/", data)).data;

export default API;
