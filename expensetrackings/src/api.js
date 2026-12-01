import axios from "axios";

// 1. Point to Backend URL (matches server.js routes)
const API = axios.create({ baseURL: "http://localhost:5000/api/v1" });

// 2. Attach Token to every request
API.interceptors.request.use((req) => {
  if (localStorage.getItem("user")) {
    const user = JSON.parse(localStorage.getItem("user"));
    req.headers.Authorization = `Bearer ${user.token}`;
  }
  return req;
});

export const apiRequest = async (url, method, data) => {
  try {
    const response = await API({
      method: method,
      url: url,
      data: data,
    });
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : error;
  }
};