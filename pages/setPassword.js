import React from "react";
import { Container, Row, Col, Form } from "react-bootstrap";
import Logo from "../components/Logo/logo";
import BannerImage from "../components/BannerImage/bannerImage";
import Header from "../components/Header/header";
import styles from "./setPassword.module.scss";
import CustomButton from "../components/Button/button";
import CircleIcon from "../components/CircleIcon/circleIcon";
import { useRouter } from "next/router";
import * as yup from 'yup';
import { setPasswordUserAuth } from "../redux/slice/setPasswordslice";
import { useFormik } from "formik";
import { useDispatch } from "react-redux";
import { useState } from "react";
import { useEffect } from "react";
import Image from 'next/image'
import usePasswordToggle from "./usetoggle";
import PasswordStrengthIndicator from "./passwordstrenth";
// import PasswordChecklist from "react-password-checklist"
import Swal from 'sweetalert2';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const SetPassword = () => {
    const dispatch = useDispatch();
    const [Email, setEmail] = useState();

    const isUpperRegex = /[A-Z]/;
    const isLowerRegex = /[a-z]/;
    const specialCharacterRegex = /[ !@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/;

    // const [password, setPassword] = useState('');
    const [PasswordInputType, ToggleIcon] = usePasswordToggle();
    const [passwordFocused, setPasswordFocused] = useState(false);
    const [confirmPasswordFocused, setConfirmPasswordFocused] = useState(false);
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [passwordValidity, setPasswordValidity] = useState({
        minChar: null,
        upperCase: null,
        lowerCase: null,
        specialChar: null,
    });

    const onChangePassword = password => {
        setPassword(password);

        setPasswordValidity({
            minChar: password.length >= 8 ? true : false,
            upperCase: isUpperRegex.test(password) ? true : false,
            lowerCase: isLowerRegex.test(password) ? true : false,
            specialChar: specialCharacterRegex.test(password) ? true : false
        });
    };
    const initialValues = {
        Password: password,
        confirmPassword: ""
    };
    useEffect(() => {
        let email = localStorage.getItem('Email');
        setEmail(email);
    }, []);

    // if(localStorage.getItem(null)){
    //     setEmail(null);
    // }
    // else{
    //     setEmail(localStorage.getItem('Email'));
    // }
    // data(email);

    // console.log(initialValues.Email);



    const router = useRouter();

    const validationSchema = yup.object({
        Password: yup
            .string()
            .min(8, "more than 8 digit")
            .max(12, "more than 12 digit")
            .matches(/[A-Z]/, "enter uppercase value")
            .matches(/[a-z]/, "enter Lowercase value")
            .matches(/[0-9]/, 'Password can only contain Number')
            .required("required"),
        confirmPassword: yup
            .string()
            .oneOf([yup.ref('Password'), null], 'Passwords must match')
    });

    const onSubmit = (values) => {
        const data = {
            Password: values.Password,
            Email: Email
        }
        dispatch(setPasswordUserAuth(data))
            .then((res) => {

                Swal.fire({
                    position: 'center',
                    icon: 'success',
                    title: res.data.message,
                })
                router.replace('/login')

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
                    <div className="mt-5">
                        <Row className="first-row justify-content-md-center">
                            <Col className=" col-md-6  my-auto {styles.form-main-div }">
                                <div className={styles.heading}>
                                    <Header headerText={"Set Password"} />
                                </div>
                                <Container className={styles.formdiv}>
                                    <Form onSubmit={formik.handleSubmit}>
                                        {/* <Form.Group className="mb-3">
                                            <Form.Control
                                                id="Password"
                                                name="Password"
                                                value={formik.values.Password}
                                                onChange={formik.handleChange}
                                                type="Password"
                                                placeholder="New Password"
                                                onBlur={formik.onBlur}
                                                className={styles.formControl}
                                            />
                                            {formik.touched.Password && formik.errors.Password ? (
                                                <div style={{ color: "#FF7C03" }}>
                                                    {formik.errors.Password}
                                                </div>
                                            ) : null}
                                        </Form.Group>
                                        <Form.Group className="mb-3 ">
                                            <Form.Control
                                                id="confirmPassword"
                                                name="confirmPassword"
                                                value={formik.values.confirmPassword}
                                                type="Password"
                                                // onChange={(e) => { setPassword(e.target.value) }}
                                                onChange={formik.handleChange}
                                                placeholder="Confirm Password"
                                                className={styles.formControl}
                                                onBlur={formik.onBlur}
                                            />
                                            {formik.touched.confirmPassword && formik.errors.confirmPassword ? (
                                                <div style={{ color: "#FF7C03" }}>
                                                    {formik.errors.confirmPassword}
                                                </div>
                                            ) : null}
                                        </Form.Group> */}
                                        <div>

                                            <Form.Control
                                                id="Password"
                                                name="Password"
                                                // value={formik.values.Password}
                                                // onChange={formik.handleChange}
                                                // type="Password"
                                                placeholder="New Password"
                                                onBlur={formik.onBlur}
                                                className={styles.formControl}
                                                type={PasswordInputType}
                                                value={password}
                                                onFocus={() => setPasswordFocused(true)}
                                                onChange={e =>
                                                    onChangePassword(e.target.value)
                                                }

                                            />
                                            {/* <span>
                                                {ToggleIcon}
                                            </span> */}
                                        </div>

                                        {/* {passwordFocused && (
                                            <PasswordStrengthIndicator
                                                validity={passwordValidity}
                                            />
                                        )} */}
                                        <Form.Group className="mb-3 ">
                                            <Form.Control
                                                id="confirmPassword"
                                                name="confirmPassword"
                                                type={PasswordInputType}
                                                // value={confirmPassword}
                                                // onFocus={() => setConfirmPasswordFocused(true)}
                                                // onChange={e =>
                                                //     onChangePassword(e.target.value)
                                                // }
                                                value={formik.values.confirmPassword}
                                                type="Password"
                                                onChange={(e) => { setPassword(e.target.value) }}
                                                onChange={formik.handleChange}
                                                // onChange={e =>
                                                //     onChangePassword(e.target.value)
                                                // }

                                                placeholder="Confirm Password"
                                                className={styles.formControl}
                                                onBlur={formik.onBlur}
                                            />
                                            {formik.touched.confirmPassword && formik.errors.confirmPassword ? (
                                                <div style={{ color: "#FF7C03" }}>
                                                    {formik.errors.confirmPassword}
                                                </div>
                                            ) : null}
                                        </Form.Group>
                                        {passwordFocused && (
                                            <PasswordStrengthIndicator
                                                validity={passwordValidity}
                                            />
                                        )}
                                        {/* <div>

                                            <Form.Control
                                                className={styles.formControl}
                                                placeholder="Confirm Password"
                                                type={PasswordInputType}
                                                value={password}
                                                onFocus={() => setPasswordFocused(true)}
                                                onChange={e =>
                                                    onChangePassword(e.target.value)
                                                }
                                            />
                                            <span>
                                                {ToggleIcon}
                                            </span>
                                        </div>

                                        {passwordFocused && (
                                            <PasswordStrengthIndicator
                                                validity={passwordValidity}
                                            />
                                        )} */}
                                        {/* <div className="d-flex ">
                                            <CircleIcon
                                                circleIcon={"/circle.png"}
                                                alt="circle"
                                                width={20}
                                                height={20}
                                            />

                                            <p className={styles.setSmallText}>
                                                At least 8 character long
                                            </p>
                                        </div>
                                        <div className="d-flex ">
                                            <CircleIcon
                                                circleIcon={"/circle.png"}
                                                alt="circle"
                                                width={20}
                                                height={20}
                                            />

                                            <p className={styles.setSmallText}>One lowercase character</p>
                                        </div>
                                        <div className="d-flex">

                                            <CircleIcon
                                                circleIcon={"/circle.png"}
                                                alt="circle"
                                                width={20}
                                                height={20}
                                            />

                                            <p className={styles.setSmallText}>
                                                One uppercase character</p>
                                        </div>
                                        <div className="d-flex ">
                                            <CircleIcon
                                                circleIcon={"/circle.png"}
                                                alt="circle"
                                                width={20}
                                                height={20}
                                            />

                                            <p className={styles.setSmallText}>
                                                One number,symbol or whitespace character
                                            </p>
                                        </div> */}
                                        <Container>
                                            <CustomButton
                                                type="submit"
                                                buttonText="Submit"

                                            />
                                        </Container>
                                    </Form>
                                </Container>
                            </Col>
                            <Col xs="6" className="col-md-6 img-col">
                                <BannerImage
                                    bannerImage={"/setPassword.png"}
                                    alt={" setPassword"}
                                />
                            </Col>
                        </Row>
                    </div>
                </Container>
            </Container>
        </>
    );
};

export default SetPassword;
