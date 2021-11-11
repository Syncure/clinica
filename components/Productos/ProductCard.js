import React from "react";
import Imagen from "next/image";

const ProductCard = ({ product }) => {
  const {
    id,
    nombre,
    categoria,
    existencia,
    marca,
    precio,
    imagen,
    descripcion,
  } = product;
  return (
    <div className="w-3/12  max-w-4xl z-10 mt-5 items-center object-center m-3 p-5">
      <div className="flex justify-center max-w-sm">

      <Imagen
        src={imagen}
        height={290}
        width={350}
        alt="imagen del producto"
      /> 
      </div> 
      <div className="mb-5 text-xs md:text-base text-justify">
        <p>{marca} - {nombre}</p>
        <p className="truncate w-auto">{descripcion}</p>
        <p className="product__price">
          <small>S/</small>
          <strong>{precio}</strong>
        </p>
        {/* <div className="product__rating">
          {Array(rating)
            .fill()
            .map((_, i) => (
              <p>⭐</p>
            ))}
        </div> */}
      </div>
      
      
     
      
      <button className="bg-yellow-300 border mt-4 border-yellow-400 text-black">Agregar al carro</button>
    </div>
  );
};

export default ProductCard;
