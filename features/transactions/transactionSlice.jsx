import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchTransactions, addTransaction, updateTransaction, deleteTransaction } from "./transactionAPI";

export const getTransactions = createAsyncThunk("transactions/getAll", fetchTransactions);
export const createTransaction = createAsyncThunk("transactions/create", addTransaction);
export const editTransaction = createAsyncThunk("transactions/edit", async ({ id, data }) => updateTransaction(id, data));
export const removeTransaction = createAsyncThunk("transactions/delete", deleteTransaction);

const transactionSlice = createSlice({
  name: "transactions",
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  extraReducers: (builder) => {
    builder
      .addCase(getTransactions.pending, (state) => { state.loading = true; })
      .addCase(getTransactions.fulfilled, (state, { payload }) => { state.loading = false; state.items = payload; })
      .addCase(getTransactions.rejected, (state, { error }) => { state.loading = false; state.error = error.message; })
      .addCase(createTransaction.fulfilled, (state, { payload }) => { state.items.push(payload); })
      .addCase(editTransaction.fulfilled, (state, { payload }) => {
        const idx = state.items.findIndex((tx) => tx.id === payload.id);
        if (idx !== -1) state.items[idx] = payload;
      })
      .addCase(removeTransaction.fulfilled, (state, { meta }) => {
        state.items = state.items.filter((tx) => tx.id !== meta.arg);
      });
  }
});

export default transactionSlice.reducer;