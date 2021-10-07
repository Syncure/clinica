import React from 'react'

const Titulo = ({titulo}) => {
    return (
        <div>
            <h1 className="font-semibold my-8 text-2xl text-blue-600">
                {titulo}
            </h1>
        </div>
    )
}

export default Titulo
