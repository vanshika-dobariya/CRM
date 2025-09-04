import { verifyUser } from '../../services/authservices';
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    isProcessingRequest: false,
    isVerifyOtp: false
};

export const verifyOtpSlice = createSlice({
    name: 'authentication',
    initialState,
    reducers: {
        start: (state) => {
            return {
                ...state,
                isProcessingRequest: true,
            };
        },

        success: () => {
            return {
                isVerifyOtp: true,
                isProcessingRequest: false,
            };

        },
        error: () => {

            return {
                isVerifyOtp: false,
                isProcessingRequest: false,
            };
        },

    },
});

export const verifyUserAuth = (userData) => async (dispatch) => {
    try {
        const authData = await verifyUser(
            userData
        );
        dispatch(success(authData))
        return authData;
    } catch (err) {
        dispatch(error(err));
        return authData;
    }
};

export const { start, success, error } = verifyOtpSlice.actions;
export const isVerifyOtp = (RootState) => RootState.authentication.isVerifyOtp;
export const verifyOtpReducer = verifyOtpSlice.reducer;

