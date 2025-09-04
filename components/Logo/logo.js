import React from 'react'
import {
    Navbar,
    Container,
} from "react-bootstrap";
import Image from 'next/image'

const Logo = () => {
    return (
        <div>
            <Container>
                <Navbar bg="tranparent">
                    <Container>
                        <Navbar.Brand href="/">
                            <Image
                                src="/logo.png"
                                width="134"
                                height="80"
                                alt="logo"
                            />
                        </Navbar.Brand>
                    </Container>
                </Navbar>
            </Container>
        </div>
    )
}

export default Logo;