import React, { useState, useEffect } from 'react';
import Image from "next/image";
import implante from '../images/icons/implante-dental.svg';
import seguro from '../images/icons/seguro-dental.svg';
import practica from '../images/icons/practica.svg'
import silla from '../images/icons/silla-de-dentista.svg';
import taladro from '../images/icons/taladro-dental.svg';
import linterna from '../images/icons/lampara-de-cabeza.svg';


const data = [
    {   
        id : 1,
        image : implante,
        label : 'Cirugía oral',
        path : 'cirugia-oral',
        info: 'pero también el salto a la composición tipográfica electrónica, permaneciendo esencialmente sin cambios. '
    },
    {   
        id : 2,
        image : seguro,
        label : 'Preservación dental',
        path : 'periodoncia',
        info: 'and web page editors now use Lorem Ipsum as their default model text, and a search for lorem ipsum will uncover '
    },
    {   
        id : 3,
        image : practica,
        label : 'Estética dental',
        path : 'estetica-dental',
        info: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.'
    },
    {   
        id : 4,
        image : silla,
        label : 'Clínica dental',
        path : 'clinica-dental',
        info: 'There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form.'
    },
    {   
        id : 5,
        image : linterna,
        label : 'Laboratorio',
        path : 'laboratorio-dental',
        info: 'All the Lorem Ipsum generators on the Internet tend to repeat predefined chunks as necessary, making this the first true generator on the Internet. '
    },
    {   
        id : 6,
        image : taladro,
        label : 'Profilaxis',
        path : 'profilaxis',
        info:'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis.'
    },


]




const MainServices = () => {

    const [ mensaje, setMensaje ] = useState(false);
    
    const mostrarMensaje = (id) => {
        const filtro = data.filter(item => item.id === id)
        const { info } = filtro[0];
        setMensaje(info);
    }  

    useEffect(() => {
        mostrarMensaje(1)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 items-center text-center mt-20" >
            {
                data.map(item => (
                    <div key={item.id} className="sm:ml-1 cursor-pointer mt-2 transition duration-500 ease-in-out transform  hover:-translate-y-1 hover:scale-110 active:border-b-2" onClick={() => mostrarMensaje(item.id)}>   
                        <div className="lg:mx-10 sm:mx-2">
                                <div className="items-center text-center focus:outline-none focus:ring-4 ">
                                    <button className="md:w-16 md:h-14 sm:w-12 sm:h-12" >
                                        <Image className="w-5 h-5" src={item.image} alt={item.label} />
                                         
                                    </button>
                                </div> 
                                <div className="mt-2 w-full h-full">
                                    <p className="text-center sm:text-xs md:text-sm text-black sm:inline hidden">{item.label}</p>
                                    <p className="text-center text-greenCustom-dark text-xs">{item.info}</p>
                                </div>
                                
                        </div>
                    </div> 
                ))
            }
            
        </div>
        {/* <div>
            <p className="w-auto text-center mx-4 lg:mx-20 font-body text-blue-700 mt-6 text-xs md:text-sm">
                {   
                    mensaje
                }
            </p>
        </div>  */}
    </>
    )
}

export default MainServices;