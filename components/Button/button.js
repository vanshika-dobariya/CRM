import React from "react";
import styles from "./button.module.scss";

const CustomButton = ({ buttonText, type, disabled }) => {
  return (
    <>
      <button type={type} className={styles.button} disabled={disabled}>{buttonText}</button>
    </>
  );
};

export default CustomButton;
