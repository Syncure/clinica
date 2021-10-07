import React from 'react';
import Image from 'next/image';


const ImagenPanel = ({image}) => {
    
    return (
        <>
        <div className="w-screen">
            <Image
                className="object-cover object-center"
                src={image}
                height={750}
                alt="Picture of the author"
                
            />
        </div>
        </>
    )
}

export default ImagenPanel
