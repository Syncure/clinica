import React from 'react';
import Layout from '../components/Layout';
import Contenedor from '../components/ui/Contenedor';
import ImagenPanel from '../components/ui/ImagenPanel';
import ItemCheck from '../components/ui/ItemCheck';
import ItemList from '../components/ui/ItemList';
import Parrafo from '../components/ui/Parrafo';
import ParrafoPrincipal from '../components/ui/ParrafoPrincipal';
import Subtitulo from '../components/ui/Subtitulo';
import Titulo from '../components/ui/Titulo';
import referente from '../images/UI/referente.jpg';


const Referente = () => {
    return (
        <Layout>
            <ImagenPanel
                image={referente}
                alt="Odontotrends"
            />
            <Contenedor>
                    <Titulo 
                        titulo='Referente'
                    />
                    <ParrafoPrincipal
                        parrafoPrincipal='Estaremos encantados de que se acerque a nosotros como co-tratador de sus pacientes y podamos ganarnos su confianza como compañeros y socios. 
                        Para las prácticas de referencia, el departamento de cirugía oral de la Clínica Dental Odontotrends ofrece amplios servicios en cirugía oral e implantología para pacientes ambulatorios.'
                    />

                    <Parrafo 
                        parrafo='Estaremos encantados de que se acerque a nosotros como co-tratador de sus pacientes y podamos ganarnos su confianza como compañeros y socios. 
                        Para las prácticas de referencia, el departamento de cirugía oral de la Clínica Dental Odontotrends ofrece amplios servicios en cirugía oral e implantología para pacientes ambulatorios.'
                    />

                    <Subtitulo 
                        subTitulo='Gama de servicios'
                    />

                    <ItemCheck 
                        item='Sólida formación dental, implantológica y quirúrgica'
                    />

                    <ItemCheck 
                        item='Resecciones de la punta de la raíz según el Prof. Kim y el Dr. Velvert bajo el microscopio quirúrgico'
                    />

                    <ItemCheck 
                        item='Resecciones clásicas de la punta de la raíz'
                    />

                    <Parrafo 
                        parrafo='Todas las operaciones se llevan a cabo microquirúrgicamente utilizando los últimos métodos, si es necesario bajo el microscopio quirúrgico.'
                    />

                    <Titulo 
                        titulo='DVT Centre Essen'
                    />

                    <Subtitulo 
                        subTitulo='Tomografía de volumen (TVP) digital (o dental): tecnología 3D de última generación para diagnósticos y operaciones fiables'
                    />

                    <Parrafo 
                        parrafo='La tomografía computarizada (TC) fue ayer, en la Clínica Dental Odontotrends utilizamos la tomografía de volumen (TVP) digital (o dental), la tecnología de rayos X digital más moderna que ofrece la odontología, la medicina oral y maxilofacial. Las ventajas importantes:'
                    />

                    <p className="mb-4 text-base">
                    Pero el mercado de los implantes es confuso para la gente común. ¿En quién puede confiar realmente como paciente? En la Clínica Dental Odontotrends damos respuestas muy sencillas. Con más de 2.000 implantes que utilizamos cada año, el implantólogo de renombre tiene las siguientes características en nuestra opinión:
                    </p>

                    <ItemList 
                        item="La representación tridimensional asegura diagnósticos extremadamente fiables"
                    />

                    <ItemList 
                        item="Una simulación 3D de las intervenciones necesarias facilita una correcta planificación, lo que garantiza la máxima seguridad durante las operaciones"
                    />

                    <ItemList 
                        item="Cualquier cambio en la mandíbula, incluidos los provocados por quistes, se hace visible para nuestros especialistas. El equipo también puede identificar enfermedades del seno maxilar y ATM."
                    />

                    <ItemList 
                        item="Como parte de un tratamiento de conducto radicular, el dentista también reconoce el curso y el número de conductos radiculares."
                    />

                    <Subtitulo
                        subTitulo='Su confianza y un proceso fluido son importantes para nosotros'
                    />

                    <Parrafo 
                        parrafo='Para nuestro equipo, el bienestar del paciente es lo primero. Solo podemos lograrlo mediante el diálogo y la confianza mutua.'
                    />

                    <Parrafo 
                        parrafo='Como referidos anteriores o futuros, hacemos que derivar a sus pacientes sea lo más fácil posible. Por ejemplo, estaremos encantados de enviarle tarjetas de visita o folletos informativos de nuestra clínica con horarios de atención, números de teléfono e indicaciones para sus pacientes.'
                    />

                    <Parrafo 
                        parrafo='Para garantizar un proceso sin complicaciones, 
                        le pedimos que registre a sus pacientes con anticipación durante nuestro horario de consulta. 
                        De esta forma podemos evitar tiempos de espera innecesarios juntos. Entregue a sus pacientes todos los documentos y radiografías necesarios y no dude en contactarnos personalmente si tiene alguna pregunta. 
                        Si tenemos alguna pregunta sobre el tratamiento, nos pondremos en contacto contigo de inmediato. Estamos disponibles para usted en cualquier momento o estaremos encantados de devolverle la llamada con poca antelación. 
                        También puede enviar documentos y preguntas a nuestra clínica con anticipación por correo electrónico.'
                    />

                    <Parrafo 
                        parrafo='Manejamos emergencias en cualquier momento. Después de un tratamiento, por supuesto, le devolveremos a sus pacientes inmediatamente. ¡Actuamos en la orden de transferencia!'
                    />

                    
                    
                </Contenedor>
        </Layout>
    )
}

export default Referente
