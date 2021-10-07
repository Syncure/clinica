import React, { useState, useEffect } from "react";
import DoctorData from "../db/DoctorData";
import NosotrosData from "../db/NosotrosData";
import PacienteData from "../db/PacienteData";


const usePages = () => {
  const [paginas, guardarPaginas] = useState([]);

  const pages = DoctorData.concat(NosotrosData, PacienteData);

  useEffect(() => {
    const obtenerProductos = () => {
        manejarDatos()
    };
    obtenerProductos();
  }, []);

  function manejarDatos() {
    guardarPaginas(pages);
  }
  return {
    paginas
  }
};

export default usePages;