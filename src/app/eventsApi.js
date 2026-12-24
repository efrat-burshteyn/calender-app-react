const API_KEY = "EfratBurshteyn";
import {createApi, fetchBaseQuery} from "@reduxjs/toolkit/query/react";
export const eventsApi = createApi({
    reducerPath: "eventsApi",
    tagTypes: ["Events"],
    baseQuery: fetchBaseQuery({
  baseUrl: "https://adi-teacher-api.onrender.com",
  prepareHeaders: (headers) => {
    headers.set("x-api-key", API_KEY);
    return headers;
  },
}),
 endpoints: builder1 => ({
        // GET get all
        getEvents: builder1.query({
            query: () => '/events', // המשך כתובת בשרת
            providesTags: [{ type: "Events", id: 'LIST' }] // סימון רשימת האירועים במטמון
        }),
        // POST add
        addEvent: builder1.mutation({
            query: (newE) => ({
                url: '/events',
                method: 'POST',
                body: newE
            }),
            invalidatesTags: [{ type: "Events", id: 'LIST' }] // רענון רשימת המתכונים לאחר

       }),
    })
});
// ייצוא ה-hooks של RTK Query לשימוש ברכיבים
export const {
    useGetEventsQuery,
    useAddEventMutation,
} = eventsApi;
