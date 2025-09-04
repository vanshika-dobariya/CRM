import axios from "axios";
import { BASE_URL } from '../constant/baseUrl';

axios.defaults.baseURL = BASE_URL;

const getHeaderInfo = async function () {
    // let token = await getAccessToken();
    // if (token) {
    //   return {
    // headers: {
    //   "Content-Type": "application/json"
    //   Authorization: `Bearer ${token}`,
    // },
    //   };
    // }
    return {
        headers: {
            // "accept": "application/json",
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*",
        },
    };
};

const handleResponse = (response) => {
    // if (response.status === 405 || response.status === 403) {
    // removeTokens();
    // store.dispatch(logout({}));
    // history.push('/login');
    // window.location.reload();

    // }
    // if (response.status !== 'OK') {
    // return console.log("message", response.data);
    // }
    return response
}
export const post = async function (url, body) {
    // console.log("body" , JSON.stringify(body));

    let header = await getHeaderInfo();
    //    axios
    //     .post(url, body)
    //     .then((response) => {
    //         console.log(response);
    //         // handleResponse(response);
    //     })
    //     .catch((er) => {
    //         console.log(er);
    //     })
    try {
        let response = await axios.post(url, JSON.stringify(body), header);
        // console.log("body" , JSON.stringify(body));
        return handleResponse(response);
    } catch (err) {
        return handleResponse(err.response)
    }
};
export const get = async function (url, params = {}) {
    let header = await getHeaderInfo();
    try {
        let resp = await axios.get(url, { ...header, params });
        return handleResponse(resp);
    } catch (err) {
        throw handleResponse(err.response)
    }
};