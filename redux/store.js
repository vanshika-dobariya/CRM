import { configureStore } from '@reduxjs/toolkit'
import { signUpReducer } from "./slice/signupslice";
import { createWrapper } from "next-redux-wrapper";

export const store = configureStore({
    reducer: {
        authentication: signUpReducer,
    },
});


export const wrapper = createWrapper(store);