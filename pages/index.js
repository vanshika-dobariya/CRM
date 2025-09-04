// import styles from '../styles/Home.module.css'
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Switch,
} from "react-router-dom";
import Login from "./login";
import SignUp from "./signUp";
import VerifyOtp from "./verifyOtp";
import SetPassword from "./setPassword";
// import ForgotPassword from "./forgotPassword";
import { useRouter } from 'next/router'
import "@fontsource/chakra-petch"

import Landing from "./landing";
// import Sidenav from "./sidebar";
// import Sidebar from "./sidebar";

export default function Home() {
  const router = useRouter()

  return (
    <>
      {/* <SetPassword /> */}
      {/* <SignUp/> */}
      <Landing/>
      {/* <Sidenav/> */}
      {/* <Sidebar/> */}
      {/* <Login /> */}
      {/* <Routes>
        <Route exact path="/" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/verifyOtp" element={<VerifyOtp />} />
      </Routes> */}

    </>
  )
}
