import React from 'react'
import { useRouter } from 'next/router'
import Logo from '../components/Logo/logo';
import { Container, Col, Row, Image } from 'react-bootstrap'
import SmallButton from '../components/Button/SmallButton/smallButton'
import BannerImage from '../components/BannerImage/bannerImage';
import styles from './landing.module.scss';
const Landing = () => {
    const router = useRouter()
    return (
        <div>
            <Container>
                <Row ro>
                    <Col sm={9}>
                        <Logo />
                    </Col>
                    <Col sm={3}>
                        <Row>
                            <Col xs={6} className="p-3">
                                <SmallButton smallButtonText={"Sign-in"} onClick={() => router.push('/login')} />
                            </Col>
                            <Col sm={4} className="p-3 me-4">
                                <SmallButton smallButtonText={"Sign-up"} onClick={() => router.push('/signUp')} />
                            </Col>
                        </Row>
                    </Col>
                </Row>
                <Row sx="auto" className={styles.bannerRow}>
                    <Col sm={7} className={styles.fCol}>
                        <div className={styles.textDiv}>
                            <div className='mt-5 mx-5'>
                                <text className={styles.bannerText}>Make Customer experience
                                    smarter with intelligent
                                    servies.
                                </text>
                            </div>

                            <div className='mt-5 ms-5'>

                                <SmallButton smallButtonText={"Learn More"} />
                            </div>
                        </div>
                    </Col>
                    <Col sm={5} className={styles.sCol}>
                        <div className={styles.bannerImg}>
                            <BannerImage bannerImage={"/landing-img.png"} alt={"landingImage"} />
                        </div>
                    </Col>
                </Row>
            </Container>
            <div>
                <Image fluid
                    src='/landing-border.png'
                    className={styles.border}
                />
            </div>
        </div>
    )
}
export default Landing;