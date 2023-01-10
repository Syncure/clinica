import React from 'react'
import Layout from '../components/Layout';
import Contenedor from '../components/ui/Contenedor';
import ImagenPanel from '../components/ui/ImagenPanel';
import ItemList from '../components/ui/ItemList';
import Parrafo from '../components/ui/Parrafo';
import ParrafoPrincipal from '../components/ui/ParrafoPrincipal';
import Subtitulo from '../components/ui/Subtitulo';
import Titulo from '../components/ui/Titulo';
import blanqueamiento from '../images/UI/estetica-dental.jpg';

const Estetica = () => {
    return (
        <Layout>
            <ImagenPanel 
                image={blanqueamiento}
                alt="Odontotrends"
            />
            <Contenedor>
                <Titulo 
                    titulo="La estética dental asegura una apariencia hermosa."
                />

                <ParrafoPrincipal 
                    parrafoPrincipal="Las exigencias estéticas sobre la apariencia de las personas en nuestra sociedad han crecido. Los dientes blancos y hermosos son un signo de salud, bienestar y una apariencia juvenil, y también garantizan una confianza saludable en uno mismo."
                />

<p>
Los dientes descoloridos, los empastes de amalgama y las posiciones desfavorables de los dientes se interponen en el camino. Pero, en última instancia, existen soluciones para esto: le mostraremos y le asesoraremos sobre cada método de tratamiento individualmente.
</p>
               
<p className="text-blue-600 font-semibold text-2xl mt-10">
Diferentes métodos de tratamiento en estética dental se complementan
        </p>
                
<p>
En la Clínica Dental Odontotrends, cuidamos de su apariencia cuidada con tres métodos de tratamiento diferentes pero combinables:
</p>
         

                <ItemList 
                    item="Estética dental para dientes y encías"
                />

                <ItemList 
                    item="Blanqueo"
                />

                <ItemList 
                    item="Limpieza dental profesional"
                />

<p className="text-blue-600 font-semibold text-2xl mt-10">
¿Daña el esmalte?
        </p>
        <p>
        El blanqueamiento dental no daña el esmalte dental.Existe estudios científicos que lo respaldan y es por ello que es un tratamiento aprobado en todos los países del mundo. Millones de personas lucen hoy una sonrisa radiante y hermosa gracias al blanqueamiento dental.
        </p>

        <p className="text-blue-600 font-semibold text-2xl mt-10">
¿En qué consiste el blanqueamiento de consultorio y cuánto dura el tratamiento?
        </p>

         <p>
         Se realiza colocando un gel blanqueador sobre la superficie de los dientes que es activado por una fuente de luz láser. La sesión dura aproximadamente 45 minutos y el paciente podría requerir de una a 3 sesiones para alcanzar el resultado ideal.
        </p>
                <hr className="bg-blue-500 w-16 h-1 my-24" />
            </Contenedor>
        </Layout>
    )
}

export default Estetica
