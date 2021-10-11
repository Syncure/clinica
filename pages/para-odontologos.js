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
import odonto from '../images/UI/para-odonto.jpg'

const index = () => {
    return (
        <Layout>
            <ImagenPanel 
                image={odonto}
                alt="Odontotrends para odontólogos"
            />
            <Contenedor>
                <Titulo
                    titulo="Para dentistas."
                />

                <ParrafoPrincipal 
                    parrafoPrincipal="El Centro Dental de Essen se caracteriza por ofrecer amplios servicios dentales, colaboración de confianza, colaboraciones exitosas y una amplia gama de oportunidades de información y capacitación."
                />

                <Parrafo 
                    parrafo="Estimados colegas,"
                />

                <Parrafo 
                    parrafo="Ya sea que ustedes mismos, como referentes, quieran contactarnos para que los manejemos en base a nuestra diversa gama de servicios junto con sus pacientes, o si están interesados ​​en una cooperación exitosa en implantología, tienen: El Centro Dental Essen es un servicio moderno y actual de la ciencia. y por lo tanto el contacto adecuado para una cooperación de confianza y agradecimiento."
                />

                <Parrafo
                    parrafo="Las perspectivas de pasantías y supervisiones (DGI / HPW) y formación aquí también son valiosas. Varias informaciones."
                />

                <Parrafo 
                    parrafo="En el campo de la cirugía bucal, tenemos derecho a formar a jóvenes compañeros para que se conviertan en especialistas en cirugía bucal."
                />

                <Parrafo
                    parrafo="Esperamos su contacto."
                />

                <hr className="my-3 bg-blue-500 w-16 h-1" />

                <ParrafoBold 
                    parrafo="Su equipo en el Dental Center Essen"
                />
            </Contenedor>
        </Layout>
    )
}

export default index

