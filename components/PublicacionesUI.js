import React from 'react';
import Image from 'next/dist/client/image';
import Subtitulo2 from './ui/Subtitulo2';
import Parrafo from './ui/Parrafo';
import Router  from 'next/router';

const PublicacionesUI = ({data}) => {

    const { Odontotrends, titulo, resumen, pid } = data;

    const redireccionar = () => {
        Router.push({
            pathname: "/publicaciones/[pid]",
            query: { pid }
        })
    }

    return (
        <div className="bg-gray-100 bg-opacity-30 m-6 border-2 border-blue-400 rounded-md ">
            <div className="flex md:flex-row flex-col m-2">
                <div className="flex-initial inline-flex max-h-52 max-w-sm">
                    <Image 
                        src={Odontotrends}
                        className="object-cover"
                        alt="Odontotrends"
                    />
                </div>
                
                <div className="flex-initial ml-4">
                    <p onClick={() => redireccionar()} className="cursor-pointer hover:bg-opacity-60" >
                        <Subtitulo2
                            text={titulo}
                        />
                    </p>
                    
                    <Parrafo 
                        parrafo={resumen}
                    />

                    
                </div>
                <div className="flex-end text-gray-400 mt-auto ml-auto">
                    <p className="">Publicado en dd / mm / yyyy</p>
                </div>
                
            </div>
            
            
        </div>
    )
}

export default PublicacionesUI
