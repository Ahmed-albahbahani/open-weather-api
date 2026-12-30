import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchWeather = createAsyncThunk("", async () => {
  const response = await axios.get(
    "https://api.openweathermap.org/data/2.5/weather?lat=32.5726&lon=35.8358&appid=2d44b2e65342fe0fcd4b3a080299c29f",
  );

  console.log(response);
  const degree = Math.round(response.data.main.temp - 273.15);
  const min = Math.round(response.data.main.temp_min - 273.15);
  const max = Math.round(response.data.main.temp_max - 273.15);
  const description = response.data.weather[0].description;
  const icon = response.data.weather[0].icon;

  return { degree, min, max, description, icon };
});

const weatherApiSlice = createSlice({
  name: "weatherApi",
  initialState: {
    result: "empty",
    weather: {},
    isLoading: false,
  },
  reducers: {
    changeResult: (state) => {
      console.log("result is ", state.result);
    },
  },
  extraReducers(builder) {
    builder
      .addCase(fetchWeather.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchWeather.fulfilled, (state, actions) => {
        state.weather = actions.payload;
        state.isLoading = false;
      });
  },
});

export const { changeResult } = weatherApiSlice.actions;
export default weatherApiSlice.reducer;
