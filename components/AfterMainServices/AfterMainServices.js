import React from 'react';
import AfterMainServicesItems from './AfterMainServicesItems';
import AfterMainServicesData from '../../db/AfterMainServicesData';


const AfterMainServices = () => {
    return (
        <div className="mt-20 w-full">
            <h1 className=" text-center text-2xl text-white py-5 bg-blueCustom bg-opacity-75 font-body uppercase font-bold">El centro de implantología y periodoncia</h1>
            <div className="flex lg:justify-around flex-col lg:flex-row py-12 w-screen h-auto">
                {
                    
                    AfterMainServicesData.map( item => ( 
                         <AfterMainServicesItems
                            key={item.id}
                            item={item}
                        />
                    ))
                }
            </div>
        </div>
    )
}

export default AfterMainServices;