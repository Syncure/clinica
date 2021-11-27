import React, { useContext, useEffect } from "react";
import Imagen from "next/image";
import PedidoContext from "../../context/pedido/PedidoContext";


const ProductCheckout = ({ item }) => {
  const {
    id,
    nombre,
    imagen,
    descripcion,
    precio,
    cantidad,
    proveedor,
    categoria,
    existencia,
    marca,
  } = item;

  const pedidoContext = useContext(PedidoContext);
  const { borrarItem, actualizarCantidadProducto, actualizarTotal } = pedidoContext;

  useEffect(() => {
    actualizarTotal()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cantidad]);

  const quitarProducto = async () => {
    await borrarItem(id)
  }

  const actualizarCantidad = e => {
      e.preventDefault;
      const item = {
        id,
        cantidad: e
      }

    actualizarCantidadProducto(item)
  }

  return (
    <div>
      
        <div className="flex justify-center items-start w-full shadow-2xl mb-6 rounded-xl">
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

            {/* <div className="border-t-2 border-b-2">
              <p className="flex items-center my-4 ">
                <span className="text-xs mb-2 mr-1">Precio: </span>S/{precio}
              </p>
            </div> */}

            <div className="border-b-2">
              <table className="border-none my-4">
                <tbody className="mx-4">
                  <tr>
                    <td className="font-semibold pr-8">Marca</td>
                    <td>{marca}</td>
                  </tr>
                  <tr>
                    <td className="font-semibold pr-8">
                      Proveedor/laboratorio
                    </td>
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
                    defaultValue={cantidad}
                >
                  <option value="1">
                    1
                  </option>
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
                className="m-4 bg-white text-red-500 border-red-500 rounded-lg border-t-2 border-b-2 w-32 h-10 transition duration-300 ease-in-out  hover:text-white hover:bg-red-500"
                 onClick={quitarProducto}
              >
                Quitar del Carrito
              </button>
            </div>
          </div>
        </div>
      
    </div>
  );
};

export default ProductCheckout;
