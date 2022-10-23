import React from "react";
import Layout from "../components/Layout";
import Contenedor from "../components/ui/Contenedor";
import ImagenPanel from "../components/ui/ImagenPanel";

import Titulo from "../components/ui/Titulo";

import equipo from "../public/panel-uno.jpeg";
const index = () => {
  return (
    <Layout>
      <ImagenPanel image={equipo} alt="Odontotrends" />
      <Contenedor>
        <Titulo titulo="Nuestra Misión y Visión" />

        <p className="text-blue-600 font-semibold text-2xl mt-10">Misión</p>

        <p>
          Somos una empresa dedicada a la salud bucal, que brinda servicios de
          calidad, con un equipo de profesionales altamente calificados, que se
          comprometen a brindar un servicio de excelencia, con un trato
          personalizado y amable, para satisfacer las necesidades de nuestros
          pacientes.
        </p>
        <p className="text-blue-600 font-semibold text-2xl mt-10">Visión</p>

        <p>
          Ser líder en el sector de la salud bucal brindando servicios de
          calidad y un excelente trato.
        </p>
        <Titulo titulo="Nuestra Historia" />
        <p>[Historia por aqui]</p>
      </Contenedor>
    </Layout>
  );
};

export default index;
