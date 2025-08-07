import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query";
import { API_BASE_URL } from "./baseUrl";

export const apiSlice = createApi({
    reducerPath: 'api',
    baseQuery: fetchBaseQuery({ baseUrl: API_BASE_URL }),
    tagTypes: [
        
    ],
    endpoints: () => ({}),
});