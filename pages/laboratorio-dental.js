import React from "react";
import Layout from "../components/Layout";
import Contenedor from "../components/ui/Contenedor";
import ImagenPanel from "../components/ui/ImagenPanel";
import ItemList from "../components/ui/ItemList";
import Parrafo from "../components/ui/Parrafo";
import ParrafoPrincipal from "../components/ui/ParrafoPrincipal";
import Subtitulo from "../components/ui/Subtitulo";
import Titulo from "../components/ui/Titulo";
import laboratorio from "../images/UI/laboratorio-dental.jpg";

const Laboratorio = () => {
  return (
    <Layout>
      <ImagenPanel image={laboratorio} alt="Odontotrends" />
      <Contenedor>
        <ParrafoPrincipal parrafoPrincipal="Las dentaduras postizas de buena calidad son una buena inversión en su propia salud. Porque a través de la interacción de equipos digitales innovadores, tecnologías de fresado modernas y la competencia técnica de nuestros empleados, logramos restaurar y mantener su salud dental y, además, devolverle su sonrisa." />
        <p>Ofrecemos a nuestros pacientes toda la gama de tecnología dental:</p>

        <ItemList item="Implantes" />

        <ItemList item="Dentaduras postizas fijas o removibles" />

        <ItemList item="Técnica de fijación y telescopio" />
        <ItemList item="Coronas y puentes" />

        <ItemList item="Implantes" />
        <ItemList item="Dentaduras completas y parciales" />
        <ItemList item="Férulas dentales deportivas y de mordida" />
        <ItemList item="Tecnología láser" />
        <ItemList item="Materiales biocompatibles" />

        <p className="mt-8">
          Nuestro laboratorio dental está equipado con la última tecnología y
          está a la vanguardia de la odontología digital. Nuestros técnicos
          dentales están capacitados para trabajar con los últimos sistemas de
          fresado y diseño digital. Esto nos permite ofrecerle un servicio de
          alta calidad y una amplia gama de productos dentales.
        </p>

        <p>
          Para muchos de nuestros pacientes, el color correcto de sus dentaduras
          postizas es casi tan importante como la restauración de la función de
          masticación y mordida. Por eso determinamos el color del diente junto
          con el paciente. Nuestros experimentados técnicos dentales expertos
          llevan a cabo una determinación visual del color con diferentes
          escalas de color para definir el color correcto. Para que se pueda
          conseguir el mejor resultado, este proceso siempre se realiza a la luz
          del día, sin pintalabios, sobre los dientes limpios y desde una
          distancia de 30 centímetros.
        </p>

        <p>
          Por último, pero no menos importante: nuestros técnicos dentales se
          capacitan constantemente para estar siempre al día con la última
          tecnología en materiales y procesos.
        </p>
      </Contenedor>
    </Layout>
  );
};

export default Laboratorio;
