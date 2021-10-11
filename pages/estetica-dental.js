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
                alt="Odontotrends estética dental"
            />
            <Contenedor>
                <Titulo 
                    titulo="La estética dental asegura una apariencia hermosa."
                />

                <ParrafoPrincipal 
                    parrafoPrincipal="Las exigencias estéticas sobre la apariencia de las personas en nuestra sociedad han crecido. Los dientes blancos y hermosos son un signo de salud, bienestar y una apariencia juvenil, y también garantizan una confianza saludable en uno mismo."
                />

                <Parrafo 
                    parrafo="Los dientes descoloridos, los empastes de amalgama y las posiciones desfavorables de los dientes se interponen en el camino. Pero, en última instancia, existen soluciones para esto: le mostraremos y le asesoraremos sobre cada método de tratamiento individualmente.   "
                />

                <Subtitulo 
                    subTitulo="Diferentes métodos de tratamiento en estética dental se complementan"
                />

                <Parrafo 
                    parrafo="En el Dental Center de Essen, cuidamos de su apariencia cuidada con tres métodos de tratamiento diferentes pero combinables:"
                />

                <ItemList 
                    item="Estética dental para dientes y encías"
                />

                <ItemList 
                    item="Blanqueo"
                />

                <ItemList 
                    item="Limpieza dental profesional"
                />

                <hr className="bg-blue-500 w-16 h-1 my-24" />
            </Contenedor>
        </Layout>
    )
}

export default Estetica
