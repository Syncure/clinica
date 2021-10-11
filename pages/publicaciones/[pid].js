import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';

import Layout from '../../components/Layout';
import Contenedor from '../../components/ui/Contenedor';
import ImagenPanel from '../../components/ui/ImagenPanel';
import Parrafo from '../../components/ui/Parrafo';
import Titulo from '../../components/ui/Titulo';
import PublicacionesData from '../../db/PublicacionesData';

const DetallesPublicacion = () => {

    const [ resultados, setResultados ] = useState({});
    const [ error, setError ] = useState(false)
    const router = useRouter();
    const { query: { pid }} = router;
    const cod = pid;
    const data = PublicacionesData;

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
        titulo,
        imagen,
        parrafo1,
        parrafo2,
        parrafo3
      } = resultados;

    return (
        <Layout>
            <ImagenPanel
                image={imagen}
                alt="Odontotrends publicaciones"
            />
            <Contenedor>
                <Titulo 
                    titulo={titulo}
                />
                <Parrafo
                    parrafo={parrafo1}
                />
                <Parrafo
                    parrafo={parrafo2}
                />
                <Parrafo
                    parrafo={parrafo3}
                />

            </Contenedor>
            
        </Layout>
    )
}

export default DetallesPublicacion
