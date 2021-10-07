import React from 'react';
import AfterMainServicesItems from './AfterMainServicesItems';
import AfterMainServicesData from './AfterMainServicesData';


const AfterMainServices = () => {
    return (
        <div className="mt-20">
            <h1 className=" text-center text-2xl text-white py-5 bg-blueCustom bg-opacity-75 font-body uppercase font-bold">El centro de implantología y periodoncia</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 w-full mt-20 h-auto">
                {
                    
                    AfterMainServicesData.map(item => ( 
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