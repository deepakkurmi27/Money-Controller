import axios from "axios";

const API = axios.create({ baseURL: "http://localhost:8080/api" });

export const login = (data) => API.post("/auth/login", data);
export const register = (data) => API.post("/auth/register", data);
export const addTransaction = (data) => API.post("/transactions", data);
export const getTransactions = () => API.get("/transactions");
export const registerUser = (data) => API.post("/auth/signup", data);
export const loginUser = (data) => API.post("/auth/login", data);
