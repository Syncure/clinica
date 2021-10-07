import React from 'react';
import Contenedor from './ui/Contenedor';
import Titulo from './ui/Titulo';
import Subtitulo2 from './ui/Subtitulo2';
import Router from 'next/router';


const Resultados = ({pagina}) => {

    console.log(pagina);

    return (
        <Contenedor>
            <div className="mt-20 mb-64">
                <Titulo 
                    titulo="Estos son los enlaces relacionado a su busqueda"
                />
                <p className="hover:text-blue-600 text-xl cursor-pointer text-gray-400" onClick={() => Router.push(`/${pagina.pid}`)}>{pagina.label}</p>
            </div>
            
        </Contenedor>
    )
}

export default Resultados
