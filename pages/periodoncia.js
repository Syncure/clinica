import React from 'react';
import Layout from '../components/Layout';
import Contenedor from '../components/ui/Contenedor';
import ImagenPanel from '../components/ui/ImagenPanel';
import ItemList from '../components/ui/ItemList';
import Parrafo from '../components/ui/Parrafo';
import ParrafoPrincipal from '../components/ui/ParrafoPrincipal';
import Subtitulo from '../components/ui/Subtitulo';
import Titulo from '../components/ui/Titulo';
import periodoncia from '../images/UI/periodoncia.jpg';

const Periodoncia = () => {
    return (
        <Layout>
            <ImagenPanel 
                image={periodoncia}
                alt="Odontotrends periodoncia"
            />
            <Contenedor>
                <Titulo 
                    titulo="Curación de la enfermedad de las encías en periodoncia."
                />

                <ParrafoPrincipal 
                    parrafoPrincipal="Si le sangran las encías o siente una hinchazón incómoda en la boca, estas son señales claras de alarma que debe tomarse muy en serio. En cualquier caso, es importante acudir al dentista lo antes posible."
                />

                <Parrafo 
                    parrafo="Un dentista puede aclarar las razones del sangrado y la inflamación de las encías. Muy a menudo es la enfermedad periodontal la que necesita tratamiento. También debe saber que la enfermedad periodontal es contagiosa."
                />

                <Subtitulo 
                    subTitulo="¿Qué es la enfermedad periodontal?"
                />

                <Parrafo 
                    parrafo={`La periodontitis es una enfermedad infecciosa peligrosa causada por bacterias que recubren las encías y la superficie de los dientes con una especie de "biopelícula" que, si no se trata, se vuelve cada vez más fuerte. Cuanto más crece esta biopelícula, más agresivas también se vuelven las bacterias. Se forman bolsas de encías, en las que el tejido se inflama.`}
                />

                <Subtitulo 
                    subTitulo="¿Cómo surge la periodontitis?"
                />

                <Parrafo 
                    parrafo="Como todos los seres vivos, las bacterias también liberan productos metabólicos y de descomposición. Nuestro sistema inmunológico los ve como intrusos y trata de combatirlos. Desafortunadamente, esto también da como resultado la producción y el uso de sustancias que no solo atacan nuestro propio tejido conectivo en el aparato de sujeción de los dientes, sino también los huesos mismos."
                />

                <Subtitulo 
                    subTitulo="¿Por qué es tan peligrosa la enfermedad periodontal?"
                />

                <Parrafo 
                    parrafo="La periodontitis es peligrosa por dos razones principales: si no se trata la periodontitis, las bolsas de las encías se profundizan. Entonces, el aparato de soporte de los dientes está en grave peligro. El lecho del diente se puede destruir, los dientes se aflojan y se caen. Además, la periodontitis no tratada también puede dañar el corazón (angina de pecho) y también es un riesgo para las mujeres durante el embarazo. Porque la periodontitis aumenta el riesgo de parto prematuro."
                />

                <Subtitulo 
                    subTitulo="El programa de tratamiento profesional para la enfermedad periodontal en el Dental Center Essen comprende cinco etapas"
                />

                <Parrafo 
                    parrafo="Nuestra terapia consiste en un programa de profilaxis que lo atiende antes, durante y después del tratamiento periodontal propiamente dicho."
                />

                <Subtitulo 
                    subTitulo="La terapia en resumen:"
                />

                <ItemList 
                    item="Profilaxis integral a través de una limpieza dental profesional y una perfecta higiene bucal"
                />

                <ItemList 
                    item="El raspado convencional de placa (curetaje) elimina la colonización bacteriana en las bolsas gingivales"
                />

                <ItemList 
                    item="Además, el láser elimina el tejido gravemente inflamado, incluso en la raíz del diente; esto puede reducir significativamente la cantidad de bacterias y comenzar el proceso de curación."
                />

                <ItemList 
                    item="La atención de seguimiento constante y la profilaxis regular, preferiblemente de tres a cuatro veces al año, son muy importantes."
                />
            </Contenedor>
        </Layout>
    )
}

export default Periodoncia
