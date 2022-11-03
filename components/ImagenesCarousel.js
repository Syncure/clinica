import React from "react";
// import { Carousel } from "antd";
import { Carousel } from "react-responsive-carousel";
import Image from "next/image";
import primero from "../public/panel-uno.jpeg";
import segundo from "../public/panel-dos.jpeg";
import tercero from "../public/panel-tres.jpeg";

const ImagenesCarousel = () => {
  return (
    <Carousel
      interval={3000}
      autoPlay={true}
      showThumbs={false}
      infiniteLoop={true}
      animationHandler="fade"
      swipeAnimationHandler={true}
      swipeable={true}
    >
      <div>
        <div className="relative flex w-full h-48 sm:h-96">
          <Image
            className="object-cover object-top"
            layout="fill"
            src={primero}
            sizes="100vw"
            alt="Odontotrends"
            quality="100%"
          />
          <div className="absolute text-white my-auto text-sm sm:text-md md:text-xl lg:text-3xl right-0 left-20 -bottom-52 top-0 bg-opacity-0">
            <div className="h-full flex justify-center w-7/12">
              <div className=" flex flex-col mt-52 mr-96 w-auto">
                <div className="bg-blueCustom px-2 mb-1 bg-opacity-70 rounded">
                  <p className="">Calidad de servicio orientado a</p>
                </div>
                <div className="bg-greenCustom bg-opacity-70 rounded px-2">
                  <p className="">la hospitalidad del cliente</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div>
        <div className="relative flex w-full h-48 sm:h-96">
          <Image
            className="object-cover object-center"
            layout="fill"
            src={segundo}
            sizes="100vw"
            alt="Odontotrends"
            quality="100%"
          />

          <div className="absolute text-white my-auto text-sm sm:text-md md:text-xl lg:text-3xl right-0 left-20 -bottom-52 top-0 bg-opacity-0">
            <div className="h-full flex justify-center w-7/12">
              <div className=" flex flex-col mt-36 mr-96 -ml-24 w-auto">
                <div className="bg-blueCustom px-2 mb-1 bg-opacity-70 rounded">
                  <p className="">Profesionales</p>
                </div>
                <div className="bg-greenCustom bg-opacity-70 rounded px-2">
                  <p className="">Experimentados</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div>
        <div className="relative flex w-full h-48 sm:h-96">
          <Image
            className="object-cover object-center"
            layout="fill"
            src={tercero}
            alt="Odontotrends"
            quality="100"
          />

          <div className="absolute text-white my-auto text-sm sm:text-md md:text-xl lg:text-3xl right-0 left-0  bottom-0 top-0 bg-opacity-0">
            <div className="h-full flex justify-center w-7/12">
              <div className=" flex flex-col mt-auto mb-4 ml-24 w-auto">
                <div className="bg-blueCustom px-2 mb-1 bg-opacity-70 rounded">
                  <p className="">Obtiene una segunda</p>
                </div>
                <div className="bg-greenCustom bg-opacity-70 rounded px-2">
                  <p className="">opinión si no está seguro</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Carousel>
  );
};

export default ImagenesCarousel;
