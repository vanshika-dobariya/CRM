import React from 'react'
import styles from './smallButton.module.scss';

const SmallButton = ({ smallButtonText, onClick }) => {
    return (
        <div>
            <button className={styles.smallButton} onClick={onClick}>{smallButtonText}</button>
        </div>
    )
}

export default SmallButton;