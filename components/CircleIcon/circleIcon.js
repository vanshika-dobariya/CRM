// import Image from 'next/image';
import React from 'react'

const CircleIcon = ({ circleIcon, alt }) => {
    return (
        <div>
            <img className="img-fluid"
                src={circleIcon}
                alt={alt} />
        </div>
    )
}

export default CircleIcon;