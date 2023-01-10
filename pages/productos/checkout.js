import React, { useContext, useState, useRef } from "react";
import LayoutProducts from "../../components/Productos/LayoutProducts";
import ProductCheckout from "../../components/Productos/ProductCheckout";
import ProductsPDF from "../../components/Productos/ProductsPDF";
import PedidoContext from "../../context/pedido/PedidoContext";
import * as Yup from "yup";
import { useFormik } from "formik";

const Checkout = () => {
  const [datos, setDatos] = useState(null);

  const pedidoContext = useContext(PedidoContext);
  const { carrito, total } = pedidoContext;

  const pdfExportComponent = useRef();
  const container = useRef();

  const formik = useFormik({
    initialValues: {
      nombre: "",
      email: "",
    },
    validationSchema: Yup.object({
      nombre: Yup.string().
      required("Nombre y Apellido obligatorio"),
      email: Yup.string()
        .email("El formato del email es incorrecto")
        .required("Email obligatorio"),
    }),
    onSubmit: (valores) => {
      console.log('====================================');
      console.log("Se lanza");
      console.log('====================================');
      const { email } = valores;
      setDatos(valores);
      if (pdfExportComponent.current) {
        if (!email) {
          return null;
        }
        pdfExportComponent.current.save();
      }
    },
  });

  return (
    <LayoutProducts>
      <div>
        <div>
          {carrito.length === 0 ? (
            <h1>Su carrito está vacío</h1>
          ) : (
            <div className="w-full flex flex-col sm:flex-row ">
              <div className="m-4">
                {carrito.map((item) => (
                  <ProductCheckout key={item.id} item={item} />
                ))}
              </div>
              <div className="bg-gray-100 w-9/12 h-2/6 px-3 ml-auto shadow-lg font-semibold rounded-2xl py-9 mt-4">
                <h1 className="mb-4">Enviar Cotización a mi correo</h1>
                <div className="flex justify-between items-center flex-col">
                  <form onSubmit={formik.handleSubmit}>
                    <div>
                      <input
                        className="appearance-none border-2 my-2 border-gray-200 bg-white rounded-xl py-2 w-full text-center text-gray-700 leading-tight focus:outline-none focus:bg-white focus:border-greenCustom"
                        type="text"
                        id="nombre"
                        value={formik.values.nombre}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        placeholder="Nombre y Apellidos"
                      />

                      {formik.touched.nombre && formik.errors.nombre && (
                        <div className="border-l-4 border-red-500 my-2">
                          <h4 className="ml-2 text-red-500">
                            Error <p>{formik.errors.nombre}</p>
                          </h4>
                        </div>
                      )}
                      <input
                        className="appearance-none border-2 border-gray-200 bg-white rounded-xl py-2 w-full text-center text-gray-700 leading-tight focus:outline-none focus:bg-white focus:border-greenCustom"
                        type="email"
                        id="email"
                        value={formik.values.email}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        placeholder="correo@correo.com"
                      />

                      {formik.touched.email && formik.errors.email && (
                        <div className="border-l-4 border-red-500 my-2">
                          <h4 className="ml-2 text-red-500">
                            Error <p>{formik.errors.email}</p>
                          </h4>
                        </div>
                      )}
                    </div>

                    <button
                      className="text-greenCustom mt-2 border-greenCustom bg-white rounded-lg border-t-2 border-b-2 text-sm py-2 w-full transition duration-500 ease-in-out hover:text-white hover:bg-greenCustom"
                      type="submit"
                    >
                      Enviar cotización
                    </button>
                  </form>
                  <div
                    style={{
                      position: "absolute",
                      top: "-1000vw",
                      overflow: "hidden",
                    }}
                  >{
                    datos && (
                      <ProductsPDF
                        pdfExportComponent={pdfExportComponent}
                        carrito={carrito}
                        container={container}
                        total={total}
                        datos={datos}
                      /> 
                    )
                  }
                  </div>
                </div>
                <div className="font-normal mt-14 text-justify">
                  <p className="my-4 font-bold">
                    Costo Total: <span>S/{total}</span>
                  </p>
                  <h1 className="font-bold">Detalles sobre compra y pago</h1>
                  <p>
                    Pago contra entrega, el producto se pagará al recibo del
                    producto.{" "}
                  </p>
                  <p className="flex items-center font-semibold mt-4 text-greenCustom">
                    <span className="mr-2">
                      <svg
                        className="w-9 h-9 text-greenCustom"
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
              </div>
            </div>
          )}
        </div>
      </div>
    </LayoutProducts>
  );
};

export default Checkout;
