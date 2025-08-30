import axios from "axios";
const BASE_URL = "https://6860d4fa8e74864084441a9e.mockapi.io/api/v1/transactions";

export const fetchTransactions = async () => (await axios.get(BASE_URL)).data;
export const addTransaction = async (data) => (await axios.post(BASE_URL, data)).data;
export const updateTransaction = async (id, data) => (await axios.put(`${BASE_URL}/${id}`, data)).data;
export const deleteTransaction = async (id) => (await axios.delete(`${BASE_URL}/${id}`)).data;