import React from 'react';
import Image from 'next/image';


const ImagenProfile = ({image}) => {
    
    return (
        <>
        <div>
                <Image
                    className="object-cover"
                    height={300}
                    width={500}
                    src={image}
                    alt="Picture of the author"
                />
            
        </div>
        
        </>
    )
}

export default ImagenProfile