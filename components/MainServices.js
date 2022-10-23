import React, { useState, useEffect } from 'react';
import Image from "next/image";
import implante from '../images/icons/implante-dental.svg';
import seguro from '../images/icons/seguro-dental.svg';
import practica from '../images/icons/practica.svg'
import silla from '../images/icons/silla-de-dentista.svg';
import taladro from '../images/icons/taladro-dental.svg';
import linterna from '../images/icons/lampara-de-cabeza.svg';
import { useRouter } from 'next/router'

const data = [
    {   
        id : 1,
        image : implante,
        label : 'Cirugía oral',
        path : 'cirugia-oral',
        info: 'Los cirujanos orales de la Clínica Dental Odontotrends continúan su formación posteriormente para que nuestros pacientes siempre puedan ser tratados de forma segura utilizando los últimos conocimientos médicos y métodos de tratamiento.'
    },
    {   
        id : 2,
        image : seguro,
        label : 'Preservación dental',
        path : 'periodoncia',
        info: 'Para prevenir, diagnosticar y tratar las diversas enfermedades y condiciones que pueden afectar los tejidos que soportan nuestros dientes'
    },
    {   
        id : 3,
        image : practica,
        label : 'Estética dental',
        path : 'estetica-dental',
        info: 'Los dientes blancos y hermosos son un signo de salud, bienestar y una apariencia juvenil, y también garantizan una confianza saludable en uno mismo.'
    },
    {   
        id : 4,
        image : silla,
        label : 'Clínica dental',
        path : 'clinica-dental',
        info: 'El cuidado es muy importante en la Clínica Dental Odontotrends. Usamos las instalaciones de la clínica dental para el tratamiento hospitalario de nuestros pacientes privados.'
    },
    {   
        id : 5,
        image : linterna,
        label : 'Laboratorio',
        path : 'laboratorio-dental',
        info: 'Nuestro laboratorio dental está equipado con la última tecnología y está a la vanguardia de la odontología digital. Nuestros técnicos dentales están capacitados para trabajar con los últimos sistemas de fresado y diseño digital.'
    },
    {   
        id : 6,
        image : taladro,
        label : 'Profilaxis',
        path : 'profilaxis',
        info:'La profilaxis dental periódica por parte del dentista es la base para unos dientes sanos'
    },


]




const MainServices = () => {

    const [ mensaje, setMensaje ] = useState(false);
    const router = useRouter()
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
                    <button 
                        key={item.id} 
                        className="sm:ml-1 cursor-pointer mt-2 transition duration-500 ease-in-out transform  hover:-translate-y-1 hover:scale-110 active:border-b-2" 
                        onClick={() => router.push(`/${item.path}`)}
                    >   
                        <div className="lg:mx-10 sm:mx-2">
                                <div className="items-center text-center focus:outline-none focus:ring-4 ">
                                    
                                        <Image className="w-5 h-5" src={item.image} alt={item.label} />
                                         
                                    
                                </div> 
                                <div className="mt-2 w-full h-full">
                                    <p className="text-center sm:text-xs md:text-sm text-black sm:inline hidden">{item.label}</p>
                                    <p className="text-center text-greenCustom-dark text-xs">{item.info}</p>
                                </div>
                                
                        </div>
                    </button> 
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