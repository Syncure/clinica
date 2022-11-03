import React from "react";
import Layout from "../components/Layout";
import { Carousel } from "react-responsive-carousel";
// import { Carousel } from "antd";
import Contenedor from "../components/ui/Contenedor";
import ImagenPanel from "../components/ui/ImagenPanel";
import Parrafo from "../components/ui/Parrafo";
import Subtitulo2 from "../components/ui/Subtitulo2";
import Titulo from "../components/ui/Titulo";
import fondo from "../images/UI/ambiente0.jpg";
import Image from "next/image";
import imagen0 from "../images/UI/ambiente0.jpg";
import imagen1 from "../images/UI/ambiente1.jpg";
import imagen2 from "../images/UI/ambiente2.jpg";
import imagen3 from "../images/UI/ambiente3.jpg";
import imagen4 from "../images/UI/ambiente4.jpg";
import imagen5 from "../images/UI/ambiente5.jpg";
import imagen6 from "../images/UI/ambiente6.jpg";
import imagen7 from "../images/UI/ambiente7.jpg";

const Impresiones = () => {
  return (
    <Layout>
      <ImagenPanel image={fondo} alt="Odontotrends" />

      <Contenedor>
        <Titulo titulo="Impresiones" />

        <Subtitulo2 text="Obtenga una primera impresión del ambiente del Clínica Dental Odontotrends" />

        <Parrafo parrafo="Ya sea en la recepción o en las salas de tratamiento: Clínica Dental Odontotrends no solo es lo último en odontología. La modernidad y el confort no son en modo alguno excluyentes, sino que se funden en un ambiente en el que nuestros pacientes pueden sentirse cómodos en un ambiente agradable y relajado." />

        <div className="min-w-full overflow-hidden mb-12">
          <Carousel
            interval={3000}
            autoPlay={true}
            showThumbs={false}
            infiniteLoop={true}
            animationHandler="fade"
            swipeAnimationHandler={true}
            swipeable={true}
          >
            <div className="relative min-w-full overflow-hidden transition duration-75 ease-in z-10 pointer-events-auto ">
              <div className="inline-flex h-full">
                <Image
                  className="object-cover"
                  src={imagen7}
                  width={1050}
                  height={500}
                  alt="Odontotrends"
                />
              </div>
            </div>
            <div className="relative min-w-full overflow-hidden transition duration-75 ease-in z-10 pointer-events-auto">
              <div className="inline-flex h-full">
                <Image
                  className="object-cover"
                  src={imagen6}
                  width={1050}
                  height={500}
                  alt="Odontotrends"
                />
              </div>
            </div>
            <div className="relative min-w-full overflow-hidden transition duration-75 ease-in z-10 pointer-events-auto">
              <div className="inline-flex h-full">
                <Image
                  className="object-cover"
                  src={imagen5}
                  width={1050}
                  height={500}
                  alt="Odontotrends"
                />
              </div>
            </div>
            <div className="relative min-w-full overflow-hidden transition duration-75 ease-in z-10 pointer-events-auto">
              <div className="inline-flex h-full">
                <Image
                  className="object-cover"
                  src={imagen4}
                  width={1050}
                  height={500}
                  alt="Odontotrends"
                />
              </div>
            </div>
            <div className="relative min-w-full overflow-hidden transition duration-75 ease-in z-10 pointer-events-auto ">
              <div className="inline-flex h-full">
                <Image
                  className="object-cover"
                  src={imagen3}
                  width={1050}
                  height={500}
                  alt="Odontotrends"
                />
              </div>
            </div>
            <div className="relative min-w-full overflow-hidden transition duration-75 ease-in z-10 pointer-events-auto">
              <div className="inline-flex h-full">
                <Image
                  className="object-cover"
                  src={imagen2}
                  width={1050}
                  height={500}
                  alt="Odontotrends"
                />
              </div>
            </div>
            <div className="relative min-w-full overflow-hidden transition duration-75 ease-in z-10 pointer-events-auto">
              <div className="inline-flex h-full">
                <Image
                  className="object-cover"
                  src={imagen1}
                  width={1050}
                  height={500}
                  alt="Odontotrends"
                />
              </div>
            </div>
            <div className="relative min-w-full overflow-hidden transition duration-75 ease-in z-10 pointer-events-auto">
              <div className="inline-flex h-full">
                <Image
                  className="object-cover"
                  src={imagen0}
                  width={1050}
                  height={500}
                  alt="Odontotrends"
                />
              </div>
            </div>
          </Carousel>
        </div>
      </Contenedor>
    </Layout>
  );
};

export default Impresiones;
