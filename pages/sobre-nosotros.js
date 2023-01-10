import React from "react";
import Layout from "../components/Layout";
import Contenedor from "../components/ui/Contenedor";
import ImagenPanel from "../components/ui/ImagenPanel";

import Titulo from "../components/ui/Titulo";
import ItemList from "../components/ui/ItemList";

import equipo from "../public/panel-uno.jpeg";
const SobreNosotros = () => {
  return (
    <Layout>
      <ImagenPanel image={equipo} alt="Odontotrends" />
      <Contenedor>
        <p className="text-blue-600 font-semibold text-2xl mt-10">
          ¿Quiénes somos?
        </p>
        <p>
          Somos Odontotrends S.A.C.{" "}
          <strong>
            una empresa dedicada a la salud bucal, que brinda servicios de
            calidad,
          </strong>{" "}
          con un equipo de profesionales altamente calificados, que se
          comprometen a brindar un servicio de excelencia,{" "}
          <strong>con un trato personalizado y amable,</strong> para satisfacer
          las necesidades de nuestros pacientes.
        </p>

        <p className="text-blue-600 font-semibold text-2xl mt-10">Misión</p>
        <p>
          <strong>Brindar servicios odontológicos multidisciplinario</strong>{" "}
          considerando los siguientes objetivos principales:
        </p>
        <ItemList item="Brindar un servicio de calidad, con un trato personalizado y amable." />
        <ItemList item="Brindar solución efectiva a los problemas bucales de nuestros clientes." />
        <ItemList item="Concientizar a la sociedad sobre la importancia y necesidad del cuidado bucal." />
        <ItemList item="Mejorar la eficiencia y efectividad de nuestros servicios a través de la investigación, desarrollo e implementación de nuevas técnicas y materiales odontológicas" />

        <p className="text-blue-600 font-semibold text-2xl mt-10">Visión</p>

        <p>
          <strong>Ser líder y referente en el sector de la salud bucal</strong>
          {" "}brindando servicios de calidad <strong>estando en vanguardia de la última
          tecnología y profesionales de alto nivel</strong> {" "} que consideren <strong>la excelente
          experiencia de atención</strong> como uno de sus objetivos.
        </p>

        <p className="text-blue-600 font-semibold text-2xl mt-10">
          Nuestra historia y valores
        </p>

        <p>
          El 18 de marzo del 2021, nace Odontotrends S.A.C. como una clínica dental bajo las dos filosofías japonesas 
         <strong> Omotenashi</strong> y <strong>Kaizen</strong>   , que se traducen en &#34;servicio al cliente&#34; y &#34;mejora continua&#34;. 

         
        </p>
        <p>
          Es en base a estas dos filosofías que Odontotrends S.A.C. se compromete a brindar un servicio de excelencia, con un trato personalizado y amable, para satisfacer las necesidades de nuestros pacientes.
        </p>
      </Contenedor>
    </Layout>
  );
};

export default SobreNosotros;
