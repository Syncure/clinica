import React from 'react';
import Layout from '../components/Layout';
import Map from '../components/Map';
import Contenedor from '../components/ui/Contenedor';
import ImagenPanel from '../components/ui/ImagenPanel';
import ItemList from '../components/ui/ItemList';
import Parrafo from '../components/ui/Parrafo';
import ParrafoPrincipal from '../components/ui/ParrafoPrincipal';
import Subtitulo from '../components/ui/Subtitulo';
import Subtitulo2 from '../components/ui/Subtitulo2';
import Titulo from '../components/ui/Titulo';
import contacto from '../images/UI/contacto.jpg';

const Contacto = () => {
    return (
        <Layout>
                <ImagenPanel 
                    image={contacto} 
                    alt="Odontotrends contacto, Contacto"
                />

                <Contenedor>
                    <Titulo 
                        titulo="Contacto"
                    />

                    <Subtitulo 
                        subTitulo="Su camino al centro dental en Essen en el Elisabeth Hospital"
                    />

                    <Parrafo 
                        parrafo="Centro de Implantología y Periodoncia
                        Herwarthstrasse 102 / esquina de Moltkestrasse
                        45138 Essen"
                    />

                    <Parrafo 
                        parrafo="Comuníquese con nosotros por teléfono.
                        De esta manera, podemos garantizar que su solicitud será procesada con prontitud y experimentará directamente los beneficios de nuestro asesoramiento competente e integral. ¡Muchas gracias!"
                    />

                    <Parrafo 
                        parrafo="Teléfono: +01 3242415"
                    />

                    <Parrafo 
                        parrafo="Correo electrónico: info@odontotrends.com"
                    />

                    <Subtitulo2 
                        text="Dirección"
                    />
                    <Parrafo 
                        parrafo="Av. Angélica Gamarra 561, Los Olivos 15302"
                    />
                    
                    <section
                        className="inline-flex min-w-[600px] min-h-screen "
                    >
                        <Map />
                    </section>
                    

                    
                </Contenedor>
        </Layout>
    )
}

export default Contacto
