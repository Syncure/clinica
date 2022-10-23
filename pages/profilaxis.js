import React from "react";
import Layout from "../components/Layout";
import Contenedor from "../components/ui/Contenedor";
import ImagenPanel from "../components/ui/ImagenPanel";
import ItemList from "../components/ui/ItemList";
import ParrafoPrincipal from "../components/ui/ParrafoPrincipal";
import Titulo from "../components/ui/Titulo";
import profilaxis from "../images/UI/profilaxis.jpg";

const Profilaxis = () => {
  return (
    <Layout>
      <ImagenPanel image={profilaxis} alt="Odontotrends" />
      <Contenedor>
        <Titulo titulo="En qué consiste la profilaxis" />
        <ParrafoPrincipal
          key={1}
          parrafoPrincipal="Es un mecanismo de prevención de enfermedades en las encías eliminando la placa bacteriana, ello incluye un beneficios adicionales como es la eliminación de manchas externas y superficiales."
        />

        <Titulo titulo="Los dientes sanos solo son posibles con una profilaxis constante" />

        <ParrafoPrincipal
          key={2}
          parrafoPrincipal="La profilaxis dental periódica por parte del dentista es la base para unos dientes sanos."
        />

        <p>
          Están pasando muchas cosas en nuestra boca. Las bacterias convierten
          permanentemente el azúcar en ácido que ataca los dientes. Luego,
          cuando llegan a los dientes y encías, a menudo causan enfermedades
          infecciosas como caries y enfermedad periodontal.
        </p>

        <p>
          Esto conduce a lesiones en los dientes, inflamación dolorosa y, en
          última instancia, a la pérdida de los dientes. Es importante tomar
          medidas preventivas aquí. El término profilaxis dental se basa en el
          griego, donde la palabra prophylásso excluye el significado desde el
          principio . Eso es exactamente lo que queremos hacer: junto con usted,
          evitar de forma permanente las enfermedades infecciosas en dientes y
          encías.
        </p>

        <p className="text-blue-600 font-semibold text-2xl mt-10">
          ¿Por qué el mejor cuidado dental en casa no es suficiente?
        </p>

        <p>
          El cepillado regular y correcto, el uso de hilo dental u otras ayudas
          y los enjuagues dentales disponibles comercialmente crean un buen
          punto de partida para dientes sanos y encías intactas. Pero no es
          suficiente por sí solo. Porque los muchos lugares de sus dientes a los
          que no puede llegar mientras se cepilla los dientes son innumerables.
          La placa peligrosa se acumula una y otra vez, un hecho que,
          lamentablemente, no se puede evitar.
        </p>
        <p>
          Profilaxis en el dentista: ¡una visita cada 4-6 meses es obligatoria!
        </p>
        <p>
          También en Odontotrends, la limpieza dental profesional es un
          componente importante de la higiene y la limpieza bucales. Pero no nos
          limitamos a eso. En su lugar, utilizamos los últimos métodos de
          diagnóstico y, al mismo tiempo, lo percibimos como un individuo para
          crear su propio programa de profilaxis dental junto con usted.
        </p>

        <p className="text-blue-600 font-semibold text-2xl mt-10">
          La individualidad es importante en la profilaxis
        </p>

        <p>
          Como paciente, nos enfocamos en usted: ¿Quizás está estresado
          regularmente o toma ciertos medicamentos que pueden dañar su salud
          dental? ¿Quizás fuma o padece una enfermedad que debe tenerse en
          cuenta como parte de la profilaxis? Discutiremos esto juntos y así
          encontraremos una buena base para su cronograma de profilaxis dental.
        </p>

        <p>Estamos investigando:</p>

        <ItemList item="¿Cuánta placa se acumula en los dientes?" />

        <ItemList item="¿Qué tan profundos son los bolsillos de las encías?" />

        <ItemList item="¿En qué estado se encuentran los empastes, coronas o puentes existentes?" />

        <p className="text-blue-600 font-semibold text-2xl mt-10">
          Profilaxis en la Clínica Dental Odontotrends
        </p>
        <p>
          La profilaxis para dientes sanos y buenas encías se caracteriza por en
          la Clínica Dental Odontotrends.
        </p>

       

        <ItemList item="Uso de los diagnósticos más modernos." />

        <ItemList item="Asesoramiento individual" />

        <ItemList item="Examen de dientes y encías." />
        <ItemList item="Limpieza dental profesional" />

        <ItemList item="Sellado y tratamiento con flúor en dientes individuales." />

        <ItemList item="Preste mucha atención a las dentaduras postizas e implantes dentales" />
      </Contenedor>
    </Layout>
  );
};

export default Profilaxis;
