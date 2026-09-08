import api from "./axios";

export const initializeTransaction = (transactionData) => api.post("/transaction/transaction", transactionData);