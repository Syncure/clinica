import React from 'react';
import itemsDoct from '../../db/DoctorData';
import itemsPacientes from '../../db/PacienteData';
import itemNosotros from '../../db/NosotrosData';
import FooterPaciente from './FooterPaciente';
import FooterOdonto from './FooterOdonto';
import FooterNosotros from './FooterNosotros';


const Footer = () => {

    const odontData =  itemsDoct;
    const pacienteData = itemsPacientes;
    const nosotrosData = itemNosotros;

    // console.log(odontData);
    // console.log(pacienteData);
    // console.log(pacienteData);

    return (
        <>
            <div className="flex flex-wrap justify-center text-center font-body bg-gray-200 bg-opacity-30">

                <div className="mx-6 w-72 mt-10 text-left ">
                    <h1 className="text-xl font-semibold  text-gray-500  uppercase">Para pacientes</h1>
                    {
                        pacienteData.map(item => (
                            <FooterPaciente 
                                key={item.id}
                                item = {item}
                            />
                        ))
                    }
                </div>
                
                <div className="mx-6 w-72 mt-10 text-left ">
                    <h1 className="text-xl font-semibold text-gray-500  uppercase">Para odontólogos</h1>
                    {
                        odontData.map(item => (
                            <FooterOdonto 
                                key={item.id}
                                item = {item}
                            />
                        ))
                    }
                </div>
                
                <div className="mx-6 w-72 mt-10 text-left ">
                    <h1 className="text-xl font-semibold text-gray-500  uppercase">Sobre nosotros</h1>
                    {
                        nosotrosData.map(item => (
                            <FooterNosotros
                                key={item.id}
                                item = {item}
                            />
                        ))
                    }
                </div>
                
            </div>

            <div className="flex items-center justify-center font-body text-gray-500 bg-gray-200">
                &#9400;
                <p className=" ml-2 text-sm ">
                    
                    2021 Todos los derechos reservados
                </p>
                
            </div>
        </>
    )
}

export default Footer
