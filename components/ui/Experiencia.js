import React from 'react'
import ExperienciaItem from './ExperienciaItem'

const Experiencia = ({experiencia}) => {

    return (
        <div >
            {
                experiencia.map(item => (
                    <ExperienciaItem 
                        key={item.id}
                        item={item}
                    />
                ))
            }
        </div>
    )
}

export default Experiencia
