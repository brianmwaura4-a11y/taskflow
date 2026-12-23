import api from "./api";
import { setToken, removeToken } from "../utils/token";

export async function registerUser(userData) {
    const response = await api.post("/auth/register", userData);
    return response.data;
}

export async function loginUser(credentials) {
    const response = await api.post("/auth/login", credentials);
    setToken(response.data.access_token);
    return response.data;
}

export async function getCurrentUser() {
    const response = await api.get("/auth/me");
    return response.data;
}

export function logoutUser() {
    removeToken();
}
