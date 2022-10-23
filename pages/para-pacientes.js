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
import paciente from '../images/UI/para-pacientes.jpg'

const index = () => {
    return (
        <Layout>
            <ImagenPanel 
                image={paciente}
                alt="Odontotrends"
            />
            <Contenedor>
                <Titulo 
                    titulo="Precisión, experiencia y humanidad garantizan un tratamiento exitoso en odontología."
                />

                <ParrafoPrincipal 
                    parrafoPrincipal="La Clínica Dental Odontotrends es el centro de implantología y periodoncia de la región. Especialistas líderes con muchos años de experiencia, habilidades especiales y métodos de tratamiento especiales trabajan aquí en la salud dental y las dentaduras postizas de sus pacientes altamente satisfechos. La atención se centra en las personas y en el asesoramiento informativo y transparente de nuestro experimentado equipo."
                />

                <Parrafo 
                    parrafo="Si bien el moderno equipamiento técnico y médico de la Clínica Dental Odontotrends garantiza la máxima calidad, nuestros pacientes disfrutan del agradable confort de nuestras salas de tratamiento, así como de la programación profesional de los tratamientos, lo que significa que apenas hay tiempos de espera. También es importante para nosotros brindar a nuestros pacientes una atención óptima antes, durante y después del tratamiento."
                />

                <Subtitulo 
                    subTitulo="Nuestros servicios"
                />

                <Parrafo
                    parrafo="Obtenga más información sobre nuestra gama multifacética de servicios y nuestros métodos de tratamiento aquí. Si tiene alguna pregunta sobre temas específicos, no dude en contactarnos. Esperamos poder asesorarlo y pronto poder tratarlo como un paciente en una de las instalaciones más modernas y orientadas al paciente del país."
                />

                <Subtitulo
                    subTitulo="Por qué nuestros pacientes aprecian tanto la Clínica Dental Odontotrends"
                />

                <Parrafo 
                    parrafo="Muchos de nuestros pacientes vienen a la Clínica Dental Odontotrends porque"
                />

                <ItemList 
                    item="quieren prevenir correctamente la pérdida inminente de sus propios dientes"
                />

                <ItemList 
                    item="Tiene problemas protésicos y finalmente quiere implantes dentales que estén firmemente colocados."
                />

                <ItemList 
                    item="Están interesados ​​en su apariencia y, especialmente cuando se trata de dentaduras postizas, no solo quieren éxito médico sino también un ajuste estético."
                />

                <ItemList 
                    item="Tener miedo al dolor y saber que podemos eliminar de manera confiable tanto el miedo como el dolor."
                />

                <ItemList 
                    item="apreciamos nuestro trabajo para lograr un éxito duradero"
                />

                <ItemList 
                    item="saber que hablamos inglés, francés, ruso y polaco además de alemán"
                />

                <ItemList 
                    item="disfrute de la comodidad de los espacios de estacionamiento cercanos y la cafetería vecina"
                />

                <ItemList 
                    item="sentir la sensación de seguridad a través de la afiliación del centro dental al hospital Elisabeth"
                />
            </Contenedor>
        </Layout>
    )
}

export default index
