import React from 'react';
import Layout from '../components/Layout';
import Contenedor from '../components/ui/Contenedor';
import ImagenPanel from '../components/ui/ImagenPanel';
import ItemList from '../components/ui/ItemList';
import Parrafo from '../components/ui/Parrafo';
import ParrafoPrincipal from '../components/ui/ParrafoPrincipal';
import Subtitulo from '../components/ui/Subtitulo';
import Titulo from '../components/ui/Titulo';
import centro from '../images/UI/centro-TVP.jpg';

const Centro = () => {
    console.log();
    return (
        <Layout>
            <ImagenPanel 
                image={centro}
                alt="Odontotrends TVP trombosis venosa profunda"
            />

            <Contenedor>
                <Titulo 
                    titulo="La tomografía de volumen digital (DVT) y la implantación navegada en 3D garantizan la máxima seguridad y precisión"
                />  

                <ParrafoPrincipal 
                    parrafoPrincipal="La tomografía computarizada (TC) fue ayer, pero en el Centro Dental de Essen utilizamos la tomografía de volumen (TVP) digital (o dental), la tecnología de rayos X digital más moderna que ofrece la odontología, la medicina oral y maxilofacial."
                />

                <Parrafo 
                    parrafo="Los procedimientos quirúrgicos deben ser lo más suaves posible. Esto también incluye diagnósticos extensos y precisos y una planificación óptima por adelantado. Aseguran que se pueda descartar el daño a los nervios, especialmente en la mandíbula inferior. Esto es posible con la tomografía de volumen digital. Porque la tomografía de volumen digital no solo es mucho más precisa que las radiografías panorámicas convencionales. También permite diagnósticos 3D seguros, mediante los cuales"
                />

                <ItemList 
                    item="Se especifica el número y tipo (longitud, tipo, diámetro) de los implantes que se colocarán"
                />

                <ItemList 
                    item="Determina correctamente el ángulo y la posición del futuro implante"
                />

                <ItemList 
                    item="Se comprueba la calidad ósea en la región del implante    "
                />
            </Contenedor>
        </Layout>
    )
}

export default Centro
