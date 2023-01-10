import React from "react";
import Layout from "../components/Layout";
import PublicacionesUI from "../components/PublicacionesUI";
import Contenedor from "../components/ui/Contenedor";
import ImagenPanel from "../components/ui/ImagenPanel";
import clinica from "../images/UI/clinica-dental.jpg";

const Publicacion = () => {
  return (
    <Layout>
      <PublicacionesUI />
      <div className="flex w-full justify-around my-12 p-12 items-center  shadow-md rounded-md">
        <div className="border-2 p-6">
          <p className="text-2xl font-bold text-gray-700">Facebook</p>
          <iframe
            src="https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2FOdontotrends21&tabs=timeline&width=1200&height=1000&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true&appId"
            className="flex mx-auto px-auto items-center place-content-center place-self-center justify-self-center border-none overflow-hidden"
            scrolling="no"
            frameBorder="0"
            width={500}
            height={500}
            allowFullScreen="true"
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
          />
        </div>
        <div className="border-2 p-6">
          <p className="text-2xl font-bold text-gray-700">Instagram</p>
          <iframe
            src="https://www.instagram.com/p/CkMWJw4saHB/embed"
            className="border-none overflow-hidden"
            scrolling="no"
            width={500}
            height={500}
            frameBorder="0"
            allowFullScreen="true"
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
          />
        </div>
      </div>
    </Layout>
  );
};

export default Publicacion;
