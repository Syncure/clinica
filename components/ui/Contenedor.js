import React from 'react'

const Contenedor = ({children}) => {
    return (
        <div className="flex justify-center">
                <div className="w-full max-w-5xl font-body mx-4">
                    {children}
                </div>
        </div>
    )
}

export default Contenedor
