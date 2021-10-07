import React from 'react'

const ExperienciaItem = ({item}) => {
    return (
        <div>
            <p className="flex flex-col border-b-2 text-gray-500 text-justify text-base mb-2 pb-4">
                <span className="text-blue-700">{item.rango}</span>
                {item.text}
            </p>
        </div>
    )
}

export default ExperienciaItem
