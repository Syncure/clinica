import React from 'react';
import Layout from '../components/Layout';
import Contenedor from '../components/ui/Contenedor';
import ImagenPanel from '../components/ui/ImagenPanel';
import Info from '../components/ui/Info';
import ItemList from '../components/ui/ItemList';
import Parrafo from '../components/ui/Parrafo';
import ParrafoPrincipal from '../components/ui/ParrafoPrincipal';
import Subtitulo from '../components/ui/Subtitulo';
import Titulo from '../components/ui/Titulo';
import periimplatitis from '../images/UI/periimplatitis.jpg';

const Periimplatitis = () => {
    return (
        <Layout>
            <ImagenPanel
                image={periimplatitis}
                alt="Odontotrends periimplatitis"
            />
            <Contenedor>
                <Titulo 
                    titulo="Periimplantitis: desarrollo, prevención y tratamiento de una peligrosa enfermedad inflamatoria en el lecho del implante."
                />
                <Parrafo 
                    parrafo="Es cierto que existen varias causas posibles para el desarrollo de la periimplantitis, una enfermedad inflamatoria en el lecho del implante, que debe tratarse profesionalmente lo antes posible. Sin embargo, las principales causas son la mala higiene bucal y el uso inadecuado del implante. Es por eso que los pacientes solo deben confiar desde el principio en expertos probados en implantología y preguntar abiertamente, por ejemplo, el número de implantes utilizados cada año. En relación con el dentista individual, este número debe ser de tres dígitos en el mejor de los casos."
                />

                <Subtitulo 
                    subTitulo="La periimplantitis es similar a la periodontitis"
                />

                <Parrafo 
                    parrafo="Al igual que la enfermedad periodontal, una enfermedad infecciosa peligrosa causada por bacterias, los depósitos de placa alrededor de los implantes son la principal causa de posible inflamación. Donde la placa puede acumularse debido a una mala higiene bucal, diferentes gérmenes atacan pronto el tejido. Cuanto más gruesa es la capa de placa, más agresivos son los gérmenes que actúan inicialmente sobre la membrana mucosa allí."
                />

                <Parrafo 
                    parrafo={`Si la membrana mucosa finalmente se inflama, el dentista lo llama "mucositis". Allana el camino para una posible periimplantitis y debilita el tejido dental al reducir el flujo sanguíneo; las defensas en esta área comienzan a disminuir. Si esta situación no se reconoce y se trata, los gérmenes pronto pueden no solo inflamar la membrana mucosa alrededor del lecho del implante, sino también atacar la mandíbula más profundamente. Se desarrolla periimplantitis. Lo complicado de este desarrollo es que la enfermedad puede ser indolora durante un período de tiempo más largo.`}
                />

                <Parrafo 
                    parrafo={`Si bien la limpieza mecánica puede ayudar con la mucositis, la periimplantitis siempre debe tratarse quirúrgicamente.`}
                />

                <Info
                    text="Sabemos desde hace mucho tiempo que, aunque esta es una buena base para la salud dental, lamentablemente no es suficiente por sí sola. Porque no importa qué tan a fondo un paciente practique la higiene bucal, siempre habrá lugares que no sean accesibles para su propia limpieza. Por tanto, la asistencia profesional y el uso de instrumentos especiales como parte de la profilaxis son necesarios para una perfecta higiene bucal. Por este motivo, los pacientes responsables tienen profilaxis periódica realizada por el dentista o el especialista correspondiente."
                />

                <Parrafo 
                    parrafo="En el campo de la implantología, la situación es que los implantes pueden tener estructuras muy diferentes y no todos son igualmente fáciles de limpiar. La corona del diente visible se coloca sobre el implante, que está firmemente anclado en la mandíbula. Este último se denomina superestructura en odontología. Su estructura puede tener un impacto significativo en la probabilidad de periimplantitis. Los movimientos más pequeños dentro de esta construcción, así como las posibles tensiones dentro del material, causan problemas con algunos implantes. Se debe prestar especial atención a algunos implantes de composite. Porque estos forman cavidades en las que se depositan los gérmenes. Entonces, es casi imposible que los pacientes limpien adecuadamente estas áreas inaccesibles por sí mismos.Cuanto menos higiénica es la corona del diente, mayor es el riesgo de mucositis con periimplantitis posterior."
                />
            </Contenedor>
        </Layout>
    )
}

export default Periimplatitis
