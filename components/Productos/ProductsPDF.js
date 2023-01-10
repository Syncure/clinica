import React, { useState, useEffect } from "react";
import { PDFExport } from "@progress/kendo-react-pdf";

const ProductsPDF = (props) => {
  const [mes, setMes] = useState();
  const [year, setYear] = useState();
  const [dia, setDia] = useState();

  const { 
    pdfExportComponent,
    container,
    carrito,
    total,
    datos
  } = props;
  console.log('====================================');
  console.log(props);
  console.log('====================================');
  const {email, nombre} = datos

  useEffect(() => {
    const fecha = new Date();
    setMes(fecha.getMonth() + 1);
    setYear(fecha.getFullYear());
    setDia(fecha.getDate());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
       <PDFExport  forceProxy={true} proxyURL={`${process.env.MAILER}venta?email=${email}`} proxyTarget={`Data`} ref={pdfExportComponent} paperSize="A4" fileName="presupuesto" key="presupuesto" >
        <div className="body__container" ref={container}>
          <header className="header__container">
            <h1 className="header__title">COTIZACION</h1>
            <div className="header__image"></div>
          </header>

          <div className="section__body">
            <h4>Cotización de los articulos seleccionados</h4>
            <h4>
              Nombre:{" "}
              <label>
                {nombre}
              </label>
            </h4>
            <h4>
              Fecha:{" "}
              <label>
                {dia}-{String(mes).length === 1 ? `0${mes}` : mes}-{year}
              </label>
            </h4>
          </div>
          <div className="table__container">
            <table size="sm">
              <thead>
                <tr>
                  <th className="table-cabecera-id">N°</th>
                  <th className="table-cabecera-categoria">Nombre</th>
                  <th className="table-cabecera-tratamiento">Marca</th>
                  <th className="table-cabecera">Cantidad</th>
                  <th className="table-cabecera">Precio</th>
                </tr>
              </thead>
              <tbody>
                {carrito.map((item, index) => (
                  <tr key={item.id}>
                    <td className="table-elementos">{index + 1}</td>
                    <td className="table-elementos" lang="es">
                      {item.nombre}
                    </td>
                    <td className="table-elementos" lang="es">
                      {item.marca}
                    </td>
                    <td className="table-elementos">{item.cantidad}</td>
                    <td className="table-elementos">{item.precio}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="footer">
            <div className="footer__resumen">
              <h4>Total: </h4>
              <label>S/{total}</label>
            </div>
          </div>

          <div className="footer__contacto">
            <div className="footer__contacto-datos">
              <h4 className="datos__title">
                ODONTO<label>TRENDS</label>
              </h4>
              <h4>92034933838</h4>
              <h4>
                Direccion:{" "}
                <p className="datos__direccion">
                  Av. Angelica Gamarra 561 Urb El Trebal - Los Olivos LIMA
                </p>
              </h4>
              <h4>
                Telefono: <p>920411227</p>
              </h4>
            </div>

            <div className="footer__contacto-sociales">
              <h4 className="footer__contacto-title">Redes sociales</h4>
              <div className="sociales__container">
                <h4>Odontotrends</h4>
                <div className="sociales-facebook"></div>
              </div>

              <div className="sociales__container">
                <h4>odonto_trends</h4>
                <div className="sociales-instagram"></div>
              </div>

              <div className="sociales__container">
                <h4>977 182 001</h4>
                <div className="sociales-whatsapp"></div>
              </div>
            </div>
          </div>
        </div>
      </PDFExport> 
    </>
  )
};

export default ProductsPDF;
