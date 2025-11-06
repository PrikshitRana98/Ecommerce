import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type Language = 'en' | 'ar';

interface AppState {
  isLoading: boolean;
  message: string;
  language: Language;
}

const initialState: AppState = {
  isLoading: false,
  message: 'App Main Screen',
  language: 'en',
};

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setMessage: (state, action: PayloadAction<string>) => {
      state.message = action.payload;
    },
    setLanguage: (state, action: PayloadAction<Language>) => {
      state.language = action.payload;
    },
  },
});

export const { setLoading, setMessage, setLanguage } = appSlice.actions;
export default appSlice.reducer;

