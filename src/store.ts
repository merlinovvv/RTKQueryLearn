import {configureStore} from '@reduxjs/toolkit'
import {setupListeners} from '@reduxjs/toolkit/query'
import {jsonPlaceholderApi} from "./services/jsonPlaceholderApi.ts";

export const store = configureStore({
    reducer: {
        [jsonPlaceholderApi.reducerPath]: jsonPlaceholderApi.reducer,
    },
    middleware: (gDM) =>
        gDM().concat(jsonPlaceholderApi.middleware),
})

setupListeners(store.dispatch)