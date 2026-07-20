import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

const STORAGE_KEY = 'voyai_currency';

interface CurrencyState {
  currency: string;
}

const initialState: CurrencyState = {
  currency: localStorage.getItem(STORAGE_KEY) ?? 'USD',
};

const currencySlice = createSlice({
  name: 'currency',
  initialState,
  reducers: {
    setCurrency(state, action: PayloadAction<string>) {
      state.currency = action.payload;
      localStorage.setItem(STORAGE_KEY, action.payload);
    },
  },
});

export const { setCurrency } = currencySlice.actions;
export default currencySlice.reducer;
