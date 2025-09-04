import React from 'react'
import styles from './copyRight.module.css'
const CopyRight = () => {
    return (
        <div
            className={styles.copyRight}>
            <small className="text-center d-flex just justify-content-center">
                2022 Prydan, Inc. All Rights Reserved.
                <span className={styles.privacy}> Privacy Policy</span></small>
        </div>
    )
}

export default CopyRight;