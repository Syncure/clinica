import React from 'react'
import FormacionItem from './FormacionItem'
import Titulo from './Titulo'

const Formacion = ({formacion}) => {
    return (
        <div>
            <Titulo 
                titulo="Formación"
            />
            {
                formacion.map(item => (
                    <FormacionItem 
                        key={item.id}
                        item={item}
                    />
                ))
            } 
        </div>
    )
}

export default Formacion
