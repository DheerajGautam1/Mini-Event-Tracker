import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./Slice/authSlice.js";
import eventReducer from "./Slice/eventSlice.js";

const store = configureStore({
    reducer: {
        auth: authReducer,
        event: eventReducer,
    }
});

export default store;