import React from 'react'
import Layout from '../components/Layout';
import Contenedor from '../components/ui/Contenedor';
import ImagenPanel from '../components/ui/ImagenPanel';
import ItemList from '../components/ui/ItemList';
import Parrafo from '../components/ui/Parrafo';
import ParrafoPrincipal from '../components/ui/ParrafoPrincipal';
import Subtitulo from '../components/ui/Subtitulo';
import Titulo from '../components/ui/Titulo';
import dentadura from '../images/UI/dentadura-postiza.jpg';

const Postiza = () => {
    return (
        <Layout>
            <ImagenPanel 
                image={dentadura}
                alt="Odontotrends dentadura postiza"
            />

            <Contenedor>
                <Titulo 
                    titulo="Dentaduras postizas exitosas con incrustaciones, coronas, puentes y carillas"
                />
                <ParrafoPrincipal 
                    parrafoPrincipal="Además del objetivo principal de poder masticar mejor, las dentaduras postizas insertadas y fabricadas por profesionales cumplen desde hace mucho tiempo con los más altos estándares estéticos. Sin embargo, también son importantes los diagnósticos fiables por adelantado y un laboratorio dental de última generación. Aquí, el Essen Dental Center puntúa con diagnósticos tridimensionales y un laboratorio dental maestro, lo que garantiza una colaboración rápida y sin complicaciones al más alto nivel."
                />

                <Subtitulo
                   subTitulo="Lo que los pacientes esperan hoy con razón de las prótesis dentales modernas"
                />

                <Parrafo 
                    parrafo="Las dentaduras deben: "
                />

                <ItemList 
                    item="Lucir natural y hermosa."
                />

                <ItemList 
                    item="Ser biológicamente compatible."
                />

                <ItemList 
                    item="Ser resiliente, estable y resistente."
                />


                <ItemList 
                    item="Encajar armoniosamente en las filas de dientes."
                />

                <ItemList 
                    item="Asegurar a largo plazo que todo se pueda masticar."
                />

                <ItemList 
                    item="Asegurar una buena higiene bucal."
                />

                <Subtitulo 
                    subTitulo="Las soluciones de prótesis dentales del Dental Center Essen para unos dientes bonitos y sanos"
                />

                <ItemList 
                    item="Incrustaciones de cerámica como empastes invisibles"
                />

                <ItemList 
                    item="Coronas y puentes de cerámica, fabricados individualmente por expertos"
                />

                <ItemList 
                    item="Carillas de cerámica: Corrigen si algo está descolorido, torcido o astillado en la región anterior. Las carillas son cubiertas cerámicas translúcidas delgadas como una oblea."
                />
            </Contenedor>
        </Layout>
    )
}

export default Postiza
