/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
(() => {
var exports = {};
exports.id = "pages/_app";
exports.ids = ["pages/_app"];
exports.modules = {

/***/ "./constant/baseUrl.js":
/*!*****************************!*\
  !*** ./constant/baseUrl.js ***!
  \*****************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"BASE_URL\": () => (/* binding */ BASE_URL),\n/* harmony export */   \"Login_API\": () => (/* binding */ Login_API),\n/* harmony export */   \"SetFPassword_API\": () => (/* binding */ SetFPassword_API),\n/* harmony export */   \"SetPassword_API\": () => (/* binding */ SetPassword_API),\n/* harmony export */   \"SignUp_API\": () => (/* binding */ SignUp_API),\n/* harmony export */   \"VerifyOtp_API\": () => (/* binding */ VerifyOtp_API)\n/* harmony export */ });\nconst BASE_URL = process.env.REACT_APP_API_URL ? process.env.REACT_APP_API_URL : \"http://103.1.100.53:7000/account/\";\nconst SignUp_API = \"user/\";\nconst VerifyOtp_API = \"verify-otp/\";\nconst SetPassword_API = \"setPassword/\";\nconst SetFPassword_API = \"forgotPassword/\";\nconst Login_API = \"login\";\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9jb25zdGFudC9iYXNlVXJsLmpzLmpzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7OztBQUFPLE1BQU1BLFFBQVEsR0FBR0MsT0FBTyxDQUFDQyxHQUFHLENBQUNDLGlCQUFpQixHQUNqREYsT0FBTyxDQUFDQyxHQUFHLENBQUNDLGlCQUFpQixHQUM3QixtQ0FBbUMsQ0FBQztBQUVqQyxNQUFNQyxVQUFVLEdBQUcsT0FBTyxDQUFDO0FBQzNCLE1BQU1DLGFBQWEsR0FBRyxhQUFhLENBQUM7QUFDcEMsTUFBTUMsZUFBZSxHQUFHLGNBQWMsQ0FBQztBQUN2QyxNQUFNQyxnQkFBZ0IsR0FBRyxpQkFBaUIsQ0FBQztBQUMzQyxNQUFNQyxTQUFTLEdBQUcsT0FBTyxDQUFDIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vY3JtLy4vY29uc3RhbnQvYmFzZVVybC5qcz82YWQwIl0sInNvdXJjZXNDb250ZW50IjpbImV4cG9ydCBjb25zdCBCQVNFX1VSTCA9IHByb2Nlc3MuZW52LlJFQUNUX0FQUF9BUElfVVJMXHJcbiAgPyBwcm9jZXNzLmVudi5SRUFDVF9BUFBfQVBJX1VSTFxyXG4gIDogXCJodHRwOi8vMTAzLjEuMTAwLjUzOjcwMDAvYWNjb3VudC9cIjtcclxuXHJcbmV4cG9ydCBjb25zdCBTaWduVXBfQVBJID0gXCJ1c2VyL1wiO1xyXG5leHBvcnQgY29uc3QgVmVyaWZ5T3RwX0FQSSA9IFwidmVyaWZ5LW90cC9cIjtcclxuZXhwb3J0IGNvbnN0IFNldFBhc3N3b3JkX0FQSSA9IFwic2V0UGFzc3dvcmQvXCI7XHJcbmV4cG9ydCBjb25zdCBTZXRGUGFzc3dvcmRfQVBJID0gXCJmb3Jnb3RQYXNzd29yZC9cIjtcclxuZXhwb3J0IGNvbnN0IExvZ2luX0FQSSA9IFwibG9naW5cIjsiXSwibmFtZXMiOlsiQkFTRV9VUkwiLCJwcm9jZXNzIiwiZW52IiwiUkVBQ1RfQVBQX0FQSV9VUkwiLCJTaWduVXBfQVBJIiwiVmVyaWZ5T3RwX0FQSSIsIlNldFBhc3N3b3JkX0FQSSIsIlNldEZQYXNzd29yZF9BUEkiLCJMb2dpbl9BUEkiXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///./constant/baseUrl.js\n");

/***/ }),

/***/ "./pages/_app.js":
/*!***********************!*\
  !*** ./pages/_app.js ***!
  \***********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react/jsx-dev-runtime */ \"react/jsx-dev-runtime\");\n/* harmony import */ var react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _styles_globals_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../styles/globals.scss */ \"./styles/globals.scss\");\n/* harmony import */ var _styles_globals_scss__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_styles_globals_scss__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var bootstrap_dist_css_bootstrap_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! bootstrap/dist/css/bootstrap.css */ \"./node_modules/bootstrap/dist/css/bootstrap.css\");\n/* harmony import */ var bootstrap_dist_css_bootstrap_css__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(bootstrap_dist_css_bootstrap_css__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react-redux */ \"react-redux\");\n/* harmony import */ var react_redux__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(react_redux__WEBPACK_IMPORTED_MODULE_3__);\n/* harmony import */ var _redux_store__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../redux/store */ \"./redux/store.js\");\n\n\n\n\n// import \"@fontsource/chakra-petch\";\n\nfunction MyApp({ Component , pageProps ,  }) {\n    return /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(react_redux__WEBPACK_IMPORTED_MODULE_3__.Provider, {\n        store: _redux_store__WEBPACK_IMPORTED_MODULE_4__.store,\n        children: /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(Component, {\n            ...pageProps\n        }, void 0, false, {\n            fileName: \"D:\\\\WEB_CRM\\\\CRM-WEB\\\\pages\\\\_app.js\",\n            lineNumber: 11,\n            columnNumber: 7\n        }, this)\n    }, void 0, false, {\n        fileName: \"D:\\\\WEB_CRM\\\\CRM-WEB\\\\pages\\\\_app.js\",\n        lineNumber: 10,\n        columnNumber: 5\n    }, this);\n}\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (MyApp);\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9wYWdlcy9fYXBwLmpzLmpzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUErQjtBQUNVO0FBQ0Y7QUFDdkMscUNBQXFDO0FBRUE7QUFFckMsU0FBU0UsS0FBSyxDQUFDLEVBQUVDLFNBQVMsR0FBRUMsU0FBUyxLQUFHLEVBQUU7SUFDeEMscUJBQ0UsOERBQUNKLGlEQUFRO1FBQUVDLEtBQUssRUFBRUEsK0NBQUs7a0JBQ3JCLDRFQUFDRSxTQUFTO1lBQUUsR0FBR0MsU0FBUzs7Ozs7Z0JBQUk7Ozs7O1lBQ25CLENBRVo7Q0FDRjtBQUVELGlFQUFlRixLQUFLLEVBQUMiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9jcm0vLi9wYWdlcy9fYXBwLmpzP2UwYWQiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0ICcuLi9zdHlsZXMvZ2xvYmFscy5zY3NzJ1xuaW1wb3J0ICdib290c3RyYXAvZGlzdC9jc3MvYm9vdHN0cmFwLmNzcydcbmltcG9ydCB7IFByb3ZpZGVyIH0gZnJvbSBcInJlYWN0LXJlZHV4XCI7XG4vLyBpbXBvcnQgXCJAZm9udHNvdXJjZS9jaGFrcmEtcGV0Y2hcIjtcblxuaW1wb3J0IHtzdG9yZX0gZnJvbSBcIi4uL3JlZHV4L3N0b3JlXCI7XG5cbmZ1bmN0aW9uIE15QXBwKHsgQ29tcG9uZW50LCBwYWdlUHJvcHMsIH0pIHtcbiAgcmV0dXJuIChcbiAgICA8UHJvdmlkZXIgIHN0b3JlPXtzdG9yZX0+XG4gICAgICA8Q29tcG9uZW50IHsuLi5wYWdlUHJvcHN9IC8+XG4gICAgPC9Qcm92aWRlcj5cblxuICApXG59XG5cbmV4cG9ydCBkZWZhdWx0IE15QXBwOyJdLCJuYW1lcyI6WyJQcm92aWRlciIsInN0b3JlIiwiTXlBcHAiLCJDb21wb25lbnQiLCJwYWdlUHJvcHMiXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///./pages/_app.js\n");

/***/ }),

/***/ "./redux/slice/signupslice.js":
/*!************************************!*\
  !*** ./redux/slice/signupslice.js ***!
  \************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"error\": () => (/* binding */ error),\n/* harmony export */   \"isSignUp\": () => (/* binding */ isSignUp),\n/* harmony export */   \"signUpReducer\": () => (/* binding */ signUpReducer),\n/* harmony export */   \"signUpSlice\": () => (/* binding */ signUpSlice),\n/* harmony export */   \"signUpUserAuth\": () => (/* binding */ signUpUserAuth),\n/* harmony export */   \"start\": () => (/* binding */ start),\n/* harmony export */   \"success\": () => (/* binding */ success)\n/* harmony export */ });\n/* harmony import */ var _services_authservices__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../services/authservices */ \"./services/authservices.js\");\n/* harmony import */ var _reduxjs_toolkit__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @reduxjs/toolkit */ \"@reduxjs/toolkit\");\n/* harmony import */ var _reduxjs_toolkit__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_reduxjs_toolkit__WEBPACK_IMPORTED_MODULE_1__);\n\n\nconst initialState = {\n    isProcessingRequest: false,\n    isSignUp: false,\n    // udata: [],\n    data: []\n};\nconst signUpSlice = (0,_reduxjs_toolkit__WEBPACK_IMPORTED_MODULE_1__.createSlice)({\n    name: \"authentication\",\n    initialState,\n    reducers: {\n        start: (state)=>{\n            return {\n                ...state,\n                isProcessingRequest: true\n            };\n        },\n        success: (authData)=>{\n            return {\n                // ...state,\n                // udata: userData,\n                data: authData,\n                isSignUp: true,\n                isProcessingRequest: false\n            };\n        },\n        error: ()=>{\n            return {\n                // ...state,\n                isSignUp: false,\n                isProcessingRequest: false\n            };\n        }\n    }\n});\nconst signUpUserAuth = (userData)=>async (dispatch)=>{\n        try {\n            const authData = await (0,_services_authservices__WEBPACK_IMPORTED_MODULE_0__.signUpUser)(userData);\n            dispatch(success(authData));\n            return authData;\n        } catch (err) {\n            dispatch(error(err));\n            return err;\n        }\n    };\nconst { start , success , error  } = signUpSlice.actions;\nconst isSignUp = (RootState)=>RootState.authentication.isSignUp;\nconst signUpReducer = signUpSlice.reducer;\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9yZWR1eC9zbGljZS9zaWdudXBzbGljZS5qcy5qcyIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7O0FBQXlEO0FBQ1Y7QUFHL0MsTUFBTUUsWUFBWSxHQUFHO0lBQ2pCQyxtQkFBbUIsRUFBRSxLQUFLO0lBQzFCQyxRQUFRLEVBQUUsS0FBSztJQUNmLGFBQWE7SUFDYkMsSUFBSSxFQUFFLEVBQUU7Q0FDWDtBQUVNLE1BQU1DLFdBQVcsR0FBR0wsNkRBQVcsQ0FBQztJQUNuQ00sSUFBSSxFQUFFLGdCQUFnQjtJQUN0QkwsWUFBWTtJQUNaTSxRQUFRLEVBQUU7UUFDTkMsS0FBSyxFQUFFLENBQUNDLEtBQUssR0FBSztZQUNkLE9BQU87Z0JBQ0gsR0FBR0EsS0FBSztnQkFDUlAsbUJBQW1CLEVBQUUsSUFBSTthQUM1QixDQUFDO1NBQ0w7UUFFRFEsT0FBTyxFQUFFLENBQUNDLFFBQVEsR0FBSztZQUNuQixPQUFPO2dCQUNILFlBQVk7Z0JBQ1osbUJBQW1CO2dCQUNuQlAsSUFBSSxFQUFFTyxRQUFRO2dCQUNkUixRQUFRLEVBQUUsSUFBSTtnQkFDZEQsbUJBQW1CLEVBQUUsS0FBSzthQUM3QixDQUFDO1NBRUw7UUFDRFUsS0FBSyxFQUFFLElBQU07WUFFVCxPQUFPO2dCQUNILFlBQVk7Z0JBQ1pULFFBQVEsRUFBRSxLQUFLO2dCQUNmRCxtQkFBbUIsRUFBRSxLQUFLO2FBQzdCLENBQUM7U0FDTDtLQUVKO0NBQ0osQ0FBQyxDQUFDO0FBRUksTUFBTVcsY0FBYyxHQUFHLENBQUNDLFFBQVEsR0FBSyxPQUFPQyxRQUFRLEdBQUs7UUFDNUQsSUFBSTtZQUNBLE1BQU1KLFFBQVEsR0FBRyxNQUFNWixrRUFBVSxDQUM3QmUsUUFBUSxDQUNYO1lBQ0RDLFFBQVEsQ0FBQ0wsT0FBTyxDQUFDQyxRQUFRLENBQUMsQ0FBQztZQUMzQixPQUFPQSxRQUFRLENBQUM7U0FDbkIsQ0FBQyxPQUFPSyxHQUFHLEVBQUU7WUFDVkQsUUFBUSxDQUFDSCxLQUFLLENBQUNJLEdBQUcsQ0FBQyxDQUFDLENBQUM7WUFDckIsT0FBT0EsR0FBRyxDQUFDO1NBQ2Q7S0FDSixDQUFDO0FBRUssTUFBTSxFQUFFUixLQUFLLEdBQUVFLE9BQU8sR0FBRUUsS0FBSyxHQUFFLEdBQUdQLFdBQVcsQ0FBQ1ksT0FBTyxDQUFDO0FBQ3RELE1BQU1kLFFBQVEsR0FBRyxDQUFDZSxTQUFTLEdBQUtBLFNBQVMsQ0FBQ0MsY0FBYyxDQUFDaEIsUUFBUSxDQUFDO0FBQ2xFLE1BQU1pQixhQUFhLEdBQUdmLFdBQVcsQ0FBQ2dCLE9BQU8sQ0FBQyIsInNvdXJjZXMiOlsid2VicGFjazovL2NybS8uL3JlZHV4L3NsaWNlL3NpZ251cHNsaWNlLmpzP2NlNTgiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgc2lnblVwVXNlciB9IGZyb20gJy4uLy4uL3NlcnZpY2VzL2F1dGhzZXJ2aWNlcyc7XG5pbXBvcnQgeyBjcmVhdGVTbGljZSB9IGZyb20gXCJAcmVkdXhqcy90b29sa2l0XCI7XG5cblxuY29uc3QgaW5pdGlhbFN0YXRlID0ge1xuICAgIGlzUHJvY2Vzc2luZ1JlcXVlc3Q6IGZhbHNlLFxuICAgIGlzU2lnblVwOiBmYWxzZSxcbiAgICAvLyB1ZGF0YTogW10sXG4gICAgZGF0YTogW11cbn07XG5cbmV4cG9ydCBjb25zdCBzaWduVXBTbGljZSA9IGNyZWF0ZVNsaWNlKHtcbiAgICBuYW1lOiAnYXV0aGVudGljYXRpb24nLFxuICAgIGluaXRpYWxTdGF0ZSxcbiAgICByZWR1Y2Vyczoge1xuICAgICAgICBzdGFydDogKHN0YXRlKSA9PiB7XG4gICAgICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgICAgIC4uLnN0YXRlLFxuICAgICAgICAgICAgICAgIGlzUHJvY2Vzc2luZ1JlcXVlc3Q6IHRydWUsXG4gICAgICAgICAgICB9O1xuICAgICAgICB9LFxuXG4gICAgICAgIHN1Y2Nlc3M6IChhdXRoRGF0YSkgPT4ge1xuICAgICAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgICAgICAvLyAuLi5zdGF0ZSxcbiAgICAgICAgICAgICAgICAvLyB1ZGF0YTogdXNlckRhdGEsXG4gICAgICAgICAgICAgICAgZGF0YTogYXV0aERhdGEsXG4gICAgICAgICAgICAgICAgaXNTaWduVXA6IHRydWUsXG4gICAgICAgICAgICAgICAgaXNQcm9jZXNzaW5nUmVxdWVzdDogZmFsc2UsXG4gICAgICAgICAgICB9O1xuXG4gICAgICAgIH0sXG4gICAgICAgIGVycm9yOiAoKSA9PiB7XG5cbiAgICAgICAgICAgIHJldHVybiB7XG4gICAgICAgICAgICAgICAgLy8gLi4uc3RhdGUsXG4gICAgICAgICAgICAgICAgaXNTaWduVXA6IGZhbHNlLFxuICAgICAgICAgICAgICAgIGlzUHJvY2Vzc2luZ1JlcXVlc3Q6IGZhbHNlLFxuICAgICAgICAgICAgfTtcbiAgICAgICAgfSxcblxuICAgIH0sXG59KTtcblxuZXhwb3J0IGNvbnN0IHNpZ25VcFVzZXJBdXRoID0gKHVzZXJEYXRhKSA9PiBhc3luYyAoZGlzcGF0Y2gpID0+IHtcbiAgICB0cnkge1xuICAgICAgICBjb25zdCBhdXRoRGF0YSA9IGF3YWl0IHNpZ25VcFVzZXIoXG4gICAgICAgICAgICB1c2VyRGF0YVxuICAgICAgICApO1xuICAgICAgICBkaXNwYXRjaChzdWNjZXNzKGF1dGhEYXRhKSlcbiAgICAgICAgcmV0dXJuIGF1dGhEYXRhO1xuICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgICBkaXNwYXRjaChlcnJvcihlcnIpKTtcbiAgICAgICAgcmV0dXJuIGVycjtcbiAgICB9XG59O1xuXG5leHBvcnQgY29uc3QgeyBzdGFydCwgc3VjY2VzcywgZXJyb3IgfSA9IHNpZ25VcFNsaWNlLmFjdGlvbnM7XG5leHBvcnQgY29uc3QgaXNTaWduVXAgPSAoUm9vdFN0YXRlKSA9PiBSb290U3RhdGUuYXV0aGVudGljYXRpb24uaXNTaWduVXA7XG5leHBvcnQgY29uc3Qgc2lnblVwUmVkdWNlciA9IHNpZ25VcFNsaWNlLnJlZHVjZXI7XG5cbiJdLCJuYW1lcyI6WyJzaWduVXBVc2VyIiwiY3JlYXRlU2xpY2UiLCJpbml0aWFsU3RhdGUiLCJpc1Byb2Nlc3NpbmdSZXF1ZXN0IiwiaXNTaWduVXAiLCJkYXRhIiwic2lnblVwU2xpY2UiLCJuYW1lIiwicmVkdWNlcnMiLCJzdGFydCIsInN0YXRlIiwic3VjY2VzcyIsImF1dGhEYXRhIiwiZXJyb3IiLCJzaWduVXBVc2VyQXV0aCIsInVzZXJEYXRhIiwiZGlzcGF0Y2giLCJlcnIiLCJhY3Rpb25zIiwiUm9vdFN0YXRlIiwiYXV0aGVudGljYXRpb24iLCJzaWduVXBSZWR1Y2VyIiwicmVkdWNlciJdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///./redux/slice/signupslice.js\n");

/***/ }),

/***/ "./redux/store.js":
/*!************************!*\
  !*** ./redux/store.js ***!
  \************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"store\": () => (/* binding */ store),\n/* harmony export */   \"wrapper\": () => (/* binding */ wrapper)\n/* harmony export */ });\n/* harmony import */ var _reduxjs_toolkit__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @reduxjs/toolkit */ \"@reduxjs/toolkit\");\n/* harmony import */ var _reduxjs_toolkit__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_reduxjs_toolkit__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _slice_signupslice__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./slice/signupslice */ \"./redux/slice/signupslice.js\");\n/* harmony import */ var next_redux_wrapper__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! next-redux-wrapper */ \"next-redux-wrapper\");\n/* harmony import */ var next_redux_wrapper__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(next_redux_wrapper__WEBPACK_IMPORTED_MODULE_2__);\n\n\n\nconst store = (0,_reduxjs_toolkit__WEBPACK_IMPORTED_MODULE_0__.configureStore)({\n    reducer: {\n        authentication: _slice_signupslice__WEBPACK_IMPORTED_MODULE_1__.signUpReducer\n    }\n});\nconst wrapper = (0,next_redux_wrapper__WEBPACK_IMPORTED_MODULE_2__.createWrapper)(store);\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9yZWR1eC9zdG9yZS5qcy5qcyIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7O0FBQWlEO0FBQ0c7QUFDRDtBQUU1QyxNQUFNRyxLQUFLLEdBQUdILGdFQUFjLENBQUM7SUFDaENJLE9BQU8sRUFBRTtRQUNMQyxjQUFjLEVBQUVKLDZEQUFhO0tBQ2hDO0NBQ0osQ0FBQyxDQUFDO0FBR0ksTUFBTUssT0FBTyxHQUFHSixpRUFBYSxDQUFDQyxLQUFLLENBQUMsQ0FBQyIsInNvdXJjZXMiOlsid2VicGFjazovL2NybS8uL3JlZHV4L3N0b3JlLmpzPzM1NDkiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgY29uZmlndXJlU3RvcmUgfSBmcm9tICdAcmVkdXhqcy90b29sa2l0J1xyXG5pbXBvcnQgeyBzaWduVXBSZWR1Y2VyIH0gZnJvbSBcIi4vc2xpY2Uvc2lnbnVwc2xpY2VcIjtcclxuaW1wb3J0IHsgY3JlYXRlV3JhcHBlciB9IGZyb20gXCJuZXh0LXJlZHV4LXdyYXBwZXJcIjtcclxuXHJcbmV4cG9ydCBjb25zdCBzdG9yZSA9IGNvbmZpZ3VyZVN0b3JlKHtcclxuICAgIHJlZHVjZXI6IHtcclxuICAgICAgICBhdXRoZW50aWNhdGlvbjogc2lnblVwUmVkdWNlcixcclxuICAgIH0sXHJcbn0pO1xyXG5cclxuXHJcbmV4cG9ydCBjb25zdCB3cmFwcGVyID0gY3JlYXRlV3JhcHBlcihzdG9yZSk7Il0sIm5hbWVzIjpbImNvbmZpZ3VyZVN0b3JlIiwic2lnblVwUmVkdWNlciIsImNyZWF0ZVdyYXBwZXIiLCJzdG9yZSIsInJlZHVjZXIiLCJhdXRoZW50aWNhdGlvbiIsIndyYXBwZXIiXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///./redux/store.js\n");

/***/ }),

/***/ "./services/api.js":
/*!*************************!*\
  !*** ./services/api.js ***!
  \*************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"get\": () => (/* binding */ get),\n/* harmony export */   \"post\": () => (/* binding */ post)\n/* harmony export */ });\n/* harmony import */ var axios__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! axios */ \"axios\");\n/* harmony import */ var axios__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(axios__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _constant_baseUrl__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../constant/baseUrl */ \"./constant/baseUrl.js\");\n\n\n(axios__WEBPACK_IMPORTED_MODULE_0___default().defaults.baseURL) = _constant_baseUrl__WEBPACK_IMPORTED_MODULE_1__.BASE_URL;\nconst getHeaderInfo = async function() {\n    // let token = await getAccessToken();\n    // if (token) {\n    //   return {\n    // headers: {\n    //   \"Content-Type\": \"application/json\"\n    //   Authorization: `Bearer ${token}`,\n    // },\n    //   };\n    // }\n    return {\n        headers: {\n            // \"accept\": \"application/json\",\n            \"Content-Type\": \"application/json\",\n            \"Access-Control-Allow-Origin\": \"*\"\n        }\n    };\n};\nconst handleResponse = (response)=>{\n    // if (response.status === 405 || response.status === 403) {\n    // removeTokens();\n    // store.dispatch(logout({}));\n    // history.push('/login');\n    // window.location.reload();\n    // }\n    // if (response.status !== 'OK') {\n    // return console.log(\"message\", response.data);\n    // }\n    return response;\n};\nconst post = async function(url, body) {\n    // console.log(\"body\" , JSON.stringify(body));\n    let header = await getHeaderInfo();\n    //    axios\n    //     .post(url, body)\n    //     .then((response) => {\n    //         console.log(response);\n    //         // handleResponse(response);\n    //     })\n    //     .catch((er) => {\n    //         console.log(er);\n    //     })\n    try {\n        let response = await axios__WEBPACK_IMPORTED_MODULE_0___default().post(url, JSON.stringify(body), header);\n        // console.log(\"body\" , JSON.stringify(body));\n        return handleResponse(response);\n    } catch (err) {\n        return handleResponse(err.response);\n    }\n};\nconst get = async function(url, params = {}) {\n    let header = await getHeaderInfo();\n    try {\n        let resp = await axios__WEBPACK_IMPORTED_MODULE_0___default().get(url, {\n            ...header,\n            params\n        });\n        return handleResponse(resp);\n    } catch (err) {\n        throw handleResponse(err.response);\n    }\n};\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zZXJ2aWNlcy9hcGkuanMuanMiLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7QUFBMEI7QUFDcUI7QUFFL0NBLCtEQUFzQixHQUFHQyx1REFBUSxDQUFDO0FBRWxDLE1BQU1HLGFBQWEsR0FBRyxpQkFBa0I7SUFDcEMsc0NBQXNDO0lBQ3RDLGVBQWU7SUFDZixhQUFhO0lBQ2IsYUFBYTtJQUNiLHVDQUF1QztJQUN2QyxzQ0FBc0M7SUFDdEMsS0FBSztJQUNMLE9BQU87SUFDUCxJQUFJO0lBQ0osT0FBTztRQUNIQyxPQUFPLEVBQUU7WUFDTCxnQ0FBZ0M7WUFDaEMsY0FBYyxFQUFFLGtCQUFrQjtZQUNsQyw2QkFBNkIsRUFBRSxHQUFHO1NBQ3JDO0tBQ0osQ0FBQztDQUNMO0FBRUQsTUFBTUMsY0FBYyxHQUFHLENBQUNDLFFBQVEsR0FBSztJQUNqQyw0REFBNEQ7SUFDNUQsa0JBQWtCO0lBQ2xCLDhCQUE4QjtJQUM5QiwwQkFBMEI7SUFDMUIsNEJBQTRCO0lBRTVCLElBQUk7SUFDSixrQ0FBa0M7SUFDbEMsZ0RBQWdEO0lBQ2hELElBQUk7SUFDSixPQUFPQSxRQUFRO0NBQ2xCO0FBQ00sTUFBTUMsSUFBSSxHQUFHLGVBQWdCQyxHQUFHLEVBQUVDLElBQUksRUFBRTtJQUMzQyw4Q0FBOEM7SUFFOUMsSUFBSUMsTUFBTSxHQUFHLE1BQU1QLGFBQWEsRUFBRTtJQUNsQyxXQUFXO0lBQ1gsdUJBQXVCO0lBQ3ZCLDRCQUE0QjtJQUM1QixpQ0FBaUM7SUFDakMsdUNBQXVDO0lBQ3ZDLFNBQVM7SUFDVCx1QkFBdUI7SUFDdkIsMkJBQTJCO0lBQzNCLFNBQVM7SUFDVCxJQUFJO1FBQ0EsSUFBSUcsUUFBUSxHQUFHLE1BQU1QLGlEQUFVLENBQUNTLEdBQUcsRUFBRUcsSUFBSSxDQUFDQyxTQUFTLENBQUNILElBQUksQ0FBQyxFQUFFQyxNQUFNLENBQUM7UUFDbEUsOENBQThDO1FBQzlDLE9BQU9MLGNBQWMsQ0FBQ0MsUUFBUSxDQUFDLENBQUM7S0FDbkMsQ0FBQyxPQUFPTyxHQUFHLEVBQUU7UUFDVixPQUFPUixjQUFjLENBQUNRLEdBQUcsQ0FBQ1AsUUFBUSxDQUFDO0tBQ3RDO0NBQ0osQ0FBQztBQUNLLE1BQU1RLEdBQUcsR0FBRyxlQUFnQk4sR0FBRyxFQUFFTyxNQUFNLEdBQUcsRUFBRSxFQUFFO0lBQ2pELElBQUlMLE1BQU0sR0FBRyxNQUFNUCxhQUFhLEVBQUU7SUFDbEMsSUFBSTtRQUNBLElBQUlhLElBQUksR0FBRyxNQUFNakIsZ0RBQVMsQ0FBQ1MsR0FBRyxFQUFFO1lBQUUsR0FBR0UsTUFBTTtZQUFFSyxNQUFNO1NBQUUsQ0FBQztRQUN0RCxPQUFPVixjQUFjLENBQUNXLElBQUksQ0FBQyxDQUFDO0tBQy9CLENBQUMsT0FBT0gsR0FBRyxFQUFFO1FBQ1YsTUFBTVIsY0FBYyxDQUFDUSxHQUFHLENBQUNQLFFBQVEsQ0FBQztLQUNyQztDQUNKLENBQUMiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9jcm0vLi9zZXJ2aWNlcy9hcGkuanM/ODAzYyJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgYXhpb3MgZnJvbSBcImF4aW9zXCI7XG5pbXBvcnQgeyBCQVNFX1VSTCB9IGZyb20gJy4uL2NvbnN0YW50L2Jhc2VVcmwnO1xuXG5heGlvcy5kZWZhdWx0cy5iYXNlVVJMID0gQkFTRV9VUkw7XG5cbmNvbnN0IGdldEhlYWRlckluZm8gPSBhc3luYyBmdW5jdGlvbiAoKSB7XG4gICAgLy8gbGV0IHRva2VuID0gYXdhaXQgZ2V0QWNjZXNzVG9rZW4oKTtcbiAgICAvLyBpZiAodG9rZW4pIHtcbiAgICAvLyAgIHJldHVybiB7XG4gICAgLy8gaGVhZGVyczoge1xuICAgIC8vICAgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCJcbiAgICAvLyAgIEF1dGhvcml6YXRpb246IGBCZWFyZXIgJHt0b2tlbn1gLFxuICAgIC8vIH0sXG4gICAgLy8gICB9O1xuICAgIC8vIH1cbiAgICByZXR1cm4ge1xuICAgICAgICBoZWFkZXJzOiB7XG4gICAgICAgICAgICAvLyBcImFjY2VwdFwiOiBcImFwcGxpY2F0aW9uL2pzb25cIixcbiAgICAgICAgICAgIFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiLFxuICAgICAgICAgICAgXCJBY2Nlc3MtQ29udHJvbC1BbGxvdy1PcmlnaW5cIjogXCIqXCIsXG4gICAgICAgIH0sXG4gICAgfTtcbn07XG5cbmNvbnN0IGhhbmRsZVJlc3BvbnNlID0gKHJlc3BvbnNlKSA9PiB7XG4gICAgLy8gaWYgKHJlc3BvbnNlLnN0YXR1cyA9PT0gNDA1IHx8IHJlc3BvbnNlLnN0YXR1cyA9PT0gNDAzKSB7XG4gICAgLy8gcmVtb3ZlVG9rZW5zKCk7XG4gICAgLy8gc3RvcmUuZGlzcGF0Y2gobG9nb3V0KHt9KSk7XG4gICAgLy8gaGlzdG9yeS5wdXNoKCcvbG9naW4nKTtcbiAgICAvLyB3aW5kb3cubG9jYXRpb24ucmVsb2FkKCk7XG5cbiAgICAvLyB9XG4gICAgLy8gaWYgKHJlc3BvbnNlLnN0YXR1cyAhPT0gJ09LJykge1xuICAgIC8vIHJldHVybiBjb25zb2xlLmxvZyhcIm1lc3NhZ2VcIiwgcmVzcG9uc2UuZGF0YSk7XG4gICAgLy8gfVxuICAgIHJldHVybiByZXNwb25zZVxufVxuZXhwb3J0IGNvbnN0IHBvc3QgPSBhc3luYyBmdW5jdGlvbiAodXJsLCBib2R5KSB7XG4gICAgLy8gY29uc29sZS5sb2coXCJib2R5XCIgLCBKU09OLnN0cmluZ2lmeShib2R5KSk7XG5cbiAgICBsZXQgaGVhZGVyID0gYXdhaXQgZ2V0SGVhZGVySW5mbygpO1xuICAgIC8vICAgIGF4aW9zXG4gICAgLy8gICAgIC5wb3N0KHVybCwgYm9keSlcbiAgICAvLyAgICAgLnRoZW4oKHJlc3BvbnNlKSA9PiB7XG4gICAgLy8gICAgICAgICBjb25zb2xlLmxvZyhyZXNwb25zZSk7XG4gICAgLy8gICAgICAgICAvLyBoYW5kbGVSZXNwb25zZShyZXNwb25zZSk7XG4gICAgLy8gICAgIH0pXG4gICAgLy8gICAgIC5jYXRjaCgoZXIpID0+IHtcbiAgICAvLyAgICAgICAgIGNvbnNvbGUubG9nKGVyKTtcbiAgICAvLyAgICAgfSlcbiAgICB0cnkge1xuICAgICAgICBsZXQgcmVzcG9uc2UgPSBhd2FpdCBheGlvcy5wb3N0KHVybCwgSlNPTi5zdHJpbmdpZnkoYm9keSksIGhlYWRlcik7XG4gICAgICAgIC8vIGNvbnNvbGUubG9nKFwiYm9keVwiICwgSlNPTi5zdHJpbmdpZnkoYm9keSkpO1xuICAgICAgICByZXR1cm4gaGFuZGxlUmVzcG9uc2UocmVzcG9uc2UpO1xuICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgICByZXR1cm4gaGFuZGxlUmVzcG9uc2UoZXJyLnJlc3BvbnNlKVxuICAgIH1cbn07XG5leHBvcnQgY29uc3QgZ2V0ID0gYXN5bmMgZnVuY3Rpb24gKHVybCwgcGFyYW1zID0ge30pIHtcbiAgICBsZXQgaGVhZGVyID0gYXdhaXQgZ2V0SGVhZGVySW5mbygpO1xuICAgIHRyeSB7XG4gICAgICAgIGxldCByZXNwID0gYXdhaXQgYXhpb3MuZ2V0KHVybCwgeyAuLi5oZWFkZXIsIHBhcmFtcyB9KTtcbiAgICAgICAgcmV0dXJuIGhhbmRsZVJlc3BvbnNlKHJlc3ApO1xuICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgICB0aHJvdyBoYW5kbGVSZXNwb25zZShlcnIucmVzcG9uc2UpXG4gICAgfVxufTsiXSwibmFtZXMiOlsiYXhpb3MiLCJCQVNFX1VSTCIsImRlZmF1bHRzIiwiYmFzZVVSTCIsImdldEhlYWRlckluZm8iLCJoZWFkZXJzIiwiaGFuZGxlUmVzcG9uc2UiLCJyZXNwb25zZSIsInBvc3QiLCJ1cmwiLCJib2R5IiwiaGVhZGVyIiwiSlNPTiIsInN0cmluZ2lmeSIsImVyciIsImdldCIsInBhcmFtcyIsInJlc3AiXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///./services/api.js\n");

/***/ }),

/***/ "./services/authservices.js":
/*!**********************************!*\
  !*** ./services/authservices.js ***!
  \**********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"loginUser\": () => (/* binding */ loginUser),\n/* harmony export */   \"setFPasswordUser\": () => (/* binding */ setFPasswordUser),\n/* harmony export */   \"setPasswordUser\": () => (/* binding */ setPasswordUser),\n/* harmony export */   \"signUpUser\": () => (/* binding */ signUpUser),\n/* harmony export */   \"verifyUser\": () => (/* binding */ verifyUser)\n/* harmony export */ });\n/* harmony import */ var _api__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./api */ \"./services/api.js\");\n/* harmony import */ var _constant_baseUrl__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../constant/baseUrl */ \"./constant/baseUrl.js\");\n\n\nconst signUpUser = async (userData)=>{\n    return (0,_api__WEBPACK_IMPORTED_MODULE_0__.post)(_constant_baseUrl__WEBPACK_IMPORTED_MODULE_1__.SignUp_API, {\n        First_name: userData.First_name,\n        Last_name: userData.Last_name,\n        Email: userData.Email\n    });\n};\nconst verifyUser = async (userData)=>{\n    return (0,_api__WEBPACK_IMPORTED_MODULE_0__.post)(_constant_baseUrl__WEBPACK_IMPORTED_MODULE_1__.VerifyOtp_API, {\n        otp: userData.otp,\n        Email: userData.Email\n    });\n};\nconst setPasswordUser = async (userData)=>{\n    return (0,_api__WEBPACK_IMPORTED_MODULE_0__.post)(_constant_baseUrl__WEBPACK_IMPORTED_MODULE_1__.SetPassword_API, {\n        Password: userData.Password,\n        Email: userData.Email\n    });\n};\nconst setFPasswordUser = async (userData)=>{\n    return (0,_api__WEBPACK_IMPORTED_MODULE_0__.post)(_constant_baseUrl__WEBPACK_IMPORTED_MODULE_1__.SetFPassword_API, {\n        Email: userData.Email\n    });\n};\nconst loginUser = async (userData)=>{\n    return (0,_api__WEBPACK_IMPORTED_MODULE_0__.post)(_constant_baseUrl__WEBPACK_IMPORTED_MODULE_1__.Login_API, {\n        Email: userData.Email,\n        Password: userData.Password\n    });\n};\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zZXJ2aWNlcy9hdXRoc2VydmljZXMuanMuanMiLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7OztBQUE2QjtBQUNpRjtBQUV2RyxNQUFNTSxVQUFVLEdBQUcsT0FBT0MsUUFBUSxHQUFLO0lBQzFDLE9BQU9QLDBDQUFJLENBQUNDLHlEQUFVLEVBQUU7UUFBRU8sVUFBVSxFQUFFRCxRQUFRLENBQUNDLFVBQVU7UUFBRUMsU0FBUyxFQUFFRixRQUFRLENBQUNFLFNBQVM7UUFBRUMsS0FBSyxFQUFFSCxRQUFRLENBQUNHLEtBQUs7S0FBRSxDQUFDLENBQUM7Q0FDdEg7QUFFTSxNQUFNQyxVQUFVLEdBQUcsT0FBT0osUUFBUSxHQUFLO0lBQzFDLE9BQU9QLDBDQUFJLENBQUNFLDREQUFhLEVBQUU7UUFBRVUsR0FBRyxFQUFFTCxRQUFRLENBQUNLLEdBQUc7UUFBRUYsS0FBSyxFQUFFSCxRQUFRLENBQUNHLEtBQUs7S0FBRSxDQUFDLENBQUM7Q0FDNUU7QUFFTSxNQUFNRyxlQUFlLEdBQUcsT0FBT04sUUFBUSxHQUFLO0lBQy9DLE9BQU9QLDBDQUFJLENBQUNHLDhEQUFlLEVBQUU7UUFBRVcsUUFBUSxFQUFFUCxRQUFRLENBQUNPLFFBQVE7UUFBRUosS0FBSyxFQUFFSCxRQUFRLENBQUNHLEtBQUs7S0FBRSxDQUFDLENBQUM7Q0FDeEY7QUFFTSxNQUFNSyxnQkFBZ0IsR0FBRyxPQUFPUixRQUFRLEdBQUs7SUFDaEQsT0FBT1AsMENBQUksQ0FBQ0ksK0RBQWdCLEVBQUU7UUFBRU0sS0FBSyxFQUFFSCxRQUFRLENBQUNHLEtBQUs7S0FBRSxDQUFDLENBQUM7Q0FDNUQ7QUFDTSxNQUFNTSxTQUFTLEdBQUcsT0FBT1QsUUFBUSxHQUFLO0lBQ3pDLE9BQU9QLDBDQUFJLENBQUNLLHdEQUFTLEVBQUU7UUFBRUssS0FBSyxFQUFFSCxRQUFRLENBQUNHLEtBQUs7UUFBRUksUUFBUSxFQUFFUCxRQUFRLENBQUNPLFFBQVE7S0FBRSxDQUFDLENBQUM7Q0FDbEYiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9jcm0vLi9zZXJ2aWNlcy9hdXRoc2VydmljZXMuanM/MTUyYyJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBwb3N0IH0gZnJvbSAnLi9hcGknO1xuaW1wb3J0IHsgU2lnblVwX0FQSSwgVmVyaWZ5T3RwX0FQSSwgU2V0UGFzc3dvcmRfQVBJLCBTZXRGUGFzc3dvcmRfQVBJLCBMb2dpbl9BUEkgfSBmcm9tICcuLi9jb25zdGFudC9iYXNlVXJsJztcblxuZXhwb3J0IGNvbnN0IHNpZ25VcFVzZXIgPSBhc3luYyAodXNlckRhdGEpID0+IHtcbiAgICByZXR1cm4gcG9zdChTaWduVXBfQVBJLCB7IEZpcnN0X25hbWU6IHVzZXJEYXRhLkZpcnN0X25hbWUsIExhc3RfbmFtZTogdXNlckRhdGEuTGFzdF9uYW1lLCBFbWFpbDogdXNlckRhdGEuRW1haWwgfSk7XG59XG5cbmV4cG9ydCBjb25zdCB2ZXJpZnlVc2VyID0gYXN5bmMgKHVzZXJEYXRhKSA9PiB7XG4gICAgcmV0dXJuIHBvc3QoVmVyaWZ5T3RwX0FQSSwgeyBvdHA6IHVzZXJEYXRhLm90cCwgRW1haWw6IHVzZXJEYXRhLkVtYWlsIH0pO1xufVxuXG5leHBvcnQgY29uc3Qgc2V0UGFzc3dvcmRVc2VyID0gYXN5bmMgKHVzZXJEYXRhKSA9PiB7XG4gICAgcmV0dXJuIHBvc3QoU2V0UGFzc3dvcmRfQVBJLCB7IFBhc3N3b3JkOiB1c2VyRGF0YS5QYXNzd29yZCwgRW1haWw6IHVzZXJEYXRhLkVtYWlsIH0pO1xufVxuXG5leHBvcnQgY29uc3Qgc2V0RlBhc3N3b3JkVXNlciA9IGFzeW5jICh1c2VyRGF0YSkgPT4ge1xuICAgIHJldHVybiBwb3N0KFNldEZQYXNzd29yZF9BUEksIHsgRW1haWw6IHVzZXJEYXRhLkVtYWlsIH0pO1xufVxuZXhwb3J0IGNvbnN0IGxvZ2luVXNlciA9IGFzeW5jICh1c2VyRGF0YSkgPT4ge1xuICAgIHJldHVybiBwb3N0KExvZ2luX0FQSSwgeyBFbWFpbDogdXNlckRhdGEuRW1haWwsIFBhc3N3b3JkOiB1c2VyRGF0YS5QYXNzd29yZCB9KTtcbn0iXSwibmFtZXMiOlsicG9zdCIsIlNpZ25VcF9BUEkiLCJWZXJpZnlPdHBfQVBJIiwiU2V0UGFzc3dvcmRfQVBJIiwiU2V0RlBhc3N3b3JkX0FQSSIsIkxvZ2luX0FQSSIsInNpZ25VcFVzZXIiLCJ1c2VyRGF0YSIsIkZpcnN0X25hbWUiLCJMYXN0X25hbWUiLCJFbWFpbCIsInZlcmlmeVVzZXIiLCJvdHAiLCJzZXRQYXNzd29yZFVzZXIiLCJQYXNzd29yZCIsInNldEZQYXNzd29yZFVzZXIiLCJsb2dpblVzZXIiXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///./services/authservices.js\n");

/***/ }),

/***/ "./node_modules/bootstrap/dist/css/bootstrap.css":
/*!*******************************************************!*\
  !*** ./node_modules/bootstrap/dist/css/bootstrap.css ***!
  \*******************************************************/
/***/ (() => {



/***/ }),

/***/ "./styles/globals.scss":
/*!*****************************!*\
  !*** ./styles/globals.scss ***!
  \*****************************/
/***/ (() => {



/***/ }),

/***/ "@reduxjs/toolkit":
/*!***********************************!*\
  !*** external "@reduxjs/toolkit" ***!
  \***********************************/
/***/ ((module) => {

"use strict";
module.exports = require("@reduxjs/toolkit");

/***/ }),

/***/ "axios":
/*!************************!*\
  !*** external "axios" ***!
  \************************/
/***/ ((module) => {

"use strict";
module.exports = require("axios");

/***/ }),

/***/ "next-redux-wrapper":
/*!*************************************!*\
  !*** external "next-redux-wrapper" ***!
  \*************************************/
/***/ ((module) => {

"use strict";
module.exports = require("next-redux-wrapper");

/***/ }),

/***/ "react-redux":
/*!******************************!*\
  !*** external "react-redux" ***!
  \******************************/
/***/ ((module) => {

"use strict";
module.exports = require("react-redux");

/***/ }),

/***/ "react/jsx-dev-runtime":
/*!****************************************!*\
  !*** external "react/jsx-dev-runtime" ***!
  \****************************************/
/***/ ((module) => {

"use strict";
module.exports = require("react/jsx-dev-runtime");

/***/ })

};
;

// load runtime
var __webpack_require__ = require("../webpack-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = (__webpack_exec__("./pages/_app.js"));
module.exports = __webpack_exports__;

})();