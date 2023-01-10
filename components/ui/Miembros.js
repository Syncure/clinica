import React from "react";
import ImagenProfile from '../../components/ui/ImagenProfile';
import Router  from 'next/router';

const Miembros = ({item}) => {


    const { Odontotrends, cargo, nombre, pid } = item;

    const redireccionar = () => {
        Router.push({
            pathname: "/perfil-info/[pid]",
            query: { pid }
        })
    }


    return (
        <div className="my-auto w-1/4 mx-2">
            <div className="inline-flex max-w-xs">
                <ImagenProfile image={Odontotrends} />
            </div>
            
            <h1 className="font-medium text-sm text-blue-700 hover:opacity-50 cursor-pointer" onClick={() => redireccionar()} >
                {nombre}
            </h1>

            <p className="text-gray-600 mb-2 font-light">{ cargo }</p>
        </div>
    );
};

export default Miembros;
