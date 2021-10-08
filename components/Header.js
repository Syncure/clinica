import React, { useEffect, useState, useRef  } from 'react';
import Doctores from './Options/Doctores';
import Nosotros from './Options/Nosotros';
import Pacientes from './Options/Pacientes';
import Doctores__mobile from './Options/Doctores__mobile';
import Nosotros__mobile from './Options/Nosotros__mobile';
import Pacientes__mobile from './Options/Pacientes__mobile';
import Image from 'next/image';

import logo from '../public/logo3.svg'
import Search from './Search';
import Link from 'next/link';


const Header = () => {

    const [ mostrar, setMostrar ] = useState(false);
    const [ width, setWidth ] = useState(0);
    const [ condicional, setCondicional ] = useState(true);

    const mostrarMenu = () => {
        if (!mostrar){
            setMostrar(true)
            return
        }
        setMostrar(false)
    }

    const stageCanvasRef = useRef(null);

    // useEffect will run on stageCanvasRef value assignment
    useEffect( () => {
    // window.addEventListener(setCondicional(!condicional));

        // The 'current' property contains info of the reference:
        // align, title, ... , width, height, etc.
        if(stageCanvasRef.current){
            let height = stageCanvasRef.current.offsetHeight;
            let width  = stageCanvasRef.current.offsetWidth;
            console.log(width);
        }

    }, [stageCanvasRef, condicional]);


    return (
        <header className="font-body" >
            <div className="header flex items-center h-32 bg-greenCustom" role="navigation" ref = {stageCanvasRef}>
                
                <div className="header__left">
                    <div className="">
                        <Link
                            href="/"
                        >
                            <a
                                className="flex flex-col "
                            >
                                <Image src={logo} alt="Logo de la clínica" width="200" height="200" className="object-contain"/>
                                
                                {/* <p className="text-center text-lg font-body font-bold text-white mt-0 px-0  uppercase">Odontotrends</p> */}
                            </a>
                        </Link>
                    </div>
                    <div onClick={() => mostrarMenu()} className="header__left--botton cursor-pointer transition duration-300 ease-in-out hover:shadow-xl hover:bg-blueCustom-dark hover:bg-opacity-50 rounded-lg">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </div>

                </div>

                <div className="header__center">
                    <div className="header__center--left">
                         
                    </div> 
                    <div className="header__center--right">
                         
                    </div> 
                </div>
                
                <div className="header__right">
                
                    <Pacientes />
                    <Doctores /> 
                    <Nosotros />  
                    <Link href="/publicaciones">
                        <a href="" className="mr-2 px-2 py-2 outline-none text-lg font-medium text-white hover:border-current  transition ease-in-out duration-700 border-t-2 border-transparent">Publicaciones</a>
                    </Link>
                    <Link href="/contacto">
                        <a href="" className="mr-2 px-2 py-2 outline-none text-lg font-medium text-white hover:border-current  transition ease-in-out duration-700 border-t-2 border-transparent">Contacto</a>
                    </Link>
                    <Search /> 
                </div>

                {
                    mostrar && (
                        <div className="header__responsive bg-blueCustom z-20 ">
                            <Pacientes__mobile />
                            <Doctores__mobile /> 
                            <Nosotros__mobile />  
                            <Link href="/publicaciones">
                                <a href="" className="items mr-2 px-2 py-2 outline-none text-lg font-medium text-white hover:border-current  transition ease-in-out duration-700 border-t-2 border-transparent">Publicaciones</a>
                            </Link>
                            <Link href="/contacto">
                                <a href="" className="items mr-2 px-2 py-2 outline-none text-lg font-medium text-white hover:border-current  transition ease-in-out duration-700 border-t-2 border-transparent">Contacto</a>
                            </Link>
                            <Search />     
                        </div>
                    )
                }
            </div>
            
        </header>
    )
}

export default Header
