import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { FaBeer } from 'react-icons/fa';
import { eyeClose } from "../public/eyeClose.png";
import { eye } from "../public/eye.png";

const usePasswordToggle = () => {
    const [visible, setVisiblity] = useState(false);
    const Icon = (
        <button onClick={() => setVisiblity(visiblity => !visiblity)} type="button">
            {
                visible ?
                    <eyeClose />
                    :
                    <eye />

            }
        </button>

    );
    const InputType = visible ? "text" : "password";
    return [InputType, Icon];
};
export default usePasswordToggle;