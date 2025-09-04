import { signUpUser } from '../../services/authservices';
import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    isProcessingRequest: false,
    isSignUp: false,
    // udata: [],
    data: []
};

export const signUpSlice = createSlice({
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
                isSignUp: true,
                isProcessingRequest: false,
            };

        },
        error: () => {

            return {
                // ...state,
                isSignUp: false,
                isProcessingRequest: false,
            };
        },

    },
});

export const signUpUserAuth = (userData) => async (dispatch) => {
    try {
        const authData = await signUpUser(
            userData
        );
        dispatch(success(authData))
        return authData;
    } catch (err) {
        dispatch(error(err));
        return err;
    }
};

export const { start, success, error } = signUpSlice.actions;
export const isSignUp = (RootState) => RootState.authentication.isSignUp;
export const signUpReducer = signUpSlice.reducer;

