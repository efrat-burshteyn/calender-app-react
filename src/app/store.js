import { configureStore } from "@reduxjs/toolkit";
import { eventsApi } from "../events/eventsApi";

export const store = configureStore({
    reducer: {
        [eventsApi.reducerPath]: eventsApi.reducer,
    },
    // cache מוסיף
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(eventsApi.middleware),
});