import React from "react";
import login from "../public/login-img.png";
import { Container, Row, Col, Form } from "react-bootstrap";
import styles from "./login.module.scss";
import * as yup from "yup";
import axios from "axios";
import Logo from "../components/Logo/logo";
import { useFormik } from "formik";
import { useRouter } from 'next/router';
import { useDispatch } from "react-redux";
import CustomButton from "../components/Button/button";
import Header from "../components/Header/header";
import BannerImage from "../components/BannerImage/bannerImage";
import Image from "next/image";
import CopyRight from "../components/CopyRight/copyRight";
import { loginUserAuth } from "../redux/slice/loginslice";
import Swal from 'sweetalert2';

const Login = () => {
  const initialValues = {
    Email: "",
    Password: "",
  };

  const dispatch = useDispatch();
  const validationSchema = yup.object({
    Email: yup.string().email("Invalid email address").required("required"),
    Password: yup
      .string()
      // .max(6, "password must be 6 digit")
      .min(4, "password max more than 4 digit")
      .required("required"),
  });
  const onSubmit = (values) => {
    console.log(values);
    dispatch(loginUserAuth(values))
      .then((res) => {
        if (res.data.detail == "Invalid Username or Password") {
          Swal.fire({
            position: 'center',
            icon: 'error',
            title: res.data.detail,
          })

        }
        else {
          Swal.fire({
            position: 'center',
            icon: 'success',
            title: res.data.detail,
          })
        }
      })
  };
  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit,
  });
  const router = useRouter()

  return (
    <>
      <Container>
        <Logo />
        <Container>
          <Row className="first-row justify-content-md-center">
            <Col className=" col-md-6  my-auto form-main-div ">
              <Container className={styles.formdiv}>
                <Form onSubmit={formik.handleSubmit} className={styles.Formmaindiv}>
                  <Header headerText={"Login"} />
                  <Form.Group className="mb-4" style={{ color: "#ff7c03" }}>
                    <Form.Control
                      name="Email"
                      type="Email"
                      placeholder="Email address"

                      value={formik.values.Email}
                      onChange={formik.handleChange}
                      onBlur={formik.onBlur}
                      className={styles.formControl}
                    />
                    {formik.touched.Email && formik.errors.Email ? (
                      <div style={{ color: "#ff7c03" }}>
                        {formik.errors.Email}
                      </div>
                    ) : null}
                  </Form.Group>
                  <Form.Group className="mb-4">
                    <Form.Control
                      name="Password"
                      type="Password"
                      placeholder="Password"

                      value={formik.values.Password}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      className={styles.formControl}
                    />
                    {formik.touched.Password && formik.errors.Password ? (
                      <div style={{ color: "#ff7c07" }}>
                        {formik.errors.Password}
                      </div>
                    ) : null}
                    <p
                      onClick={() => router.push('/forgotPassword')}
                      className={styles.loginText}>Forgot Password?</p>
                  </Form.Group>
                  {/* <button onClick={()=> router.push('/')}>Login</button> */}
                  <CustomButton
                    type="submit"
                    buttonText="Login"
                    // onClick={() => router.push('/SignUp/signUp')}
                    onClick={() => router.push('/')}
                  />

                  <div className="m-3 d-flex">
                    Don't have a CRM Account?

                    <p onClick={() => router.push('/SignUp/signUp')} className={styles.span}
                    >
                      SignUp
                    </p>
                  </div>
                </Form>
              </Container>
            </Col>
            <Col xs="6" className="col-md-6">
              <BannerImage bannerImage={"/login-img.png"} alt={"loginImage"} />
            </Col>
          </Row>
        </Container>
        <CopyRight />
      </Container>
    </>
  );
};

export default Login;

