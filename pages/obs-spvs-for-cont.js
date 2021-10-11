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
import Subtitulo2 from '../components/ui/Subtitulo2';
import Titulo from '../components/ui/Titulo';
import observaciones from '../images/UI/observaciones-supervision.jpg';

const Observacion = () => {
    return (
        <Layout>
            <ImagenPanel
                image={observaciones}
                alt="Odontotrends observaciones supervisión"
            />

            <Contenedor>
                <Titulo 
                    titulo="Observación, supervisión (DGI / APW) y formación avanzada"
                />

                <ParrafoPrincipal 
                    parrafoPrincipal="En el Centro Dental de Essen se colocan más de 2000 implantes cada año y se realizan tratamientos quirúrgicos todos los días. El enfoque aquí está en los procesos y técnicas modernas. La TVP para intervenciones implantológicas, el microscopio quirúrgico para la resección de la punta de la raíz, la microsierra según el Prof. Khoury y la cirugía piezoeléctrica para el aumento óseo son compañeros de tratamiento diario."
                />

                <Parrafo 
                    parrafo="A menudo, hay intervenciones quirúrgicas que solo pueden llevarse a cabo en un equipo muy especializado en términos de esfuerzo y logística y plantean altas exigencias al médico y la tecnología."
                />

                <Subtitulo 
                    subTitulo="Observaciones y supervisión como parte del plan de estudios de implantología de la DGI y APW"
                />

                <Parrafo
                    parrafo="Desde 2014, ha tenido la oportunidad de realizar prácticas y supervisiones, las cuales se prescriben en el contexto del plan de estudios de implantología de la DGI y APW con el fin de lograr el enfoque en implantología, en nuestra empresa. Bajo nuestra gestión certificada, podemos emitirle el certificado de asistencia necesario si ha participado con éxito. "
                />

                <Parrafo 
                    parrafo="Esperamos su contacto."
                />

                <ProfileText 
                        nombre="Dr. medicina mella. Stefan Günther"
                        cargo="Dentista de Cirugía Bucal - Implantología"
                />

                <ParrafoBold 
                    parrafo="Entrenamiento 2021"
                />

                <Parrafo 
                    parrafo="En 2021, nuevamente le ofreceremos una variedad de oportunidades de capacitación interesantes con más de 20 eventos."
                />

                <Parrafo 
                    parrafo="Capacitación en implantología en pequeños grupos sobre temas de implantología, planificación, aumento óseo, prótesis de implantes y complicaciones, incluyendo OP EN VIVO y PRÓTESIS EN VIVO / incluso sus propios pacientes pueden ser operados como parte de la supervisión. Los Clubes de Estudios de Implantología se llevan a cabo en cooperación con los fabricantes de implantes NEOSS , Densply y BEGO ."
                />

                <Subtitulo2
                    text="Los siguientes cursos se pueden reservar en cooperación:"
                />

                <ItemList 
                    item="21 de julio"
                />

                <ItemList 
                    item="25 de agosto"
                />

                <ItemList 
                    item="15 de septiembre"
                />

                <Subtitulo2 
                    text="Revisión: Fechas de 2020"
                />

                <ItemList 
                    item="29 de enero NEOSS"
                />

                <ItemList 
                    item="12 de febrero BEGO Semados (PDF)"
                />

                <ItemList 
                    item="26 de febrero NEOS"
                />

                <ItemList 
                    item="4 de marzo NEOSS"
                />
            </Contenedor>
        </Layout>
    )
}

export default Observacion
