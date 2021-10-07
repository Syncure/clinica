import React, { useState, useEffect } from 'react';
import Layout from "../components/Layout";
import { useRouter } from 'next/router';
import usePages from '../hook/usePages';
import Resultados from '../components/Resultados';
import Titulo from '../components/ui/Titulo';
import { SunIcon } from '@heroicons/react/solid';
import Subtitulo2 from '../components/ui/Subtitulo2';
import Contenedor from '../components/ui/Contenedor';

const Buscar = () => {

    
    const router = useRouter();
    const { query: { q }} = router;

    // Todas la paginas
    const { paginas } = usePages(); 
    const [ resultados, guardarResultados ] = useState([]);

    
    useEffect(() => {
        let filtro;
        try {
            const busqueda = q.toLowerCase();
            filtro = paginas.filter(pagina => {
              return(
                pagina.label.toLowerCase().includes(busqueda) ||
                pagina.pid.toLowerCase().includes(busqueda)
              )
            });  
        } catch (error) {
            console.log(error);  
        }
        
        guardarResultados(filtro);
    }, [q, paginas]);

    if (!resultados) return router.push('/')
    
    return (
        <Layout>
            <div className="z-50">
                { resultados.length !== 0 
                ?
                    resultados.map(resultado => (
                        <Resultados 
                            key={resultado.id}
                            pagina={resultado}
                        />
                    ))
                : 
                    (
                        <Contenedor>
                            <div className="mt-20 mb-64 z-50">
                                <Titulo 
                                    titulo="Lo sentimos, no se encontraron enlaces con su término de búsqueda"
                                />

                                <Subtitulo2 
                                    text="Le invitamos a ingresar otro término o navegar en nuestras opciones"
                                />
                            </div>
                        </Contenedor>
                    )
                }
            </div>
            
        </Layout>
    )
}

export default Buscar
