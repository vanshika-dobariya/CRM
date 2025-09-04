import React, { useState } from "react";
import Logo from "../components/Logo/logo";
import BannerImage from "../components/BannerImage/bannerImage";
import CustomButton from "../components/Button/button";
import OtpInput from "react-otp-input";
import Header from "../components/Header/header";
import styles from "./verifyOtp.module.scss";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import * as yup from 'yup';
import { useFormik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/router";
import { verifyUserAuth } from "../redux/slice/verifyOtpslice";
import { useEffect } from "react";
import { getItem } from "./api/localStorage";
import Swal from "sweetalert2";
import Link from "next/link";
import Image from "next/image";

const VerifyOtp = () => {
    const data = useSelector(state => state.data);
    const [Email, setEmail] = useState();
    const [otp, setOtp] = useState("");
    const [isdisabled, setdisabled] = useState(true);

    const dispatch = useDispatch();

    const initialValues = {
        otp: otp,
        Email: Email,
    };
    const router = useRouter();
    useEffect(() => {
        let len = otp.length
        if (len == 6) {
            setdisabled(false);
        }
        else {
            setdisabled(true);
        }
        const email = localStorage.getItem('Email');
        setEmail(email);

    });

    // const validationSchema = yup.object({
    //     otp: yup
    //         .string()
    //         .required("required"),
    // });
    const handleSubmit = (e) => {
        e.preventDefault();

        // alert("VerifyOtp success");
        dispatch(verifyUserAuth(initialValues))
            .then((res) => {
                if (res.data.message == "OTP varification successfully,Please set your password") {
                    Swal.fire({
                        position: 'center',
                        icon: 'success',
                        title: res.data.message,
                    })
                    router.replace('/setPassword')
                }
                else {
                    Swal.fire({
                        position: 'center',
                        icon: 'error',
                        title: res.data.message,
                    })

                }
            })
    }
    // const formik = useFormik({
    //     initialValues,
    //     validationSchema,
    //     onSubmit,
    // });
    return (
        <div>
            <Logo />
            <Container>
                <Form onSubmit={handleSubmit} method="POST">
                    <Row className="first-row justify-content-md-center">
                        <Col className=" col-md-6 form-main-div my-auto">
                            <div className={styles.verifySmallText}>
                                <Header headerText={"Enter OTP"} />
                            </div>
                            <div className={styles.verifySmallText}>
                                <p className={styles.smallHeading}>We have sent </p>
                                <span className={styles.smallHeading}>
                                    OTP on {Email}
                                </span>
                            </div>

                            <OtpInput
                                id="otp"
                                name="otp"
                                value={otp}
                                onChange={(otp) => setOtp(otp)}
                                numInputs={6}
                                inputStyle={styles.otpInput}

                            />
                            {/* <OtpInput
                                id="otp"
                                name="otp"
                                // value={otp}
                                justify-content-center
                                // onChange={onsubmit}
                                // onChange={handleChange}
                            
                                // onChange={(e) =>}
                                // isInputNum={true}
                                numInputs={6}
                                // onChange={setOtp}
                                // onBlur={formik.onBlur}
                                inputStyle={styles.otpInput} */}
                            {/* /> */}
                            {/* <Form.Control
                                id="otp"
                                name="otp"
                                value={formik.values.otp}
                                onChange={formik.handleChange}
                                onBlur={formik.onBlur}
                            /> */}
                            {/* </div> */}
                            {/* {formik.touched.otp && formik.errors.otp ? (
                                <div style={{ color: "#FF7C03", marginBottom: 20, }}>
                                    {formik.errors.otp}
                                </div>
                            ) : null} */}
                            <Container>
                                <CustomButton type="submit" buttonText="Verify OTP" disabled={isdisabled} />
                            </Container>
                                <div className="ms-5 mt-2">
                                        <Button className={styles.backbtn}
                                        variant='flat' onClick={() => router.push("/signUp")}>
                                        
                                        <Image src="/Vector.png" alt="vector" width={18}
                                            height={18} className='me-3' />
                                        {/* <p className={styles.smallText}> */}
                                            Back to SignUp
                                        {/* </p> */}
                                        </Button>

                                    </div>
                        </Col>
                        <Col xs="6" className="col-md-6 img-col">
                            <BannerImage
                                bannerImage={"/verify-otp.png"}
                                alt={"verifyOtpImage"}
                            />
                        </Col>
                    </Row>
                </Form>
            </Container>
        </div >
    );
};
export default VerifyOtp;
