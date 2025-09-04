import React from 'react'

const BannerImage = ({ bannerImage, alt }) => {
    return (
        <div>
            <img className="img-fluid bannerImage"
                src={bannerImage}
                // width={600}
                alt={alt} />
        </div>
    )
}

export default BannerImage;