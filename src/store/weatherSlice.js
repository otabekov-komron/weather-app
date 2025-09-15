import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchWeather } from "../api/weatherApi";

export const getWeather = createAsyncThunk(
  "weather/getWeather",
  async (city) => {
    const data = await fetchWeather(city);
    return data;
  }
);

const weatherSlice = createSlice({
  name: "weather",
  initialState: {
    data: null,
    status: "idle",
    error: null,
    region: "Tashkent",
  },
  reducers: {
    setRegion(state, action) {
      state.region = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getWeather.pending, (state) => {
        state.status = "loading";
      })
      .addCase(getWeather.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.data = action.payload;
      })
      .addCase(getWeather.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export const { setRegion } = weatherSlice.actions;

export default weatherSlice.reducer;
