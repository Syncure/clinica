import React from 'react'
import Image from 'next/image';
import { useRouter } from 'next/router';
import ImagenPanel from '../ui/ImagenPanel';

const AfterMainServicesItems = ({item}) => {
    
    const router = useRouter();

    const {id ,pid, label, image, style } = item;

    // Realizar rounting dinámico
    const enviarInfo = () => {
        router.push({
            pathname: `/${pid}`
        })
    }


    return (
        <div className="relative max-w-lg mx-auto">
            <div className="flex w-full justify-center">
                
                <div className="inline-flex h-full">
                {/* <ImagenPanel 
                   image={image}
                   alt="Odontotrends items"
                /> */}
                   <Image className="object-cover" width="600" height="400" src={image} alt="Odontotrends items"/>
                </div>
            </div>
            <div className="absolute w-full top-0 bottom-0 right-0 left-0">
                <div className={`flex justify-around items-center h-full  ${style} text-center`}>
                    
                        <button onClick={() => enviarInfo()} className={`flex text-center items-center cursor-pointer font-body text-white text-lg font-semibold transition delay-150 duration-300 ease-in-out hover:${style}`}>{label}</button>
                        
                        {/*<span className="cursor-pointer" >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 border-2 rounded-xl border-white text-white  hover:border-gray-200 hover:text-gray-200" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                            </svg>
                        </span> */}
                        
                </div>
            </div>
            
            
        </div>
    )
}

export default AfterMainServicesItems
