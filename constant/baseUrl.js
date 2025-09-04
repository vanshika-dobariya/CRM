export const BASE_URL = process.env.REACT_APP_API_URL
  ? process.env.REACT_APP_API_URL
  : "http://103.1.100.53:7000/account/";

export const SignUp_API = "user/";
export const VerifyOtp_API = "verify-otp/";
export const SetPassword_API = "setPassword/";
export const SetFPassword_API = "forgotPassword/";
export const Login_API = "login";