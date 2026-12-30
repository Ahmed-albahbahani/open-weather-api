import { configureStore } from "@reduxjs/toolkit";
import weatherApiSlice from "./weatherApiSlice";

export default configureStore({
  reducer: { weather: weatherApiSlice },
});
