import React from 'react';
import Layout from '../components/Layout';
import Contenedor from '../components/ui/Contenedor';
import ImagenPanel from '../components/ui/ImagenPanel';
import ItemList from '../components/ui/ItemList';
import Parrafo from '../components/ui/Parrafo';
import ParrafoPrincipal from '../components/ui/ParrafoPrincipal';
import Subtitulo from '../components/ui/Subtitulo';
import Titulo from '../components/ui/Titulo';
import clinica from '../images/UI/clinica-dental.jpg';

const Clinica = () => {
    return (
        <Layout>
            <ImagenPanel 
                image={clinica}
                alt="Odontotrends clínica dental, clinica dental"
            />
            <Contenedor>
                <Titulo 
                    titulo="Tratamiento hospitalario en la clínica dental."
                />  

                <Parrafo 
                    parrafo="El cuidado es muy importante en Essen Dental Center. Usamos las instalaciones de la clínica dental para el tratamiento hospitalario de nuestros pacientes privados. La proximidad al Hospital Elisabeth y la cooperación con el centro cardíaco de la medicina universitaria son una inmensa ventaja para nuestros pacientes privados. Porque nuestros especialistas en la clínica realizan un extenso tratamiento quirúrgico, quirúrgico oral, implantológico y protésico si es médicamente necesario."
                />  

                <Parrafo 
                    parrafo="El tratamiento con anestesia general también es posible si existe una necesidad médica. Si es necesaria una estadía corta o más larga después de una operación, nuestros pacientes privados estarán felices de ser admitidos. Los pacientes de alto riesgo experimentan la mejor atención posible y la mayor seguridad posible a través de la cooperación con las salas de los hospitales."
                />

                <Parrafo 
                    parrafo="Como clínica privada, estamos sujetos a la Sección 30 de las Regulaciones Comerciales. Los servicios enumerados aquí no están cubiertos por los seguros médicos obligatorios."
                />
            </Contenedor>        
        </Layout>
    )
}

export default Clinica
