/* eslint-disable @next/next/no-img-element */
import React from 'react'
import Logo from "../components/Logo/logo";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import BannerImage from "../components/BannerImage/bannerImage";
import Header from "../components/Header/header";
import CustomButton from "../components/Button/button";
import styles from "./forgotPassword.module.scss";
import { useDispatch } from 'react-redux';
import { useFormik } from 'formik';
import * as yup from 'yup';
import Swal from 'sweetalert2';
import { setFPasswordUserAuth } from '../redux/slice/setFPasswordslice';
import { saveItem } from '../pages/api/localStorage';
import { useRouter } from 'next/router';
import Link from 'next/link';

const ForgotPassword = () => {
    const dispatch = useDispatch();
    const router = useRouter();

    const initialValues = {
        Email: ""
    }
    const validationSchema = yup.object({
        Email: yup.string().email("Invalid email address").required("required"),
    });
    const onSubmit = (values) => {
        dispatch(setFPasswordUserAuth(values))
            .then((res) => {
                if (res.data.message == "Please Check your email inbox, OTP sent successfully") {
                    saveItem("Email", values.Email);
                    Swal.fire({
                        position: 'center',
                        icon: 'success',
                        title: res.data.message,
                    })
                    router.replace('/verifyOtp')
                }
                else {
                    Swal.fire({
                        position: 'center',
                        icon: 'error',
                        title: res.data.message,
                    })
                }

            });
        // router.replace('/Login/login')
    }
    const formik = useFormik({
        initialValues,
        validationSchema,
        onSubmit,
    });
    return (
        <>
            <Container>
                <Logo />
                <Container>
                    <Row className="first-row justify-content-md-center">
                        <Col className=" col-md-6  my-auto {styles.formMainDiv }">
                            <div className={styles.headingSmallText}>
                                <Header headerText={"Reset Your Password"} />
                            </div>
                            <div className={styles.headingSmallText}>
                                <p >
                                    Please enter the email address you’d like<br /><span>
                                        your password reset information sent to.
                                    </span>
                                </p>

                            </div>
                            <Container>
                                <Form onSubmit={formik.handleSubmit}>
                                    <Form.Group className="mb-3" style={{ color: "#ff7c03" }}>
                                        <Form.Control
                                            id="Email"
                                            name="Email"
                                            type="Email"
                                            value={formik.values.Email}
                                            onChange={formik.handleChange}
                                            className={styles.formControl}
                                            placeholder="Email address"
                                            onBlur={formik.onBlur}
                                        />
                                        {formik.touched.Email && formik.errors.Email ? (
                                            <div style={{ color: "#FF7C03" }}>
                                                {formik.errors.Email}
                                            </div>
                                        ) : null}
                                    </Form.Group>


                                    <CustomButton
                                        type="submit"
                                        buttonText="Reset Your Password"
                                    // onClick={() => router.push("/signup")}
                                    />

                                    <div className={styles.vectorIcon}>
                                        <Button className={styles.backbtn}
                                            variant='flat' onClick={() => router.push("/login")}>
                                        <img src="/Vector.png" alt="vector" width={18}
                                            height={18} className='me-3' />
                                        {/* <p className={styles.smallText}> */}
                                            Back to Login
                                        {/* </p> */}
                                        </Button>

                                    </div>

                                </Form>
                            </Container>
                        </Col>
                        <Col xs="6" className="col-md-6 img-col">
                            <BannerImage
                                bannerImage={"/forgotPassword.png"}
                                alt={" setPassword"}
                            />
                        </Col>
                    </Row>
                </Container>
            </Container>
        </>
    )
}

export default ForgotPassword
