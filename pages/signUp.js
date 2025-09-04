import React, { useEffect, useState } from "react";
import Logo from "../components/Logo/logo";
import Header from "../components/Header/header";
import { Container, Row, Col, Form, Alert } from "react-bootstrap";
import CustomButton from "../components/Button/button";
import BannerImage from "../components/BannerImage/bannerImage";
import styles from "./signUp.module.scss";
import { useRouter } from "next/router";
import CopyRight from "../components/CopyRight/copyRight";
import { useDispatch, useSelector } from "react-redux";
import { signUpUserAuth } from "../redux/slice/signupslice";
import * as yup from 'yup';
import { useFormik } from "formik";
import { saveItem } from "./api/localStorage";
import Swal from "sweetalert2";
const SignUp = () => {
  const dispatch = useDispatch();
  const [inputs, setInputs] = useState({});


  const initialValues = {
    First_name: "",
    Last_name: "",
    Email: "",
  };
  const router = useRouter();
  const validationSchema = yup.object({
    First_name: yup
      .string()
      .min(2, "Must be 2 Character")
      .matches(/^[A-Za-z ]*$/, 'Please enter valid name')
      .required("required"),
    Last_name: yup
      .string()
      .min(3, "Must be 3 Character")
      .matches(/^[A-Za-z ]*$/, 'Please enter valid name')
      .required("required"),
    Email: yup.string().email("Invalid email address").required("required"),
  });
  const onSubmit = (Values) => {
    // alert("SignUp success");

    dispatch(signUpUserAuth(Values)).then((res) => {
      if (res.data.message == "Please Check your email inbox, OTP sent successfully") {
        saveItem("Email", Values.Email);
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
  }
  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit,
  });
  return (
    <>
      <Logo />
      <Container>
        <Row className="first-row justify-content-center">
          <Col className=" col-md-6 form-main-div my-auto">
            <Header headerText={"Create your free account"} />
            <Container className={styles.formDiv}>
              <Form onSubmit={formik.handleSubmit} method="POST">
                <Form.Group className="mb-4">
                  <Row className="pl-5">
                    <Col className="mb-3 d-flex">
                      <div className="col-md-3 mb-3 me-2">
                        <Form.Control
                          id="First_name"
                          name="First_name"
                          type="text"
                          value={formik.values.First_name}
                          className={styles.formControl}
                          onChange={formik.handleChange}
                          placeholder="First name"
                          onBlur={formik.onBlur}
                        />
                        {formik.touched.First_name && formik.errors.First_name ? (
                          <div style={{ color: "#FF7C03" }}>
                            {formik.errors.First_name}
                          </div>
                        ) : null}
                      </div>
                      <div className="col-md-3">
                        <Form.Control
                          id="Last_name"
                          name="Last_name"
                          type="text"
                          value={formik.values.Last_name}
                          onChange={formik.handleChange}
                          className={styles.formControl}
                          placeholder="Last Name"
                          onBlur={formik.onBlur}
                        />
                        {formik.touched.Last_name && formik.errors.Last_name ? (
                          <div style={{ color: "#FF7C03" }}>
                            {formik.errors.Last_name}
                          </div>
                        ) : null}
                      </div>
                    </Col>
                  </Row>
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
                  buttonText="Sign Up"
                />
              </Form>
              <div className="m-3 d-flex">
                Have an account?
                <p onClick={() => router.push("/login")} className={styles.signIn}>
                  Sign in
                </p>
              </div>
            </Container>
          </Col>
          <Col xs="6" className="col-md-6 img-col" >
            <BannerImage bannerImage={"/signup-img.png"} alt={"signUpImage"} />
          </Col>
        </Row>
        <CopyRight />
      </Container>
    </>
  );
};
export default SignUp;