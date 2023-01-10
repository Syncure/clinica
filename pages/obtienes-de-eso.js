import React from 'react';
import Layout from '../components/Layout';
import Contenedor from '../components/ui/Contenedor';
import ImagenPanel from '../components/ui/ImagenPanel';
import ItemList from '../components/ui/ItemList';
import Parrafo from '../components/ui/Parrafo';
import ParrafoBold from '../components/ui/ParrafoBold';
import ParrafoPrincipal from '../components/ui/ParrafoPrincipal';
import ProfileText from '../components/ui/ProfileText';
import Subtitulo from '../components/ui/Subtitulo';
import Titulo from '../components/ui/Titulo';
import odonto from '../images/UI/para-odonto.jpg'
import Info from '../components/ui/Info';

const Obtener = () => {
    return (
        <Layout>
                <ImagenPanel 
                    image={odonto}
                    alt="Odontotrends"
                />

                <Contenedor>
                    <Titulo 
                        titulo="El enfoque de nuestro trabajo dental está en las personas y en el asesoramiento informativo y transparente de nuestro experimentado equipo."
                    /> 

                    <ParrafoBold
                        parrafo="Precisión, experiencia y humanidad aseguran el éxito del tratamiento."
                    />    

                    <Parrafo 
                        parrafo="La Clínica Dental Odontotrends es el centro especializado en implantología y periodoncia de la región. Especialistas líderes con habilidades especiales y métodos de tratamiento especiales trabajan aquí en la salud dental y las dentaduras postizas de sus pacientes altamente satisfechos."
                    />              

                    <Parrafo 
                        parrafo={`Desde la fundación de la Clínica Dental Odontotrends por el Dr. Céntrese en Jürgen Oberbeckmann. " Nuestro equipo experimentado concede gran importancia al asesoramiento informativo y transparente", dice el Dr. Abramowski, socio del centro dental. Dr. Gerckens, también socio, subraya este punto de vista: “Queremos que nuestros pacientes se sientan cómodos con nosotros. Por eso nos tomamos mucho tiempo para dar consejos y señalar alternativas de tratamiento ”. De esta manera, los pacientes reciben una atención óptima antes, durante y después del tratamiento.`}
                    /> 
                </Contenedor>
        </Layout>
    )
}

export default Obtener
