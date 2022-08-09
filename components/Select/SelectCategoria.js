import React, { useContext } from "react";
import Select from "react-select";

import { gql, useQuery } from "@apollo/client";
import CategoriaContext from "../../context/categoria/CategoriaContext";

const OBTENER_CATEGORIA = gql`
  query ObtenerCategorias {
    obtenerCategorias {
      _id
      nombre
      creado
    }
  }
`;

const SelectCategoria = () => {
  // Context de categoria
  const categoriaContext = useContext(CategoriaContext);
  const { obtenerDataCategoria } = categoriaContext;

  const { data, loading, error } = useQuery(OBTENER_CATEGORIA);

  if (error) return null;
  if (loading) return null;

  const { obtenerCategorias } = data;

  return (
    <>
      <Select
        className="border"
        options={obtenerCategorias}
        onChange={(opcion) => obtenerDataCategoria(opcion.nombre)}
        getOptionLabel={(opciones) => opciones.nombre}
        getOptionValue={(opciones) => opciones._id}
        placeholder={"Selecciona tratamiento"}
        noOptionsMessage={() => "No hay resultados"}
      />
    </>
  );
};

export default SelectCategoria;
