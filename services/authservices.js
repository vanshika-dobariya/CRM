import { post } from './api';
import { SignUp_API, VerifyOtp_API, SetPassword_API, SetFPassword_API, Login_API } from '../constant/baseUrl';

export const signUpUser = async (userData) => {
    return post(SignUp_API, { First_name: userData.First_name, Last_name: userData.Last_name, Email: userData.Email });
}

export const verifyUser = async (userData) => {
    return post(VerifyOtp_API, { otp: userData.otp, Email: userData.Email });
}

export const setPasswordUser = async (userData) => {
    return post(SetPassword_API, { Password: userData.Password, Email: userData.Email });
}

export const setFPasswordUser = async (userData) => {
    return post(SetFPassword_API, { Email: userData.Email });
}
export const loginUser = async (userData) => {
    return post(Login_API, { Email: userData.Email, Password: userData.Password });
}