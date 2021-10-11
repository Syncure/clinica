import React from 'react'
import Layout from '../components/Layout';
import Contenedor from '../components/ui/Contenedor';
import ImagenPanel from '../components/ui/ImagenPanel';
import ItemList from '../components/ui/ItemList';
import Parrafo from '../components/ui/Parrafo';
import ParrafoPrincipal from '../components/ui/ParrafoPrincipal';
import Subtitulo from '../components/ui/Subtitulo';
import Titulo from '../components/ui/Titulo';
import ronquidos from '../images/UI/ronquidos.jpg';

const Terapia = () => {
    return (
        <Layout>
            <ImagenPanel
                image={ronquidos}
                alt="Odontotrends terapia de ronquidos"
            />    

            <Contenedor>
                <Titulo 
                    titulo="Terapia de ronquidos"
                />

                <ParrafoPrincipal 
                    parrafoPrincipal="Los que roncan viven peligrosamente. Pero en el Centro Dental de Essen se puede ayudar a los afectados de una forma muy sencilla."
                />

                <Parrafo
                    parrafo="La calidad del sueño se ve perturbada permanentemente por los ronquidos: el cerebro desencadena repetidamente reacciones de despertar debido a la interrupción del suministro de oxígeno, que están destinadas a proteger el ronquido de la asfixia. Aumenta el riesgo de ataques cardíacos y accidentes cerebrovasculares. En el Centro Dental de Essen, los afectados reciben ayuda de una forma muy sencilla en lugar de una operación. Usamos la terapia del ronquido intraoral para la apnea leve a moderada."
                />

                <Parrafo 
                    parrafo="Un sueño saludable se ve diferente a despertarse una y otra vez y jadear para respirar. Si roncar es lo suficientemente incómodo para quienes lo rodean, las pausas frecuentes en la respiración con pausas de más de diez segundos (apnea obstructiva) significan un riesgo grave para la salud. Paralelamente al aumento del riesgo de ataque cardíaco y accidente cerebrovascular, el rendimiento de los afectados disminuye drásticamente durante el día. También existe la amenaza de depresión."
                />

                <Subtitulo 
                    subTitulo="La mejor forma de contrarrestar la apnea del sueño es con profesionales de diversas disciplinas."
                />

                <Parrafo 
                    parrafo="En primer lugar, le damos la bienvenida al Centro Dental en Essen para un examen dental de sus dientes y articulaciones de la mandíbula. A esto le siguen diagnósticos adicionales, en los que un médico del sueño en el laboratorio del sueño determina la gravedad del trastorno. Además, se debe consultar a un neurólogo, un otorrinolaringólogo y un internista a la hora de preparar la forma de terapia para que pronto puedas volver a dormir bien y empezar bien el día descansado."
                />  
            </Contenedor>
        </Layout>
    )
}

export default Terapia
