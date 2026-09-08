import api from "./axios";

export const createAccount = (data) => api.post("/account/create", data);
export const getAccounts = () => api.get("/account/get");

export const getBalance = (accountId) => api.get(`/account/balance/${accountId}`);