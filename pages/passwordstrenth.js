import React from "react";
import { Row, Col } from "react-bootstrap";
import CircleIcon from "../components/CircleIcon/circleIcon";

const PasswordStrengthIndicator = ({
    validity: { minChar, upperCase, lowerCase, specialChar }
}) => {
    return (
        <div className="password-meter text-left mb-4 ">
            <div className="text-muted ">

                <PasswordStrengthIndicatorItem
                    isValid={minChar}
                    text="At least 8 character long"

                />

                <PasswordStrengthIndicatorItem
                    isValid={lowerCase}
                    text="One lowercase character"
                />
                <PasswordStrengthIndicatorItem
                    isValid={upperCase}
                    text="One uppercase character"
                />
                <PasswordStrengthIndicatorItem
                    isValid={specialChar}
                    text="at least 1 special character"
                />
            </div>
        </div>
    );
};

const PasswordStrengthIndicatorItem = ({ isValid, text, }) => {
    const highlightClass = isValid
        ? "text-success d-flex"
        : isValid !== null
            ? "text-secondary d-flex"
            : "";

    return (
        <>
            <Row md='auto'>
                <Col sm={1}>
                    <div className={highlightClass} >{isValid ? <CircleIcon
                        circleIcon={"/icon-check.png"}
                        alt="circle"
                        width={20}
                        height={20}
                    /> : <CircleIcon
                        circleIcon={"/circle.png"}
                        alt="circle"
                        width={20}
                        height={20}
                    />}
                    </div>
                </Col>
                <Col className={highlightClass}>
                    {text}
                </Col>
            </Row>

        </>

    );

};

export default PasswordStrengthIndicator;