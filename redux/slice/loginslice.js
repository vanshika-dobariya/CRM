import { loginUser, signUpUser } from '../../services/authservices';
import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    isProcessingRequest: false,
    isLogin: false,
    // udata: [],
    data: []
};

export const loginSlice = createSlice({
    name: 'authentication',
    initialState,
    reducers: {
        start: (state) => {
            return {
                ...state,
                isProcessingRequest: true,
            };
        },

        success: (authData) => {
            return {
                // ...state,
                // udata: userData,
                data: authData,
                isLogin: true,
                isProcessingRequest: false,
            };

        },
        error: () => {

            return {
                // ...state,
                isLogin: false,
                isProcessingRequest: false,
            };
        },

    },
});

export const loginUserAuth = (userData) => async (dispatch) => {
    try {
        const authData = await loginUser(
            userData
        );
        dispatch(success(authData))
        return authData;
    } catch (err) {
        dispatch(error(err));
        return err;
    }
};

export const { start, success, error } = loginSlice.actions;
export const isLogin = (RootState) => RootState.authentication.isLoginUp;
export const loginReducer = loginSlice.reducer;

