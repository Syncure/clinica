import React from 'react'

const FormacionItem = ({item}) => {
    return (
        <div>
            <p className="flex flex-col text-gray-500 text-justify text-base mb-2 pb-4">
                <span className="text-blue-700">{item.instituto}</span>
                {item.texto}
            </p>
        </div>
    )
}

export default FormacionItem
