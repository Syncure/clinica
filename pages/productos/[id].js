import React, { useState, useContext, useEffect } from "react";
import LayoutProducts from "../../components/Productos/LayoutProducts";
import Imagen from "next/image";
import { useRouter } from "next/router";
import { useQuery, gql } from "@apollo/client";
import PedidoContext from "../../context/pedido/PedidoContext";

const OBTENER_PRODUCTO = gql`
  query obtenerProducto($id: ID!) {
    obtenerProducto(id: $id) {
      id
      nombre
      categoria
      existencia
      marca
      proveedor
      precio
      imagen
      descripcion
    }
  }
`;

const ProductosDetalle = () => {
  const [ calcular, setCalcular ] = useState(false)
  const router = useRouter();
  const {
    query: { id },
  } = router;

  const pedidoContext = useContext(PedidoContext);
  const { agregarItemCarrito, actualizarCantidadProducto, actualizarTotal } =
    pedidoContext;

  // Consultar Item por ID
  const { data, loading, error } = useQuery(OBTENER_PRODUCTO, {
    variables: {
      id,
    },
  });

  useEffect(() => {
    actualizarTotal();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [calcular]);

  const actualizarCantidad = (e) => {
    e.preventDefault;
    const item = {
      id,
      cantidad: e,
    };
    
    actualizarCantidadProducto(item);
    setCalcular(!calcular)
  };

  const agregarCarrito = async () => {
    await agregarItemCarrito(producto);
  };
  if (loading) return "Cargando...";

  const { obtenerProducto } = data;
  const {
    nombre,
    categoria,
    existencia,
    marca,
    proveedor,
    precio,
    imagen,
    descripcion,
  } = obtenerProducto;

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

  return (
    <LayoutProducts>
      <div className="flex justify-center items-start w-full shadow-2xl">
        <div className=" flex w-3/4 ml-auto object-cover">
          <Imagen
            alt="Imagen del producto"
            quality="100%"
            src={imagen}
            height={690}
            width={850}
          />
        </div>
        <div className="ml-2 mt-2">
          <h1 className="font-bold">{nombre}</h1>

          <div className="border-t-2 border-b-2">
            <p className="flex items-center my-4 ">
              <span className="text-xs mb-2 mr-1">Precio: </span>S/{precio}
            </p>
            <p>
              Pago contra entrega, el producto se pagará al recibo del producto.{" "}
            </p>
            <p className="flex items-center font-semibold">
              <span className="mr-2">
                <svg
                  className="w-9 h-9"
                  xmlns="http://www.w3.org/2000/svg"
                  data-name="Layer 1"
                  viewBox="0 0 100 125"
                  x="0px"
                  y="0px"
                >
                  <title>Artboard 44</title>
                  <path d="M81.57,62.69l-.61,0a6.8,6.8,0,0,0,.59,13.57l.61,0a6.8,6.8,0,0,0-.59-13.57Zm3.78,10A4.91,4.91,0,0,1,82,74.41l-.45,0a4.94,4.94,0,0,1-.43-9.86l.45,0a4.94,4.94,0,0,1,3.78,8.11Z" />
                  <path d="M33.31,62.87l-.61,0a6.8,6.8,0,0,0,.59,13.57l.61,0a6.8,6.8,0,0,0-.59-13.57Zm3.78,10a4.91,4.91,0,0,1-3.35,1.75l-.45,0a4.94,4.94,0,0,1-.43-9.86l.45,0a4.94,4.94,0,0,1,3.78,8.11Z" />
                  <path d="M81.57,66.92a.67.67,0,1,0,.47.2A.67.67,0,0,0,81.57,66.92Z" />
                  <path d="M79.67,68.82a.67.67,0,1,0,.47.2A.67.67,0,0,0,79.67,68.82Z" />
                  <path d="M81.56,70.72a.67.67,0,1,0,.47.2A.67.67,0,0,0,81.56,70.72Z" />
                  <path d="M83.46,68.82a.67.67,0,1,0,.47.2A.67.67,0,0,0,83.46,68.82Z" />
                  <circle
                    cx="33.31"
                    cy="67.77"
                    r="0.67"
                    transform="translate(-38.15 43.37) rotate(-44.97)"
                  />
                  <circle
                    cx="31.41"
                    cy="69.67"
                    r="0.67"
                    transform="translate(-40.05 42.58) rotate(-44.97)"
                  />
                  <circle
                    cx="33.31"
                    cy="71.56"
                    r="0.67"
                    transform="translate(-40.84 44.48) rotate(-44.97)"
                  />
                  <path d="M35.2,69a.67.67,0,1,0,.47.2A.67.67,0,0,0,35.2,69Z" />
                  <path d="M94.61,65.19l-2-10.42-3.23-2.93L85.38,38.29H67.56V23.53H15.62v6.12h1.86V25.4H65.7V55.53H17.48V50.45H15.62v6.93h4.73v7.8H18.29V70.5h6V65.19H22.21v-7.8H67.56V40.15H84l3.7,12.71,3.16,2.87,1.86,9.46h-2V70.5h6V65.19Zm-71.68,4h-3.3V66.53h3.3Zm72.43,0h-3.3V66.53h3.3Z" />
                  <rect x="42.43" y="68.91" width="29.93" height="1.86" />
                  <rect x="45.04" y="66.18" width="24.71" height="1.34" />
                  <path d="M80.71,59.9a9.56,9.56,0,0,0-7,4.09l1.1.76a8.24,8.24,0,0,1,13.57,0L89.45,64A9.6,9.6,0,0,0,80.71,59.9Z" />
                  <path d="M32.52,59.88a9.56,9.56,0,0,0-7,4.1l1.1.76a8.24,8.24,0,0,1,13.57,0L41.27,64A9.6,9.6,0,0,0,32.52,59.88Z" />
                  <path d="M83.15,41.46H72.76v9.75h13Zm-9,1.34h8L84,49.87H74.1Z" />
                  <rect x="15.62" y="42.02" width="1.86" height="4.51" />
                  <rect x="15.62" y="33.58" width="1.86" height="4.51" />
                  <rect x="73.39" y="53.15" width="2.94" height="1.86" />
                  <rect x="3.29" y="30.69" width="23.58" height="1.86" />
                  <rect x="6.18" y="39.13" width="20.69" height="1.86" />
                  <rect x="9.28" y="47.56" width="17.59" height="1.86" />
                </svg>
              </span>
              Envío disponible a toda Lima Metropolitana
            </p>
          </div>

          <div className="border-b-2">
            <table className="border-none my-4">
              <tbody className="mx-4">
                <tr>
                  <td className="font-semibold pr-8">Marca</td>
                  <td>{marca}</td>
                </tr>
                <tr>
                  <td className="font-semibold pr-8">Proveedor/laboratorio</td>
                  <td>{proveedor}</td>
                </tr>
                <tr>
                  <td className="font-semibold pr-8">Categoria</td>
                  <td>{categoria}</td>
                </tr>
                <tr>
                  <td className="font-semibold pr-8">Stock</td>
                  <td>{existencia}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h1 className="font-semibold mt-2">Sobre el artículo</h1>
          <p className="text-justify mb-2">{descripcion}</p>

          {/* Seleccione cantidad */}

          <hr />

          <div className="mt-2">
            <div className="flex justify-evenly">
              <p>Seleccione Cantidad</p>
              <select
                name="select"
                onChange={(e) => actualizarCantidad(Number(e.target.value))}
                defaultValue={producto.cantidad}
              >
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
                <option value="6">6</option>
                <option value="7">7</option>
                <option value="8">8</option>
                <option value="9">9</option>
                <option value="10">10</option>
              </select>
            </div>
            <button
              className="m-4 bg-white text-greenCustom border-greenCustom rounded-lg border-t-2 border-b-2 w-32 h-10 transition duration-300 ease-in-out  hover:text-white hover:bg-greenCustom"
              onClick={agregarCarrito}
            >
              Agregar Carrito
            </button>

            <button
              className="m-4 bg-white text-blueCustom border-blueCustom rounded-lg border-t-2 border-b-2 w-32 h-10 transition duration-300 ease-in-out  hover:text-white hover:bg-blueCustom"
              //   onClick={enviarDetalle}
              disabled
            >
              Pedir ahora
            </button>
          </div>
        </div>
      </div>
    </LayoutProducts>
  );
};

export default ProductosDetalle;
