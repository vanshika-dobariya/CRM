import { setPasswordUser } from '../../services/authservices';
import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    isProcessingRequest: false,
    isSetPassword: false,
};

export const setPasswordSlice = createSlice({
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
                data: authData,
                isSetPassword: true,
                isProcessingRequest: false,
            };

        },
        error: () => {

            return {

                isSetPassword: false,
                isProcessingRequest: false,
            };
        },

    },
});

export const setPasswordUserAuth = (userData) => async (dispatch) => {
    try {
        const authData = await setPasswordUser(
            userData
        );
        dispatch(success(authData, userData))
        return authData;
    } catch (err) {
        dispatch(error(err));
        return authData;
    }
};

export const { start, success, error } = setPasswordSlice.actions;
export const isSetPassword = (RootState) => RootState.authentication.isSetPassword;
export const setPasswordReducer = setPasswordSlice.reducer;

