import { setFPasswordUser } from '../../services/authservices';
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    isProcessingRequest: false,
    isSetFPassword: false,
    data: []
};

export const setFPasswordSlice = createSlice({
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
                isSetFPassword: true,
                isProcessingRequest: false,
            };

        },
        error: () => {

            return {

                isSetFPassword: false,
                isProcessingRequest: false,
            };
        },

    },
});

export const setFPasswordUserAuth = (userData) => async (dispatch) => {
    try {
        const authData = await setFPasswordUser(
            userData
        );
        dispatch(success(authData, userData))
        return authData;
    } catch (err) {
        dispatch(error(err));
        return authData;
    }
};

export const { start, success, error } = setFPasswordSlice.actions;
export const isSetFPassword = (RootState) => RootState.authentication.isSetFPassword;
export const setPasswordReducer = setFPasswordSlice.reducer;

