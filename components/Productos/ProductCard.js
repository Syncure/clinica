import React, { useContext, useState } from "react";
import Imagen from "next/image";
import Router from "next/router";
import PedidoContext from '../../context/pedido/PedidoContext';


const ProductCard = ({ product }) => {

  const [ selected, setSelected ] = useState(false)

  const {
    id,
    nombre,
    marca,
    precio,
    imagen,
    categoria,
    descripcion,
    existencia,
    proveedor
  } = product;

  const producto = {
    id,
    nombre,
    marca,
    imagen,
    precio,
    proveedor,
    categoria,
    existencia,
    descripcion,
    stock:existencia,
    cantidad: 1
  }

  const pedidoContext = useContext(PedidoContext);
  const { carrito, agregarItemCarrito } = pedidoContext;

  const enviarDetalle = () => {
    Router.push({
      pathname: "/productos/[id]",
      query: { id },
    });
  }

  const agregarCarrito = async () => {
    setSelected(true)
    await agregarItemCarrito(producto);
  }
  
  return (
    <div className="w-2/3 max-w-4xl mt-5 m-3 p-4 cursor-pointer shadow-2xl rounded-3xl transition duration-500 ease-in-out transform  hover:-translate-y-1 hover:scale-110 active:border-b-2">
      <div className="flex justify-center max-w-sm ">

      <Imagen
        quality="100%"
        src={imagen}
        height={290}
        width={350}
        alt="imagen del producto"
      /> 
      </div> 
      <div className=" mb-5 text-xs md:text-base text-justify">
      
        <button
          onClick={enviarDetalle}
        >{marca} - {nombre}</button>
    
        <p onClick={enviarDetalle} className="truncate w-auto">{descripcion}</p>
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
      
      
     
      
      <button 
        className="bg-white text-greenCustom border-greenCustom rounded-lg border-t-2 border-b-2 text-sm w-24 h-8 transition duration-500 ease-in-out hover:text-white hover:bg-greenCustom" 
        onClick={agregarCarrito}
        disabled={selected ? true : false}
        
      >
        Agregar carrito
      </button>
    </div>
  );
};

export default ProductCard;
