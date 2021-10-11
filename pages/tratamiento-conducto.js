import React from 'react';
import Layout from '../components/Layout';
import Contenedor from '../components/ui/Contenedor';
import ImagenPanel from '../components/ui/ImagenPanel';
import ItemList from '../components/ui/ItemList';
import Parrafo from '../components/ui/Parrafo';
import ParrafoPrincipal from '../components/ui/ParrafoPrincipal';
import Subtitulo from '../components/ui/Subtitulo';
import Titulo from '../components/ui/Titulo';
import tratamiento from '../images/UI/tratamiento-conducto.jpg';

const Tratamiento = () => {
    return (
        <Layout>
            <ImagenPanel 
                image={tratamiento}
                alt="Odontotrends tratamiento conducto"
            />
            <Contenedor>
                <Titulo 
                    titulo="Métodos innovadores de tratamiento radicular y resección de la punta en endodoncia"
                />

                <ParrafoPrincipal 
                    parrafoPrincipal="La preservación del diente es la máxima de la endodoncia, que como parte de la odontología se dedica a la enfermedad del nervio del diente y del tejido en las proximidades de la raíz del diente."
                />

                <Parrafo 
                    parrafo="La caries profunda, en particular, permite que las bacterias penetren profundamente en el interior del diente. Sin embargo, los tratamientos dentales previos que se tuvieron que realizar muy cerca del nervio también pueden ser la causa de la enfermedad, así como los accidentes en los que el diente fue sometido a un fuerte golpe. En el Essen Dental Center, nos especializamos en varios procedimientos de endodoncia."
                />

                <Subtitulo 
                    subTitulo="El tratamiento de conducto puede salvar un diente enfermo"
                />

                <Parrafo 
                    parrafo="Más precisamente, este es un tratamiento de los conductos radiculares. Para hacer esto, el dentista abre la corona del diente, es decir, realiza una operación desde arriba. A continuación, se extrae el tejido inflamado y se limpian los conductos radiculares mediante varios métodos. También se pueden utilizar ultrasonido o láser. Ahora, el dentista llena el conducto radicular varias veces con un medicamento desinfectante que mata las bacterias y se supone que previene su propagación. Finalmente, se rellena el acceso al conducto radicular. Realizamos estos tratamientos bajo aumento microscópico."
                />

                <Parrafo 
                    parrafo="El tratamiento del conducto radicular suele ser la primera opción para salvar un diente que ya está enfermo en los nervios y el tejido. Debido a la gran cantidad de factores que influyen (incluida la etapa de la enfermedad, la forma de los conductos radiculares y las opciones de acceso), lamentablemente no se puede garantizar el éxito del tratamiento, incluso si la operación se lleva a cabo de manera absolutamente correcta. En tales casos, la resección de la punta a menudo puede ayudar."
                />

                <Subtitulo 
                    subTitulo="Si el tratamiento del conducto radicular no tiene éxito, la apicectomía ofrece una buena posibilidad de preservar el diente."
                />

                <Parrafo 
                    parrafo="En una resección de la punta de la raíz, el dentista extrae quirúrgicamente la punta de la raíz del diente inflamado junto con el tejido inflamado. A diferencia del tratamiento de conducto radicular, la resección apical no se accede desde arriba a través de la corona del diente, sino desde el exterior a través de la mandíbula."
                />
                <Subtitulo 
                    subTitulo="Nuestra gama de servicios en endodoncia"
                />

                <ItemList 
                    item="Tratamiento primario de endodoncia con microscopio quirúrgico y condensación vertical tibia (técnica de Schilder, etc.)"
                />

                <ItemList 
                    item="Revisión, incluso después de una apicectomía"
                />

                <ItemList 
                    item="Extracción de instrumentos fracturados"
                />

                <ItemList 
                    item="Cobertura de perforación"
                />
            </Contenedor>
        </Layout>
    )
}

export default Tratamiento
