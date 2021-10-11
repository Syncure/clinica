import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';


import Layout from '../../components/Layout';
import Contenedor from '../../components/ui/Contenedor';
import ImagenPanel from '../../components/ui/ImagenPanel';
import Parrafo from '../../components/ui/Parrafo';
import Subtitulo from '../../components/ui/Subtitulo';
import Titulo from '../../components/ui/Titulo';

import MiembrosData from '../../db/MiembrosData';
import Experiencia from '../../components/ui/Experiencia';
import Formacion from '../../components/ui/Formacion';

const Services = () => {
    
    const [ resultados, setResultados ] = useState({});
    const [ error, setError ] = useState(false)
    const router = useRouter();
    const { query: { pid }} = router;
    const cod = pid;
    const data = MiembrosData; 

    useEffect(() => {
        if(pid) {
            const filtrar = async () => {
                // console.log(cod);
                const filtro = await data.find(item => item.pid == cod);
                setResultados(filtro);
                // console.log(filtro);     
            }
            filtrar();  
        } else {
            setError(true)
        } 
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    if (Object.keys(resultados).length === 0 && !error) return "Cargando...";
    
    const {
        id,
        imagen,
        nombre,
        experiencia,
        formacion,
      } = resultados;

    return(
        <Layout>
            <ImagenPanel
                image={imagen}
                alt="Odontotrends información del perfil"
            />
            <Contenedor>
                <Titulo 
                    titulo={nombre}
                />
                <Subtitulo 
                    subTitulo="Vitae"
                />

                <Experiencia 
                    key={id}
                    experiencia={experiencia}
                />

                <Formacion
                    key={id}
                    formacion={formacion}  
                />

            </Contenedor>
            
        </Layout>
    )
}

export default Services
