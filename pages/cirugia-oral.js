import React from 'react'
import Layout from '../components/Layout';
import Contenedor from '../components/ui/Contenedor';
import ImagenPanel from '../components/ui/ImagenPanel';
import ItemList from '../components/ui/ItemList';
import Parrafo from '../components/ui/Parrafo';
import ParrafoPrincipal from '../components/ui/ParrafoPrincipal';
import Subtitulo from '../components/ui/Subtitulo';
import Titulo from '../components/ui/Titulo';
import cirugia from '../images/UI/cirugia-dental.jpg';

const Cirugia = () => {
    return (
        <Layout>
            <ImagenPanel 
                image={cirugia}
                alt="Odontotrends cirugía oral"
            />

            <Contenedor>
                <Titulo
                    titulo="Tratamiento seguro por parte del especialista en cirugía bucal"
                />

                <ParrafoPrincipal 
                    parrafoPrincipal="La especialidad de la cirugía oral se extiende a la cirugía de los dientes, la boca, los maxilares y el tejido adyacente. La cirugía oral tiene una gama enormemente amplia de tratamientos, que van desde la extracción de las muelas del juicio y la resección del ápice hasta las operaciones de los senos maxilares y los tratamientos de las glándulas salivales. La cirugía oral es altamente especializada. Para poder trabajar como cirujano oral se requieren cuatro años de formación avanzada en el campo de la cirugía dental."
                />

                <Parrafo 
                    parrafo="Los cirujanos orales del Centro Dental de Essen continúan su formación posteriormente para que nuestros pacientes siempre puedan ser tratados de forma segura utilizando los últimos conocimientos médicos y métodos de tratamiento. Descubra aquí una amplia variedad de campos, diagnósticos y métodos de tratamiento que le presentaremos a continuación."
                />

                <Subtitulo 
                    subTitulo="Muelas del juicio"
                />

                <Parrafo 
                    parrafo={`Para muchas personas, simplemente no hay suficiente espacio en la mandíbula para el crecimiento saludable de lo que se conoce como muelas del juicio. A menudo, estos cuatro dientes tardíos (el dentista los llama los "terceros molares") también están parcial o completamente encerrados por el hueso. Además, la dirección en la que crecen las muelas del juicio a menudo es insatisfactoria: a veces están desplazadas horizontal o verticalmente, es decir, inclinadas. Así que inevitablemente crecen en la dirección equivocada y luego causan problemas cada vez mayores. Por tanto, el diagnóstico precoz es importante, porque el riesgo de complicaciones aumenta con el tiempo. Por lo tanto, no es sorprendente que las muelas del juicio a menudo se extraigan ("extraen") entre las edades de 14 y 23 años.`}
                />

                <Parrafo 
                    parrafo={`Sin embargo, a más tardar, cuando las muelas del juicio causan problemas o dolor, es necesario extraerlas, es decir, extraerlas. Si un diente ya ha penetrado en la cavidad bucal, se puede extraer de forma convencional (extracción). En otros casos, cuando las muelas del juicio todavía están total o parcialmente atascadas en la mandíbula, es necesario un procedimiento quirúrgico menor.`}
                />

                <Parrafo 
                    parrafo={`Pero no debe tener miedo, porque el Dental Center Essen está en una posición ideal no solo para los procedimientos quirúrgicos y diagnósticos quirúrgicos orales modernos. También le ofrece la opción de realizarse un procedimiento necesario no solo con anestesia local, sino también bajo sedación o incluso anestesia general. Entonces, si quieres, no sentirás nada. Los expertos del Centro Dental de Essen estarán encantados de asesorarle sobre este tema.`}
                />

                <Subtitulo 
                    subTitulo="Desplazamiento y retención de dientes"
                />

                <Parrafo 
                    parrafo="En algunos pacientes, los dientes se han movido en la mandíbula para que no crezcan en la posición deseada, sino que buscan una dirección diferente y, lamentablemente, incorrecta. Los dientes desplazados también se vuelven problemáticos si se interponen en el camino de otros dientes para un crecimiento normal, causan inflamación o forman un bulto."
                />

                <Parrafo 
                    parrafo="En el caso de la retención dentaria, en cambio, la transición de los dientes de leche a los dientes permanentes es el fenómeno de un diente que no quiere erupcionar o al menos no quiere erupcionar a tiempo y quizás también deambula en el dirección incorrecta."
                />

                <Parrafo 
                    parrafo="Y además de los pacientes que tienen un diente demasiado poco en su sistema, también hay quienes tienen uno de más.

                    La causa de todos estos fenómenos son los trastornos del desarrollo. Para el cirujano oral, sin embargo, la extracción quirúrgica de tales dientes, por ejemplo, no presenta problemas. Dependiendo del grado de complicación, los pacientes pueden ser atendidos con anestesia local o general."
                />

                <Subtitulo 
                    subTitulo="Apicectomía"
                />

                <Parrafo 
                   parrafo="Hemos preparado para usted información muy detallada sobre el procedimiento quirúrgico de resección de la punta de la raíz en el área de la endodoncia."
                />

                <Subtitulo 
                    subTitulo="Correcciones de encías"
                />

                <Parrafo 
                   parrafo="Muchos pacientes están familiarizados con la sensibilidad al frío o al calor. A menudo, esto también se debe a la retracción de las encías y al correspondiente cuello largo de los dientes. Tocarlo también puede causar dolor. Aparte de eso, los cuellos de dientes largos tampoco corresponden a nuestra percepción estética. La microcirugía con anestesia local puede ayudar a eliminar la causa."
                />
            </Contenedor>
        </Layout>
    )
}

export default Cirugia
