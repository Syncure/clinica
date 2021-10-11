import React from 'react';
import Layout from '../components/Layout';
import Contenedor from '../components/ui/Contenedor';
import ImagenPanel from '../components/ui/ImagenPanel';
import Parrafo from '../components/ui/Parrafo';
import ParrafoBold from '../components/ui/ParrafoBold';
import ParrafoPrincipal from '../components/ui/ParrafoPrincipal';
import ProfileText from '../components/ui/ProfileText';
import Subtitulo from '../components/ui/Subtitulo';
import Titulo from '../components/ui/Titulo';
import nosotros from '../images/UI/sobre-nosotros.jpg'

const index = () => {
    return (
        <Layout>
            <ImagenPanel 
                image={nosotros}
                alt="Odontotrends sobre nosotros"
            />
            <Contenedor>
                <Titulo
                    titulo="Precisión, experiencia y humanidad aseguran el éxito del tratamiento."
                />

                <ParrafoPrincipal 
                    parrafoPrincipal="El Centro Dental de Essen se caracteriza por ofrecer amplios servicios dentales, colaboración de confianza, colaboraciones exitosas y una amplia gama de oportunidades de información y capacitación."
                />

                <Parrafo 
                    parrafo="El Dental Center Essen es el centro especializado en implantología y periodoncia de la región. Aquí, especialistas líderes con habilidades especiales y métodos de tratamiento especiales trabajan en la salud dental y las dentaduras postizas de sus pacientes altamente satisfechos."
                />

                <Parrafo 
                    parrafo={`Desde la fundación del Dental Center Essen por el Dr. Concéntrese en Jürgen Oberbeckmann. " Nuestro equipo experimentado concede gran importancia al asesoramiento informativo y transparente", dice el Dr. Abramowski, socio del centro dental. Dr. Gerckens, también socio, subraya este punto de vista: “Queremos que nuestros pacientes se sientan cómodos con nosotros. Por eso nos tomamos mucho tiempo para dar consejos y señalar alternativas de tratamiento ”. De esta manera, los pacientes reciben una atención óptima antes, durante y después del tratamiento.`}
                />

            </Contenedor>
        </Layout>
    )
}

export default index
