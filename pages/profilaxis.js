import React from 'react';
import Layout from '../components/Layout';
import Contenedor from '../components/ui/Contenedor';
import ImagenPanel from '../components/ui/ImagenPanel';
import ItemList from '../components/ui/ItemList';
import Parrafo from '../components/ui/Parrafo';
import ParrafoPrincipal from '../components/ui/ParrafoPrincipal';
import Subtitulo from '../components/ui/Subtitulo';
import Titulo from '../components/ui/Titulo';
import profilaxis from '../images/UI/profilaxis.jpg';

const Profilaxis = () => {
    return (
        <Layout>
            <ImagenPanel 
                image={profilaxis}
                alt="Odontotrends profilaxis"
            />
            <Contenedor>
                <Titulo 
                    titulo="Los dientes sanos solo son posibles con una profilaxis constante"
                />

                <ParrafoPrincipal 
                    parrafoPrincipal="La profilaxis dental periódica por parte del dentista es la base para unos dientes sanos."
                />

                <Parrafo 
                    parrafo="Están pasando muchas cosas en nuestra boca. Las bacterias convierten permanentemente el azúcar en ácido que ataca los dientes. Luego, cuando llegan a los dientes y encías, a menudo causan enfermedades infecciosas como caries y enfermedad periodontal."
                />

                <Parrafo 
                    parrafo="Esto conduce a lesiones en los dientes, inflamación dolorosa y, en última instancia, a la pérdida de los dientes. Es importante tomar medidas preventivas aquí. El término profilaxis dental se basa en el griego, donde la palabra prophylásso excluye el significado desde el principio . Eso es exactamente lo que queremos hacer: junto con usted, evitar de forma permanente las enfermedades infecciosas en dientes y encías."
                />

                <Subtitulo 
                    subTitulo="Por qué el mejor cuidado dental en casa no es suficiente"
                />

                <Parrafo 
                    parrafo="El cepillado regular y correcto, el uso de hilo dental u otras ayudas y los enjuagues dentales disponibles comercialmente crean un buen punto de partida para dientes sanos y encías intactas. Pero no es suficiente por sí solo. Porque los muchos lugares de sus dientes a los que no puede llegar mientras se cepilla los dientes son innumerables. La placa peligrosa se acumula una y otra vez, un hecho que, lamentablemente, no se puede evitar."
                />

                <Subtitulo 
                    subTitulo="Profilaxis en el dentista: ¡una visita cada 4-6 meses es obligatoria!"
                />

                <Parrafo 
                    parrafo="También en el Dental Center de Essen, la limpieza dental profesional es un componente importante de la higiene y la limpieza bucales. Pero no nos limitamos a eso. En su lugar, utilizamos los últimos métodos de diagnóstico y, al mismo tiempo, lo percibimos como un individuo para crear su propio programa de profilaxis dental junto con usted."
                />

                <Subtitulo 
                    subTitulo="La individualidad es importante en la profilaxis"
                />

                <Parrafo 
                    parrafo="Como paciente, nos enfocamos en usted: ¿Quizás está estresado regularmente o toma ciertos medicamentos que pueden dañar su salud dental? ¿Quizás fuma o padece una enfermedad que debe tenerse en cuenta como parte de la profilaxis? Discutiremos esto juntos y así encontraremos una buena base para su cronograma de profilaxis dental."
                />

                <Parrafo 
                    parrafo="Estamos investigando:"
                />

                <ItemList 
                    item="¿Cuánta placa se acumula en los dientes?"
                />

                <ItemList 
                    item="¿Qué tan profundos son los bolsillos de las encías?"
                />
               
                <ItemList 
                    item="¿En qué estado se encuentran los empastes, coronas o puentes existentes?"
                />
                
                <Subtitulo 
                    subTitulo="Profilaxis en el centro dental de Essen"
                />

                <Parrafo 
                    parrafo="La profilaxis para dientes sanos y buenas encías se caracteriza por en el Centro Dental de Essen"
                />

                <ItemList 
                    item="Uso de los diagnósticos más modernos."
                />

                <ItemList 
                    item="Asesoramiento individual"
                />
               
                <ItemList 
                    item="Examen de dientes y encías."
                />
                                <ItemList 
                    item="Limpieza dental profesional"
                />

                <ItemList 
                    item="Sellado y tratamiento con flúor en dientes individuales."
                />
               
                <ItemList 
                    item="Preste mucha atención a las dentaduras postizas e implantes dentales"
                />
            </Contenedor>
        </Layout>
    )
}

export default Profilaxis
