import React from 'react'
import Layout from '../components/Layout';
import Contenedor from '../components/ui/Contenedor';
import ImagenPanel from '../components/ui/ImagenPanel';
import ItemList from '../components/ui/ItemList';
import Parrafo from '../components/ui/Parrafo';
import ParrafoPrincipal from '../components/ui/ParrafoPrincipal';
import Subtitulo2 from '../components/ui/Subtitulo2';
import Titulo from '../components/ui/Titulo';
import equipo from '../images/UI/equipo.jpg';

import MiembrosData from '../db/MiembrosData';
import Miembros from '../components/ui/Miembros';


const Equipo = () => {

    const items = MiembrosData;

    return (
        <Layout>
            <ImagenPanel 
                image={equipo}
                alt="Odontotrends equipo"
            />

            <Contenedor>
                <Titulo 
                    titulo="Equipo"
                />

                <Parrafo 
                    parrafo="Un equipo de médicos y cirujanos altamente especializados le espera en el Centro Dental de Essen. ¡Nuestros empleados competentes y motivados esperan darle la bienvenida como paciente!"
                />

                <Subtitulo2 
                    text="Odontólogos"
                />

                <div className="flex flex-wrap justify-between mb-32 " >
                    { 
                        items.map(item => (
                            <Miembros 
                                key={item.id}
                                item={item}
                            />
                        ))
                    }
                </div>
            </Contenedor>
        </Layout>
    )
}

export default Equipo
