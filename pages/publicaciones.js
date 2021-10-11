import React, { useEffect, useState } from 'react';
import Layout from "../components/Layout";
import SlideImage from "../components/SlideImage";
import Contenedor from "../components/ui/Contenedor";
import ImagenPanel from "../components/ui/ImagenPanel";
import Parrafo from "../components/ui/Parrafo";
import Subtitulo2 from "../components/ui/Subtitulo2";
import Titulo from "../components/ui/Titulo";
import fondo from "../images/publicaciones/fondo.jpg";
import Image from 'next/image';
import PublicacionesUI from '../components/PublicacionesUI';
import PublicacionesData from '../db/PublicacionesData';
import logo from '../public/logo2.svg'

const Publicaciones = () => {

    const [ cargando, setCargando ] = useState(true)
    const [ paginaActual, setPaginaActual ] = useState(1);
    const [ totalPaginas, setTotalPaginas ] = useState(1);
    const [ comienzo, setComienzo ] = useState(1); 
    const [ limite, setLimite ] = useState(4);
    let publicaciones = [];  
    const data =  PublicacionesData; 

    useEffect(() =>  {
        if (cargando) {
            const consultar =  () => {
                setTotalPaginas(Math.ceil( data.length / 4))
    
                // publicaciones.push(data.slice(comienzo-1,limite));
                // const [ cosas ] = publicaciones
                // setItems(items.push(cosas))

                setTimeout(() => {
                    setCargando(false);   
                }, 1500);
                      
                
            }
            consultar();
        }
        
        
        // console.log(publicaciones);
        // console.log("comienzo", comienzo);
        // console.log("Limite",limite);
        // console.log("Pagina actual: ", paginaActual);
        // console.log('items: ', items);

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [paginaActual]);

    // const navegacion = () => {
    //     const array = []
    //     let i;
        
    //     i = 4 * paginaActual

    //     if (paginaActual === 1) {
    //         i = 1;
    //     }
        
    //     console.log(i);

    //     array.forEach(element => {
            
    //     });

    //     console.log(array);
    // }

    const paginaAnterior = () => {
        const nuevaPaginaActual = paginaActual - 1;
        console.log("awa");
        setComienzo(comienzo - 4)
        
        setLimite(limite - 4)

        if(limite > data.length){
            setLimite(data.length)
        }
        setPaginaActual(nuevaPaginaActual); 
        if(nuevaPaginaActual > totalPaginas) return;

        
        // navegacion();
    }

    const paginaSiguiente = () => {
        const nuevaPaginaActual = paginaActual + 1;
        
        setComienzo(comienzo + 4)
        
        setLimite(limite + 4)

        if(limite > data.length){
            setLimite(data.length)
        }

        if(nuevaPaginaActual > totalPaginas) return;

        setPaginaActual(nuevaPaginaActual); 
        
        
        
        // navegacion()
    }

    // console.log('total paginas:', totalPaginas);

    if (cargando) return (
        <div className="flex flex-col justify-center items-center w-screen h-screen">
            
            <Image
                src={logo}
                alt="Odontotrends publicaciones"
            />  
            <div className="mt-14 items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="animate-spin h-12 w-12 mx-28" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg> 
                <p className="animate-pulse text-center my-2 text-gray-800 font-bold text-lg uppercase">
                    Cargando...
                </p>
            </div>
            
        </div>
    );


    return (
        
        <Layout>
           <ImagenPanel 
                image={fondo}
           /> 
           <Contenedor>

            <div className="flex flex-col justify-center">
                {
                    data.slice(comienzo-1,limite).map(data => (
                        <PublicacionesUI 
                            key={data.id}
                            data={data}
                        />
                    ))
                }

                <div className="flex justify-center mb-8">
                    {
                        (paginaActual === 1) 
                        ?
                            null
                        :
                        (
                        <button
                            type="button"
                            className="bg-blue-500 bg-opacity-80 text-white m-2 py-3 px-2 rounded-xl hover:bg-opacity-100"
                            onClick={() => paginaAnterior()}
                        >
                            &laquo; Anterior
                        </button>
                        ) 
                    }

                    {
                        (paginaActual === totalPaginas)
                        ?
                            null
                        :
                            (
                            <button
                                type="button"
                                className="bg-blue-500 bg-opacity-80 text-white m-2 py-3 px-2 rounded-xl hover:bg-opacity-100"
                                onClick={() => paginaSiguiente()}
                            >
                                Siguiente &raquo;
                            </button>
                            )
                    }
                </div>
            </div>
                
                
                 

           
           </Contenedor>
            
        </Layout>
    )
}

export default Publicaciones
