import React from 'react';
import Image from 'next/image';
import { useRouter } from 'next/router';
import { info } from 'autoprefixer';


const FeaturesItems = ({item}) => {

    const router = useRouter();

    const { pid, label, info, style } = item;

    // Realizar rounting dinámico
    const enviarInfo = () => {
        router.push({
            pathname: "/[pid]",
            query: { pid }
        })
    }


    return (
        <div className="my-6 mx-10 lg:mx-8 text-center">
            <div className="text-center text-2xl font-body uppercase">
                <h1  onClick={() => enviarInfo()} className={`inline-block font-bold cursor-pointer border-b-4 ${style}`}>{label}</h1>
            </div>
            
            <div className="text-center mt-6">
                <p className="my-3 text-justify text-base text-grayCustom">{info}</p>
            </div>

            <div className="flex justify-center items-center"> 
                <div onClick={() => enviarInfo()} className={`flex text-grayCustom items-center cursor-pointer hover:${style}`}>
                    <p className="text-lg">Saber mas</p>

                    <div className="">
                        <svg xmlns="http://www.w3.org/2000/svg" className="ml-5 h-8 w-5 mt-1" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                        </svg>
                    </div>
                </div>
                
                
            </div>
            
        </div>
    )
}

export default FeaturesItems
