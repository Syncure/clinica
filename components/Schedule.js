import React from 'react'

const Schedule = () => {
    return (
        <div className="w-full items-center my-20">
            <div className="max-w-screen-xl mx-auto font-body font-bold">
                <h1 className="my-10 text-center text-2xl text-blueCustom uppercase">horario de oficina</h1>
                <div className="flex justify-center items-center flex-wrap">
                    <p className="text-center mx-2 font-bold text-gray-500 text-lg">Lunes a viernes de 9:00 a.m. a 7:00 p.m.</p> 
                    <p className="text-center mx-2 font-bold text-gray-500 text-lg" >/</p>
                    <p className="text-center mx-2 font-bold text-gray-500 text-lg">Sábado de 9:00 a.m. a 2:00 p.m.</p>
                </div>
                
            </div>  
        </div>   
    )
}

export default Schedule
